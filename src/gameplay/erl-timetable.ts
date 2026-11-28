import { erlScheduleRows } from '../routes/erl-schedule-data'
import type { Direction } from '../routes/erl'
import type { ServiceId } from '../routes/services'
import type { ClockTime, TimetableDiagram } from './timetable'

export type ServiceDay = 'weekday' | 'weekend'
interface ErlDiagram extends TimetableDiagram {
  readonly day?: ServiceDay
}

const timetableSources: Record<ServiceId, string> = {
  transit: 'https://kliaekspres.com/media/rojb45mf/kt-train-schedule_effective-21-mar-2026.pdf',
  express: 'https://www.kliaekspres.com/media/14uietk1/train-schedule-08-dec-25-onwards-ke.pdf',
}

const legacy: ErlDiagram[] = [
  { id: 'kt-a-0503', service: 'transit', direction: 'airport', times: ['05:03', '05:10', '05:22', '05:32', '05:39', '05:42'] },
  { id: 'kt-a-1703', service: 'transit', direction: 'airport', times: ['17:03', '17:10', '17:22', '17:32', '17:39', '17:42'] },
  { id: 'kt-c-0518', service: 'transit', direction: 'city', times: ['05:18', '05:22', '05:29', '05:38', '05:49', '05:57'] },
  { id: 'kt-c-1701', service: 'transit', direction: 'city', times: ['17:01', '17:05', '17:12', '17:21', '17:33', '17:40'] },
  { id: 'ke-a-0500', service: 'express', direction: 'airport', times: ['05:00', '05:30', '05:33'] },
  { id: 'ke-a-1700', service: 'express', direction: 'airport', times: ['17:00', '17:30', '17:33'] },
  { id: 'ke-c-0455', service: 'express', direction: 'city', times: ['04:55', '05:00', '05:28'] },
  { id: 'ke-c-1705', service: 'express', direction: 'city', times: ['17:05', '17:10', '17:38'] },
]

export function legacyDiagramsFor(service: ServiceId, direction: Direction) {
  return legacy.filter(diagram => diagram.service === service && diagram.direction === direction)
}

function buildDiagrams(service: ServiceId, period: ServiceDay | 'express') {
  const build = (direction: Direction): ErlDiagram[] => erlScheduleRows[period][direction].map(row => {
    const columns = row.split(' ')
    const startIndex = columns.findIndex(value => value !== '-')
    const times = columns.slice(startIndex) as ClockTime[]
    const id = [period, direction, times[0].replace(':', '')].join('-')
    return { id, service, direction, times, startIndex, day: period === 'express' ? undefined : period }
  })
  return { airport: build('airport'), city: build('city') }
}

const catalog = {
  weekday: buildDiagrams('transit', 'weekday'),
  weekend: buildDiagrams('transit', 'weekend'),
  express: buildDiagrams('express', 'express'),
}

export function publishedDiagrams(service: ServiceId, direction: Direction, day: ServiceDay = 'weekday'): readonly ErlDiagram[] {
  return catalog[service === 'express' ? 'express' : day][direction]
}

export function findDiagram(service: ServiceId, direction: Direction, id: unknown) {
  if (typeof id !== 'string') return
  return legacyDiagramsFor(service, direction).find(diagram => diagram.id === id)
    ?? publishedDiagrams(service, direction).find(diagram => diagram.id === id)
    ?? (service === 'transit' ? publishedDiagrams(service, direction, 'weekend').find(diagram => diagram.id === id) : undefined)
}

export function timetableSourceFor(diagram: TimetableDiagram) {
  return diagram.service === 'express' && diagram.id.startsWith('ke-')
    ? 'https://www.kliaekspres.com/media/bizcdmqv/klia-ekspres-cny-train-schedule-13-feb-26.pdf'
    : timetableSources[diagram.service]
}
