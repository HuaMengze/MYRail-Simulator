import type { Route } from './route'
import { brakeNotches, powerNotches, stopSpeed, stopTolerance } from './route'

export type Notice = 'doorsLocked' | 'holdBrake' | 'waitDwell' | 'emergencyOn' | 'emergencyOff'
export type Phase = 'ready' | 'running' | 'approach' | 'berth' | 'dwelling' | 'overrun' | 'complete'
export type Action = 'powerUp' | 'powerDown' | 'brakeUp' | 'brakeDown' | 'doors' | 'emergency'
export interface Snapshot {
  position: number
  speed: number
  throttle: number
  brake: number
  doors: boolean
  emergency: boolean
  elapsed: number
  remaining: number
  limit: number
  nextLimit: number | null
  limitDistance: number
  stationIndex: number
  phase: Phase
  dwellRemaining: number
  scores: readonly StationScore[]
}
export interface StationScore {
  stationIndex: number
  total: number
  error: number
  precision: number
  compliance: number
  comfort: number
}
const mass = 186000
const fixedStep = 1 / 120
const lookahead = 1350

export class TrainSimulation {
  private accumulator = 0
  private overspeed = 0
  private harshTime = 0
  private stationIndex: number
  private scores: readonly StationScore[] = []
  private completed = false
  private started = false
  private missed = false
  private position: number
  private speed = 0
  private throttle = 0
  private brake = 1
  private doors = false
  private emergency = false
  private elapsed = 0
  private dwellRemaining = 0

  constructor(readonly route: Route, startIndex = 0) {
    if (!Number.isInteger(startIndex) || startIndex < 0 || startIndex >= route.stations.length - 1) throw new RangeError('Invalid starting station')
    this.stationIndex = startIndex + 1
    this.position = route.stations[startIndex].position
  }

  get state(): Snapshot {
    const { position, speed, throttle, brake, doors, emergency, elapsed, stationIndex, scores, dwellRemaining } = this
    const remaining = this.route.stations[stationIndex].position - position
    const limit = this.route.speedLimit(position)
    const upcoming = this.route.speedZones.find(zone => zone.from > position && zone.from - position <= lookahead && zone.limit < limit)
    const phase: Phase = this.completed ? 'complete' : this.missed ? 'overrun' : doors ? 'dwelling'
      : Math.abs(remaining) <= stopTolerance && speed <= stopSpeed ? 'berth'
      : remaining < 1050 ? 'approach' : this.started ? 'running' : 'ready'
    return { position, speed, throttle, brake, doors, emergency, elapsed, remaining, limit, phase,
      nextLimit: upcoming?.limit ?? null, limitDistance: upcoming ? upcoming.from - position : 0, stationIndex, scores, dwellRemaining }
  }

  apply(action: Action): Notice | undefined {
    if (action === 'doors') return this.toggleDoors()
    if (this.completed || this.missed) return
    if (action === 'emergency') {
      if (this.emergency) {
        if (this.speed > stopSpeed) return 'emergencyOn'
        this.emergency = false
        this.brake = brakeNotches
        return 'emergencyOff'
      }
      this.throttle = 0
      this.emergency = true
      return 'emergencyOn'
    }
    if (this.emergency) return 'emergencyOn'
    if (action === 'powerDown') this.throttle = Math.max(0, this.throttle - 1)
    if (action === 'brakeDown') this.brake = Math.max(this.doors ? 1 : 0, this.brake - 1)
    if (action === 'powerUp') {
      if (this.doors) return 'doorsLocked'
      this.brake = 0
      this.throttle = Math.min(powerNotches, this.throttle + 1)
      this.started = true
    }
    if (action === 'brakeUp') {
      this.throttle = 0
      this.brake = Math.min(brakeNotches, this.brake + 1)
    }
  }

  private toggleDoors(): Notice | undefined {
    if (this.doors) {
      if (this.dwellRemaining > 0) return 'waitDwell'
      this.doors = false
      if (!this.completed) {
        this.stationIndex++
        this.overspeed = 0
        this.harshTime = 0
      }
      return
    }
    if (this.completed || this.missed) return
    const destination = this.route.stations[this.stationIndex]
    const error = Math.abs(destination.position - this.position)
    if (error > stopTolerance || this.speed > stopSpeed) return 'doorsLocked'
    if (this.brake === 0 && !this.emergency) return 'holdBrake'
    const precision = Math.round(60 * (1 - error / (stopTolerance * 1.3)))
    const compliance = Math.max(0, Math.round(25 - this.overspeed * 1.3))
    const comfort = Math.max(0, Math.round(15 - this.harshTime * 0.65))
    this.scores = [...this.scores, { stationIndex: this.stationIndex, total: precision + compliance + comfort, error, precision, compliance, comfort }]
    this.speed = 0
    this.throttle = 0
    this.doors = true
    this.completed = this.stationIndex === this.route.stations.length - 1
    this.dwellRemaining = this.completed ? 0 : destination.dwellSeconds
  }

  advance(delta: number) {
    this.accumulator += Math.min(0.12, Math.max(0, delta))
    while (this.accumulator >= fixedStep) {
      this.step(fixedStep)
      this.accumulator -= fixedStep
    }
  }

  private step(dt: number) {
    if (this.completed || this.missed) return
    if (this.started) this.elapsed += dt
    if (this.doors) {
      this.dwellRemaining = Math.max(0, this.dwellRemaining - dt)
      return
    }
    if (!this.started && this.throttle === 0) return
    const v = this.speed
    const traction = Math.min(165000, 2900000 / Math.max(1, v)) * this.throttle / powerNotches
    const resistance = 2850 + 105 * v + 9 * v * v
    const grade = this.route.elevation(this.position + 0.5) - this.route.elevation(this.position - 0.5)
    const brakeForce = mass * (this.emergency ? 1.43 : 1.035 * this.brake / brakeNotches)
    const acceleration = (traction - resistance - mass * 9.81 * grade - brakeForce) / mass
    const nextSpeed = Math.max(0, v + acceleration * dt)
    this.speed = nextSpeed
    this.position += (v + nextSpeed) * 0.5 * dt
    if (v * 3.6 > this.route.speedLimit(this.position) + 2) this.overspeed += dt
    if (v > 1.5 && acceleration < -0.95) this.harshTime += dt
    if (this.position > this.route.stations[this.stationIndex].position + stopTolerance) {
      this.emergency = true
      this.throttle = 0
      if (nextSpeed === 0) this.missed = true
    }
  }
}
