import type { RailRoute, Station } from './model'

export const parallelTrackSpacing = 3.9
export const platformTrackApproach = 160
export const boardingEdge = 1.8
export const sidePlatformWidth = 6.3
type LaidOutStation = Station & { platformLayout: NonNullable<Station['platformLayout']> }
const cache = new WeakMap<RailRoute, readonly LaidOutStation[]>()

export function laidOutStations(route: RailRoute) {
  let stations = cache.get(route)
  if (!stations) {
    stations = route.stations.filter((station): station is LaidOutStation => station.platformLayout !== undefined)
    cache.set(route, stations)
  }
  return stations
}

export function opposingTrackOffset(route: RailRoute, position: number) {
  for (const station of laidOutStations(route)) {
    const distance = Math.max(0, Math.abs(position - station.position) - station.platformLength / 2)
    if (distance >= platformTrackApproach) continue
    const t = 1 - distance / platformTrackApproach
    return parallelTrackSpacing + (station.platformLayout.trackSpacing - parallelTrackSpacing) * t * t * (3 - 2 * t)
  }
  return parallelTrackSpacing
}

export function sidePlatformShoulder(route: RailRoute, position: number) {
  for (const station of laidOutStations(route)) {
    if (station.platformLayout.kind !== 'side') continue
    const distance = Math.abs(position - station.position) - station.platformLength / 2
    if (distance < 20) return Math.min(1, (20 - distance) / 16)
  }
  return 0
}
