import { buildOpposingSchedule } from '../engine/opposing-schedule'
import type { OpposingSchedule, OpposingWorking } from '../engine/opposing-schedule'
import { serviceRoutes } from '../routes/erl'
import type { Route } from '../routes/erl'
import { publishedDiagrams } from './erl-timetable'
import type { ServiceDay } from './erl-timetable'
import { timetableCalls } from './timetable'
import type { TimetableDiagram } from './timetable'
import { serviceWeekday } from '../environment/clock'
import type { ServiceClock } from '../environment/clock'

const schedules = new WeakMap<Route, Partial<Record<ServiceDay, OpposingSchedule>>>()

export function erlWorkingWeekday(diagramId: string | null) {
  // Use Saturday for a selected weekend diagram and Monday for weekday or undated diagrams.
  return diagramId?.startsWith('weekend-') ? 6 : 1
}

export function erlOpposingSchedule(route: Route, diagram: TimetableDiagram): OpposingSchedule {
  return erlFreeOpposingSchedule(route, { second: 0, weekday: erlWorkingWeekday(diagram.id) })
}

export function erlFreeOpposingSchedule(route: Route, start: ServiceClock): OpposingSchedule {
  return elapsed => {
    const time = start.second + elapsed
    const weekday = serviceWeekday(start.weekday, time)
    return erlOpposingForDay(route, weekday === 0 || weekday === 6 ? 'weekend' : 'weekday')(time)
  }
}

function erlOpposingForDay(route: Route, day: ServiceDay): OpposingSchedule {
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
