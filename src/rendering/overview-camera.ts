import { MathUtils } from 'three'
import type { Station } from '../routes/model'

export function overviewPlatformAt(stations: readonly Station[], position: number) {
  return stations.find(station => Math.abs(station.position - position) <= station.platformLength / 2)
}

export function platformLens(distance: number, wideFov: number) {
  const trackingFov = MathUtils.radToDeg(2 * Math.atan2(8, distance))
  return Math.min(wideFov, Math.max(4, trackingFov))
}
