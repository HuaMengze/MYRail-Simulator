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

const cruiseLimit = 145

function speedProfile(stations: readonly Station[]) {
  const zones: { from: number; limit: number }[] = []
  for (const [index, station] of stations.slice(0, -1).entries()) {
    const next = stations[index + 1]
    const from = station.position
    const to = next.position
    const short = to - from < 3000
    const stages: [number, number][] = short
      ? [[from, 50], [from + 90, 85], [from + 175, cruiseLimit],
        [to - 355, 100], [to - 205, 70], [to - 115, 50]]
      : [[from, 50], [from + (station.id === 'sentral' ? 470 : 220), 85], [from + 720, 115],
        [from + 1500, cruiseLimit], [to - 1180, 115], [to - 670, 85], [to - 230, 50]]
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
  const terminalOne = stations.find(station => station.id === 'terminal1')!.position
  const structures: Trace['structures'] = trace.structures.filter(([from, to, kind]) => {
    if (to - from <= 18) return false
    // The inbound trace tags one continuous approach across T1 as a tunnel.
    // Keep the separately mapped T2 bore and model the Level 1 hall as a station roof.
    const crossesTerminalApproaches = from < terminalOne - 500 && to > terminalOne + 500
    return kind !== 'tunnel' || !crossesTerminalApproaches
  })
  if (toAirport) structures[0] = [-210, structures[0][1], 'tunnel']
  else structures.push([length, length + 150, 'tunnel'])
  return defineRoute({
    // Mapped stops are platform midpoints. The cab, traffic and signs share this datum.
    positionReference: 'center',
    id: service.id, direction, service: service.name, serviceId, calls, stations, length, designSpeed: cruiseLimit, speedZones, structures, trace: trace.points,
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
