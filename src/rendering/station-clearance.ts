import type { Vector3 } from 'three'
import type { RailRoute, Station, TrackStructure } from '../routes/model'
import type { Point } from './road-surface'
import { boardingEdge, laidOutStations, opposingTrackHeight, opposingTrackOffset, platformTrackApproach, sidePlatformWidth, stackedTrackApproach } from '../routes/platform-layout'
import { tunnelRightWall } from './tunnel-profile'
import { putrajayaPlatform } from './putrajaya-platform'

type Bounds = { minX: number; maxX: number; minZ: number; maxZ: number }
type Plane = (point: Point) => number
type Section = Bounds & { bottom: number; top: number; planes: Plane[]; terrainPlanes: Plane[] }

const platformEdges = { left: -8.65, right: 10.75 }
const trackEdges = { left: -2.6, right: 6.6 }
const tunnelInterior = { left: -9.15, right: 10.45 }
const roofClearance = 8.55
const seam = 1
const step = 10
const epsilon = 0.0001
const clearanceCell = 180

function platformEnvelope(station: Station) {
  const profile = putrajayaPlatform(station)
  if (!profile) return platformEdges
  return {
    left: Math.min(platformEdges.left, ...profile.roofs.map(roof => roof.center - roof.width / 2 - .15)),
    right: Math.max(platformEdges.right, ...profile.roofs.map(roof => roof.center + roof.width / 2 + .15)),
  }
}

function* cells(extent: Bounds) {
  for (let x = Math.floor(extent.minX / clearanceCell); x <= Math.floor(extent.maxX / clearanceCell); x++) {
    for (let z = Math.floor(extent.minZ / clearanceCell); z <= Math.floor(extent.maxZ / clearanceCell); z++) yield x + ':' + z
  }
}

