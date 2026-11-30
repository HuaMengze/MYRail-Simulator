import type { RailRoute } from '../routes/model'
import { laidOutStations, opposingTrackHeight, opposingTrackOffset, parallelTrackSpacing, stackedTrackDepth } from '../routes/platform-layout'

export function tunnelRightWall(route: RailRoute, position: number) {
  const stacked = Math.abs(opposingTrackHeight(route, position)) / stackedTrackDepth
  return 10.185 + opposingTrackOffset(route, position) - parallelTrackSpacing + 2.3 * stacked
}

export function tunnelStationLight(route: RailRoute, position: number) {
  for (const station of laidOutStations(route)) {
    if (station.structure === 'elevated') continue
    const distance = Math.abs(position - station.position) - station.platformLength / 2
    if (distance >= 45) continue
    const t = Math.min(1, 1 - distance / 45)
    return t * t * (3 - 2 * t)
  }
  return 0
}
