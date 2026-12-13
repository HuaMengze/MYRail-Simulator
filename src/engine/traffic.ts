import type { RailRoute as Route } from '../routes/model'
import { supervisedSpeed } from '../signalling/protection'
import { checkpointNumbers, checkpointObject } from './checkpoint-data'

const sidingOffset = -6.7
const sidingCurve = 106
const parkedLength = 268

export interface Siding {
  readonly from: number
  readonly clearance: number
  readonly end: number
}
export interface TrafficTrain {
  readonly dwell?: { readonly elapsed: number; readonly remaining: number }
  readonly id: string
  readonly service?: string
  readonly front: number
  readonly speed: number
  readonly direction: 1 | -1
}
export interface TrafficSnapshot {
  readonly trains: readonly TrafficTrain[]
  readonly siding: Siding | null
  readonly turnout: 'main' | 'diverging'
  readonly blocked: readonly number[]
  readonly occupyingAhead: boolean
  readonly scheduledOpposing?: boolean
}

export function sidingOffsetAt(siding: Siding, position: number) {
  const tween = Math.max(0, Math.min(1, (position - siding.from) / sidingCurve))
  return sidingOffset * tween * tween * (3 - 2 * tween)
}

function findSiding(route: Route, origin: number): Siding | null {
  for (let from = origin + 620; from + parkedLength + 320 < route.length; from += 50) {
    const end = from + parkedLength
    if (route.structures.some(([a, b]) => a < end + 12 && b > from - 12)) continue
    if (route.stations.some(station => station.position > from - 245 && station.position < end + 245)) continue
    const p = route.point(from), q = route.point(end)
    if (Math.hypot(q.x - p.x, q.z - p.z) < 252) continue
    return { from, clearance: from + 74, end }
  }
  return null
}

function moveToward(speed: number, target: number, dt: number) {
  return speed + Math.max(-0.79 * dt, Math.min(0.55 * dt, target - speed))
}

export class RailTraffic {
  readonly siding: Siding | null
  private precedingFront: number
  private precedingSpeed = 0
  private opposingFront: number
  private opposingSpeed = 12
  private wait = 4
  private signalBlocks: number[] = []
  private switchSignal = -1

  constructor(private route: Route, origin: number, private trainLength: number) {
    this.siding = findSiding(route, origin)
    this.precedingFront = origin + 85 + trainLength + 20
    this.opposingFront = Math.min(route.length, origin + 590)
    const siding = this.siding
    if (siding) this.switchSignal = route.signals.findLastIndex(signal => signal.position < siding.from)
    this.updateBlocks()
  }

  get blocked() { return this.signalBlocks }

  checkpoint() {
    const { precedingFront, precedingSpeed, opposingFront, opposingSpeed, wait } = this
    return { precedingFront, precedingSpeed, opposingFront, opposingSpeed, wait }
  }

  restore(value: unknown) {
    const data = checkpointNumbers(checkpointObject(value), {
      precedingFront: [this.precedingFront, this.siding ? this.siding.end - 15 : this.precedingFront],
      precedingSpeed: [0, this.siding ? 27 : 0], opposingFront: [-1800, this.route.length + 1800], opposingSpeed: [0, 21], wait: [-0.012, 4],
    })
    this.precedingFront = data.precedingFront
    this.precedingSpeed = data.precedingSpeed
    this.opposingFront = data.opposingFront
    this.opposingSpeed = data.opposingSpeed
    this.wait = data.wait
    this.updateBlocks()
  }

  private get diverging() {
    return Boolean(this.siding && this.precedingFront >= this.siding.from - 165 && this.precedingFront - this.trainLength < this.siding.clearance)
  }

  private updateBlocks() {
    if (!this.siding) return
    const tail = this.precedingFront - this.trainLength
    const head = Math.min(this.precedingFront, this.siding.clearance)
    const occupying: number[] = []
    if (tail < head) {
      const signals = this.route.signals
      for (let i = 0; i < signals.length - 1; i++) {
        if (signals[i].position < head && signals[i + 1].position > tail) occupying.push(i)
      }
    }
    if (this.diverging && this.switchSignal >= 0 && !occupying.includes(this.switchSignal)) occupying.push(this.switchSignal)
    if (occupying.length !== this.signalBlocks.length || occupying.some((id, i) => id !== this.signalBlocks[i])) this.signalBlocks = occupying
  }

  step(dt: number) {
    this.opposingSpeed = moveToward(this.opposingSpeed, Math.min(21, this.route.speedLimit(this.opposingFront) / 3.6), dt)
    this.opposingFront -= this.opposingSpeed * dt
    // The reverse service leaves the modelled corridor before a new working enters at the far end.
    if (this.opposingFront < -1800) this.opposingFront = this.route.length + 1800
    if (!this.siding || this.precedingFront === this.siding.end - 15) return
    if (this.wait > 0) { this.wait -= dt; return }
    const front = this.precedingFront
    const targetStop = this.siding.end - 15
    const lineLimit = this.route.speedLimit(front)
    const lineTarget = supervisedSpeed(front, lineLimit, this.route.speedZones, Infinity) / 3.6 - 0.6
    const approach = Math.sqrt(7.4 ** 2 + 2 * 0.57 * Math.max(0, this.siding.from - 12 - front))
    const stop = Math.sqrt(2 * 0.49 * Math.max(0, targetStop - front))
    const target = Math.min(27, lineTarget, approach, stop)
    const speed = moveToward(this.precedingSpeed, target, dt)
    this.precedingFront = Math.min(targetStop, front + (this.precedingSpeed + speed) * dt / 2)
    this.precedingSpeed = this.precedingFront === targetStop ? 0 : speed
    this.updateBlocks()
  }

  snapshot(position: number, opposing?: readonly TrafficTrain[]): TrafficSnapshot {
    const trains: TrafficTrain[] = opposing?.slice() ?? [{ id: 'opposing', front: this.opposingFront, direction: -1, speed: this.opposingSpeed }]
    if (this.siding) trains.push({ id: 'preceding', front: this.precedingFront, direction: 1, speed: this.precedingSpeed })
    const next = this.route.signals.find(signal => signal.position >= position)
    return { trains, siding: this.siding, turnout: this.diverging ? 'diverging' : 'main', blocked: this.signalBlocks,
      scheduledOpposing: opposing === undefined ? undefined : true,
      occupyingAhead: Boolean(next && this.signalBlocks.includes(next.id)) }
  }
}
