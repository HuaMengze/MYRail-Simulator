import { checkpointList, checkpointNumber } from '../engine/checkpoint-data'
import type { Direction } from '../routes/erl'
import type { RailRoute as Route } from '../routes/model'
import type { ServiceId } from '../routes/services'

type ClockTime = `${number}:${number}`
export interface TimetableDiagram {
  readonly id: string
  readonly service: ServiceId
  readonly direction: Direction
  readonly times: readonly ClockTime[]
}
export interface TimetableCall {
  readonly stationIndex: number
  readonly kind: 'departure' | 'arrival'
  readonly planned: number
}
export interface TimingResult extends TimetableCall {
  readonly actual: number
  readonly delay: number
}
export interface TimetableStatus {
  readonly time: number
  readonly waitRemaining: number
  readonly next: TimetableCall | null
  readonly timings: readonly TimingResult[]
  readonly punctuality: number | null
}

export const timetableSources: Record<ServiceId, string> = {
  transit: 'https://kliaekspres.com/media/rojb45mf/kt-train-schedule_effective-21-mar-2026.pdf',
  express: 'https://www.kliaekspres.com/media/bizcdmqv/klia-ekspres-cny-train-schedule-13-feb-26.pdf',
}

const published: TimetableDiagram[] = [
  { id: 'kt-a-0503', service: 'transit', direction: 'airport', times: ['05:03', '05:10', '05:22', '05:32', '05:39', '05:42'] },
  { id: 'kt-a-1703', service: 'transit', direction: 'airport', times: ['17:03', '17:10', '17:22', '17:32', '17:39', '17:42'] },
  { id: 'kt-c-0518', service: 'transit', direction: 'city', times: ['05:18', '05:22', '05:29', '05:38', '05:49', '05:57'] },
  { id: 'kt-c-1701', service: 'transit', direction: 'city', times: ['17:01', '17:05', '17:12', '17:21', '17:33', '17:40'] },
  { id: 'ke-a-0500', service: 'express', direction: 'airport', times: ['05:00', '05:30', '05:33'] },
  { id: 'ke-a-1700', service: 'express', direction: 'airport', times: ['17:00', '17:30', '17:33'] },
  { id: 'ke-c-0455', service: 'express', direction: 'city', times: ['04:55', '05:00', '05:28'] },
  { id: 'ke-c-1705', service: 'express', direction: 'city', times: ['17:05', '17:10', '17:38'] },
]

export function diagramsFor(service: ServiceId, direction: Direction) {
  return published.filter(diagram => diagram.service === service && diagram.direction === direction)
}

export function timetableCalls(route: Route, diagram: TimetableDiagram): TimetableCall[] {
  if (diagram.service !== route.serviceId || diagram.direction !== route.direction || diagram.times.length !== route.calls.length) {
    throw new RangeError('Timetable does not match the route')
  }
  let previous = -1
  return diagram.times.map((value, index) => {
    const [hour, minute] = value.split(':').map(Number)
    if (!/^\d{2}:\d{2}$/.test(value) || !Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) {
      throw new RangeError('Invalid timetable clock time')
    }
    let planned = hour * 3600 + minute * 60
    while (planned < previous) planned += 86400
    previous = planned
    return { stationIndex: route.calls[index], kind: index === diagram.times.length - 1 ? 'arrival' : 'departure', planned }
  })
}

export function formatServiceClock(seconds: number, precise = false) {
  const local = ((Math.floor(seconds) % 86400) + 86400) % 86400
  const fields = [Math.floor(local / 3600), Math.floor(local / 60) % 60]
  if (precise) fields.push(local % 60)
  return fields.map(value => String(value).padStart(2, '0')).join(':')
}

const latenessAllowance = 30
export const preparationSeconds = 30

export class TimetableProgress {
  private readonly calls: TimetableCall[]
  private readonly initialTime: number
  private timings: readonly TimingResult[] = []
  private punctuality: number | null = null

  constructor(route: Route, diagram: TimetableDiagram) {
    this.calls = timetableCalls(route, diagram)
    this.initialTime = this.calls[0].planned - preparationSeconds
  }

  waitForDeparture(clock: number, stationIndex: number) {
    const next = this.calls[this.timings.length]
    if (!next || next.stationIndex !== stationIndex || next.kind !== 'departure') return 0
    return Math.max(0, next.planned - this.initialTime - clock)
  }

  record(clock: number, stationIndex: number, kind: TimetableCall['kind']) {
    const next = this.calls[this.timings.length]
    if (next?.kind !== kind || next.stationIndex !== stationIndex) return
    const actual = Math.round(this.initialTime + clock)
    this.timings = [...this.timings, { ...next, actual, delay: actual - next.planned }]
    this.updatePunctuality()
  }

  checkpoint() { return this.timings.map(call => call.actual) }

  restore(value: unknown, clock: number) {
    let previous = this.initialTime
    this.timings = checkpointList(value, this.calls.length).map((time, index) => {
      const call = this.calls[index]
      const actual = checkpointNumber(time, [previous, Math.round(this.initialTime + clock), true])
      previous = actual
      return { ...call, actual, delay: actual - call.planned }
    })
    this.updatePunctuality()
  }

  private updatePunctuality() {
    const scores = this.timings.map(call => Math.max(0, 100 - Math.max(0, call.delay - latenessAllowance) / 3))
    this.punctuality = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null
  }

  read(clock: number, pendingDeparture: number | null): TimetableStatus {
    return {
      time: this.initialTime + clock,
      waitRemaining: pendingDeparture === null ? 0 : this.waitForDeparture(clock, pendingDeparture),
      next: this.calls[this.timings.length] ?? null,
      timings: this.timings,
      punctuality: this.punctuality,
    }
  }
}
