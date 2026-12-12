import type { Station, TrackPoint } from './model'

type Blend = { s: number; span: number; dx: number; dz: number }

function interval(points: readonly TrackPoint[], s: number) {
  let low = 0, high = points.length - 1
  while (high - low > 1) {
    const mid = (high + low) >>> 1
    if (points[mid][0] < s) low = mid
    else high = mid
  }
  return low
}

// Raw coordinates remain available for surveying, platform spacing and tests.
export function sampleTrackPoint(points: readonly TrackPoint[], s: number) {
  const i = interval(points, s)
  const [start, x, z] = points[i], [end, toX, toZ] = points[i + 1]
  const t = (s - start) / (end - start)
  return { x: x + (toX - x) * t, z: z + (toZ - z) * t }
}

// Round each change of tangent in *metres* of chainage. A uniform point-index
// spline would give very short mapping segments disproportionate influence.
// Integrating a symmetric smoothstep curvature pulse twice yields the compact
// quintic below. Adjacent pulses overlap, so position, heading and curvature
// are continuous even at unevenly spaced survey points and reversed curves.
export function buildAlignment(points: readonly TrackPoint[], stations: readonly Station[]) {
  const segments = points.slice(1).map(([end, x, z], i) => {
    const [s, x0, z0] = points[i], length = end - s
    return { s, x: x0, z: z0, length, dx: (x - x0) / length, dz: (z - z0) / length,
      turns: [] as Blend[], pins: [] as Blend[] }
  })
  const index = (blend: Blend, key: 'turns' | 'pins') => {
    const first = interval(points, blend.s - blend.span)
    const last = interval(points, blend.s + blend.span)
    for (let i = first; i <= last; i++) segments[i][key].push(blend)
  }
  for (let i = 1; i < segments.length; i++) {
    const a = segments[i - 1], b = segments[i]
    const dx = b.dx - a.dx, dz = b.dz - a.dz
    // Bound small noisy corners and long sparse chords independently.
    const span = Math.max(42, Math.min(92, (a.length + b.length) * .56), Math.hypot(dx, dz) * 175)
    index({ s: b.s, span, dx, dz }, 'turns')
  }
  const sample = (s: number) => {
    const segment = segments[interval(points, s)]
    let { dx, dz } = segment
    let x = segment.x + (s - segment.s) * dx
    let z = segment.z + (s - segment.s) * dz
    for (const turn of segment.turns) {
      const delta = s - turn.s
      const u = 1 - Math.abs(delta) / turn.span
      if (u <= 0) continue
      const cube = u * u * u
      const shift = turn.span * cube * u * (.25 - .1 * u)
      // At a knot interval() returns the incoming segment.
      const rate = (delta <= 0 ? 1 : -1) * cube * (1 - .5 * u)
      x += shift * turn.dx
      z += shift * turn.dz
      dx += rate * turn.dx
      dz += rate * turn.dz
    }
    for (const pin of segment.pins) {
      const delta = s - pin.s, u = Math.abs(delta) / pin.span
      if (u >= 1) continue
      const shift = 1 - u * u * u * (10 - 15 * u + 6 * u * u)
      const rate = -Math.sign(delta) * 30 * u * u * (1 - u) * (1 - u) / pin.span
      x += pin.dx * shift
      z += pin.dz * shift
      dx += pin.dx * rate
      dz += pin.dz * rate
    }
    const speed = Math.hypot(dx, dz) || 1
    return { x, z, nx: -dz / speed, nz: dx / speed }
  }
  // Preserve exact stop coordinates. Spread the small survey correction out
  // with zero slope and curvature at both ends, never across a second stop.
  for (const [i, { position: s }] of stations.entries()) {
    const raw = sampleTrackPoint(points, s), rounded = sample(s)
    const left = s - (stations[i - 1]?.position ?? -Infinity)
    const right = (stations[i + 1]?.position ?? Infinity) - s
    index({ s, dx: raw.x - rounded.x, dz: raw.z - rounded.z, span: Math.min(250, left / 2, right / 2) }, 'pins')
  }
  return sample
}
