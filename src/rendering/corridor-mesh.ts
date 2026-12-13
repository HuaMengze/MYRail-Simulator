import { RoadTraffic } from './road-traffic'
import { roadFinish } from './road-finish'
import type { LandscapeMaterials } from './landscape-materials'
import { pitchedRoof, residentialDetails } from './residential-details'
import { bandarHall, bandarLink } from './bandar-interchange'
import { bangsarLanding, bangsarLink, bangsarRoof, bangsarStation } from './bangsar'
import { midValley, midValleyStation, mallLink, concourseHeight } from './mid-valley'
import { CityFacades } from './city-facades'
import * as T from 'three'
import { tagWetSurface } from './atmosphere'
import { insideRing } from './corridor'
import { exposedWalkway, sharedPodiumHeight } from './footprint-clearance'
import { terminalEntrance, terminalFacade, terminalTransferOpening } from './putrajaya-terminal'
import type { StationClearance } from './station-clearance'
import type { Area, Building, BuildingStyle, Path, Region } from './corridor'

import { offsetPoint, roadApproachLift, roadEndKey, roadOffsets, smoothRoadGrade } from './road-surface'
import type { Offset, Point } from './road-surface'
import { applyBridgeApproach, measureCrossing, type Crossing, type Height } from './bridge-approach'
type Label = (text: string, x: number, y: number, z: number, facing: number, width: number) => void

class MeshBatch {
  readonly roadRanges:number[]=[]
  private points = new Float32Array(4096)
  private colors = new Float32Array(4096)
  private length = 0
  get vertexCount() { return this.length / 3 }
  clip?: (triangle: [Point, Point, Point]) => Point[][]

  triangle(a: Point, b: Point, c: Point, color: T.Color) {
    if (!this.clip) {
      this.write(a, b, c, color)
      return
    }
    for (const polygon of this.clip([a, b, c])) {
      for (let i = 1; i + 1 < polygon.length; i++) this.write(polygon[0], polygon[i], polygon[i + 1], color)
    }
  }

  private write(a: Point, b: Point, c: Point, color: T.Color) {
    const offset = this.length
    if (offset + 9 > this.points.length) {
      const capacity = this.points.length * 2
      const points = new Float32Array(capacity), colors = new Float32Array(capacity)
      points.set(this.points)
      colors.set(this.colors)
      this.points = points
      this.colors = colors
    }
    const points = this.points
    points[offset] = a[0]
    points[offset + 1] = a[1]
    points[offset + 2] = a[2]
    points[offset + 3] = b[0]
    points[offset + 4] = b[1]
    points[offset + 5] = b[2]
    points[offset + 6] = c[0]
    points[offset + 7] = c[1]
    points[offset + 8] = c[2]
    for (let i = offset; i < offset + 9; i += 3) {
      this.colors[i] = color.r
      this.colors[i + 1] = color.g
      this.colors[i + 2] = color.b
    }
    this.length += 9
  }

  quad(a: Point, b: Point, c: Point, d: Point, color: T.Color) {
    this.triangle(a, b, c, color)
    this.triangle(a, c, d, color)
  }

  plane(outline: number[], holes: number[][], height: (x: number, z: number) => number, color: T.Color) {
    const vectors = (ring: number[]) => {
      const result: T.Vector2[] = []
      for (let i = 0; i < ring.length; i += 2) result.push(new T.Vector2(ring[i], ring[i + 1]))
      return result
    }
    const outer = vectors(outline)
    const inner = holes.map(vectors)
    const vertices = [...outer, ...inner.flat()].map(({ x, y }): Point => [x, height(x, y), y])
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(outer, inner)) this.triangle(vertices[a], vertices[c], vertices[b], color)
  }

  add(group: T.Group, roughness = 0.88, city?: CityFacades, night = { value: 0 }) {
    if (!this.length) return
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.BufferAttribute(this.points.slice(0, this.length), 3))
    geometry.setAttribute('color', new T.BufferAttribute(this.colors.slice(0, this.length), 3))
    geometry.computeVertexNormals()
    const material = new T.MeshStandardMaterial({ vertexColors: true, roughness, side: T.DoubleSide })
    city?.apply(geometry, material, night)
    group.add(new T.Mesh(geometry, material))
    return material
  }
}

