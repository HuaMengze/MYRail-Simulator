import type { RailRoute, Station } from './model'

export const parallelTrackSpacing = 3.9
export const platformTrackApproach = 160
// Visual dimensions in metres above the track reference. Both current fleets
// have the same floor datum (.13 + 1.125 * 1.18). Not surveyed station data.
export const boardingHeight = 1.455
export const boardingEdge = 1.58
export const erlPlatformCenter = 5.05
export const erlPlatformWidth = 2 * (erlPlatformCenter - boardingEdge)
export const erlCanopyHeight = 4.98
export const sidePlatformWidth = 6.3
export const stackedTrackDepth = 9
export const stackedTrackApproach = 340
const stackedHallMargin = 16
type LaidOutStation = Station & { platformLayout: NonNullable<Station['platformLayout']> }
const cache = new WeakMap<RailRoute, readonly LaidOutStation[]>()
const stackedCache = new WeakMap<RailRoute, { blend: (position: number) => number; spacing: number; depth: number }>()

export function buildStackedProfile(stations: readonly Station[]) {
  const sections: Array<[number, number]> = []
  for (const station of stations) {
    if (station.platformLayout?.kind !== 'stacked') continue
    const half = station.platformLength / 2 + stackedHallMargin
    const from = station.position - half, to = station.position + half
    const previous = sections.at(-1)
    if (previous && from - previous[1] <= 460) previous[1] = to
    else sections.push([from, to])
  }
  return (position: number) => {
    for (const [from, to] of sections) {
      const distance = Math.max(from - position, position - to, 0)
      if (distance >= stackedTrackApproach) continue
      const t = 1 - distance / stackedTrackApproach
      return t * t * (3 - 2 * t)
    }
    return 0
  }
}

function stackedProfile(route: RailRoute) {
  let profile = stackedCache.get(route)
  if (!profile) {
    const station = laidOutStations(route).find(stop => stop.platformLayout.kind === 'stacked')
    const layout = station?.platformLayout
    profile = { blend: buildStackedProfile(route.stations), spacing: layout?.trackSpacing ?? parallelTrackSpacing,
      depth: layout?.kind === 'stacked' && layout.level === 'upper' ? -stackedTrackDepth : stackedTrackDepth }
    stackedCache.set(route, profile)
  }
  return profile
}

export const splitRadius = 520
const terminalCache = new WeakMap<RailRoute, Station | null>()
export function splitTerminal(route: RailRoute) {
  if (!terminalCache.has(route)) terminalCache.set(route,route.stations.find(station => station.platformLayout?.kind === 'split') ?? null)
  return terminalCache.get(route)
}

export function splitApproach(station: Station, position: number) {
  const distance = Math.abs(position-station.position)
  const t = Math.max(0,Math.min(1,(splitRadius-distance)/(splitRadius-90)))
  return t*t*(3-2*t)
}

export function opposingTrackHeight(route: RailRoute, position: number) {
  const terminal = splitTerminal(route)
  if (terminal?.platformLayout?.kind === 'split' && Math.abs(position-terminal.position)<splitRadius) {
    return (terminal.platformLayout.level === 'lower' ? 1 : -1)*stackedTrackDepth*splitApproach(terminal,position)
  }
  const profile = stackedProfile(route)
  return profile.depth * profile.blend(position)
}

export function laidOutStations(route: RailRoute) {
  let stations = cache.get(route)
  if (!stations) {
    stations = route.stations.filter((station): station is LaidOutStation => station.platformLayout !== undefined)
    cache.set(route, stations)
  }
  return stations
}

export function opposingTrackOffset(route: RailRoute, position: number) {
  const terminal = splitTerminal(route)
  if (terminal?.platformLayout && Math.abs(position-terminal.position)<splitRadius) {
    // Cross in plan only once the two decks have separated vertically.
    const t = Math.max(0,Math.min(1,(245-Math.abs(position-terminal.position))/180))
    return parallelTrackSpacing + (terminal.platformLayout.trackSpacing-parallelTrackSpacing)*t*t*(3-2*t)
  }
  const stack = stackedProfile(route)
  const blend = stack.blend(position)
  if (blend > 0) return parallelTrackSpacing + (stack.spacing - parallelTrackSpacing) * blend
  for (const station of laidOutStations(route)) {
    if (station.platformLayout.kind === 'stacked') continue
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
