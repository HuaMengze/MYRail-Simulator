import type { RailRoute } from '../routes/model'
import { brakeNotches, powerNotches } from '../physics/controls'
import { adhesionStatus, integrateMotion } from '../physics/motion'
import type { AdhesionStatus } from '../physics/motion'
import { scoreStop, stopSpeed, stopTolerance } from '../gameplay/stops'
import type { StationScore } from '../gameplay/stops'

import { consistLength } from '../trains/consist'
import type { VehicleSpec } from '../trains/rolling-stock'
import { BlockSignalling } from '../signalling/blocks'
import type { SignalStatus } from '../signalling/blocks'
import { RailTraffic } from './traffic'
import type { TrafficSnapshot } from './traffic'
import type { OpposingSchedule } from './opposing-schedule'
import { mustIntervene, protectionDistance, protectionWarning, supervisedSpeed } from '../signalling/protection'
import { TimetableProgress } from '../gameplay/timetable'
import { checkpointFlag, checkpointList, checkpointNumber, checkpointNumbers, checkpointObject } from './checkpoint-data'
import type { TimetableDiagram, TimetableStatus } from '../gameplay/timetable'

export type Notice = 'doorsLocked' | 'holdBrake' | 'waitDwell' | 'emergencyOn' | 'emergencyOff' | 'signalHold' | 'protectionReset' | 'protectionWait' | 'waitSchedule'
export type Phase = 'ready' | 'running' | 'approach' | 'berth' | 'dwelling' | 'overrun' | 'complete'
export type Action = 'powerUp' | 'powerDown' | 'brakeUp' | 'brakeDown' | 'doors' | 'emergency' | 'acknowledge'
export type RailGripSource = ((simulatedSeconds: number, from: number, to: number) => number) & {
  readonly model: true | 'localized' | 'force-cap'
}
export interface Snapshot {
  position: number
  speed: number
  acceleration: number
  throttle: number
  brake: number
  doors: boolean
  emergency: boolean
  signals: SignalStatus
  permitted: number
  railGrip: number
  adhesion: AdhesionStatus
  stoppingGrip: number
  protection: 'normal' | 'warning' | 'intervening'
  signalPassed: boolean
  traffic: TrafficSnapshot | null
  timetable: TimetableStatus | null
  energyKWh: number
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
const fixedStep = 1 / 120
const lookahead = 1350

export class TrainSimulation<Route extends RailRoute = RailRoute> {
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
  private acceleration = 0
  private throttle = 0
  private brake = 1
  private doors = false
  private emergency = false
  private elapsed = 0
  private dwellRemaining = 0
  private clock = 0
  private intervention = false
  private legInterventions = 0
  private signalPassed = false
  readonly signalling: BlockSignalling
  private readonly traffic: RailTraffic | null
  private readonly timetable: TimetableProgress | null
  private readonly timetableStart: number
  private pendingDeparture: number | null = null
  private energyKWh = 0
  private railGripSource?: RailGripSource

  constructor(readonly route: Route, startIndex: number, readonly vehicle: VehicleSpec, trafficEnabled = true,
    diagram: TimetableDiagram | null = null, private readonly opposingSchedule?: OpposingSchedule) {
    const call = route.calls.indexOf(startIndex)
    if (call < 0 || call >= route.calls.length - 1) throw new RangeError('Invalid starting station')
    if (diagram && startIndex !== (diagram.startIndex ?? route.calls[0])) throw new RangeError('Starting station does not match the timetable')
    this.timetable = diagram ? new TimetableProgress(route, diagram) : null
    this.timetableStart = this.timetable?.read(0, null).time ?? 0
    if (diagram) this.pendingDeparture = startIndex
    this.stationIndex = route.calls[call + 1]
    this.position = route.stations[startIndex].position
    this.signalling = new BlockSignalling(route.signals)
    this.signalling.holdDeparture(startIndex, 20)
    this.traffic = trafficEnabled ? new RailTraffic(route, this.position, consistLength(vehicle.consist)) : null
    if (this.traffic) this.signalling.setTrafficBlocks(this.traffic.blocked)
  }