const residentialPaint = ['#e1cfaa','#b2b8ad','#d4b9a1','#c0cdc6','#e5e0d0','#d4cbb2','#afbec0']
const wallColors: Record<BuildingStyle, string> = {
  sentral: '#b1ab9c', mall: '#7b8d93', tbs: '#c8c1ae', station: '#9b9f91', metro: '#a2aeb1', 'mrt-terminal': '#b1b5b2',
  bus: '#b8b6a8', parking: '#9d9686', depot: '#a0aaa2', t1: '#bac2bc', tower: '#b6b5ac',
  towerGlass: '#34605b', pier: '#b1bcb7', hotel: '#c7b89d', platform: '#8f9b98',
  gateway: '#b5beb9', t2: '#b4c0c3', roof: '#a7aeac', housing: '#a49279', urban: '#8d999e',
}
const accentColors: Partial<Record<BuildingStyle, string>> = {
  sentral: '#a35f48', tbs: '#2d807b', station: '#28756d', metro: '#497d95', bus: '#2a7773',
  depot: '#527064', t1: '#63848a', gateway: '#476d7e', t2: '#3e778a', pier: '#547986', hotel: '#836f59', platform: '#2c716e',
}
const asphalt = new T.Color('#484b50')
const softAsphalt = new T.Color('#575753')
const concrete = new T.Color('#91938c')
const paint = new T.Color('#d8d4ba')
const water = new T.Color('#396c68')
const glazings = ['#3d5865', '#476470', '#546d74', '#334e5c'].map(value => new T.Color(value))
const divider = new T.Color('#c8c4b2')
const taxiPaint = new T.Color('#d5ad47')
const railColor = new T.Color('#a2a49b')
const ballastColor = new T.Color('#5b594e')
const serviceDoor = new T.Color('#536466')
const steel = new T.Color('#889398')
const openShelter = new Set<BuildingStyle>(['platform', 'roof'])
const sentralFoundationDepth = 16
const sentralFoundationEnd = 3500
// Canonical ERL chainage around both airport terminals, in either travel direction.
const airportFoundationStart = 55000
const airportFoundationDepth = 8
// The coarse outer terrain can be over 5 m below its analytic height near KL Sentral.
const roadPierEmbed = 8
// The city data contains this housing outline twice, including a taller parking volume on the same polygon.
const duplicateSentralHousing = 1324054859

function boxBetween(batch: MeshBatch, a: Point, b: Point, width: number, depth: number, offset: number, color: T.Color) {
  const dx = b[0] - a[0], dz = b[2] - a[2], length = Math.hypot(dx, dz)
  if (length < 0.005) return
  const nx = -dz / length, nz = dx / length
  ribbonBetween(batch, a, b, [nx, nz], [nx, nz], width, depth, offset, color)
}

function ribbonBetween(batch: MeshBatch, a: Point, b: Point, na: Offset, nb: Offset, width: number, depth: number, offset: number, color: T.Color) {
  const left = offset - width / 2, right = offset + width / 2
  const a0 = offsetPoint(a, na, left), a1 = offsetPoint(a, na, right)
  const b0 = offsetPoint(b, nb, left), b1 = offsetPoint(b, nb, right)
  batch.quad(a0, b0, b1, a1, color)
  if (depth <= 0) return
  batch.quad(a0, rising(a0, -depth), rising(b0, -depth), b0, color)
  batch.quad(a1, b1, rising(b1, -depth), rising(a1, -depth), color)
}

function rising(p: Point, offset: number): Point { return [p[0], p[1] + offset, p[2]] }

function pierBlocksRoad(region:Region, current:Path, [x,,z]:Point) {
  for(const road of region.nearbyPaths ?? region.paths){
    const [,kind,layer,width,,v]=road
    if(road===current || layer<0 || layer>=current[2] || (kind!=='road' && kind!=='street')) continue
    const margin=width*.5+1.35
    for(let i=3;i<v.length;i+=3){
      const dx=v[i]-v[i-3],dz=v[i+1]-v[i-2],px=x-v[i-3],pz=z-v[i-2]
      const t=T.MathUtils.clamp((dx*px+dz*pz)/(dx*dx+dz*dz||1),0,1)
      if((px-t*dx)**2+(pz-t*dz)**2<margin**2)return true
    }
  }
  return false
}

function makeRoadPier(batch: MeshBatch, [x, deck, z]: Point, ground: number) {
  const head = deck - .4
  const foot = ground - roadPierEmbed
  const corners: Point[] = [
    [x - .9, head, z - .775], [x - .9, head, z + .775],
    [x + .9, head, z + .775], [x + .9, head, z - .775],
  ]
  for (const [i, a] of corners.entries()) {
    const b = corners[(i + 1) % corners.length]
    batch.quad(a, b, [b[0], foot, b[2]], [a[0], foot, a[2]], concrete)
  }
}

