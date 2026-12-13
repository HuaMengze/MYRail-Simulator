import { boardingHeight, boardingEdge } from '../routes/platform-layout'
import * as T from 'three'
import type { RailSurfaces } from './rail-surfaces'
import { tagWetSurface } from './atmosphere'

type Track = (position: number, lateral: number, height: number) => T.Vector3
type Sign = (position: number, lateral: number, height: number, side: -1 | 1) => void

const canopyLength = 126
const passageHalfWidth = 2.45
const width = 6.34
const spans = 72
const strips = 16
export const salakRoofReference = 46787.1
const sides = [[-1.98, -1], [5.88, 1]] as const
const canopySections = [[-canopyLength / 2, -passageHalfWidth], [passageHalfWidth, canopyLength / 2]] as const

function canopyHeight(along: number, cross: number) {
  const u = Math.abs(along) / (canopyLength / 2)
  const crown = 5.25 * Math.exp(-((u / .29) ** 2))
  const curledEnd = 2.76 * u ** 5
  const vault = Math.sin(Math.PI * cross) ** .8 * (1.22 + .50 * (1 - u))
  return 3.68 + crown + curledEnd + vault + .22 * cross
}

function canopyWidth(along: number) {
  return width + .25 * (Math.abs(along) / (canopyLength / 2)) ** 7
}

export function underSalakCanopy(center: number, position: number, lateral: number, height: number) {
  const along = position - center
  if (height < .6 || !canopySections.some(([from, to]) => along >= from && along <= to)) return false
  return sides.some(([inner, side]) => {
    const cross = ((lateral - inner) * side - .06) / canopyWidth(along)
    return cross >= 0 && cross <= 1 && height < canopyHeight(along, cross)
  })
}

function makeCanopy(group: T.Group, track: Track, center: number, inner: number, side: -1 | 1) {
  const vertices: number[] = [], indices: number[] = [], colors: number[] = []
  const ribs: number[] = [], edges: number[] = []
  const fascia: number[] = []
  const metal = new T.Color('#c4c3bd')
  const skylight = new T.Color('#565e64')
  const roofPoint = (along: number, cross: number, above = 0) => {
    return track(center + along, inner + side * cross * canopyWidth(along), canopyHeight(along, cross) + above)
  }
  const append = (target: number[], ...points: T.Vector3[]) => {
    for (const point of points) target.push(point.x, point.y, point.z)
  }
  const addFascia = (a: T.Vector3, b: T.Vector3) => {
    const lowerA = a.clone(), lowerB = b.clone()
    lowerA.y -= .16
    lowerB.y -= .16
    append(fascia, a, b, lowerA, b, lowerB, lowerA)
    append(edges, a, b)
  }
  for (const [from, to] of canopySections) {
    const base = vertices.length / 3
    for (let row = 0; row <= spans; row++) {
      const along = T.MathUtils.lerp(from, to, row / spans)
      for (let column = 0; column <= strips; column++) {
        const cross = column / strips
        const point = roofPoint(along, cross)
        vertices.push(point.x, point.y, point.z)
        const lit = Math.abs(along) > 27 && Math.abs(along) < 48 && cross > .27 && cross < .67
        const shade = .94 + .065 * (row % 3) / 2
        const color = lit ? skylight : metal
        colors.push(color.r * shade, color.g * shade, color.b * shade)
        if (row > 0 && column > 0) {
          const d = base + row * (strips + 1) + column
          const a = d - strips - 2, b = a + 1, c = d - 1
          if (side > 0) indices.push(a, b, c, b, d, c)
          else indices.push(a, c, b, b, c, d)
        }
      }
      if (row % 2 === 0) for (let col = 0; col < strips; col++) {
        append(ribs, roofPoint(along, col / strips, .025), roofPoint(along, (col + 1) / strips, .025))
      }
      const next = T.MathUtils.lerp(from, to, (row + 1) / spans)
      if (row < spans) for (const cross of [0, 1]) addFascia(roofPoint(along, cross), roofPoint(next, cross))
      if (row === 0 || row === spans) for (let col = 0; col < strips; col++) {
        addFascia(roofPoint(along, col / strips), roofPoint(along, (col + 1) / strips))
      }
    }
  }
  const roof = new T.BufferGeometry()
  roof.setIndex(indices)
  roof.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  roof.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  roof.computeVertexNormals()
  const sheet = new T.Mesh(roof, tagWetSurface(new T.MeshStandardMaterial({
    vertexColors: true, side: T.DoubleSide, metalness: .16, roughness: .62,
    emissive: '#a3abb1', emissiveIntensity: .28,
  }), .28, .12))
  sheet.name = 'Salak Tinggi wave canopy'
  sheet.castShadow = true
  group.add(sheet)
  const trim = new T.BufferGeometry()
  trim.setAttribute('position', new T.Float32BufferAttribute(fascia, 3))
  trim.computeVertexNormals()
  group.add(new T.Mesh(trim, new T.MeshStandardMaterial({ color: '#adb0ab', side: T.DoubleSide, roughness: .75 })))
  for (const [data, color] of [[ribs, '#808683'], [edges, '#596160']] as const) {
    const seam = new T.BufferGeometry()
    seam.setAttribute('position', new T.Float32BufferAttribute(data, 3))
    group.add(new T.LineSegments(seam, new T.LineBasicMaterial({ color })))
  }
}

