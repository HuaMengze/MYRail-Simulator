import { buildOpposingSchedule } from '../engine/opposing-schedule'
import type { OpposingSchedule, OpposingWorking } from '../engine/opposing-schedule'
import type { PutrajayaRoute } from '../routes/putrajaya'
import gtfs from '../routes/putrajaya-gtfs.json'
import { secondsPerDay } from '../environment/clock'

export interface PutrajayaTrafficClock {
  readonly second: number
  readonly weekday: number
}

const schedules = new WeakMap<PutrajayaRoute, Map<string, OpposingSchedule>>()
const serviceBoundary = 3 * 3600

function scheduleFor(route: PutrajayaRoute, day: string) {
  const byDay = schedules.get(route) ?? new Map<string, OpposingSchedule>()
  const saved = byDay.get(day)
  if (saved) return saved
  const direction = route.direction === 'southbound' ? 'northbound' : 'southbound'
  const template = gtfs.find(item => item.direction === direction && item.day === day)!
  const stations = route.stations.toReversed()
  const workings: OpposingWorking[] = []
  for (const [start, end, headway] of template.bands) {
    for (let departure = start; departure < end; departure += headway) {
      const calls = template.calls.map(([offset, dwell], i) => {
        const terminalDwell = i === stations.length - 1 ? 35 : 0
        return {
          distance: route.length - stations[i].position,
          time: departure + offset + terminalDwell,
          dwell: terminalDwell || dwell || (i > 0 ? 18 : 0),
        }
      })
      workings.push({ id: 'mrt-' + day + '-' + departure, service: route.serviceId, calls })
    }
  }
  const schedule = buildOpposingSchedule(workings, 100 / 3.6, route.length)
  byDay.set(day, schedule)
  schedules.set(route, byDay)
  return schedule
}

export function putrajayaOpposingSchedule(route: PutrajayaRoute, start: PutrajayaTrafficClock): OpposingSchedule {
  return elapsed => {
    const time = start.second + elapsed
    const weekday = (start.weekday + Math.floor((time - serviceBoundary) / secondsPerDay) + 7) % 7
    return scheduleFor(route, weekday === 0 ? 'Sun' : weekday === 6 ? 'Sat' : 'MonFri')(time)
  }
}
