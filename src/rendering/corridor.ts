import { bridgeLinks, type RampLink } from './bridge-approach'
import type { RailRoute as Route } from '../routes/model'
import { fetchLocalAsset } from '../local-assets'
import { roadEndKey } from './road-surface'

export type BuildingStyle = 'sentral' | 'mall' | 'tbs' | 'station' | 'metro' | 'mrt-terminal' | 'bus' | 'parking' | 'depot' | 't1' | 'tower' | 'towerGlass' | 'pier' | 'hotel' | 'platform' | 'gateway' | 't2' | 'roof' | 'housing' | 'urban'
export type PathStyle = 'road' | 'street' | 'walk' | 'footway' | 'rail' | 'metro' | 'river' | 'runway' | 'taxi'
export type AreaStyle = 'forest' | 'field' | 'lake' | 'lot' | 'apron'
export type Building = [s: number, id: number, style: BuildingStyle, label: string, height: number, minHeight: number, x: number, z: number, outer: number[], holes: number[][]]
export type Path = [s: number, style: PathStyle, layer: number, width: number, lanes: number, points: number[]]
export type Area = [s: number, style: AreaStyle, x: number, z: number, ring: number[]]
export interface MapGeometry { buildings: Building[]; paths: Path[]; areas: Area[] }
export interface TerrainAsset { x0: number; z0: number; width: number; height: number; step: number; heights: string }
export interface Region extends MapGeometry {
  masks: FootprintMask[]
  nearbyPaths: Path[]
  nearbyBuildings: Building[]
  rampLinks?: ReadonlyMap<Path, RampLink>
  roadBridges: ReadonlyMap<string, readonly Path[]>
  roadJunctions: ReadonlySet<string>
}
interface FootprintMask {
  ring: number[]
  minX: number
  maxX: number
  minZ: number
  maxZ: number
  kind: 'solid' | AreaStyle
}
const referenceStops = [0, 9141.42, 31617.3, 46795.87, 56312.35, 58753.25]
const erlReference = { direction: 'airport', stops: referenceStops }
const coverCellSize = 128

function forRange<T extends [number, ...unknown[]]>(features: T[], start: number, end: number) {
  let low = 0
  let high = features.length
  while (low < high) {
    const middle = (low + high) >>> 1
    if (features[middle][0] < start) low = middle + 1
    else high = middle
  }
  const first = low
  while (low < features.length && features[low][0] < end) low++
  return features.slice(first, low)
}

export function insideRing(x: number, z: number, ring: number[]) {
  let inside = false
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const a = ring[i + 1], b = ring[j + 1]
    if ((a > z) !== (b > z) && x < (ring[j] - ring[i]) * (z - a) / (b - a) + ring[i]) inside = !inside
  }
  return inside
}

function createMask(ring: number[], kind: FootprintMask['kind']): FootprintMask {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  for (let i = 0; i < ring.length; i += 2) {
    minX = Math.min(minX, ring[i])
    maxX = Math.max(maxX, ring[i])
    minZ = Math.min(minZ, ring[i + 1])
    maxZ = Math.max(maxZ, ring[i + 1])
  }
  return { ring, minX, maxX, minZ, maxZ, kind }
}

function indexCover(masks: readonly FootprintMask[]) {
  const cells = new Map<string, FootprintMask[]>()
  // Insert in region order so overlapping land-use polygons keep their precedence.
  for (const mask of masks) {
    for (let x = Math.floor(mask.minX / coverCellSize); x <= Math.floor(mask.maxX / coverCellSize); x++) {
      for (let z = Math.floor(mask.minZ / coverCellSize); z <= Math.floor(mask.maxZ / coverCellSize); z++) {
        const key = x + ':' + z
        const bucket = cells.get(key)
        if (bucket) bucket.push(mask)
        else cells.set(key, [mask])
      }
    }
  }
  return cells
}

class ElevationGrid {
  private samples: DataView

  constructor(private asset: TerrainAsset) {
    const bytes = Uint8Array.from(atob(asset.heights), byte => byte.charCodeAt(0))
    this.samples = new DataView(bytes.buffer)
  }

