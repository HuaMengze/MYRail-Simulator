import type { RailRoute, Station, TrackStructure } from './model'

export function tunnelSpans(route: RailRoute): TrackStructure[] {
  const spans: TrackStructure[] = []
  for (const [from, to, kind] of route.structures) {
    if (kind !== 'tunnel') continue
    const previous = spans.at(-1)
    // Small gaps between mapped tunnel sections represent a continuous bore in the game.
    if (previous && from - previous[1] <= 24) {
      spans[spans.length - 1] = [previous[0], Math.max(previous[1], to), kind]
    } else spans.push([from, to, kind])
  }
  return spans
}

export function airportHallHalfLength(station: Station) {
  return station.id === 'terminal1' || station.id === 'terminal2' ? station.platformLength * .41 : 0
}

export function trackRainExposure(route: RailRoute) {
  const shelter = tunnelSpans(route).map(([start, end]) => ({ start, end, fade: 135, minimum: .10 }))
  for (const station of route.stations) {
    const halfLength = airportHallHalfLength(station)
    if (halfLength > 0) shelter.push({ start: station.position - halfLength, end: station.position + halfLength, fade: 23, minimum: .35 })
  }
  return (from: number, to: number) => {
    let exposure = 1
    for (const { start, end, fade, minimum } of shelter) {
      // The least-sheltered point in this interval is at one of its ends.
      const depth = Math.min(from - start, end - to)
      if (depth <= 0) continue
      const t = Math.min(1, depth / fade)
      exposure = Math.min(exposure, 1 - (1 - minimum) * t * t * (3 - 2 * t))
    }
    return exposure
  }
}
