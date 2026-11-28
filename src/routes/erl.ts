import { services } from './services'
import type { ServiceId, StationId } from './services'
import { trackTraces } from './track-data'
import type { Trace } from './track-data'
import { defineRoute } from './model'
import type { RailRoute, Station as RouteStation } from './model'

export type Direction = 'airport' | 'city'
export type Route = RailRoute<ServiceId, StationId, Direction>
export type Station = RouteStation<StationId>
type StationList = Route['stations']

const stationProfiles = [
  { id: 'sentral', name: 'KL Sentral', platformLength: 210, dwellSeconds: 0 },
  { id: 'bandar', name: 'Bandar Tasik Selatan', platformLength: 190, dwellSeconds: 30 },
  { id: 'putrajaya', name: 'Putrajaya & Cyberjaya', platformLength: 200, dwellSeconds: 30 },
  { id: 'salak', name: 'Salak Tinggi', platformLength: 170, dwellSeconds: 30 },
  { id: 'terminal1', name: 'KLIA T1', platformLength: 215, dwellSeconds: 120 },
  { id: 'terminal2', name: 'KLIA T2', platformLength: 215, dwellSeconds: 0 },
] as const

function speedProfile(stations: readonly Station[]) {
  const zones: { from: number; limit: number }[] = []
  for (const [index, station] of stations.slice(0, -1).entries()) {
    const next = stations[index + 1]
    const from = station.position
    const to = next.position
    const short = to - from < 3000
    const city = station.id === 'sentral' || next.id === 'sentral'
    const airport = station.id === 'terminal1' || next.id === 'terminal1'
    const suburban = !city && !airport && (station.id === 'salak' || next.id === 'salak')
    const trunk = to - from > 30000
    const cruise = trunk ? 160 : city || airport ? 110 : suburban ? 140 : 160
    const stages: [number, number][] = short
      ? [[from, 50], [from + 190, 70], [from + 370, 90], [to - 570, 70], [to - 210, 50]]
      : trunk ? [[from, 50], [from + 470, 85], [from + 950, 110], [from + 5350, 160],
        [to - 5200, 110], [to - 670, 85], [to - 230, 50]]
      : [[from, 50], [from + (station.id === 'sentral' ? 470 : 220), 85], [from + 720, Math.min(120, cruise)],
        [from + 1500, cruise], [to - 1180, Math.min(120, cruise)], [to - 670, 85], [to - 230, 50]]
    for (const [position, limit] of stages) {
      if (zones.at(-1)?.limit !== limit) zones.push({ from: position, limit })
    }
  }
  return zones
}

function makeRoute(trace: Trace, direction: Direction, serviceId: ServiceId): Route {
  const service = services[serviceId]
  const toAirport = direction === 'airport'
  const profiles = toAirport ? stationProfiles : [...stationProfiles].reverse()
  const stations = profiles.map((station, index) => ({ ...station, position: trace.stops[index] })) as unknown as StationList
  const length = trace.stops.at(-1)!
  const cityChain = (position: number) => toAirport ? position : length - position
  const calls = stations.flatMap((station, index) => service.stopIds.some(id => id === station.id) ? [index] : [])
  const speedZones = speedProfile(calls.map(index => stations[index]))
  const structures: Trace['structures'] = trace.structures.filter(([a, b]) => b - a > 18)
  if (toAirport) structures[0] = [-210, structures[0][1], 'tunnel']
  else structures.push([length, length + 150, 'tunnel'])
  return defineRoute({
    id: service.id, direction, service: service.name, serviceId, calls, stations, length, designSpeed: 160, speedZones, structures, trace: trace.points,
    elevation: position => {
      const s = cityChain(position)
      return 4.3 * Math.sin(s / 475) + 7.2 * Math.sin(s / 1380) + 5 * Math.sin(s / 2630)
    },
    landscape: position => {
      const s = cityChain(position)
      return s < 11200 ? 'city' : s > 50400 ? 'airport' : Math.abs(s - 31580) < 1700 || Math.abs(s - 46800) < 1700 ? 'suburb' : 'tropical'
    },
  })
}
export const serviceRoutes: Record<ServiceId, Record<Direction, Route>> = {
  transit: { airport: makeRoute(trackTraces[0], 'airport', 'transit'), city: makeRoute(trackTraces[1], 'city', 'transit') },
  express: { airport: makeRoute(trackTraces[2], 'airport', 'express'), city: makeRoute(trackTraces[3], 'city', 'express') },
}
export const routes = serviceRoutes.transit
