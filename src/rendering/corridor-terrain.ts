import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import type { RailRoute, TrackStructure } from '../routes/model'
import type { Region, ScenerySource } from './corridor'
import { groundOffset } from './corridor-ground'
import type { corridorFrame } from './corridor-ground'
import type { StationClearance } from './station-clearance'
import type { Point } from './road-surface'

function clearTerrainFaces(coords: number[], colors: number[], indices: number[], clearance: StationClearance) {
  const kept: number[] = []
  const point = (i: number): Point => [coords[i], coords[i + 1], coords[i + 2]]
  for (let index = 0; index < indices.length; index += 3) {
    const ai = indices[index] * 3, bi = indices[index + 1] * 3, ci = indices[index + 2] * 3
    const a = point(ai), b = point(bi), c = point(ci)
    const pieces = clearance.cutTerrain([a, b, c])
    if (!pieces) {
      kept.push(ai / 3, bi / 3, ci / 3)
      continue
    }
    const ux = b[0] - a[0], uz = b[2] - a[2], vx = c[0] - a[0], vz = c[2] - a[2]
    const determinant = ux * vz - uz * vx
    for (const piece of pieces) {
      const first = coords.length / 3
      for (const [x, y, z] of piece) {
        const dx = x - a[0], dz = z - a[2]
        const u = determinant ? (dx * vz - dz * vx) / determinant : 0
        const v = determinant ? (ux * dz - uz * dx) / determinant : 0
        coords.push(x, y, z)
        for (let channel = 0; channel < 3; channel++) {
          colors.push(colors[ai + channel] * (1 - u - v) + colors[bi + channel] * u + colors[ci + channel] * v)
        }
      }
      for (let i = 1; i + 1 < piece.length; i++) kept.push(first, first + i, first + i + 1)
    }
  }
  return kept
}

export function corridorTerrainGeometry(route: RailRoute, corridor: ScenerySource, structures: readonly TrackStructure[],
  frame: (s: number) => ReturnType<typeof corridorFrame>, start: number, end: number, region: Region, clearance?: StationClearance) {
  const coords: number[] = [], colors: number[] = [], indices: number[] = []
  // Long triangles across the verge used to bridge dips in the surveyed road deck.
  const verge = [5,7,9,13,18,24,30,...Array.from({length:40},(_,i)=>38+i*8),380,410,450,520,620,850]
  const offsets = [...verge.map(x=>-x).reverse(),0,...verge]
  for (let s = start, row = 0; s <= end; s += 7, row++) {
    const center = frame(s)
    const covered = structures.some(([a, b, kind]) => kind === 'tunnel' && s >= a && s < b)
    for (const [column, offset] of offsets.entries()) {
      const point = { x: center.x + offset * center.nx, z: center.z + offset * center.nz,
        y: center.y + groundOffset(route, corridor, structures, center, s, offset) }
      coords.push(point.x, point.y, point.z)
      const variation = 0.5 + .19*Math.sin(point.x*.037+Math.cos(point.z*.052))
        + .18*Math.cos(point.z*.017-point.x*.013) + .09*Math.sin(point.x*.19+point.z*.11)
      const cover = corridor.cover(region, point.x, point.z)
      if (cover === 'lake' && Math.abs(offset) > 11) coords[coords.length - 2] -= 0.95
      const color = new Color().setHSL(0.235 + variation * 0.065, 0.38 + variation * 0.18, 0.125 + variation * 0.085)
      if (cover === 'solid' || cover === 'lot' || cover === 'apron') color.setHSL(0.12, 0.08, 0.22 + variation * 0.07)
      if (cover === 'lake') color.setHSL(0.45, 0.22, 0.21 + variation * 0.05)
      if (cover === 'forest') color.multiplyScalar(0.8)
      if (cover === 'field') color.setHSL(0.205 + variation * 0.04, 0.39, 0.19 + variation * 0.075)
      if (Math.abs(offset) < 7) color.setHSL(0.135, 0.19, 0.17 + variation * 0.07)
      if (covered) color.setHSL(0.11, 0.11, 0.13 + variation * 0.03)
      colors.push(color.r, color.g, color.b)
      if (column > 0 && row > 0) {
        const a = row * offsets.length + column
        indices.push(a - offsets.length - 1, a - offsets.length, a - 1, a - offsets.length, a, a - 1)
      }
    }
  }
  const geometry = new BufferGeometry()
  const faces = clearance ? clearTerrainFaces(coords, colors, indices, clearance) : indices
  geometry.setAttribute('position', new Float32BufferAttribute(coords, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return geometry
}
