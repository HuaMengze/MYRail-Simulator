import { checkpointList, checkpointNumber } from '../engine/checkpoint-data'
import type { Direction } from '../routes/erl'
import type { RailRoute as Route } from '../routes/model'
import type { ServiceId } from '../routes/services'

export type ClockTime = `${number}:${number}`
export interface TimetableDiagram {
  readonly id: string
  readonly service: ServiceId
  readonly direction: Direction
  readonly times: readonly ClockTime[]
  readonly startIndex?: number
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

export function timetableCalls(route: Route, diagram: TimetableDiagram): TimetableCall[] {
  const offset = route.calls.indexOf(diagram.startIndex ?? route.calls[0])
  if (diagram.service !== route.serviceId || diagram.direction !== route.direction
    || offset < 0 || diagram.times.length < 2 || diagram.times.length !== route.calls.length - offset) {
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
    return { stationIndex: route.calls[index + offset], kind: index === diagram.times.length - 1 ? 'arrival' : 'departure', planned }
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