  checkpoint() {
    const { accumulator, overspeed, harshTime, stationIndex, scores, completed, started, missed,
      position, speed, acceleration, throttle, brake, doors, emergency, elapsed, dwellRemaining,
      clock, intervention, legInterventions, signalPassed, pendingDeparture, energyKWh } = this
    return {
      accumulator, overspeed, harshTime, stationIndex, scores: scores.map(score => ({ ...score })), completed, started, missed,
      position, speed, acceleration, throttle, brake, doors, emergency, elapsed, dwellRemaining,
      clock, intervention, legInterventions, signalPassed, pendingDeparture, energyKWh,
      signalling: this.signalling.checkpoint(), traffic: this.traffic?.checkpoint() ?? null,
      timetable: this.timetable?.checkpoint() ?? null, scheduledOpposing: this.opposingSchedule ? true : undefined,
      gateTolerance: this.route.stations[stationIndex].gateTolerance,
      weatherAdhesion: this.railGripSource?.model,
    }
  }

  static fromCheckpoint<Route extends RailRoute>(route: Route, startIndex: number, diagram: TimetableDiagram | null,
    value: unknown, vehicle: VehicleSpec, opposingSchedule?: OpposingSchedule, railGripSource?: RailGripSource) {
    const save = checkpointObject(value)
    if (save.scheduledOpposing !== (opposingSchedule ? true : undefined)) throw new Error('Invalid saved traffic schedule')
    if (save.weatherAdhesion !== railGripSource?.model) throw new Error('Invalid saved rail conditions')
    const sim = new TrainSimulation(route, startIndex, vehicle, save.traffic !== null, diagram, opposingSchedule)
    if (railGripSource) sim.setRailGripSource(railGripSource)
    const originCall = route.calls.indexOf(startIndex)
    const clock = checkpointNumber(save.clock, [0, 31_536_000])
    const numbers = checkpointNumbers(save, {
      accumulator: [0, fixedStep], overspeed: [0, clock], harshTime: [0, clock],
      stationIndex: [0, route.stations.length - 1, true],
      position: [route.stations[startIndex].position, route.length + 10_000],
      speed: [0, 120], acceleration: [-8, 8], throttle: [0, powerNotches, true], brake: [0, brakeNotches, true],
      elapsed: [0, clock], dwellRemaining: [0, 600], legInterventions: [0, Number.MAX_SAFE_INTEGER, true],
      energyKWh: [0, clock * vehicle.powerW / 3_600_000 + 1],
    })
    const completed = checkpointFlag(save.completed), started = checkpointFlag(save.started), missed = checkpointFlag(save.missed)
    const doors = checkpointFlag(save.doors), emergency = checkpointFlag(save.emergency)
    const intervention = checkpointFlag(save.intervention), signalPassed = checkpointFlag(save.signalPassed)
    const currentCall = route.calls.indexOf(numbers.stationIndex)
    const destination = route.stations[numbers.stationIndex]
    if (currentCall <= originCall || (completed && (currentCall !== route.calls.length - 1 || missed))
      || (doors && (numbers.speed !== 0 || numbers.throttle !== 0 || missed))
      || (!doors && numbers.dwellRemaining > 0) || numbers.dwellRemaining > (completed ? 0 : destination.dwellSeconds)
      || (numbers.throttle > 0 && (numbers.brake > 0 || emergency || intervention)) || (signalPassed && !emergency)
      || (!started && (numbers.elapsed !== 0 || numbers.position !== route.stations[startIndex].position || numbers.speed !== 0))) {
      throw new Error('Inconsistent train state')
    }
    // Legacy MRT saves could already be boarding anywhere in the former 12 m window.
    // Align those stationary trains once, preserving the recorded score and timer.
    if (destination.gateTolerance !== undefined && save.gateTolerance === undefined &&
      numbers.speed === 0 && started && !missed && !signalPassed &&
      (doors || completed || numbers.position > destination.position + destination.gateTolerance) &&
      Math.abs(numbers.position - destination.position) <= stopTolerance) {
      numbers.position = destination.position
    }
    const expectedScores = route.calls.slice(originCall + 1, currentCall + (doors || completed ? 1 : 0))
    const scores = checkpointList(save.scores, expectedScores.length).map((value, index) => {
      const score = checkpointNumbers(checkpointObject(value), {
        stationIndex: [expectedScores[index], expectedScores[index], true], total: [0, 100, true],
        error: [0, stopTolerance], precision: [0, 60, true], compliance: [0, 25, true], comfort: [0, 15, true],
      })
      if (score.total !== score.precision + score.compliance + score.comfort) throw new Error('Invalid stopping score')
      return score
    })
    if (scores.length !== expectedScores.length) throw new Error('Missing stopping score')
    const previousStation = route.calls[currentCall - 1]
    const pendingDeparture = save.pendingDeparture === null ? null : checkpointNumber(save.pendingDeparture, [previousStation, previousStation, true])
    if (sim.timetable) {
      sim.timetable.restore(save.timetable, clock)
      const finishedCalls = completed ? route.calls.length : currentCall - (pendingDeparture === null ? 0 : 1)
      const expectedTimings = finishedCalls - originCall
      if (sim.timetable.checkpoint().length !== expectedTimings) throw new Error('Inconsistent timetable progress')
    } else if (save.timetable !== null || pendingDeparture !== null) throw new Error('Unexpected timetable progress')
    sim.signalling.restore(save.signalling, clock)
    if (sim.traffic) {
      sim.traffic.restore(save.traffic)
      sim.signalling.setTrafficBlocks(sim.traffic.blocked)
    }
    Object.assign(sim, numbers, { clock, scores, completed, started, missed, doors, emergency, intervention, signalPassed, pendingDeparture })
    return sim
  }

