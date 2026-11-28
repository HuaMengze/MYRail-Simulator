export const stopTolerance = 12
export const stopSpeed = 0

export interface StationScore {
  stationIndex: number
  total: number
  error: number
  precision: number
  compliance: number
  comfort: number
}

export function scoreStop(stationIndex: number, error: number, overspeed: number, interventions: number, harshTime: number): StationScore {
  const precision = Math.round(60 * (1 - error / (stopTolerance * 1.3)))
  const compliance = Math.max(0, Math.round(25 - overspeed * 1.3 - interventions * 6))
  const comfort = Math.max(0, Math.round(15 - harshTime * .65))
  return { stationIndex, total: precision + compliance + comfort, error, precision, compliance, comfort }
}
