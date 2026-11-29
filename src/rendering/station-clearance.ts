import type { Vector3 } from 'three'
import type { RailRoute, Station, TrackStructure } from '../routes/model'
import type { Point } from './road-surface'

type Bounds = { minX: number; maxX: number; minZ: number; maxZ: number }
type Plane = (point: Point) => number
type Section = Bounds & { bottom: number; top: number; planes: Plane[] }

const platformEdges = { left: -8.65, right: 10.75 }
const trackEdges = { left: -2.6, right: 6.6 }
const roofClearance = 8.55
const seam = 1
const step = 10
const epsilon = 0.0001

function bounds(points: readonly Point[]): Bounds {
  return {
    minX: Math.min(...points.map(p => p[0])), maxX: Math.max(...points.map(p => p[0])),
    minZ: Math.min(...points.map(p => p[2])), maxZ: Math.max(...points.map(p => p[2])),
  }
}

function overlap(a: Bounds, b: Bounds) {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minZ <= b.maxZ && a.maxZ >= b.minZ
}

function signedDistanceToPlatform(station: Station, position: number) {
  return Math.abs(station.position - position) - station.platformLength / 2
}

export function stationShoulder(route: RailRoute, position: number) {
  let nearest = 20
  for (const station of route.stations) {
    const distance = signedDistanceToPlatform(station, position)
    if (distance <= 4) return 1
    nearest = Math.min(nearest, distance)
  }
  return (20 - nearest) / 16
}

export function airportHallHalfLength(station: Station) {
  return station.id === 'terminal1' || station.id === 'terminal2' ? station.platformLength * .41 : 0
}

function split(polygon: Point[], plane: Plane): { inside: Point[]; outside: Point[] } {
  const inside: Point[] = [], outside: Point[] = []
  let a = polygon.at(-1)!
  let u = plane(a)
  for (const b of polygon) {
    const v = plane(b)
    if ((u >= 0) !== (v >= 0)) {
      const t = u / (u - v)
      const cut: Point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
      inside.push(cut)
      outside.push(cut)
    }
    if (v >= 0) inside.push(b)
    else outside.push(b)
    a = b
    u = v
  }
  return { inside, outside }
}

function subtract(polygon: Point[], sides: Plane[]) {
  if (sides.some(plane => polygon.every(point => plane(point) < 0))) return [polygon]
  const kept: Point[][] = []
  let interior = polygon
  for (const plane of sides) {
    const { inside, outside } = split(interior, plane)
    if (outside.length >= 3) kept.push(outside)
    if (inside.length < 3) break
    interior = inside
  }
  return kept
}

export class StationClearance {
  private sections: Section[] = []
  private surfaceSections: Section[] = []

  constructor(route: RailRoute, track: (s: number) => Vector3, structures: readonly TrackStructure[] = route.structures) {
    const protectedSpans: Array<[number, number]> = []
    const sentral = route.stations.find(station => station.id === 'sentral')
    const bandar = route.stations.find(station => station.id === 'bandar')
    if (sentral && bandar) protectedSpans.push([Math.min(sentral.position, bandar.position) - 40, Math.max(sentral.position, bandar.position) + 40])
    for (const station of route.stations) {
      const from = station.position - station.platformLength / 2 - 3
      const to = station.position + station.platformLength / 2 + 3
      // Large terminal footprints can cover the main tracks well beyond the platform.
      this.addSections(track, from - 160, from, trackEdges)
      this.addSections(track, from, to, platformEdges)
      this.addSections(track, to, to + 160, trackEdges)
      if (station.id === 'putrajaya') {
        protectedSpans.push([from - 650, to + 650])
      }
    }
    for (const [from, to, type] of structures) {
      if (type !== 'tunnel') continue
      this.addSections(track, from - 30, to + 30, trackEdges)
      protectedSpans.push([from - 30, to + 30])
    }
    const merged: Array<[number, number]> = []
    for (const [from, to] of protectedSpans.sort((a, b) => a[0] - b[0])) {
      const previous = merged.at(-1)
      if (previous && from <= previous[1]) previous[1] = Math.max(previous[1], to)
      else merged.push([from, to])
    }
    for (const [from, to] of merged) {
      this.addSections(track, from, to, trackEdges, this.surfaceSections, -.18, 7.09)
    }
  }

  private addSections(track: (s: number) => Vector3, from: number, to: number, { left, right }: typeof platformEdges,
    sections = this.sections, bottomOffset = -.75, topOffset = roofClearance) {
    for (let s = from; s < to; s += step) {
      const a = track(s), b = track(Math.min(s + step, to))
      const dx = b.x - a.x, dz = b.z - a.z
      const len = Math.hypot(dx, dz)
      if (len < epsilon) continue
      const ux = dx / len, uz = dz / len
      const bottom = Math.min(a.y, b.y) + bottomOffset
      const top = Math.max(a.y, b.y) + topOffset
      const forward = (p: Point) => (p[0] - a.x) * ux + (p[2] - a.z) * uz
      const lateral = (p: Point) => (p[2] - a.z) * ux - (p[0] - a.x) * uz
      const planes: Plane[] = [
        p => forward(p) + seam, p => len + seam - forward(p),
        p => lateral(p) - left, p => right - lateral(p),
        p => p[1] - bottom, p => top - p[1],
      ]
      const corners: Point[] = []
      for (const x of [left, right]) {
        for (const z of [-seam, len + seam]) corners.push([a.x + z * ux - x * uz, 0, a.z + z * uz + x * ux])
      }
      sections.push({ ...bounds(corners), bottom, top, planes })
    }
  }

  contains(point: Point, margin = 0) {
    const [x, y, z] = point
    return this.sections.some(section => x >= section.minX - margin && x <= section.maxX + margin
      && y >= section.bottom - margin && y <= section.top + margin
      && z >= section.minZ - margin && z <= section.maxZ + margin
      && section.planes.every(plane => plane(point) >= -margin))
  }

  forFootprint(ring: number[]) { return this.forGeometry(ring, this.sections) }

  forMappedSurface(points: number[], width = 0, stride = 2) {
    return this.forGeometry(points, this.surfaceSections, width / 2 + 1, stride)
  }

  private forGeometry(ring: number[], volumes: Section[], padding = 0, stride = 2) {
    const points: Point[] = []
    for (let i = 0; i < ring.length; i += stride) points.push([ring[i], 0, ring[i + 1]])
    const extent = bounds(points)
    extent.minX -= padding
    extent.maxX += padding
    extent.minZ -= padding
    extent.maxZ += padding
    const sections = volumes.filter(section => overlap(extent, section))
    if (!sections.length) return
    return (triangle: [Point, Point, Point]) => {
      const footprint = bounds(triangle)
      const low = Math.min(...triangle.map(p => p[1]))
      const high = Math.max(...triangle.map(p => p[1]))
      let pieces: Point[][] = [triangle]
      for (const section of sections) {
        if (!pieces.length) break
        if (section.top < low || section.bottom > high || !overlap(footprint, section)) continue
        pieces = pieces.flatMap(piece => subtract(piece, section.planes))
      }
      return pieces
    }
  }
}
