import { Color } from 'three'
import type { Point } from './road-surface'

type DrawQuad = (a: Point, b: Point, c: Point, d: Point, color: Color) => void
const silver = new Color('#a8afb0')
const fascia = new Color('#687779')
const timber = new Color('#876854')
const darkGlass = new Color('#31494f')
const mullion = new Color('#607475')
// Where the mapped covered link meets the west face of the MRT station.
// Absolute floor and clear width are estimated in the shared corridor coordinates.
export const mrtTransferDoor = { x: -1700.9, z: 22525.4, floor: 29.63, width: 8.8 }

export function terminalTransferOpening(ax: number, az: number, dx: number, dz: number, length: number) {
  const { x, z, floor, width } = mrtTransferDoor
  const along = ((x - ax) * dx + (z - az) * dz) / length
  if (along < width / 2 || along > length - width / 2) return
  const distance = Math.abs((x - ax) * dz - (z - az) * dx) / length
  if (distance > 1.5) return
  return { left: (along - width / 2) / length, right: (along + width / 2) / length, floor, head: floor + 3.1 }
}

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

export function terminalEntrance(quad: DrawQuad, outline: number[], center: { x: number; z: number }) {
  for (let i = 0; i < outline.length; i += 2) {
    const j = (i + 2) % outline.length
    const ax = outline[i], az = outline[i + 1]
    const dx = outline[j] - ax, dz = outline[j + 1] - az
    const length = Math.hypot(dx, dz)
    const opening = terminalTransferOpening(ax, az, dx, dz, length)
    if (!opening) continue
    const { left, right, head } = opening
    const mid = (left + right) / 2
    const x = ax + dx * mid, z = az + dz * mid
    const side = Math.sign((x - center.x) * -dz + (z - center.z) * dx) || 1
    const nx = -dz / length * side, nz = dx / length * side
    const point = (t: number, y: number): Point => [ax + dx * t + nx * .16, y, az + dz * t + nz * .16]
    quad(point(left, head), point(right, head), point(right, head + .42), point(left, head + .42), fascia)
    // Hang the sign over the public approach, outside the MRT platform clearance.
    return { x: x + nx * 12, y: head + .17, z: z + nz * 12, facing: Math.atan2(nx, nz) }
  }
}