  height(x: number, z: number) {
    const { x0, z0, width, height, step } = this.asset
    const u = Math.max(0, Math.min(width - 1.0001, (x - x0) / step))
    const v = Math.max(0, Math.min(height - 1.0001, (z - z0) / step))
    const a = Math.floor(u), b = Math.floor(v)
    const ux = u - a, vz = v - b
    const offset = (b * width + a) * 2
    const near = this.samples.getInt16(offset, true) * (1 - ux) + this.samples.getInt16(offset + 2, true) * ux
    const far = this.samples.getInt16(offset + width * 2, true) * (1 - ux) + this.samples.getInt16(offset + width * 2 + 2, true) * ux
    return (near * (1 - vz) + far * vz) / 10
  }
}

export type ScenerySource = Pick<Corridor, 'position' | 'region' | 'railDatum' | 'groundElevation' | 'cover' | 'occupied'>

export class Corridor {
  private grid: ElevationGrid
  private buildings: Building[]
  private paths: Path[]
  private areas: Area[]
  private rampLinks: ReadonlyMap<Path, RampLink>
  private roadBridges = new Map<string, Path[]>()
  private roadJunctions = new Set<string>()
  private masks = new Map<Building | Area, FootprintMask>()
  private coverIndexes = new WeakMap<FootprintMask[], ReturnType<typeof indexCover>>()
  private profiles = new WeakMap<Route, Float32Array>()
  private routeMeters = new WeakMap<Route, { forward: number[]; reverse: number[] }>()
  private reverseStops: number[]

  constructor(terrain: TerrainAsset, geometry: MapGeometry, private readonly chainage = erlReference,
    private readonly renderBuilding?: (row: Building) => boolean) {
    this.grid = new ElevationGrid(terrain)
    this.reverseStops = [...chainage.stops].reverse()
    this.buildings = geometry.buildings
    this.paths = geometry.paths
    this.areas = geometry.areas
    const incidentRoads = new Map<string, number>()
    for (const path of this.paths) {
      const [, style, layer, , , vertices] = path
      if (style !== 'road' && style !== 'street') continue
      const keys = new Set([roadEndKey(vertices, false), roadEndKey(vertices, true)])
      for (const key of keys) {
        const degree = (incidentRoads.get(key) ?? 0) + 1
        incidentRoads.set(key, degree)
        if (degree > 2) this.roadJunctions.add(key)
        if (layer <= 0) continue
        const peers = this.roadBridges.get(key) ?? []
        peers.push(path)
        this.roadBridges.set(key, peers)
      }
    }
    this.rampLinks = bridgeLinks(this.paths, this.roadBridges)
  }

  private remap(value: number, source: number[], target: number[]) {
    let i = 1
    while (i < source.length - 1 && value >= source[i]) i++
    const fraction = (value - source[i - 1]) / (source[i] - source[i - 1])
    return target[i - 1] + (target[i] - target[i - 1]) * fraction
  }

  private stationMeters(route: Route) {
    const cached = this.routeMeters.get(route)
    if (cached) return cached
    const forward = route.stations.map(station => station.position)
    const distances = { forward, reverse: [...forward].reverse() }
    this.routeMeters.set(route, distances)
    return distances
  }

  position(route: Route, reference: number) {
    return route.direction === this.chainage.direction ? reference
      : this.remap(reference, this.chainage.stops, this.stationMeters(route).reverse)
  }

  reference(route: Route, position: number) {
    return route.direction === this.chainage.direction ? position
      : this.remap(position, this.stationMeters(route).forward, this.reverseStops)
  }

  region(route: Route, start: number, end: number): Region {
    const a = this.reference(route, start), b = this.reference(route, end)
    const from = Math.min(a, b), to = Math.max(a, b)
    const localBuildings = forRange(this.buildings, from, to)
    const buildings = this.renderBuilding ? localBuildings.filter(this.renderBuilding) : localBuildings
    const areas = forRange(this.areas, from, to)
    const paths = forRange(this.paths, from, to)
    const maskBuildings = forRange(this.buildings, from - 410, to + 410)
    const maskAreas = forRange(this.areas, from - 720, to + 720)
    const masks = [
      ...maskBuildings.map(building => this.mask(building, building[8], 'solid')),
      ...maskAreas.map(area => this.mask(area, area[4], area[1])),
    ]
    return { buildings, areas, paths, masks, nearbyBuildings: maskBuildings, nearbyPaths: forRange(this.paths, from - 235, to + 235), rampLinks: this.rampLinks, roadBridges: this.roadBridges, roadJunctions: this.roadJunctions }
  }

