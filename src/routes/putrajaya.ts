import { defineRoute } from './model'
import type { RailRoute, TrackPoint, TrackStructure } from './model'
import trackData from './putrajaya-track.json'
import { putrajayaElevation } from './putrajaya-profile'

type Direction = 'southbound' | 'northbound'
export type PutrajayaRoute = RailRoute<'mrt-putrajaya', string, Direction>

function makeRoute(data: typeof trackData[number], direction: Direction): PutrajayaRoute {
  // Match the ERL local axes: metres east and south of KL Sentral.
  let distance = 0
  const trace: TrackPoint[] = data.track.map(([latitude, longitude], index) => {
    const x = (longitude - 101.6866388) * 111_195 * Math.cos(3.1338872 * Math.PI / 180)
    const z = (3.1338872 - latitude) * 111_195
    const previous = index ? data.track[index - 1] : null
    if (previous) distance += 111_195 * Math.hypot(latitude - previous[0],
      (longitude - previous[1]) * Math.cos((latitude + previous[0]) * Math.PI / 360))
    return [distance, x, z]
  })
  const stations = data.stops.map(([index, name], i) => {
    const ordinal = direction === 'southbound' ? i : 35 - i
    // Jalan Ipoh is a partially below-grade transition. Sentul Barat through
    // Chan Sow Lin are the nine enclosed underground stations.
    const structure = ordinal === 13 ? 'trench' : ordinal >= 14 && ordinal <= 22 ? 'underground' : 'elevated'
    return { id: `mrt-py-${ordinal}`, name: String(name), position: trace[Number(index)][0],
      platformLength: 112, dwellSeconds: 30, structure, ...(ordinal === 32 ? { islandTrackSpacing: 15.4 } : {}) }
  }) as unknown as PutrajayaRoute['stations']
  const structures: TrackStructure[] = data.sections.map(([start, end, kind]) =>
    [trace[Number(start)][0], trace[Number(end)][0], kind === 'tunnel' ? 'tunnel' : 'bridge'])
  // Gameplay limits for station approaches, pending surveyed speed profiles.
  const speedZones = [{ from: 0, limit: 45 }]
  for (const [index, station] of stations.slice(1).entries()) {
    const previous = stations[index].position
    const gap = station.position - previous
    speedZones.push(
      { from: previous + Math.min(110, gap * .2), limit: 100 },
      { from: station.position - Math.min(300, gap * .45), limit: 65 },
      { from: station.position - Math.min(110, gap * .18), limit: 45 },
    )
  }
  return defineRoute({
    id: `mrt-putrajaya-${direction}`, direction, serviceId: 'mrt-putrajaya', service: 'MRT Putrajaya Line',
    stations, calls: stations.map((_, i) => i), length: distance, trace, structures,
    designSpeed: 100, speedZones, electrification: 'third-rail', positionReference: 'center', fullSceneryClearance: true,
    elevation: putrajayaElevation(structures), landscape: () => 'city',
  })
}

export const putrajayaRoutes = {
  southbound: makeRoute(trackData[0], 'southbound'),
  northbound: makeRoute(trackData[1], 'northbound'),
}
