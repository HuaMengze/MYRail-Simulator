import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { visualBogieWheelbase } from './consist'

// Merge rigid details once per fleet model. Wheelsets and suspension follow
// the bogie transform, while the equipment cases pitch with the coach.
export function runningGear() {
  const parts: T.BufferGeometry[] = []
  const graphite = '#36414b', steel = '#8b98a1', dark = '#222b33'
  const material = new T.MeshStandardMaterial({ vertexColors: true, metalness: .22, roughness: .58,
    emissive: '#222630', emissiveIntensity: .46 })
  function part(g: T.BufferGeometry, x: number, y: number, z: number, tint: string) {
    const color = new T.Color(tint)
    const attr = new T.Float32BufferAttribute(new Float32Array(g.getAttribute('position').count * 3), 3)
    for (let i = 0; i < attr.count; i++) attr.setXYZ(i, color.r, color.g, color.b)
    g.setAttribute('color', attr)
    parts.push(g.translate(x, y, z))
  }
  function finish(name: string) {
    const geometry = mergeGeometries(parts)
    for (const part of parts) part.dispose()
    parts.length = 0
    const mesh = new T.Mesh(geometry, material)
    mesh.name = name
    return mesh
  }
  const bar = (x: number, y: number, z: number, w: number, h: number, l: number, color: string) =>
    part(new T.BoxGeometry(w, h, l), x, y, z, color)
  const axle = (x: number, y: number, z: number, r: number, w: number, color: string) =>
    part(new T.CylinderGeometry(r, r, w, 16).rotateZ(Math.PI / 2), x, y, z, color)
  bar(0, .64, 0, 2.16, .23, .69, graphite)
  for (const sign of [-1, 1]) {
    const z = sign * visualBogieWheelbase / 2
    axle(0, .38, z, .086, 2.15, dark)
    bar(sign * 1.03, .56, 0, .21, .19, 2.32, graphite)
    bar(sign * 1.03, .665, 0, .245, .035, 2.33, steel)
    for (const side of [-1, 1]) {
      axle(side * .69, .38, z, .252, .043, steel)
      axle(side * .89, .38, z, .268, .055, graphite)
      bar(side * 1.04, .39, z, .235, .245, .31, graphite)
      axle(side * 1.17, .38, z, .113, .065, steel)
      axle(side * 1.205, .38, z, .073, .021, dark)
      axle(side * 1.22, .38, z, .035, .018, steel)
      for (let ring = 0; ring < 5; ring++) {
        part(new T.CylinderGeometry(.112, .112, .048, 12), side * 1.03, .699 + ring * .048,
          sign * .46, ring % 2 ? dark : steel)
      }
    }
  }
  const bogie = finish('ERL suspension and axles')
  for (const z of [-4.6, -1.5, 1.5, 4.6]) {
    bar(0, .523, z, 2.2, .345, 2.83, graphite)
    for (const side of [-1, 1]) {
      bar(side * 1.117, .52, z, .04, .277, 2.70, dark)
      for (let fin = 0; fin < 5; fin++) {
        bar(side * 1.142, .43 + .041 * fin, z, .025, .017, 2.45, steel)
      }
    }
  }
  return { bogie, equipment: finish('ERL underfloor equipment') }
}