  private mask(feature: Building | Area, ring: number[], kind: FootprintMask['kind']) {
    const cached = this.masks.get(feature)
    if (cached) return cached
    const result = createMask(ring, kind)
    this.masks.set(feature, result)
    return result
  }

  cover(region: Region, x: number, z: number) {
    let cells = this.coverIndexes.get(region.masks)
    if (!cells) {
      cells = indexCover(region.masks)
      this.coverIndexes.set(region.masks, cells)
    }
    const candidates = cells.get(Math.floor(x / coverCellSize) + ':' + Math.floor(z / coverCellSize))
    if (!candidates) return
    let field: AreaStyle | undefined
    for (const mask of candidates) {
      if (x < mask.minX || x > mask.maxX || z < mask.minZ || z > mask.maxZ || !insideRing(x, z, mask.ring)) continue
      if (mask.kind === 'solid' || mask.kind === 'lake' || mask.kind === 'lot' || mask.kind === 'apron') return mask.kind
      field ??= mask.kind
    }
    return field
  }

  occupied(region: Region, x: number, z: number, radius = 4) {
    const cover = this.cover(region, x, z)
    if (cover === 'solid' || cover === 'lake' || cover === 'lot' || cover === 'apron') return true
    for (const [, , layer, width, , points] of region.nearbyPaths) {
      if (layer < 0) continue
      const margin = width / 2 + radius
      for (let i = 3; i < points.length; i += 3) {
        const a = points[i - 3], b = points[i - 2], c = points[i], d = points[i + 1]
        if (x < Math.min(a, c) - margin || x > Math.max(a, c) + margin || z < Math.min(b, d) - margin || z > Math.max(b, d) + margin) continue
        const dx = c - a, dz = d - b
        const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)))
        if ((x - a - dx * t) ** 2 + (z - b - dz * t) ** 2 < margin * margin) return true
      }
    }
    return false
  }

  groundElevation(x: number, z: number) { return this.grid.height(x, z) - 28 }

  railDatum(route: Route, position: number) {
    const step = 80
    const pad = 960
    let profile = this.profiles.get(route)
    if (!profile) {
      profile = new Float32Array(Math.ceil((route.length + pad * 2) / step) + 1)
      for (let i = 0; i < profile.length; i++) {
        const s = i * step - pad
        let total = 0, weights = 0
        for (let offset = -360; offset <= 360; offset += 90) {
          const { x, z } = route.point(s + offset)
          const weight = 1 - Math.abs(offset) / 450
          total += this.groundElevation(x, z) * weight
          weights += weight
        }
        profile[i] = total / weights
        if (i > 0) profile[i] = Math.max(profile[i - 1] - 2.4, Math.min(profile[i - 1] + 2.4, profile[i]))
      }
      this.profiles.set(route, profile)
    }
    const float = Math.max(0, Math.min(profile.length - 1.0001, (position + pad) / step))
    const low = Math.floor(float), blend = float - low
    // Uniform cubic B-spline. Its derivative blends neighbouring grades, so
    // the 3% bound survives without a pitch jump at every 80 m sample.
    const a = profile[Math.max(0,low-1)], b = profile[low]
    const c = profile[low+1], d = profile[Math.min(profile.length-1,low+2)]
    const u = 1-blend
    return (a*u**3 + b*(4-6*blend**2+3*blend**3) + c*(4-6*u**2+3*u**3) + d*blend**3)/6
  }

}

let loading: Promise<Corridor> | undefined
export function loadCorridor() {
  const get = async (name: string) => {
    const response = await fetchLocalAsset('geography/' + name + '.json')
    if (!response.ok) throw new Error(name + ' data: HTTP ' + response.status)
    return response.json()
  }
  loading ??= Promise.all([get('terrain'), get('corridor')]).then(([terrain, geometry]) => new Corridor(terrain, geometry))
    .catch(error => { loading = undefined; throw error })
  return loading
}
