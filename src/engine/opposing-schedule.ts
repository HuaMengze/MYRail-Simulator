import type { TrafficTrain } from './traffic'

const daySeconds = 86400
const firstServiceHour = 3 * 3600
const separation = 185
const scanInterval = 5

interface Call {
  readonly distance: number
  readonly time: number
  readonly dwell: number
}

export interface OpposingWorking {
  readonly id: string
  readonly service: string
  readonly calls: readonly Call[]
}

interface Leg {
  readonly from: number
  readonly to: number
  readonly start: number
  readonly arrival: number
  readonly departure: number
  readonly cruise: number
  readonly acceleration: number
}

interface Path {
  readonly start: number
  readonly end: number
  readonly legs: readonly Leg[]
}

function trajectory(working: OpposingWorking, limit: number): Path {
  const { calls } = working
  const start = calls[0].time + (calls[0].time < firstServiceHour ? daySeconds : 0)
  let departure = start
  const legs = calls.slice(1).map((call, i) => {
    const previous = calls[i]
    const distance = call.distance - previous.distance
    const acceleration = .9
    const fullSpeed = Math.min(limit, Math.sqrt(distance * acceleration))
    const physicalTime = distance / fullSpeed + fullSpeed / acceleration
    const travelTime = Math.max(physicalTime, call.time - previous.time - call.dwell)
    const cruise = 2 * distance / (travelTime + Math.sqrt(Math.max(0, travelTime ** 2 - 4 * distance / acceleration)))
    const arrival = departure + travelTime
    const leg = { from: previous.distance, to: call.distance, start: departure, arrival,
      departure: arrival + call.dwell, cruise, acceleration }
    departure = leg.departure
    return leg
  })
  return { start, end: departure, legs }
}

function sample(path: Path, time: number) {
  const { legs } = path
  let low = 0, high = legs.length - 1
  while (low < high) {
    const middle = (low + high) >>> 1
    if (time <= legs[middle].departure) high = middle
    else low = middle + 1
  }
  const leg = legs[low]
  if (time >= leg.arrival) return { distance: leg.to, speed: 0,
    dwell: { elapsed: time - leg.arrival, remaining: leg.departure - time } }
  const moving = time - leg.start, remaining = leg.arrival - time
  const ramp = leg.cruise / leg.acceleration
  if (moving < ramp) return { distance: leg.from + leg.acceleration * moving ** 2 / 2, speed: leg.acceleration * moving }
  if (remaining < ramp) return { distance: leg.to - leg.acceleration * remaining ** 2 / 2, speed: leg.acceleration * remaining }
  return { distance: leg.from + leg.cruise * (moving - ramp / 2), speed: leg.cruise }
}

export type OpposingSchedule = (clock: number) => readonly TrafficTrain[]

export function buildOpposingSchedule(workings: readonly OpposingWorking[], maxSpeed: number, length: number): OpposingSchedule {
  const ordered = workings.map(working => ({ working, path: trajectory(working, maxSpeed), delay: 0 }))
    .sort((a, b) => a.path.start - b.path.start)
  const scheduled: typeof ordered = []
  let active: typeof ordered = []
  for (const entry of ordered) {
    const { path } = entry
    // Later entries are considered in start order and can only be delayed.
    active = active.filter(previous => previous.path.end + previous.delay >= path.start)
    const clear = () => active.every(previous => {
      const start = Math.max(path.start + entry.delay, previous.path.start + previous.delay)
      const end = Math.min(path.end + entry.delay, previous.path.end + previous.delay)
      for (let time = start; time <= end; time = Math.min(end, time + scanInterval)) {
        const first = sample(previous.path, time - previous.delay).distance
        const second = sample(path, time - entry.delay).distance
        if (first - second < separation + maxSpeed * scanInterval) return false
        if (time === end) break
      }
      return true
    })
    while (!clear()) entry.delay += 15
    scheduled.push(entry)
    active.push(entry)
  }
  return clock => {
    const local = ((clock % daySeconds) + daySeconds) % daySeconds
    const time = local < firstServiceHour ? local + daySeconds : local
    const trains: TrafficTrain[] = []
    for (const { working, path, delay } of scheduled) {
      const running = time - delay
      if (running < path.start || running >= path.end) continue
      const { distance, speed, dwell } = sample(path, running)
      trains.push({ id: working.id, service: working.service, front: length - distance, speed, direction: -1, ...(dwell ? {dwell} : {}) })
    }
    return trains
  }
}
