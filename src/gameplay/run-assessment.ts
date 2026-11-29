import type { StationScore } from './stops'

export interface RunBreakdown {
  readonly precision: number
  readonly safety: number
  readonly comfort: number
  readonly efficiency: number | null
}

export function assessRun(scores: readonly StationScore[], punctuality: number | null, energyKWh: number, referenceKWh?: number) {
  if (!scores.length) return null
  let precision = 0, safety = 0, comfort = 0
  for (const score of scores) {
    precision += score.precision
    safety += score.compliance
    comfort += score.comfort
  }
  const count = scores.length
  const driving = (precision + safety + comfort) / count
  const total = Math.round(punctuality === null ? driving : driving * .75 + punctuality * .25)
  // The clear-line automatic run scores 85. Each percent saved adds a point.
  const efficiency = referenceKWh ? Math.max(0, Math.min(100, Math.round(185 - 100 * energyKWh / referenceKWh))) : null
  const breakdown: RunBreakdown = {
    precision: Math.round(100 * precision / (60 * count)),
    safety: Math.round(100 * safety / (25 * count)),
    comfort: Math.round(100 * comfort / (15 * count)),
    efficiency,
  }
  return { total, breakdown }
}
