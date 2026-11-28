import { buildOpposingSchedule } from '../engine/opposing-schedule'
import type { OpposingSchedule, OpposingWorking } from '../engine/opposing-schedule'
import { serviceRoutes } from '../routes/erl'
import type { Route } from '../routes/erl'
import { publishedDiagrams } from './erl-timetable'
import type { ServiceDay } from './erl-timetable'
import { timetableCalls } from './timetable'
import type { TimetableDiagram } from './timetable'

const schedules = new WeakMap<Route, Partial<Record<ServiceDay, OpposingSchedule>>>()

export function erlOpposingSchedule(route: Route, diagram: TimetableDiagram): OpposingSchedule {
  // Ekspres uses the same published table every day. Its player runs use weekday background traffic.
  const day = diagram.id.startsWith('weekend-') ? 'weekend' : 'weekday'
  const existing = schedules.get(route) ?? {}
  if (existing[day]) return existing[day]
  const direction = route.direction === 'airport' ? 'city' : 'airport'
  const workings: OpposingWorking[] = []
  for (const service of ['transit', 'express'] as const) {
    const reverse = serviceRoutes[service][direction]
    for (const entry of publishedDiagrams(service, direction, day)) {
      const times = timetableCalls(reverse, entry)
      workings.push({
        id: entry.id, service,
        calls: times.map(({ stationIndex, planned }, index) => {
          const station = route.stations[route.stations.length - 1 - stationIndex]
          const dwell = index > 0 && index < times.length - 1 ? station.dwellSeconds : 0
          return { distance: route.length - station.position, time: planned, dwell }
        }),
      })
    }
  }
  existing[day] = buildOpposingSchedule(workings, Math.min(140, route.designSpeed) / 3.6, route.length)
  schedules.set(route, existing)
  return existing[day]
}