function between(a: Point, b: Point, t: number): Point {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

function patternedRoof(batch: MeshBatch, ring: number[], level: number, tile: number, height: number, color: T.Color, curved = false) {
  const axes: { dx: number; dz: number; span: number }[] = []
  for (let i = 0; i < ring.length; i += 2) {
    const j = (i + 2) % ring.length
    const dx = ring[j] - ring[i], dz = ring[j + 1] - ring[i + 1]
    axes.push({ dx, dz, span: Math.hypot(dx, dz) })
  }
  const edge = axes.reduce((a, b) => a.span >= b.span ? a : b)
  const ux = edge.dx / edge.span, uz = edge.dz / edge.span
  const px = -uz, pz = ux
  const transform = (x: number, z: number) => [x * ux + z * uz, x * px + z * pz]
  const local = []
  for (let i = 0; i < ring.length; i += 2) local.push(transform(ring[i], ring[i + 1]))
  const startX = Math.min(...local.map(p => p[0])), endX = Math.max(...local.map(p => p[0]))
  const startZ = Math.min(...local.map(p => p[1])), endZ = Math.max(...local.map(p => p[1]))
  const world = (x: number, z: number) => [x * ux + z * px, x * uz + z * pz]
  for (let a = startX + 0.35; a + tile < endX; a += tile) {
    for (let b = startZ + 0.35; b + tile < endZ; b += tile) {
      const n = tile * 0.49
      const ox = a + n, oz = b + n
      if (![[-n, -n], [-n, n], [n, -n], [n, n], [0, 0]].every(([u, v]) => {
        const [x, z] = world(ox + u, oz + v)
        return insideRing(x, z, ring)
      })) continue
      const roof = (u: number, v: number): Point => {
        const [x, z] = world(ox + u * n * 0.98, oz + v * n * 0.98)
        const h = curved ? height * (0.24 + 0.76 * (1 - u * u)) : height * (0.12 + 0.8 * u * u * v * v + 0.18 * (1 - Math.abs(u * v)))
        return [x, level + h, z]
      }
      for (let u = -1; u < 1; u += 0.5) for (let v = -1; v < 1; v += 0.5) {
        batch.quad(roof(u, v), roof(u + 0.5, v), roof(u + 0.5, v + 0.5), roof(u, v + 0.5),
          u === -0.5 && v === 0 ? glazings[2] : color)
      }
    }
  }
}

function buildingLevel(row: Building, height: Height): readonly [number, number] {
  const [reference, , style, , storeys, minHeight, x, z] = row
  const ground = height(reference, x, z)
  const base = (minHeight ? Math.max(ground.ground + minHeight, ground.covered ? ground.rail + 8 : -Infinity) : ground.ground) - 0.28
  // The mapped volume represents the lower concourse. The platform hall follows the tracks.
  const roof = style === 'mrt-terminal' ? Math.min(ground.ground + storeys, ground.rail - 1) : ground.ground + storeys
  return [base, Math.max(base + 0.45, roof)]
}

function makeBuilding(batch: MeshBatch, city: CityFacades, row: Building, neighbors: readonly Building[], height: Height, label: Label,
  track: (s: number) => { x: number; z: number }, erlScenery: boolean) {
  const [reference, id, style, name, , minHeight, x, z, outline, holes] = row
  if (erlScenery && bandarHall(batch, id, height, label)) return
  if (erlScenery && id === bangsarRoof) return bangsarStation(batch, height, label)
  if (erlScenery && id === midValleyStation) return midValley(batch, row, height, label)
  const [base, top] = buildingLevel(row, height)
  const color = new T.Color(style==='housing' ? residentialPaint[id%residentialPaint.length] : wallColors[style]).multiplyScalar(0.85 + (id % 21) / 100)
  const roof = color.clone().lerp(new T.Color('#728083'), 0.36)
  const accent = accentColors[style] ? new T.Color(accentColors[style]!) : null
  const nearest = track(reference)
  const cityBlock = style === 'housing' || style === 'urban'
  const glass = !cityBlock && !['roof', 'platform', 'depot', 'parking', 'tower', 'towerGlass'].includes(style)
  const shelter = openShelter.has(style)
  const downtown = erlScenery && reference < sentralFoundationEnd
  const airport = erlScenery && reference >= airportFoundationStart
  // The visible terrain is triangulated. Leave room below the analytical
  // grade for slopes and coarse outer terrain around KL Sentral and KLIA.
  const embed = downtown ? sentralFoundationDepth : airport ? airportFoundationDepth : .35
  const grounded = !shelter && (!minHeight || (downtown && style === 'sentral'))
  const edgeBase = top - 0.38
  let labelEdge: { x: number; z: number; face: number; width: number; score: number } | undefined
  for (const ring of [outline, ...holes]) {
    const levels = grounded ? new Float64Array(ring.length / 2).fill(NaN) : undefined
    const foundation = (i: number) => {
      if (!levels) return shelter ? edgeBase : base
      const index = i / 2
      if (Number.isNaN(levels[index])) levels[index] = Math.min(base, height(reference, ring[i], ring[i + 1]).ground - embed)
      return levels[index]
    }
    for (let i = 0; i < ring.length; i += 2) {
      const j = (i + 2) % ring.length
      const ax = ring[i], az = ring[i + 1], bx = ring[j], bz = ring[j + 1]
      const dx = bx - ax, dz = bz - az, length = Math.hypot(dx, dz)
      if (length < 0.3) continue
      const shared = style === 'mall' && ring === outline
        ? sharedPodiumHeight(ax, az, bx, bz, neighbors, peer => buildingLevel(peer, height)) : -Infinity
      if (shared >= top) continue
      const midX = (ax + bx) / 2, midZ = (az + bz) / 2
      const edgeShade = color.clone().multiplyScalar(0.9 + ((i + id) % 9) / 48)
      const portal = style === 'mrt-terminal' && ring === outline ? terminalTransferOpening(ax, az, dx, dz, length) : undefined
      const y0 = Math.max(shared, foundation(i)), y1 = Math.max(shared, foundation(j))
      if (portal && portal.floor < top) {
        const point = (t: number, py: number): Point => [ax + dx * t, py, az + dz * t]
        const baseAt = (t: number) => T.MathUtils.lerp(y0, y1, t)
        const wall = (a: number, b: number, footA: number, footB: number, head: number) => {
          batch.quad(point(a, footA), point(b, footB), point(b, head), point(a, head), edgeShade)
        }
        const { left, right, floor, head } = portal
        wall(0, left, y0, baseAt(left), top)
        wall(right, 1, baseAt(right), y1, top)
        if (floor > Math.max(baseAt(left), baseAt(right))) wall(left, right, baseAt(left), baseAt(right), floor)
        if (head < top) wall(left, right, head, head, top)
      } else {
        const first = batch.vertexCount
        batch.quad([ax, y0, az], [bx, y1, bz], [bx, top, bz], [ax, top, az], edgeShade)
        if (cityBlock) city.record(first, batch.vertexCount, ax, az, dx, dz, base, top, id, style === 'housing')
      }
      // Reserve full fittings for the sample neighbourhood and close, track-facing walls.
      const sampleArea = erlScenery && reference>8950 && reference<9400
      const facesLine = (midX-x)*(nearest.x-midX)+(midZ-z)*(nearest.z-midZ)>0
      if (style==='housing' && ring===outline && grounded && (sampleArea || facesLine)
        && Math.hypot(midX-nearest.x,midZ-nearest.z)<(sampleArea ? 170 : 55)) {
        residentialDetails(batch,id,outline,ax,az,bx,bz,base,top)
      }
      const roofSupport = downtown && style === 'roof'
      if ((style === 'platform' || roofSupport) && ring === outline && length > (roofSupport ? 2.4 : 5)) {
        for (let distance = roofSupport ? Math.min(2.5, length / 2) : 2.5;
          distance < length - (roofSupport ? 1.1 : 1.3); distance += 8.4) {
          const fraction = distance / length
          const px = (ax + dx * fraction) * 0.97 + x * 0.03, pz = (az + dz * fraction) * 0.97 + z * 0.03
          const grade = height(reference, px, pz)
          if (grade.gap < 8 || grade.ground > edgeBase) continue
          const depth = top - grade.ground + (downtown ? sentralFoundationDepth : 0)
          boxBetween(batch, [px - 0.13, top, pz], [px + 0.13, top, pz], 0.26, depth, 0, steel)
          boxBetween(batch, [px, top, pz - 0.13], [px, top, pz + 0.13], 0.26, depth, 0, steel)
        }
      }
      if (style === 'roof' || style === 'tower' || style === 'towerGlass' || length < 2.65) continue
      const bandStep = ['t1', 't2', 'gateway', 'tbs', 'sentral'].includes(style) ? 4.6 : 3.5
      const panels = Math.min(accent ? 36 : 16, Math.max(1, Math.floor(length / (accent ? 4 : 5.8))))
      const floors = Math.min(13, Math.max(0, Math.floor((top - base - 0.7) / bandStep)))
      const band = (from: number, to: number, y: number, h: number, shade: T.Color, relief = .026) => {
        if (y < shared) return
        const nx = -dz / length * relief, nz = dx / length * relief
        const panel = (offset: number, v: number, direction: number): Point => [ax + dx * offset + nx * direction, v, az + dz * offset + nz * direction]
        for (const side of [-1, 1]) batch.quad(panel(from, y, side), panel(to, y, side), panel(to, y + h, side), panel(from, y + h, side), shade)
      }
      if (style === 'mrt-terminal' && ring === outline) {
        const outside = Math.sign((midX - x) * -dz + (midZ - z) * dx) || 1
        for (const [from, to] of portal ? [[0, portal.left], [portal.right, 1]] : [[0, 1]]) {
          const span = to - from
          terminalFacade((...vertices) => batch.quad(...vertices), {
            ax: ax + from * dx, az: az + from * dz, dx: span * dx, dz: span * dz, length: span * length, outside, base, top,
          })
        }
      }
      const detailed = ring === outline && length > 6 && (accent || style === 'parking') && height(reference, midX, midZ).gap < 150
      if ((glass || style === 'parking') && style !== 'mrt-terminal') for (let floor = 0; floor < floors; floor++) {
        const y = base + 1.03 + floor * bandStep
        if (detailed) {
          band(.002, .998, y - .2, .18, concrete, .065)
          band(.002, .998, y - .07, .065, steel, .078)
          for (let j = 1; j < panels; j++) {
            const t = j / panels
            band(t - .09 / length, t + .09 / length, y, accent ? 2.35 : 1.35, steel, .054)
          }
        }
        for (let bay = 0; bay < panels; bay++) {
          const inset = style === 'parking' ? 0.07 : accent ? 0.1 : 0.18
          band((bay + inset) / panels, (bay + 1 - inset) / panels, y,
            accent ? 2.35 : style === 'parking' ? 1.35 : 1.45, glazings[(id + floor + bay) % glazings.length])
        }
      }
      if (style === 'depot' && length > 12 && length < 75) {
        const bays = Math.max(1, Math.floor(length / 8.2))
        for (let bay = 0; bay < bays; bay++) {
          const left = (bay + 0.12) / bays, right = (bay + 0.88) / bays
          band(left, right, base + 0.32, Math.min(4.8, top - base - 1), serviceDoor)
          for (let row = 1; row <= 4; row++) band(left + 0.012, right - 0.012, base + 0.32 + row * 0.91, 0.045, steel)
        }
      }
      if (style === 'bus' || style === 'tbs' || style === 'pier') {
        for (let bay = 0; bay < panels; bay++) {
          band((bay + 0.36) / panels, (bay + 0.64) / panels, base + 0.24, Math.min(2.7, top - base - 0.7), glazings[0])
        }
      }
      if (accent) band(0.025, 0.975, top - (shelter ? 0.34 : 1.05), shelter ? 0.32 : 0.52, accent)
      if (name && ring === outline && length > 8 && shared < top - 4) {
        const distance = Math.hypot(midX - nearest.x, midZ - nearest.z)
        const score = distance - Math.min(48, length) * 0.85
        if (!labelEdge || score < labelEdge.score) {
          const sign = (nearest.x - midX) * -dz + (nearest.z - midZ) * dx < 0 ? -1 : 1
          const nx = -dz / length * sign, nz = dx / length * sign
          labelEdge = { x: midX + nx * 0.10, z: midZ + nz * 0.10, face: Math.atan2(nx, nz), width: Math.min(length * 0.9, Math.max(10, name.length * (accent ? 0.58 : 0.42))), score }
        }
      }
    }
  }
  batch.plane(outline, holes, () => top, roof)
  if (style==='housing' && top-base<14 && !holes.length && grounded) pitchedRoof(batch,outline,top,id)
  if (style === 't1') patternedRoof(batch, outline, top, 38.4, 5.2, new T.Color('#c4c9bf'))
  if (style === 'sentral') patternedRoof(batch, outline, top, 31, 2.8, new T.Color('#9b9690'), true)
  if (style === 'tbs') patternedRoof(batch, outline, top, 34, 3.5, new T.Color('#d1d5cc'), true)
  if (style === 't2' || style === 'metro') patternedRoof(batch, outline, top, style === 't2' ? 39 : 13, style === 't2' ? 2.7 : 1.25, new T.Color('#b7c2c2'), true)
  if (style === 'mrt-terminal') {
    const entrance = terminalEntrance((...vertices) => batch.quad(...vertices), outline, { x, z })
    if (entrance) label('MRT Putrajaya Sentral · PY41', entrance.x, entrance.y, entrance.z, entrance.facing, 7.8)
    return
  }
  if (labelEdge) {
    const width = style === 'platform' ? Math.min(11, labelEdge.width) : labelEdge.width
    const elevation = style === 'platform' ? top - 0.2 : Math.max(base + 1.7, top - (accent ? 3.3 : 2))
    label(name, labelEdge.x, elevation, labelEdge.z, labelEdge.face, width)
  }
}

function makeArea(batch: MeshBatch, waterBatch: MeshBatch, area: Area, height: Height) {
  const [reference, style, x, z, ring] = area
  if (style === 'field' || style === 'forest') return
  const center = height(reference, x, z)
  const color = style === 'lake' ? water : style === 'apron' ? concrete : asphalt
  const mesh = style === 'lake' ? waterBatch : batch
  mesh.plane(ring, [], (px, pz) => {
    const h = height(reference, px, pz)
    return style === 'lake' ? center.ground + 0.12 : h.ground + 0.075
  }, color)
}

function makePath(batch: MeshBatch, waterBatch: MeshBatch, row: Path, height: Height, region: Region, clearance: Map<Path, Crossing>, buildingLevels: (row: Building) => readonly [number, number], cars?:RoadTraffic) {
  const [, style, layer, width, lanes, source] = row
  const linkKind = bangsarLink(row)
  const vertices = linkKind === 'stairs' ? [-836,775,1157,...source.slice(3)]
    : linkKind === 'hotel' ? [...source,-731.3,703.5,1040] : source
  const street = style === 'road' || style === 'street'
  const startKey = street ? roadEndKey(vertices, false) : ''
  const endKey = street ? roadEndKey(vertices, true) : ''
  const startBridges = region.roadBridges.get(startKey), endBridges = region.roadBridges.get(endKey)
  const gradePath = street || style === 'rail'
  const sampleStep = gradePath && layer === 0 && !startBridges && !endBridges ? 7 : startBridges || endBridges ? 10 : 21
  const points: number[] = vertices.slice(0, 3)
  for (let i = 3; i < vertices.length; i += 3) {
    const dx = vertices[i] - vertices[i - 3], dz = vertices[i + 1] - vertices[i - 2]
    const ds = vertices[i + 2] - vertices[i - 1]
    const steps = Math.ceil(Math.hypot(dx, dz) / sampleStep)
    for (let step = 1; step <= steps; step++) {
      const fraction = step / steps
      points.push(vertices[i - 3] + dx * fraction, vertices[i - 2] + dz * fraction, vertices[i - 1] + ds * fraction)
    }
  }
  const railway = style === 'rail' || style === 'metro'
  const walk = style === 'walk'
  const landing = mallLink(row) ? concourseHeight(height) : undefined
  const air = style === 'runway' || style === 'taxi'
  let paintedMetres = 0
  let lastPier = -38
  const elevated = Math.max(layer, walk ? 1 : 0)
  const bridgeFloor = elevated > 0 ? measureCrossing(row, height, clearance).floor : -Infinity
  const linkFloor = linkKind && Number.isFinite(bridgeFloor) ? bridgeFloor : undefined
  if (linkKind && linkFloor !== undefined) bangsarLanding(batch,linkKind,linkFloor,height)
  const deck: Point[] = []
  const ground: number[] = []
  const offsetsAlong = [0]
  const omit: boolean[] = []
  for (let i = 0; i < points.length; i += 3) {
    const x = points[i], z = points[i + 1], h = height(points[i + 2], x, z)
    // The separate ERL main-track mesh owns the running envelope.
    const underpass = style === 'rail' && layer === 0 && h.rail - h.ground > 6 && (h.crossing ?? 0) > .9
    omit.push(railway && !underpass && h.gap < 7 && (layer === 0 || (layer < 0 && h.covered)))
    const surface = elevated > 0 ? Math.max((h.approach ?? h.ground) + 4.6 * elevated + 0.24, bridgeFloor)
      : h.ground + (style === 'river' ? 0.11 : 0.24) + Math.min(layer, 0) * 2.6
    deck.push([x, linkFloor ?? landing ?? (underpass ? surface + .12 : surface), z])
    ground.push(h.ground)
    if (i) offsetsAlong.push(offsetsAlong.at(-1)! + Math.hypot(x - points[i - 3], z - points[i - 2]))
  }
  const roadLength = offsetsAlong.at(-1)!
  const paintStart = region.roadJunctions.has(startKey) ? Math.min(width * 0.7, 9) : 0
  const paintEnd = roadLength - (region.roadJunctions.has(endKey) ? Math.min(width * 0.7, 9) : 0)
  if ((startBridges || endBridges) && layer >= 0) {
    const liftAt = (index: number, peers?: readonly Path[]) => {
      const current = deck[index][1]
      return (peers ?? []).reduce((target, peer) => Math.max(target, ground[index] + 4.6 * peer[2] + 0.24,
        measureCrossing(peer, height, clearance).floor), current) - current
    }
    const startLift = liftAt(0, startBridges), endLift = liftAt(deck.length - 1, endBridges)
    for (let i = 0; i < deck.length; i++) deck[i] = rising(deck[i], roadApproachLift(offsetsAlong[i], roadLength, startLift, endLift))
  }
  const offsets = roadOffsets(deck, width / 2)
  if (gradePath && layer === 0) {
    // A level cross-section through a hillside needs fill on its downhill
    // shoulder. Blend back to the shared centre height at junctions.
    for (let j = 1; j < deck.length - 1; j++) {
      const limit = Math.min(.88, .1 * offsetsAlong[j], .1 * (roadLength - offsetsAlong[j]))
      let fill = 0
      for (const side of [-1, 1]) {
        const [x, , z] = offsetPoint(deck[j], offsets[j], side * width / 2)
        const edge = height(points[j * 3 + 2], x, z)
        fill = Math.max(fill, edge.ground + .21 - deck[j][1])
      }
      deck[j] = rising(deck[j], Math.min(limit, fill))
    }
  }
  if (gradePath && layer >= 0) smoothRoadGrade(deck, offsetsAlong)
  const link = region.rampLinks?.get(row)
  if (link) applyBridgeApproach(link, row, deck, offsetsAlong, height, clearance)
  cars?.add(row,deck,offsets,roadLength,height,points)
  for (let i = 1; i < deck.length; i++) {
    if (omit[i - 1] || omit[i]) continue
    const a = deck[i - 1], b = deck[i], na = offsets[i - 1], nb = offsets[i]
    const length = Math.hypot(b[0] - a[0], b[2] - a[2])
    if (length < 0.07) continue
    const strip = (target: MeshBatch, stripWidth: number, depth: number, lateral: number, color: T.Color, above = 0, from = 0, to = 1) => {
      const normalAt = (t: number): Offset => [na[0] + (nb[0] - na[0]) * t, na[1] + (nb[1] - na[1]) * t]
      ribbonBetween(target, rising(between(a, b, from), above), rising(between(a, b, to), above), normalAt(from), normalAt(to), stripWidth, depth, lateral, color)
    }
    if (style === 'river') {
      strip(waterBatch, width, 0, 0, water)
      continue
    }
    if (style === 'footway') {
      strip(batch, width, .08, 0, concrete)
      continue
    }
    if (walk) {
      for (const [from, to] of exposedWalkway(a, b, region.nearbyBuildings, buildingLevels, width / 2 + .35)) {
        if ((from > 0 || to < 1) && (to - from) * length < .8) continue
        strip(batch, width, linkKind ? .42 : .115, 0, concrete, 0, from, to)
        if (linkKind) {
          const bays = Math.ceil(length / 3)
          for (let j = 0; j < bays; j++) {
            const t = j / bays
            if (t < from || t + .12/length > to) continue
            for (const side of [-1,1]) strip(batch,.16,2.67,side*(width/2-.04),steel,2.66,t,t+.12/length)
          }
          if (i%2 === 0 && from === 0 && to === 1) {
            const p = between(a,b,.5)
            const base = height(points[i*3+2],p[0],p[2])
            if (Math.min(base.gap,base.opposing?.gap ?? Infinity)>12) makeRoadPier(batch,p,base.ground)
          }
        }
        strip(batch, width + .33, .23, 0, concrete, 2.85, from, to)
        for (const side of [-1, 1]) {
          strip(batch, .075, 1.95, side * (width / 2 - .04), glazings[2], 2.48, from, to)
          strip(batch, .18, .7, side * (width / 2 - .04), concrete, .68, from, to)
        }
      }
      continue
    }
    const surfaceColor = railway ? ballastColor : style === 'street' ? softAsphalt : asphalt
    const decked = elevated > 0 || (gradePath && Math.max(a[1] - ground[i - 1], b[1] - ground[i]) > 1.15)
    if (decked) strip(batch, width, 0.61, 0, concrete, -0.005)
    const first=batch.vertexCount
    strip(batch, decked ? width - 0.10 : width, gradePath && !decked && layer >= 0 ? 1.16 : 0, 0, surfaceColor)
    if(street) batch.roadRanges.push(first,batch.vertexCount)
    const visibleStart = Math.max(0, paintStart - offsetsAlong[i - 1])
    const visibleEnd = Math.min(length, paintEnd - offsetsAlong[i - 1])
    if (decked && visibleEnd > visibleStart) for (const side of [-1, 1]) {
      if (street) strip(batch, .16, .14, side * (width / 2 - .045), steel, -.31, visibleStart / length, visibleEnd / length)
      strip(batch, 0.28, 0.63, side * (width / 2 - 0.14), concrete, 0.63, visibleStart / length, visibleEnd / length)
    }
    if (decked && paintedMetres - lastPier >= 39) {
      const p = between(a, b, 0.5)
      const base = height((points[i * 3 - 1] + points[i * 3 + 2]) / 2, p[0], p[2])
      if ((base.crossing ?? 0) < .98 && Math.min(base.gap, base.opposing?.gap ?? Infinity) > 9 && p[1] - base.ground > 2.4 && !pierBlocksRoad(region,row,p)) {
        // Embed below the mapped grade so valleys in the triangulated ground do not expose a gap.
        makeRoadPier(batch, p, base.ground)
        lastPier = paintedMetres
      }
    }
    if (railway) for (const side of [-1, 1]) strip(batch, 0.07, 0.12, side * 0.76, railColor, 0.18)
    if ((street || air) && visibleEnd > visibleStart) {
      const markingHeight = 0.022
      if (style !== 'taxi' && style !== 'street') for (const side of [-1, 1]) {
        strip(batch, air ? 0.43 : 0.14, 0, side * (width / 2 - 0.38), paint, markingHeight, visibleStart / length, visibleEnd / length)
      }
      if (style === 'taxi') strip(batch, 0.28, 0, 0, taxiPaint, markingHeight)
      for (let lane = 1; lane < Math.max(air ? 2 : 1, lanes); lane++) {
        const offset = air ? 0 : (lane / lanes - 0.5) * width
        const repeat = air ? 50 : 12
        for (let d = -paintedMetres % repeat; d < length; d += repeat) {
          const from = Math.max(visibleStart, d), to = Math.min(visibleEnd, d + (air ? 22 : 4.5))
          if (from < to) strip(batch, air ? 0.56 : 0.12, 0, offset, divider, markingHeight, from / length, to / length)
        }
      }
    }
    paintedMetres += length
  }
}

function placeCoaches(batch: MeshBatch, region: Region, height: Height) {
  const busStations = [8912, 31648, 58767]
  const counts = new Map<number, Point[]>()
  const coachColors = ['#d9e1db', '#469183', '#a65d4e', '#406689'].map(color => new T.Color(color))
  for (const [reference, kind, layer, width, , points] of region.paths) {
    if (kind !== 'street' || layer !== 0 || width < 3.7 || region.roadBridges.has(roadEndKey(points, false)) || region.roadBridges.has(roadEndKey(points, true))) continue
    const terminal = busStations.find(terminal => Math.abs(reference - terminal) < 115)
    if (!terminal) continue
    const placed = counts.get(terminal) ?? []
    counts.set(terminal, placed)
    if (placed.length >= 5) continue
    for (let i = 3; i < points.length; i += 3) {
      const dx = points[i] - points[i - 3], dz = points[i + 1] - points[i - 2]
      const length = Math.hypot(dx, dz)
      if (length < 17 || length > 120) continue
      const x = (points[i] + points[i - 3]) / 2, z = (points[i + 1] + points[i - 2]) / 2
      const cover = height(reference, x, z)
      if (cover.gap < 16 || placed.some(p => Math.hypot(p[0] - x, p[2] - z) < 19)) continue
      const at: Point = [x, cover.ground + 0.26, z]
      placed.push(at)
      const move = (along: number, y: number): Point => [x + dx * along / length, at[1] + y, z + dz * along / length]
      const paint = coachColors[placed.length % coachColors.length]
      boxBetween(batch, move(-5.25, 3.27), move(5.25, 3.27), 2.56, 2.85, 0, paint)
      for (const side of [-1, 1]) {
        boxBetween(batch, move(-4.9, 2.95), move(4.9, 2.95), 0.065, 1.08, side * 1.3, glazings[0])
        for (const axle of [-3.36, 3.31]) boxBetween(batch, move(axle - 0.57, 0.85), move(axle + 0.57, 0.85), 0.36, 0.84, side * 1.1, asphalt)
      }
      break
    }
  }
}

function placeAircraft(batch: MeshBatch, region: Region, height: Height) {
  const fuselage = new T.Color('#d9dfdf'), wing = new T.Color('#b8c7ca'), accent = new T.Color('#28878a')
  const parked: [number, number][] = []
  for (const [reference, kind, x, z, ring] of region.areas) {
    if (kind !== 'apron' || reference < 54800 || parked.length >= 4) continue
    if (parked.some(([a, b]) => Math.hypot(a - x, b - z) < 46)) continue
    const y = height(reference, x, z).ground + 0.37
    let heading = 0
    let length = 0
    for (let i = 0; i < ring.length; i += 2) {
      const j = (i + 2) % ring.length
      const dx = ring[j] - ring[i], dz = ring[j + 1] - ring[i + 1]
      if (Math.hypot(dx, dz) > length) { length = Math.hypot(dx, dz); heading = Math.atan2(dx, dz) }
    }
    const axisX = Math.sin(heading), axisZ = Math.cos(heading)
    const plane = (side: number, along: number, above: number): Point => [x + axisZ * side + axisX * along, y + above, z - axisX * side + axisZ * along]
    if (![plane(13.6, 2, 0), plane(-13.6, 2, 0), plane(0, 14.2, 0), plane(0, -14.2, 0), plane(0, 0, 0)].every(p => insideRing(p[0], p[2], ring))) continue
    parked.push([x, z])
    const sections = [[-14.2, 0.28], [-11.9, 1.33], [-8.5, 1.55], [10.2, 1.55], [13.0, 1.12], [14.7, 0.22]]
    for (let j = 1; j < sections.length; j++) {
      const [from, first] = sections[j - 1], [to, next] = sections[j]
      for (let t = 0; t < 8; t++) {
        const a = t * Math.PI / 4, b = (t + 1) * Math.PI / 4
        const ring = (distance: number, radius: number, angle: number) => plane(Math.cos(angle) * radius, distance, 3.32 + Math.sin(angle) * radius)
        batch.quad(ring(from, first, a), ring(from, first, b), ring(to, next, b), ring(to, next, a), j === 5 && t <= 2 ? glazings[0] : fuselage)
      }
    }
    for (const side of [-1, 1]) {
      batch.quad(plane(side, -3.5, 3.5), plane(side * 13.5, 1, 3.95), plane(side * 13.6, 3.6, 3.85), plane(side, 6.8, 3.4), wing)
      batch.triangle(plane(side, 8.8, 4.1), plane(side * 5.2, 13, 4.3), plane(side, 13.5, 4.05), wing)
      boxBetween(batch, plane(side * 4.7, -2.3, 3.6), plane(side * 4.7, 2.1, 3.6), 1.75, 1.6, 0, fuselage)
    }
    batch.quad(plane(0, 8.3, 4.5), plane(0, 12, 9), plane(0, 13.9, 9.05), plane(0, 14, 4.1), accent)
  }
}

export function makeMappedScenery(group: T.Group, region: Region, height: Height, label: Label,
  track: (s: number) => { x: number; z: number }, stationClearance?: StationClearance, erlScenery = false, night = { value: 0 }, plaster?: T.Texture, maps?:LandscapeMaterials) {
  const cars=maps ? new RoadTraffic(stationClearance) : undefined
  const city = new CityFacades(plaster)
  const buildings = new MeshBatch()
  const groundFeatures = new MeshBatch()
  const waterFeatures = new MeshBatch()
  const clearLabel: Label = (text, x, y, z, facing, width) => {
    if (stationClearance) {
      const steps = Math.max(1, Math.ceil(width / 4))
      for (let i = 0; i <= steps; i++) {
        const along = width * (i / steps - .5)
        if (stationClearance.contains([x + Math.cos(facing) * along, y, z - Math.sin(facing) * along], .8)) return
      }
    }
    label(text, x, y, z, facing, width)
  }
  for (const row of region.buildings) {
    if (erlScenery && row[1] === duplicateSentralHousing) continue
    buildings.clip = stationClearance?.forFootprint(row[8])
    makeBuilding(buildings, city, row, region.nearbyBuildings ?? region.buildings, height, clearLabel, track, erlScenery)
  }
  for (const area of region.areas) {
    groundFeatures.clip = waterFeatures.clip = stationClearance?.forMappedSurface(area[4])
    makeArea(groundFeatures, waterFeatures, area, height)
  }
  const clearance = new Map<Path, Crossing>()
  const cachedLevels = new Map<Building, readonly [number, number]>()
  const levels = (row: Building) => {
    let level = cachedLevels.get(row)
    if (!level) { level = buildingLevel(row, height); cachedLevels.set(row, level) }
    return level
  }
  for (const path of region.paths) {
    groundFeatures.clip = waterFeatures.clip = stationClearance?.forMappedSurface(path[5], path[3], 3)
    if (erlScenery && bandarLink(groundFeatures, path, height)) continue
    makePath(groundFeatures, waterFeatures, path, height, region, clearance, levels,cars)
  }
  groundFeatures.clip = undefined
  placeCoaches(groundFeatures, region, height)
  placeAircraft(groundFeatures, region, height)
  if (buildings.add(group, .88, city, night)) group.children.at(-1)!.name = 'Mapped buildings'
  const pavement = groundFeatures.add(group)
  if (pavement) group.children.at(-1)!.name = 'Mapped infrastructure'
  if (pavement && maps) roadFinish((group.children.at(-1) as T.Mesh).geometry,pavement,groundFeatures.roadRanges,maps)
  if (pavement) tagWetSurface(pavement, .38, .29)
  waterFeatures.add(group, 0.26)
  return cars?.attach(group,night)
}
