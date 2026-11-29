import { defineRoute } from './model'
import type { RailRoute, TrackPoint, TrackStructure } from './model'
import trackData from './putrajaya-track.json'
import { putrajayaElevation } from './putrajaya-profile'

type Direction = 'southbound' | 'northbound'
type PutrajayaRoute = RailRoute<'mrt-putrajaya', string, Direction>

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
  const stations = data.stops.map(([index, name], i) => ({
    id: direction === 'southbound' ? `mrt-py-${i}` : `mrt-py-${35 - i}`,
    name: String(name), position: trace[Number(index)][0], platformLength: 100, dwellSeconds: 30,
  })) as unknown as PutrajayaRoute['stations']
  const structures: TrackStructure[] = data.sections.map(([start, end, kind]) =>
    [trace[Number(start)][0], trace[Number(end)][0], kind === 'tunnel' ? 'tunnel' : 'bridge'])
  return defineRoute({
    id: `mrt-putrajaya-${direction}`, direction, serviceId: 'mrt-putrajaya', service: 'MRT Putrajaya Line',
    stations, calls: stations.map((_, i) => i), length: distance, trace, structures,
    designSpeed: 100, speedZones: [{ from: 0, limit: 100 }],
    elevation: putrajayaElevation(structures), landscape: () => 'city',
  })
}

export const putrajayaRoutes = {
  southbound: makeRoute(trackData[0], 'southbound'),
  northbound: makeRoute(trackData[1], 'northbound'),
}
