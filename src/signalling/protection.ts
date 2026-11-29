export interface SpeedZone {
  readonly from: number
  readonly limit: number
}

const dryBraking = 0.62 // Conservative available service retardation, in m/s².
const signalBuffer = 14
const speedBuffer = 52
export const protectionWarning = 1.6
export const protectionTrip = 5

export function protectionDistance(speedKmh: number) {
  return speedBuffer + (speedKmh / 3.6) ** 2 / (2 * dryBraking * .8)
}

function approachSpeed(targetKmh: number, distance: number, braking: number) {
  return 3.6 * Math.sqrt((targetKmh / 3.6) ** 2 + 2 * braking * Math.max(0, distance))
}

export function supervisedSpeed(position: number, lineLimit: number, zones: readonly SpeedZone[], danger: number, grip = 1) {
  const braking = dryBraking * grip
  let permitted = Math.min(lineLimit, approachSpeed(0, danger - position - signalBuffer, braking))
  for (const zone of zones) {
    if (zone.from <= position) continue
    if (zone.from - position > speedBuffer + (permitted / 3.6) ** 2 / (2 * braking)) break
    if (zone.limit >= permitted) continue
    permitted = Math.min(permitted, approachSpeed(zone.limit, zone.from - position - speedBuffer, braking))
  }
  return permitted
}

export function mustIntervene(speed: number, permitted: number) {
  return speed > permitted + protectionTrip || (permitted === 0 && speed > 0.15)
}
