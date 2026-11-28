import { insideRing } from './corridor'
import type { Building } from './corridor'
import type { Point } from './road-surface'

export type Span = readonly [from: number, to: number]

function intersectRing(a: Point, b: Point, ring: number[], boundaries: number[]) {
  const dx = b[0] - a[0], dz = b[2] - a[2]
  for (let i = 0; i < ring.length; i += 2) {
    const j = (i + 2) % ring.length
    const ex = ring[j] - ring[i], ez = ring[j + 1] - ring[i + 1]
    const cross = dx * ez - dz * ex
    if (Math.abs(cross) < 1e-7) continue
    const px = ring[i] - a[0], pz = ring[i + 1] - a[2]
    const t = (px * ez - pz * ex) / cross
    const u = (px * dz - pz * dx) / cross
    if (t > 0 && t < 1 && u >= 0 && u <= 1) boundaries.push(t)
  }
}

export function exposedWalkway(a: Point, b: Point, buildings: readonly Building[],
  levels: (building: Building) => readonly [bottom: number, top: number], halfWidth = 0): Span[] {
  const boundaries = [0, 1]
  const dx = b[0] - a[0], dz = b[2] - a[2]
  const span = Math.hypot(dx, dz) || 1
  const sideX = -dz / span * halfWidth, sideZ = dx / span * halfWidth
  const probes = halfWidth ? [-1, 0, 1] : [0]
  const inside = (x: number, z: number, outer: number[], holes: number[][]) => probes.some(side => {
    const px = x + side * sideX, pz = z + side * sideZ
    return insideRing(px, pz, outer) && !holes.some(hole => insideRing(px, pz, hole))
  })
  const candidates: { outer: number[]; holes: number[][]; bottom: number; top: number }[] = []
  for (const building of buildings) {
    const { 2: style, 8: outer, 9: holes } = building
    if (style === 'platform' || style === 'roof') continue
    const [bottom, roof] = levels(building)
    const top = roof + (halfWidth ? .85 : 0)
    if (top < Math.min(a[1], b[1]) || bottom > Math.max(a[1], b[1]) + 2.85) continue
    const points: number[] = []
    for (const side of probes) {
      const start: Point = [a[0] + side * sideX, a[1], a[2] + side * sideZ]
      const end: Point = [b[0] + side * sideX, b[1], b[2] + side * sideZ]
      for (const ring of [outer, ...holes]) intersectRing(start, end, ring, points)
    }
    if (!points.length && !inside(a[0], a[2], outer, holes)) continue
    const rise = b[1] - a[1]
    if (Math.abs(rise) > 1e-6) {
      for (const y of [top, bottom - 2.85]) {
        const t = (y - a[1]) / rise
        if (t > 0 && t < 1) points.push(t)
      }
    }
    boundaries.push(...points)
    candidates.push({ outer, holes, bottom, top })
  }
  if (!candidates.length) return [[0, 1]]
  boundaries.sort((x, y) => x - y)
  const spans: Span[] = []
  for (let i = 1; i < boundaries.length; i++) {
    const from = boundaries[i - 1], to = boundaries[i]
    if (to - from < 1e-6) continue
    const t = (from + to) / 2
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t
    if (candidates.some(({ outer, holes, bottom, top }) => y <= top && y + 2.85 >= bottom &&
      inside(x, z, outer, holes))) continue
    spans.push([from, to])
  }
  return spans
}
