import { BufferAttribute, BufferGeometry } from 'three'
import type { RailRoute } from '../routes/model'
import { opposingTrackHeight, opposingTrackOffset } from '../routes/platform-layout'

type Frame = ReturnType<RailRoute['trackFrame']> & { y: number }

// Offset, height, horizontal normal, vertical normal, steel brightness.
// The crown, web and foot share rings along the track. There are no end faces
// or overlapping boxes at internal joints, even at streaming boundaries.
const section = [
  [-.067, -.010, -.98, .2, .39], [-.067, .003, -.5, .86, .57],
  [-.012, .017, -.92, .39, .53], [-.012, .079, -1, 0, .55],
  [-.0345, .088, -1, 0, .72], [-.0345, .114, -.86, .5, .89],
  [-.028, .120, 0, 1, 1], [.028, .120, 0, 1, 1],
  [.0345, .114, .86, .5, .89], [.0345, .088, 1, 0, .72],
  [.012, .079, 1, 0, .55], [.012, .017, .92, .39, .53],
  [.067, .003, .5, .86, .57], [.067, -.010, .98, .2, .39],
] as const

export function continuousRail(route: RailRoute, frameAt: (s: number) => Frame, from: number, to: number,
  exposure: (from: number, to: number) => number, siding?: (s: number) => number) {
  const count = Math.ceil((to - from) / 1.5)
  const stride = section.length * (siding ? 2 : 4)
  const vertices = (count + 1) * stride
  const position = new Float32Array(vertices * 3), normal = new Float32Array(vertices * 3)
  const color = new Float32Array(vertices * 3), wet = new Float32Array(vertices)
  const Index = vertices > 65535 ? Uint32Array : Uint16Array
  const index = new Index(count * stride * 6)
  let cursor = 0, vertex = 0
  for (let i = 0; i <= count; i++) {
    const s = i === count ? to : from + (to - from) * i / count
    const frame = frameAt(s), rain = exposure(s, s)
    const other = siding ? 0 : opposingTrackOffset(route, s)
    const lift = siding ? 0 : opposingTrackHeight(route, s)
    for (let rail = 0; rail < (siding ? 2 : 4); rail++) {
      const center = siding ? siding(s) : rail < 2 ? 0 : other
      const offset = center + (rail % 2 ? .755 : -.755)
      const base = frame.y + (rail < 2 ? 0 : lift)
      const first = vertex
      for (const [lateral, height, out, up, tint] of section) {
        const x = offset + lateral, k = vertex * 3
        position[k] = frame.x + frame.nx * x
        position[k + 1] = base + height
        position[k + 2] = frame.z + frame.nz * x
        normal[k] = frame.nx * out
        normal[k + 1] = up
        normal[k + 2] = frame.nz * out
        color[k] = color[k + 1] = color[k + 2] = tint
        wet[vertex] = rain
        if (i < count) {
          const next = vertex + 1 === first + section.length ? first : vertex + 1
          index[cursor++] = vertex
          index[cursor++] = next
          index[cursor++] = vertex + stride
          index[cursor++] = next
          index[cursor++] = next + stride
          index[cursor++] = vertex + stride
        }
        vertex++
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  geometry.setAttribute('normal', new BufferAttribute(normal, 3))
  geometry.setAttribute('color', new BufferAttribute(color, 3))
  geometry.setAttribute('trackRainExposure', new BufferAttribute(wet, 1))
  geometry.setIndex(new BufferAttribute(index, 1))
  return geometry
}