  get simulatedSeconds() { return this.clock }
  get usesAdhesionLimit() { return this.railGripSource?.model === 'force-cap' }

  setRailGripSource(source: RailGripSource) { this.railGripSource = source }

  private gripThrough(position: number) {
    return this.railGripSource?.(this.clock, this.position, Math.max(this.position, position)) ?? 1
  }

  private trackGrade(position: number) {
    return this.route.elevation(position + .5) - this.route.elevation(position - .5)
  }

  get state(): Snapshot {
    const { position, speed, acceleration, throttle, brake, doors, emergency, elapsed, stationIndex, scores, dwellRemaining } = this
    const remaining = this.route.stations[stationIndex].position - position
    const limit = this.route.speedLimit(position)
    const signals = this.signalling.read(position, this.clock)
    const railGrip = this.gripThrough(position)
    const stoppingGrip = this.gripThrough(this.route.stations[stationIndex].position)
    const permitted = this.permittedSpeed(limit, signals)
    const protection = this.intervention ? 'intervening' : speed * 3.6 > permitted + protectionWarning ? 'warning' : 'normal'
    const upcoming = this.route.speedZones.find(zone => zone.from > position && zone.from - position <= lookahead && zone.limit < limit)
    const phase: Phase = this.completed ? 'complete' : this.missed ? 'overrun' : doors ? 'dwelling'
      : Math.abs(remaining) <= (this.route.stations[stationIndex].gateTolerance ?? stopTolerance) && speed <= stopSpeed ? 'berth'
      : remaining < 1050 ? 'approach' : this.started ? 'running' : 'ready'
    const adhesion = this.usesAdhesionLimit && railGrip < 1 && !doors && !this.completed && !this.missed
      ? adhesionStatus(this.vehicle, { speed, acceleration, throttle, brake, emergency, intervention: this.intervention,
        grade: this.trackGrade(position), grip: railGrip, limitByAdhesion: true }, fixedStep) : 'normal'
    const opposing = this.opposingSchedule?.(this.timetableStart + this.clock)
    const traffic = this.traffic?.snapshot(position, opposing) ?? (opposing ? {
      trains: opposing, siding: null, turnout: 'main' as const, blocked: [], occupyingAhead: false, scheduledOpposing: true,
    } : null)
    return { position, speed, acceleration, throttle, brake, doors, emergency, signals, permitted, railGrip, adhesion, stoppingGrip, protection, signalPassed: this.signalPassed, traffic, elapsed, remaining, limit, phase,
      timetable: this.timetable?.read(this.clock, doors && !this.completed ? stationIndex : this.pendingDeparture) ?? null, energyKWh: this.energyKWh,
      nextLimit: upcoming?.limit ?? null, limitDistance: upcoming ? upcoming.from - position : 0, stationIndex, scores, dwellRemaining }
  }

