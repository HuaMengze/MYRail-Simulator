import type { Path } from './corridor'
import { roadEndKey } from './road-surface'
import type { Point } from './road-surface'

type Level = { rail: number; gap: number }
export type Height = (reference: number, x: number, z: number) =>
  Level & { ground: number; approach?: number; crossing?: number; covered: boolean; opposing?: Level }
export interface Crossing {
  floor: number
  first: number
  last: number
  length: number
}

export function measureCrossing(row: Path, height: Height, cache: Map<Path, Crossing>) {
  const cached = cache.get(row)
  if (cached) return cached
  const vertices = row[5]
  const result = { floor: -Infinity, first: Infinity, last: -Infinity, length: 0 }
  const margin = 8 + row[3] / 2
  for (let i = 0; i + 5 < vertices.length; i += 3) {
    const dx = vertices[i + 3] - vertices[i], dz = vertices[i + 4] - vertices[i + 1]
    const length = Math.hypot(dx, dz), n = Math.max(1, Math.ceil(length / 6))
    for (let p = 0; p <= n; p++) {
      const t = p / n
      const h = height(vertices[i + 2] * (1 - t) + vertices[i + 5] * t, vertices[i] + dx * t, vertices[i + 1] + dz * t)
      const rail = Math.max(h.gap < margin ? h.rail : -Infinity,
        h.opposing && h.opposing.gap < margin ? h.opposing.rail : -Infinity)
      if (rail === -Infinity) continue
      const distance = result.length + length * t
      result.floor = Math.max(result.floor, rail + 7.9)
      result.first = Math.min(result.first, distance)
      result.last = Math.max(result.last, distance)
    }
    result.length += length
  }
  cache.set(row, result)
  return result
}

interface End { row: Path; atEnd: boolean }
export interface RampLink {
  lower: End
  upper: End
  run: number
  crest: readonly Path[]
}

// An OSM bridge tag can start well before the actual crossing. Pair the
// unbranched approach with its bridge across chunk boundaries. Never guess
// a continuation through a fork or combine two competing ramp profiles.
export function bridgeLinks(paths: readonly Path[], bridges: ReadonlyMap<string, readonly Path[]>) {
  const ends = new Map<string, End[]>()
  for (const row of paths) {
    if (row[1] !== 'road' && row[1] !== 'street') continue
    for (const atEnd of [true, false]) {
      const key = roadEndKey(row[5], atEnd)
      const neighbors = ends.get(key) ?? []
      neighbors.push({ row, atEnd })
      ends.set(key, neighbors)
    }
  }
  const links = new Map<Path, RampLink>()
  for (const neighbors of ends.values()) {
    if (neighbors.length !== 2) continue
    const [lower, upper] = neighbors[0].row[2] === 0 ? neighbors : [neighbors[1], neighbors[0]]
    if (lower.row[2] !== 0 || upper.row[2] <= 0 || lower.row[3] !== upper.row[3]) continue
    const foot = roadEndKey(lower.row[5], !lower.atEnd)
    const crest = bridges.get(roadEndKey(upper.row[5], !upper.atEnd))
    if (bridges.has(foot) || !crest || crest.length < 2) continue
    const p = lower.row[5]
    let run = 0
    for (let i = 3; i < p.length; i += 3) run += Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])
    if (run < 1 || run > 160) continue
    const link = { lower, upper, run, crest }
    links.set(lower.row, link)
    links.set(upper.row, link)
  }
  return links
}

function endpoint(end: End, height: Height) {
  const p = end.row[5], i = end.atEnd ? 0 : p.length - 3
  return height(p[i + 2], p[i], p[i + 1])
}

// Linear middle with parabolic transitions to level pavement at either end.
function rise(distance: number, run: number) {
  const t = Math.max(0, Math.min(1, distance / run))
  const ease = .08
  if (t < ease) return t * t / (2 * ease * (1 - ease))
  if (t > 1 - ease) return 1 - (1 - t) ** 2 / (2 * ease * (1 - ease))
  return (t - ease / 2) / (1 - ease)
}

export function applyBridgeApproach(link: RampLink, row: Path, deck: Point[], offsets: readonly number[],
  height: Height, cache: Map<Path, Crossing>) {
  const { upper, lower, run, crest } = link
  const span = measureCrossing(upper.row, height, cache)
  if (!Number.isFinite(span.floor)) return
  const approach = upper.atEnd ? span.length - span.last : span.first
  // Include a full sample before the protected span in the flat deck.
  const length = run + approach - 10
  if (length <= run) return
  const base = endpoint(lower, height).ground + .24
  if ((span.floor - base) / run < .13) return
  const head = endpoint(upper, height)
  const top = crest.reduce((y, peer) => Math.max(y, head.ground + 4.6 * peer[2] + .24,
    measureCrossing(peer, height, cache).floor), span.floor)
  const isLower = row === lower.row
  const reverse = isLower ? !lower.atEnd : upper.atEnd
  for (let i = 0; i < deck.length; i++) {
    const d = (isLower ? 0 : run) + (reverse ? offsets[offsets.length - 1] - offsets[i] : offsets[i])
    const [x, , z] = deck[i]
    deck[i] = [x, base + (top - base) * rise(d, length), z]
  }
}
