import * as T from 'three'
import { insideRing } from './corridor'
import type { Area, Building, BuildingStyle, Path, Region } from './corridor'

type Point = readonly [number, number, number]
type Height = (reference: number, x: number, z: number) => { ground: number; rail: number; gap: number; covered: boolean }
type Label = (text: string, x: number, y: number, z: number, facing: number, width: number) => void

class MeshBatch {
  private points: number[] = []
  private colors: number[] = []

  triangle(a: Point, b: Point, c: Point, color: T.Color) {
    this.points.push(...a, ...b, ...c)
    for (let index = 0; index < 3; index++) this.colors.push(color.r, color.g, color.b)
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

  add(group: T.Group, roughness = 0.88) {
    if (!this.points.length) return
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(this.points, 3))
    geometry.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    geometry.computeVertexNormals()
    group.add(new T.Mesh(geometry, new T.MeshStandardMaterial({ vertexColors: true, roughness, side: T.DoubleSide })))
  }
}

const wallColors: Record<BuildingStyle, string> = {
  sentral: '#b1ab9c', mall: '#7b8d93', tbs: '#c8c1ae', station: '#9b9f91', metro: '#a2aeb1',
  bus: '#b8b6a8', parking: '#9d9686', depot: '#a0aaa2', t1: '#bac2bc', tower: '#b6b5ac',
  gateway: '#b5beb9', t2: '#b4c0c3', roof: '#a7aeac', housing: '#a49279', urban: '#8d999e',
}
const accentColors: Partial<Record<BuildingStyle, string>> = {
  sentral: '#a35f48', tbs: '#2d807b', station: '#28756d', metro: '#497d95', bus: '#2a7773',
  depot: '#527064', t1: '#63848a', gateway: '#476d7e', t2: '#3e778a',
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

function boxBetween(batch: MeshBatch, a: Point, b: Point, width: number, depth: number, offset: number, color: T.Color) {
  const dx = b[0] - a[0], dz = b[2] - a[2], length = Math.hypot(dx, dz)
  if (length < 0.005) return
  const nx = -dz / length, nz = dx / length
  const point = (p: Point, metres: number, height: number): Point => [p[0] + metres * nx, p[1] + height, p[2] + metres * nz]
  const l = offset - width / 2, r = offset + width / 2
  const a0 = point(a, l, 0), a1 = point(a, r, 0), b0 = point(b, l, 0), b1 = point(b, r, 0)
  batch.quad(a0, b0, b1, a1, color)
  if (depth <= 0) return
  batch.quad(a0, point(a, l, -depth), point(b, l, -depth), b0, color)
  batch.quad(a1, b1, point(b, r, -depth), point(a, r, -depth), color)
}

function rising(p: Point, offset: number): Point { return [p[0], p[1] + offset, p[2]] }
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

function makeBuilding(batch: MeshBatch, row: Building, height: Height, label: Label, track: (s: number) => { x: number; z: number }) {
  const [reference, id, style, name, storeys, minHeight, x, z, outline, holes] = row
  const ground = height(reference, x, z)
  const base = (minHeight ? Math.max(ground.ground + minHeight, ground.covered ? ground.rail + 8 : -Infinity) : ground.ground) - 0.28
  const top = Math.max(base + 0.45, ground.ground + storeys)
  const color = new T.Color(wallColors[style]).multiplyScalar(0.85 + (id % 21) / 100)
  const roof = color.clone().lerp(new T.Color('#728083'), 0.36)
  const accent = accentColors[style] ? new T.Color(accentColors[style]!) : null
  const nearest = track(reference)
  const glass = !['roof', 'depot', 'parking', 'tower'].includes(style)
  let labelEdge: { x: number; z: number; face: number; width: number; score: number } | undefined
  for (const ring of [outline, ...holes]) {
    for (let i = 0; i < ring.length; i += 2) {
      const j = (i + 2) % ring.length
      const ax = ring[i], az = ring[i + 1], bx = ring[j], bz = ring[j + 1]
      const dx = bx - ax, dz = bz - az, length = Math.hypot(dx, dz)
      if (length < 0.3) continue
      const midX = (ax + bx) / 2, midZ = (az + bz) / 2
      const edgeShade = color.clone().multiplyScalar(0.9 + ((i + id) % 9) / 48)
      batch.quad([ax, base, az], [bx, base, bz], [bx, top, bz], [ax, top, az], edgeShade)
      if (style === 'roof' || style === 'tower' || length < 2.65) continue
      const bandStep = ['t1', 't2', 'gateway', 'tbs', 'sentral'].includes(style) ? 4.6 : 3.5
      const panels = Math.min(accent ? 36 : 16, Math.max(1, Math.floor(length / (accent ? 4 : 5.8))))
      const floors = Math.min(13, Math.max(0, Math.floor((top - base - 0.7) / bandStep)))
      const band = (from: number, to: number, y: number, h: number, shade: T.Color) => {
        const nx = -dz / length * 0.026, nz = dx / length * 0.026
        const panel = (offset: number, v: number, direction: number): Point => [ax + dx * offset + nx * direction, v, az + dz * offset + nz * direction]
        for (const side of [-1, 1]) batch.quad(panel(from, y, side), panel(to, y, side), panel(to, y + h, side), panel(from, y + h, side), shade)
      }
      if (glass || style === 'parking') for (let floor = 0; floor < floors; floor++) {
        const y = base + 1.03 + floor * bandStep
        for (let bay = 0; bay < panels; bay++) {
          const inset = style === 'parking' ? 0.07 : accent ? 0.1 : 0.18
          band((bay + inset) / panels, (bay + 1 - inset) / panels, y,
            accent ? 2.35 : style === 'parking' ? 1.35 : 1.45, glazings[(id + floor + bay) % glazings.length])
        }
      }
      if (accent) band(0.025, 0.975, top - 1.05, 0.52, accent)
      if (name && ring === outline && length > 8) {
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
  if (style === 't1') patternedRoof(batch, outline, top, 38.4, 5.2, new T.Color('#c4c9bf'))
  if (style === 'sentral') patternedRoof(batch, outline, top, 31, 2.8, new T.Color('#9b9690'), true)
  if (style === 'tbs') patternedRoof(batch, outline, top, 34, 3.5, new T.Color('#d1d5cc'), true)
  if (style === 't2' || style === 'metro') patternedRoof(batch, outline, top, style === 't2' ? 39 : 13, style === 't2' ? 2.7 : 1.25, new T.Color('#b7c2c2'), true)
  if (labelEdge) label(name, labelEdge.x, Math.max(base + 1.7, top - (accent ? 3.3 : 2)), labelEdge.z, labelEdge.face, labelEdge.width)
}

function makeArea(batch: MeshBatch, waterBatch: MeshBatch, area: Area, height: Height) {
  const [reference, style, x, z, ring] = area
  if (style === 'field' || style === 'forest') return
  const center = height(reference, x, z)
  const color = style === 'lake' ? water : style === 'apron' ? concrete : asphalt
  const mesh = style === 'lake' ? waterBatch : batch
  mesh.plane(ring, [], (px, pz) => {
    const h = height(reference, px, pz)
    return style === 'lake' ? center.ground + 0.12 : h.ground + 0.26
  }, color)
}

function makePath(batch: MeshBatch, waterBatch: MeshBatch, row: Path, height: Height) {
  const [, style, layer, width, lanes, vertices] = row
  const points: number[] = vertices.slice(0, 3)
  for (let i = 3; i < vertices.length; i += 3) {
    const dx = vertices[i] - vertices[i - 3], dz = vertices[i + 1] - vertices[i - 2]
    const ds = vertices[i + 2] - vertices[i - 1]
    const steps = Math.ceil(Math.hypot(dx, dz) / 21)
    for (let step = 1; step <= steps; step++) {
      const fraction = step / steps
      points.push(vertices[i - 3] + dx * fraction, vertices[i - 2] + dz * fraction, vertices[i - 1] + ds * fraction)
    }
  }
  let previous: Point | undefined
  const street = style === 'road' || style === 'street'
  const railway = style === 'rail' || style === 'metro'
  const walk = style === 'walk'
  const air = style === 'runway' || style === 'taxi'
  let paintedMetres = 0
  let lastPier = -38
  let bridgeFloor = -Infinity
  if (layer > 0 || walk) for (let i = 0; i + 5 < points.length; i += 3) {
    const n = Math.max(1, Math.ceil(Math.hypot(points[i + 3] - points[i], points[i + 4] - points[i + 1]) / 8))
    for (let p = 0; p <= n; p++) {
      const t = p / n
      const h = height(points[i + 2] * (1 - t) + points[i + 5] * t, points[i] * (1 - t) + points[i + 3] * t, points[i + 1] * (1 - t) + points[i + 4] * t)
      if (h.gap < 7 && !h.covered) bridgeFloor = Math.max(bridgeFloor, h.rail + 7.9)
    }
  }
  for (let i = 0; i < points.length; i += 3) {
    const x = points[i], z = points[i + 1], h = height(points[i + 2], x, z)
    // The separate ERL main-track mesh owns the running envelope.
    if (railway && layer === 0 && h.gap < 7) { previous = undefined; continue }
    const elevated = Math.max(layer, walk ? 1 : 0)
    const surface = elevated ? Math.max(h.ground + 4.6 * elevated + 0.2, bridgeFloor)
      : h.ground + (style === 'river' ? 0.11 : 0.24) + Math.min(layer, 0) * 2.6
    const point: Point = [x, surface, z]
    const a = previous
    previous = point
    if (!a) continue
    const b = point
    const length = Math.hypot(b[0] - a[0], b[2] - a[2])
    if (length < 0.07) continue
    if (style === 'river') {
      boxBetween(waterBatch, a, b, width, 0, 0, water)
      continue
    }
    const surfaceColor = elevated || walk ? concrete : railway ? ballastColor : style === 'street' ? softAsphalt : asphalt
    boxBetween(batch, a, b, width, elevated ? 0.58 : 0.08, 0, surfaceColor)
    if (elevated && !walk) for (const side of [-1, 1]) boxBetween(batch, rising(a, 0.48), rising(b, 0.48), 0.27, 0.49, side * (width / 2 - 0.1), concrete)
    if (elevated && paintedMetres - lastPier >= 39 && !walk) {
      const p = between(a, b, 0.5)
      const base = height(points[i + 2], p[0], p[2])
      if (base.gap > 9 && p[1] - base.ground > 2.4) {
        boxBetween(batch, [p[0] - 0.9, p[1] - 0.4, p[2]], [p[0] + 0.9, p[1] - 0.4, p[2]],
          1.55, p[1] - base.ground, 0, concrete)
        lastPier = paintedMetres
      }
    }
    if (walk) {
      boxBetween(batch, rising(a, 2.85), rising(b, 2.85), width + 0.33, 0.23, 0, concrete)
      for (const side of [-1, 1]) {
        boxBetween(batch, rising(a, 2.48), rising(b, 2.48), 0.075, 1.95, side * (width / 2 - 0.04), glazings[2])
        boxBetween(batch, rising(a, 0.68), rising(b, 0.68), 0.18, 0.7, side * (width / 2 - 0.04), concrete)
      }
    }
    if (railway) for (const side of [-1, 1]) boxBetween(batch, rising(a, 0.14), rising(b, 0.14), 0.07, 0.12, side * 0.76, railColor)
    if (street || air) {
      const a0 = rising(a, 0.02), b0 = rising(b, 0.02)
      if (style !== 'taxi' && style !== 'street') for (const side of [-1, 1]) boxBetween(batch, a0, b0, air ? 0.43 : 0.14, 0, side * (width / 2 - 0.38), paint)
      if (style === 'taxi') boxBetween(batch, a0, b0, 0.28, 0, 0, taxiPaint)
      for (let lane = 1; lane < Math.max(air ? 2 : 1, lanes); lane++) {
        const offset = air ? 0 : (lane / lanes - 0.5) * width
        const repeat = air ? 50 : 12
        for (let d = -paintedMetres % repeat; d < length; d += repeat) {
          const from = Math.max(0, d), to = Math.min(length, d + (air ? 22 : 4.5))
          if (from < to) boxBetween(batch, between(a0, b0, from / length), between(a0, b0, to / length), air ? 0.56 : 0.12, 0, offset, divider)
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
    if (kind !== 'street' || layer !== 0 || width < 3.7) continue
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

export function makeMappedScenery(group: T.Group, region: Region, height: Height, label: Label, track: (s: number) => { x: number; z: number }) {
  const buildings = new MeshBatch()
  const groundFeatures = new MeshBatch()
  const waterFeatures = new MeshBatch()
  for (const row of region.buildings) makeBuilding(buildings, row, height, label, track)
  for (const area of region.areas) makeArea(groundFeatures, waterFeatures, area, height)
  for (const path of region.paths) makePath(groundFeatures, waterFeatures, path, height)
  placeCoaches(groundFeatures, region, height)
  placeAircraft(groundFeatures, region, height)
  buildings.add(group)
  groundFeatures.add(group)
  waterFeatures.add(group, 0.26)
}