export function makeSalakPlatforms(group: T.Group, track: Track, position: number, roofCenter: number, length: number, sign: Sign, surfaces?: RailSurfaces) {
  const parts = new Map<string, T.Matrix4[]>()
  const box = new T.BoxGeometry()
  const column = new T.CylinderGeometry(.5, .5, 1, 12).rotateX(Math.PI / 2)
  const axis = new T.Vector3(0, 0, 1)
  const transform = new T.Object3D()
  const beam = (color: string, a: T.Vector3, b: T.Vector3, w: number, h: number) => {
    const direction = new T.Vector3().subVectors(b, a)
    transform.position.copy(a).lerp(b, .5)
    transform.scale.set(w, h, direction.length() + .005)
    // Keep the cross section upright on the reverse alignment near -Z.
    if (direction.z < 0) direction.negate()
    transform.quaternion.setFromUnitVectors(axis, direction.normalize())
    transform.updateMatrix()
    const matrices = parts.get(color) ?? []
    matrices.push(transform.matrix.clone())
    parts.set(color, matrices)
  }
  const top = boardingHeight
  for (const [inner, side] of sides) {
    makeCanopy(group, track, roofCenter, inner + side * .06, side)
    const lateral = (x: number) => inner + side * x
    // The canopy and its supports stay outside the wire clearance. Only the
    // coping and slab extend toward the door threshold.
    const extension = 1.98-boardingEdge
    const edge = (x:number) => lateral(x-extension)
    for (let from = position - length / 2; from < position + length / 2; from += 4) {
      const to = Math.min(from + 4, position + length / 2)
      beam('#5b6b75', track(from, edge(.035), top-.18), track(to, edge(.035), top-.18), .1, .18)
      beam('#a5a49b', track(from, lateral(3.05-extension/2), (top-.35)/2), track(to, lateral(3.05-extension/2), (top-.35)/2), 6.1+extension, top+.35)
      beam('#ddd1ba', track(from, edge(.15), top+.004), track(to, edge(.15), top+.004), .30, .038)
      beam('#dfac42', track(from, edge(.56), top+.025), track(to, edge(.56), top+.025), .27, .037)
      beam('#7f8179', track(from, edge(.72), top+.01), track(from, lateral(5.96), top+.01), .034, .018)
    }
    for (const offset of [-55, -43, -31, -19, -7, 7, 19, 31, 43, 55]) {
      const s = roofCenter + offset
      // Follow the same curved underside as the skin. Keep the centre passage open.
      const underside = (u: number) => track(s, lateral(.06 + canopyWidth(offset) * u), canopyHeight(offset, u) - .066)
      for (let rib = 0; rib < strips; rib++) {
        beam('#788994', underside(rib / strips), underside((rib + 1) / strips), .115, .14)
      }
      for (const t of [.18, .82]) {
        beam('#788994', track(s, lateral(t < .5 ? 1 : 5.5), canopyHeight(offset, t) - 1.28),
          underside(t < .5 ? .35 : .65), .13, .13)
      }
      for (const [depth, cross] of [[1.0, .15], [5.5, .86]]) {
        const top = canopyHeight(offset, cross) - .19
        beam('#abb4b2', track(s, lateral(depth), boardingHeight-.01), track(s, lateral(depth), top), .28, .29)
        beam('#6b7572', track(s - .28, lateral(depth), boardingHeight+.15), track(s + .28, lateral(depth), boardingHeight+.15), .52, .30)
      }
      beam('#899391', track(s, lateral(.94), canopyHeight(offset, .14) - .20),
        track(s, lateral(5.55), canopyHeight(offset, .87) - .20), .24, .26)
      beam('#f4dfb5', track(s - 1.22, lateral(1.4), canopyHeight(offset, .20) - .30),
        track(s + 1.22, lateral(1.4), canopyHeight(offset, .20) - .30), .18, .10)
      if (Math.abs(offset) === 31 || Math.abs(offset) === 43) {
        const x = lateral(4.80)
        beam('#787d77', track(s - 1.10, x, top+.48), track(s + 1.10, x, top+.48), .48, .12)
        for (const z of [s - .82, s + .82]) beam('#53605d', track(z, x, top+.01), track(z, x, top+.46), .14, .15)
      }
    }
    for (const offset of [-43, 32]) sign(roofCenter + offset, lateral(1.0), 2.69, side)
  }
  for (const [color, transforms] of parts) {
    const material = color === '#f4dfb5' ? new T.MeshBasicMaterial({ color }) : new T.MeshStandardMaterial({ color, roughness: .81 })
    if (surfaces && color === '#a5a49b') material.map = surfaces.get('tile')
    if (surfaces && color === '#dfac42') material.map = surfaces.get('tactile')
    const mesh = new T.InstancedMesh(color === '#abb4b2' ? column : box, material, transforms.length)
    if (color === '#a5a49b') mesh.name = 'Station platform deck'
    transforms.forEach((matrix, index) => mesh.setMatrixAt(index, matrix))
    mesh.computeBoundingSphere()
    group.add(mesh)
  }
}
