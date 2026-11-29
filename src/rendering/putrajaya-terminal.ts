import { Color } from 'three'
import type { Point } from './road-surface'

type DrawQuad = (a: Point, b: Point, c: Point, d: Point, color: Color) => void
const silver = new Color('#a8afb0')
const fascia = new Color('#687779')
const timber = new Color('#876854')
const darkGlass = new Color('#31494f')
const mullion = new Color('#607475')
const entrance = { x: -1706.57, z: 22527.74 } // OSM Pintu 1, in the corridor coordinate system.

// Photo references show layered grey fascia and vertical timber-coloured fins.
// The dimensions below are visual estimates laid out on the mapped perimeter.
export function terminalFacade(quad: DrawQuad, edge: {
  ax: number; az: number; dx: number; dz: number; length: number; outside: number; base: number; top: number
}) {
  const { ax, az, dx, dz, length, outside, base, top } = edge
  const nx = -dz / length * outside, nz = dx / length * outside
  const point = (along: number, y: number, depth: number): Point =>
    [ax + dx / length * along + nx * depth, y, az + dz / length * along + nz * depth]
  const face = (from: number, to: number, low: number, high: number, depth: number, shade: Color) =>
    quad(point(from, low, depth), point(to, low, depth), point(to, high, depth), point(from, high, depth), shade)
  face(0, length, top - .4, top + .12, .18, fascia)
  quad(point(0, top + .12, 0), point(length, top + .12, 0),
    point(length, top + .12, .18), point(0, top + .12, .18), silver)
  if (length < 8 || top - base < 5) return

  const glassBottom = top - 4.1
  const glassTop = top - .85
  face(.18, length - .18, glassBottom, glassTop, .06, darkGlass)
  face(0, length, glassBottom - .38, glassBottom, .12, silver)
  for (let s = .65; s < length - .4; s += 1.05) {
    const shade = Math.round(s / 1.05) % 6 === 0 ? mullion : timber
    face(s, s + .11, glassBottom + .03, glassTop, .17, shade)
    quad(point(s, glassBottom + .03, .06), point(s, glassBottom + .03, .17),
      point(s, glassTop, .17), point(s, glassTop, .06), shade)
  }
}

export function terminalEntrance(quad: DrawQuad, outline: number[], center: { x: number; z: number },
  ground: (x: number, z: number) => number) {
  let edge: { x: number; z: number; dx: number; dz: number; distance: number } | undefined
  for (let i = 0; i < outline.length; i += 2) {
    const j = (i + 2) % outline.length
    const ax = outline[i], az = outline[i + 1]
    const dx = outline[j] - ax, dz = outline[j + 1] - az
    const length = Math.hypot(dx, dz)
    if (length < 8) continue
    const t = Math.max(.1, Math.min(.9, ((entrance.x - ax) * dx + (entrance.z - az) * dz) / (length * length)))
    const x = ax + dx * t, z = az + dz * t
    const distance = Math.hypot(entrance.x - x, entrance.z - z)
    if (!edge || distance < edge.distance) edge = { x, z, dx: dx / length, dz: dz / length, distance }
  }
  if (!edge) return
  const { x, z, dx, dz } = edge
  const side = Math.sign((x - center.x) * -dz + (z - center.z) * dx) || 1
  const nx = -dz * side, nz = dx * side
  const roof = ground(x, z) + 3.95
  const canopyDepth = 6.6
  const columnDepth = canopyDepth - .35
  const point = (along: number, depth: number, y: number): Point => [x + along * dx + depth * nx, y, z + along * dz + depth * nz]
  quad(point(-4.2, 0, roof + .25), point(4.2, 0, roof + .25), point(4.2, canopyDepth, roof), point(-4.2, canopyDepth, roof), silver)
  quad(point(-4.2, canopyDepth, roof - .27), point(4.2, canopyDepth, roof - .27),
    point(4.2, canopyDepth, roof), point(-4.2, canopyDepth, roof), fascia)
  for (const along of [-3.72, 3.72]) {
    const p = point(along, columnDepth, roof)
    const base = ground(p[0], p[2]) - .12
    quad(point(along - .12, columnDepth + .12, base), point(along + .12, columnDepth + .12, base),
      point(along + .12, columnDepth + .12, roof), point(along - .12, columnDepth + .12, roof), fascia)
    quad(point(along + .12, columnDepth - .12, base), point(along + .12, columnDepth + .12, base),
      point(along + .12, columnDepth + .12, roof), point(along + .12, columnDepth - .12, roof), mullion)
  }
  const label = point(0, canopyDepth + .05, roof - .4)
  return { x: label[0], y: label[1], z: label[2], facing: Math.atan2(nx, nz) }
}