  apply(action: Action): Notice | undefined {
    if (action === 'doors') return this.toggleDoors()
    if (this.completed || this.missed) return
    if (this.signalPassed) return 'signalHold'
    if (action === 'acknowledge') {
      if (!this.intervention) return
      const permitted = this.permittedSpeed(this.route.speedLimit(this.position), this.signalling.read(this.position, this.clock))
      if (this.emergency || permitted === 0 || this.speed * 3.6 > permitted + 0.5) return 'protectionWait'
      this.intervention = false
      return 'protectionReset'
    }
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
    if (action === 'brakeDown') this.brake = Math.max(this.doors || this.departureWait() > 0 ? 1 : 0, this.brake - 1)
    if (action === 'powerUp') {
      if (this.doors) return 'doorsLocked'
      if (this.departureWait() > 0) return 'waitSchedule'
      if (this.intervention) return 'protectionWait'
      if (this.permittedSpeed(this.route.speedLimit(this.position), this.signalling.read(this.position, this.clock)) === 0) return 'signalHold'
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
        if (this.timetable) this.pendingDeparture = this.stationIndex
        this.signalling.holdDeparture(this.stationIndex, this.clock + 16)
        this.stationIndex = this.route.calls[this.route.calls.indexOf(this.stationIndex) + 1]
        this.overspeed = 0
        this.harshTime = 0
        this.legInterventions = 0
      }
      return
    }
    if (this.completed || this.missed || this.signalPassed) return
    const destination = this.route.stations[this.stationIndex]
    const error = Math.abs(destination.position - this.position)
    if (error > (destination.gateTolerance ?? stopTolerance) || this.speed > stopSpeed) return 'doorsLocked'
    if (this.brake === 0 && !this.emergency) return 'holdBrake'
    this.scores = [...this.scores, scoreStop(this.stationIndex, error, this.overspeed, this.legInterventions, this.harshTime)]
    this.acceleration = 0
    this.throttle = 0
    this.doors = true
    this.completed = this.stationIndex === this.route.stations.length - 1
    if (this.completed) this.timetable?.record(this.clock, this.stationIndex, 'arrival')
    this.dwellRemaining = this.completed ? 0 : destination.dwellSeconds
  }

  advance(delta: number, driver?: (train: TrainSimulation) => void, timeScale = 1) {
    const scale = Number.isFinite(timeScale) ? Math.min(8, Math.max(1, timeScale)) : 1
    this.accumulator += Math.min(0.12, Math.max(0, delta)) * scale
    while (this.accumulator >= fixedStep) {
      if (driver && Math.round(this.clock / fixedStep) % 12 === 0 && !this.completed && !this.missed) driver(this)
      this.step(fixedStep)
      this.accumulator -= fixedStep
    }
  }

  private permittedSpeed(limit: number, signals: SignalStatus) {
    const danger = this.signalling.dangerPosition(signals)
    const horizon = this.position + protectionDistance(Math.max(limit, this.speed * 3.6))
    return supervisedSpeed(this.position, limit, this.route.speedZones, danger, this.gripThrough(Math.min(danger, horizon)))
  }

  private departureWait() {
    return this.pendingDeparture === null ? 0 : this.timetable?.waitForDeparture(this.clock, this.pendingDeparture) ?? 0
  }

  private step(dt: number) {
    if (this.completed || this.missed) return
    this.clock += dt
    if (this.traffic) {
      this.traffic.step(dt)
      this.signalling.setTrafficBlocks(this.traffic.blocked)
    }
    if (this.started) this.elapsed += dt
    if (this.doors) {
      this.dwellRemaining = Math.max(0, this.dwellRemaining - dt)
      return
    }
    if (!this.started && this.throttle === 0) return
    const v = this.speed
    const signals = this.signalling.read(this.position, this.clock)
    const grip = this.gripThrough(this.position)
    const permitted = this.permittedSpeed(this.route.speedLimit(this.position), signals)
    if (!this.intervention && mustIntervene(v * 3.6, permitted)) {
      this.intervention = true
      this.legInterventions++
      this.throttle = 0
    }
    const grade = this.trackGrade(this.position)
    const { nextSpeed, acceleration, change, distance, energyKWh } = integrateMotion(this.vehicle, {
      speed: v, grade, acceleration: this.acceleration, throttle: this.throttle,
      brake: this.brake, emergency: this.emergency, intervention: this.intervention, grip,
      limitByAdhesion: this.usesAdhesionLimit,
    }, dt)
    this.speed = nextSpeed
    this.acceleration = nextSpeed === 0 ? 0 : acceleration
    this.position += distance
    this.energyKWh += energyKWh
    if (this.pendingDeparture !== null && nextSpeed >= 0.25) {
      this.timetable?.record(this.clock, this.pendingDeparture, 'departure')
      this.pendingDeparture = null
    }
    if (v * 3.6 > this.route.speedLimit(this.position) + 2) this.overspeed += dt
    if (v > 1.5 && (acceleration < -0.95 || Math.abs(change / dt) > 0.9)) this.harshTime += dt
    if (signals.aspect === 'danger' && signals.next && this.position > signals.next.position) this.signalPassed = true
    const stop = this.route.stations[this.stationIndex]
    if (this.signalPassed || this.position > stop.position + (stop.gateTolerance ?? stopTolerance)) {
      this.emergency = true
      this.throttle = 0
      if (nextSpeed === 0) this.missed = true
    }
  }
}
