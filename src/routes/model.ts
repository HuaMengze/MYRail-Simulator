import { buildSignalPlan } from '../signalling/blocks'
import type { Signal } from '../signalling/blocks'
import type { SpeedZone } from '../signalling/protection'

export type Landscape = 'city' | 'suburb' | 'tropical' | 'airport'
export type TrackPoint = readonly [distance: number, x: number, z: number]
export type TrackStructure = readonly [start: number, end: number, type: 'bridge' | 'tunnel']

export interface Station<Id extends string = string> {
  id: Id
  name: string
  position: number
  platformLength: number
  dwellSeconds: number
  structure?: 'elevated' | 'underground' | 'trench'
  platformLayout?: { kind: 'island' | 'side'; trackSpacing: number }
    | { kind: 'stacked'; trackSpacing: number; level: 'upper' | 'lower' }
}

export interface RailRoute<Service extends string = string, Stop extends string = string, Direction extends string = string> {
  id: string
  direction: Direction
  service: string
  serviceId: Service
  calls: readonly number[]
  stations: readonly [Station<Stop>, Station<Stop>, ...Station<Stop>[]]
  length: number
  designSpeed: number
  electrification?: 'third-rail'
  positionReference?: 'center' | 'front'
  fullSceneryClearance?: boolean
  signals: readonly Signal[]
  speedZones: readonly SpeedZone[]
  structures: readonly TrackStructure[]
  mapTrace: readonly TrackPoint[]
  speedLimit(position: number): number
  point(position: number): { x: number; z: number }
  elevation(position: number): number
  landscape(position: number): Landscape
}

type Derived = 'mapTrace' | 'signals' | 'point' | 'speedLimit'
type RouteData<R extends RailRoute> = Omit<R, Derived> & {
  trace: readonly TrackPoint[]
  signals?: readonly Signal[]
}

export function sampleTrackPoint(points: readonly TrackPoint[], position: number) {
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

export function defineRoute<Service extends string, Stop extends string, Direction extends string>(
  data: RouteData<RailRoute<Service, Stop, Direction>>,
): RailRoute<Service, Stop, Direction> {
  const { trace, signals, ...route } = data
  const { length, stations, calls, speedZones } = route
  if (!Number.isFinite(length) || length <= 0 || trace.length < 2 || !speedZones.length || calls.length < 2
    || stations[0].position !== 0 || stations.at(-1)?.position !== length
    || calls[0] !== 0 || calls.at(-1) !== stations.length - 1
    || calls.some((station, i) => !Number.isInteger(station) || !stations[station] || (i > 0 && station <= calls[i - 1]))
    || stations.some((station, i) => !Number.isFinite(station.position) || (i > 0 && station.position <= stations[i - 1].position))
    || trace.some(([s, x, z], i) => ![s, x, z].every(Number.isFinite) || (i > 0 && s <= trace[i - 1][0]))
    || trace[0][0] > 0 || trace.at(-1)![0] < length
    || speedZones.some(({ from, limit }, i) => !Number.isFinite(from) || !Number.isFinite(limit) || limit <= 0
      || (i > 0 && from < speedZones[i - 1].from))) throw new RangeError('Invalid railway route data')
  return {
    ...route, signals: signals ?? buildSignalPlan(stations, length),
    mapTrace: trace.filter(([position]) => position >= 0 && position <= length),
    speedLimit: position => speedZones.findLast(zone => zone.from <= position)?.limit ?? speedZones[0].limit,
    point: position => sampleTrackPoint(trace, position),
  }
}