function indexSections(sections: Section[]) {
  const index = new Map<string, Section[]>()
  for (const section of sections) for (const key of cells(section)) {
    const bucket = index.get(key)
    if (bucket) bucket.push(section)
    else index.set(key, [section])
  }
  return index
}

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
    if (station.platformLayout?.kind === 'island') continue
    const distance = signedDistanceToPlatform(station, position)
    if (distance <= 4) return 1
    nearest = Math.min(nearest, distance)
  }
  return (20 - nearest) / 16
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
  for (const plane of sides) {
    let outside = true
    for (const point of polygon) {
      if (plane(point) >= 0) { outside = false; break }
    }
    if (outside) return
  }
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
  private buildingIndex: Map<string, Section[]>
  private surfaceIndex: Map<string, Section[]>

  constructor(route: RailRoute, track: (s: number) => Vector3, structures: readonly TrackStructure[] = route.structures,
    adjacent?: { track: (s: number) => Vector3; stop: number; route?: RailRoute }) {
    const protectedSpans: Array<[number, number]> = []
    if (route.fullSceneryClearance) {
      this.addSections(track, -100, route.length + 100, trackEdges)
      protectedSpans.push([-100, route.length + 100])
    }
    const sentral = route.stations.find(station => station.id === 'sentral')
    const bandar = route.stations.find(station => station.id === 'bandar')
    if (sentral && bandar) {
      const from = Math.min(sentral.position, bandar.position) - 40
      const to = Math.max(sentral.position, bandar.position) + 40
      protectedSpans.push([from, to])
      if (!route.fullSceneryClearance) this.addSections(track, from, to, trackEdges)
    }
    for (const station of route.stations) {
      const from = station.position - station.platformLength / 2 - 3
      const to = station.position + station.platformLength / 2 + 3
      // Large terminal footprints can cover the main tracks well beyond the platform.
      this.addSections(track, from - 160, from, trackEdges)
      this.addSections(track, from, to, platformEnvelope(station))
      if (route.fullSceneryClearance) this.addSections(track, from, to, platformEdges, this.surfaceSections, -.35, 7.09)
      this.addSections(track, to, to + 160, trackEdges)
      if (station.id === 'putrajaya') {
        protectedSpans.push([from - 650, to + 650])
      }
    }
    for (const [from, to, type] of structures) {
      if (type !== 'tunnel') continue
      this.addSections(track, from - 30, to + 30, trackEdges)
      if (route.fullSceneryClearance) {
        this.addSections(track, from, to, tunnelInterior)
        this.addSections(track, from, to, tunnelInterior, this.surfaceSections, -.35, 7.09)
      }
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
    for (const station of laidOutStations(route)) {
      const stacked = station.platformLayout.kind === 'stacked'
      const radius = station.platformLength / 2 + (stacked ? stackedTrackApproach + 16 : platformTrackApproach)
      const coveredStation = station.structure === 'underground' || station.structure === 'trench'
      for (let s = station.position - radius; s < station.position + radius; s += step) {
        const right = coveredStation
          ? Math.max(tunnelRightWall(route, s), tunnelRightWall(route, s + step)) + .27
          : Math.max(opposingTrackOffset(route, s), opposingTrackOffset(route, s + step)) + 3.3
        const edges = { left: coveredStation ? tunnelInterior.left : -3.3, right }
        const lift = stacked ? opposingTrackHeight(route, s) : 0
        const endLift = stacked ? opposingTrackHeight(route, s + step) : 0
        const lower = Math.min(0, lift, endLift), upper = Math.max(0, lift, endLift)
        this.addSections(track, s, s + step, edges, this.sections, -.75, roofClearance, lower, upper)
        this.addSections(track, s, s + step, edges, this.surfaceSections, -.35, 7.09, lower, upper)
      }
      if (station.platformLayout.kind === 'side') {
        const half = station.platformLength / 2 + 3
        const edges = { left: platformEdges.left, right: station.platformLayout.trackSpacing + boardingEdge + sidePlatformWidth + .55 }
        this.addSections(track, station.position - half, station.position + half, edges)
        this.addSections(track, station.position - half, station.position + half, edges, this.surfaceSections, -.35, 7.09)
      }
    }
    if (adjacent) {
      const { track: peer, stop, route: other } = adjacent
      this.addSections(peer, stop - 290, stop + 290, trackEdges)
      const station = other?.stations.find(station => station.position === stop)
      const radius = station ? station.platformLength / 2 + 3 : 62
      this.addSections(peer, stop - radius, stop + radius, station ? platformEnvelope(station) : platformEdges)
      this.addSections(peer, stop - 290, stop + 290, trackEdges, this.surfaceSections, -.18, 7.09)
      if (other) for (let s = stop - 225; s < stop + 225; s += step) {
        const right = Math.max(opposingTrackOffset(other, s), opposingTrackOffset(other, s + step)) + 3.3
        const edges = { left: -3.3, right }
        this.addSections(peer, s, s + step, edges)
        this.addSections(peer, s, s + step, edges, this.surfaceSections, -.35, 7.09)
      }
    }
    this.buildingIndex = indexSections(this.sections)
    this.surfaceIndex = indexSections(this.surfaceSections)
  }

  private addSections(track: (s: number) => Vector3, from: number, to: number, { left, right }: typeof platformEdges,
    sections = this.sections, bottomOffset = -.75, topOffset = roofClearance, lower = 0, upper = 0) {
    for (let s = from; s < to; s += step) {
      const a = track(s), b = track(Math.min(s + step, to))
      const dx = b.x - a.x, dz = b.z - a.z
      const len = Math.hypot(dx, dz)
      if (len < epsilon) continue
      const ux = dx / len, uz = dz / len
      const bottom = Math.min(a.y, b.y) + bottomOffset + lower
      const top = Math.max(a.y, b.y) + topOffset + upper
      const forward = (p: Point) => (p[0] - a.x) * ux + (p[2] - a.z) * uz
      const lateral = (p: Point) => (p[2] - a.z) * ux - (p[0] - a.x) * uz
      const sides: Plane[] = [
        p => forward(p) + seam, p => len + seam - forward(p),
        p => lateral(p) - left, p => right - lateral(p),
      ]
      const railHeight = (p: Point) => a.y + (b.y - a.y) * forward(p) / len
      const planes: Plane[] = [...sides, p => p[1] - bottom, p => top - p[1]]
      const terrainPlanes: Plane[] = [...sides, p => p[1] - railHeight(p) + .34 - lower,
        p => roofClearance + .3 + railHeight(p) + upper - p[1]]
      const corners: Point[] = []
      for (const x of [left, right]) {
        for (const z of [-seam, len + seam]) corners.push([a.x + z * ux - x * uz, 0, a.z + z * uz + x * ux])
      }
      sections.push({ ...bounds(corners), bottom, top, planes, terrainPlanes })
    }
  }

  contains(point: Point, margin = 0) {
    return this.inVolume(this.buildingIndex, point, margin)
  }

  containsSurface(point: Point, margin = 0) {
    return this.inVolume(this.surfaceIndex, point, margin)
  }

  intersectsScenery(x: number, z: number, bottom: number, top: number, radius: number) {
    const footprint = { minX: x - radius, maxX: x + radius, minZ: z - radius, maxZ: z + radius }
    const center: Point = [x, bottom, z]
    for (const key of cells(footprint)) {
      for (const section of this.buildingIndex.get(key) ?? []) {
        if (top < section.bottom || bottom > section.top || !overlap(footprint, section)) continue
        if (section.planes.slice(0, 4).every(plane => plane(center) >= -radius)) return true
      }
    }
    return false
  }

  private inVolume(index: Map<string, Section[]>, point: Point, margin: number) {
    const [x, y, z] = point
    const padding = Math.max(0, margin)
    const extent = { minX: x - padding, maxX: x + padding, minZ: z - padding, maxZ: z + padding }
    return [...cells(extent)].some(key => index.get(key)?.some(section => x >= section.minX - margin && x <= section.maxX + margin
      && y >= section.bottom - margin && y <= section.top + margin
      && z >= section.minZ - margin && z <= section.maxZ + margin
      && section.planes.every(plane => plane(point) >= -margin)))
  }

  forFootprint(ring: number[]) { return this.forGeometry(ring, this.buildingIndex) }

  forMappedSurface(points: number[], width = 0, stride = 2) {
    // Road ribbons can flare to 1.5 times their half-width at a mitred bend.
    return this.forGeometry(points, this.surfaceIndex, width * .75 + 1, stride)
  }

  cutTerrain(triangle: [Point, Point, Point]) {
    const [a, b, c] = triangle
    const footprint = {
      minX: Math.min(a[0], b[0], c[0]), maxX: Math.max(a[0], b[0], c[0]),
      minZ: Math.min(a[2], b[2], c[2]), maxZ: Math.max(a[2], b[2], c[2]),
    }
    const x = Math.floor(footprint.minX / clearanceCell), z = Math.floor(footprint.minZ / clearanceCell)
    let sections: Iterable<Section> | undefined
    if (x === Math.floor(footprint.maxX / clearanceCell) && z === Math.floor(footprint.maxZ / clearanceCell)) {
      sections = this.buildingIndex.get(x + ':' + z)
    } else {
      const unique = new Set<Section>()
      for (const key of cells(footprint)) {
        for (const section of this.buildingIndex.get(key) ?? []) unique.add(section)
      }
      sections = unique
    }
    if (!sections) return
    const low = Math.min(a[1], b[1], c[1]), high = Math.max(a[1], b[1], c[1])
    let pieces: Point[][] | undefined
    for (const section of sections) {
      if (section.top + .5 < low || section.bottom > high || !overlap(footprint, section)) continue
      pieces = pieces
        ? pieces.flatMap(piece => subtract(piece, section.terrainPlanes) ?? [piece])
        : subtract(triangle, section.terrainPlanes)
      if (pieces?.length === 0) break
    }
    return pieces
  }

  private forGeometry(ring: number[], volumes: Map<string, Section[]>, padding = 0, stride = 2) {
    const points: Point[] = []
    for (let i = 0; i < ring.length; i += stride) points.push([ring[i], 0, ring[i + 1]])
    const extent = bounds(points)
    extent.minX -= padding
    extent.maxX += padding
    extent.minZ -= padding
    extent.maxZ += padding
    const sections = [...new Set([...cells(extent)].flatMap(key => volumes.get(key) ?? []))]
      .filter(section => overlap(extent, section))
    if (!sections.length) return
    // Long roads and large station footprints can span dozens of clearance sections.
    const local = sections.length > 24 ? indexSections(sections) : undefined
    return (triangle: [Point, Point, Point]) => {
      const [a, b, c] = triangle
      const footprint = {
        minX: Math.min(a[0], b[0], c[0]), maxX: Math.max(a[0], b[0], c[0]),
        minZ: Math.min(a[2], b[2], c[2]), maxZ: Math.max(a[2], b[2], c[2]),
      }
      const low = Math.min(a[1], b[1], c[1])
      const high = Math.max(a[1], b[1], c[1])
      let candidates = sections
      if (local) {
        const x = Math.floor(footprint.minX / clearanceCell), z = Math.floor(footprint.minZ / clearanceCell)
        if (x === Math.floor(footprint.maxX / clearanceCell) && z === Math.floor(footprint.maxZ / clearanceCell)) {
          const bucket = local.get(x + ':' + z)
          if (!bucket) return [triangle]
          candidates = bucket
        }
      }
      let pieces: Point[][] = [triangle]
      for (const section of candidates) {
        if (!pieces.length) break
        if (section.top < low || section.bottom > high || !overlap(footprint, section)) continue
        pieces = pieces.flatMap(piece => subtract(piece, section.planes) ?? [piece])
      }
      return pieces
    }
  }
}
