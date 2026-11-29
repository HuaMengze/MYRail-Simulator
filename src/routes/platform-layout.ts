import type { RailRoute, Station } from './model'

export const parallelTrackSpacing = 3.9
export const islandApproach = 160
export const boardingEdge = 1.8
type IslandStation = Station & { islandTrackSpacing: number }
const cache = new WeakMap<RailRoute, readonly IslandStation[]>()

export function islandStations(route: RailRoute) {
  let islands = cache.get(route)
  if (!islands) {
    islands = route.stations.filter((station): station is IslandStation => station.islandTrackSpacing !== undefined)
    cache.set(route, islands)
  }
  return islands
}

export function opposingTrackOffset(route: RailRoute, position: number) {
  for (const station of islandStations(route)) {
    const distance = Math.max(0, Math.abs(position - station.position) - station.platformLength / 2)
    if (distance >= islandApproach) continue
    const t = 1 - distance / islandApproach
    return parallelTrackSpacing + (station.islandTrackSpacing - parallelTrackSpacing) * t * t * (3 - 2 * t)
  }
  return parallelTrackSpacing
}
