import type { StationId } from './announcements'
import { trackTraces } from './track-data'
import type { Trace } from './track-data'

export type Direction = 'airport' | 'city'
export type Landscape = 'city' | 'suburb' | 'tropical' | 'airport'
export interface Station {
  id: StationId
  name: string
  position: number
  platformLength: number
  dwellSeconds: number
}
type StationList = readonly [Station, Station, ...Station[]]
export interface Route {
  id: string
  direction: Direction
  service: string
  stations: StationList
  length: number
  designSpeed: number
  speedZones: readonly { from: number; limit: number }[]
  structures: Trace['structures']
  mapTrace: readonly [number, number, number][]
  speedLimit(position: number): number
  point(position: number): { x: number; z: number }
  elevation(position: number): number
  landscape(position: number): Landscape
}

const stationProfiles = [
  { id: 'sentral', name: 'KL Sentral', platformLength: 210, dwellSeconds: 0 },
  { id: 'bandar', name: 'Bandar Tasik Selatan', platformLength: 190, dwellSeconds: 30 },
  { id: 'putrajaya', name: 'Putrajaya & Cyberjaya', platformLength: 200, dwellSeconds: 30 },
  { id: 'salak', name: 'Salak Tinggi', platformLength: 170, dwellSeconds: 30 },
  { id: 'terminal1', name: 'KLIA T1', platformLength: 215, dwellSeconds: 120 },
  { id: 'terminal2', name: 'KLIA T2', platformLength: 215, dwellSeconds: 0 },
] as const

function sample(points: Trace['points'], position: number) {
  let low = 0
  let high = points.length - 1
  while (high - low > 1) {
    const middle = (high + low) >>> 1
    if (points[middle][0] < position) low = middle
    else high = middle
  }
  const [start, x, z] = points[low]
  const [end, toX, toZ] = points[high]
  const t = (position - start) / (end - start)
  return { x: x + (toX - x) * t, z: z + (toZ - z) * t }
}

function speedProfile(stations: StationList) {
  const zones: { from: number; limit: number }[] = []
  for (const [index, station] of stations.slice(0, -1).entries()) {
    const next = stations[index + 1]
    const from = station.position
    const to = next.position
    const short = to - from < 3000
    const city = station.id === 'sentral' || next.id === 'sentral'
    const airport = station.id === 'terminal1' || next.id === 'terminal1'
    const suburban = !city && !airport && (station.id === 'salak' || next.id === 'salak')
    const cruise = city || airport ? 110 : suburban ? 140 : 160
    const stages: [number, number][] = short
      ? [[from, 50], [from + 190, 70], [from + 370, 90], [to - 570, 70], [to - 210, 50]]
      : [[from, 50], [from + (station.id === 'sentral' ? 470 : 220), 85], [from + 720, Math.min(120, cruise)],
        [from + 1500, cruise], [to - 1180, Math.min(120, cruise)], [to - 670, 85], [to - 230, 50]]
    for (const [position, limit] of stages) {
      if (zones.at(-1)?.limit !== limit) zones.push({ from: position, limit })
    }
  }
  return zones
}

function makeRoute(trace: Trace, direction: Direction): Route {
  const toAirport = direction === 'airport'
  const profiles = toAirport ? stationProfiles : [...stationProfiles].reverse()
  const stations = profiles.map((station, index) => ({ ...station, position: trace.stops[index] })) as unknown as StationList
  const length = trace.stops.at(-1)!
  const cityChain = (position: number) => toAirport ? position : length - position
  const speedZones = speedProfile(stations)
  const mapTrace = trace.points.filter(([distance]) => distance >= 0 && distance <= length)
  const structures: Trace['structures'] = trace.structures.filter(([a, b]) => b - a > 18)
  if (toAirport) structures[0] = [-210, structures[0][1], 'tunnel']
  else structures.push([length, length + 150, 'tunnel'])
  return {
    id: 'ERL 7', direction, service: 'KLIA Transit', stations, length, designSpeed: 160, speedZones, structures, mapTrace,
    speedLimit: position => speedZones.findLast(zone => position >= zone.from)?.limit ?? speedZones[0].limit,
    point: position => sample(trace.points, position),
    elevation: position => {
      const s = cityChain(position)
      return 4.3 * Math.sin(s / 475) + 7.2 * Math.sin(s / 1380) + 5 * Math.sin(s / 2630)
    },
    landscape: position => {
      const s = cityChain(position)
      return s < 11200 ? 'city' : s > 50400 ? 'airport' : Math.abs(s - 31580) < 1700 || Math.abs(s - 46800) < 1700 ? 'suburb' : 'tropical'
    },
  }
}
export const routes: Record<Direction, Route> = { airport: makeRoute(trackTraces[0], 'airport'), city: makeRoute(trackTraces[1], 'city') }
export const stopTolerance = 12
export const stopSpeed = 0.14
export const powerNotches = 4
export const brakeNotches = 5
