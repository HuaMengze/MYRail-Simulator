import type { Snapshot, TrainSimulation } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import { serviceStoppingDistance } from '../physics/motion'
import { powerNotches } from '../physics/controls'

export const rideSpeeds = [1, 1.5, 2, 4, 8] as const
export type RideSpeed = typeof rideSpeeds[number]

export function parseRideSpeed(value: string | null): RideSpeed {
  return rideSpeeds.find(rate => String(rate) === value) ?? 1
}

function setNotches(train: TrainSimulation, power: number, brake: number) {
  let { throttle, brake: applied } = train.state
  while (throttle > power) { train.apply('powerDown'); throttle-- }
  while (applied > brake) {
    train.apply('brakeDown')
    const next = train.state.brake
    if (next === applied) break
    applied = next
  }
  while (throttle < power) {
    if (train.apply('powerUp')) break
    throttle++
  }
  while (applied < brake) { train.apply('brakeUp'); applied++ }
}

export function awaitingPassengerClearance(route: RailRoute, state: Snapshot) {
  const departure = state.signals.next
  if (state.speed !== 0 || !departure || departure.departureFrom === undefined || state.remaining >= 3000) return false
  if (Math.abs(state.position - route.stations[departure.departureFrom].position) > 12) return false
  const arrival = route.stations[state.stationIndex].position
  return state.traffic?.blocked.some(id => id >= departure.id && route.signals[id].position < arrival) ?? false
}

export function drivePassengerTrain(train: TrainSimulation) {
  const state = train.state
  const { position, phase, speed, acceleration, remaining, permitted } = state
  if (phase === 'complete' || phase === 'overrun' || state.emergency) return
  if (phase === 'dwelling') {
    if (state.dwellRemaining === 0) train.apply('doors')
    return
  }
  if (phase === 'berth') {
    if (!state.brake) train.apply('brakeUp')
    train.apply('doors')
    return
  }
  if (state.protection === 'intervening') {
    train.apply('acknowledge')
    return
  }
  const departure = state.signals.next?.departureFrom
  if (awaitingPassengerClearance(train.route, state) || (departure !== undefined
    && state.signals.aspect === 'danger' && speed === 0
    && Math.abs(position - train.route.stations[departure].position) <= 12)) {
    setNotches(train, 0, 1)
    return
  }
  // Service brake stopping estimate with the same grade, resistance and jerk
  // parameters as the physics engine. Leave margin for the control interval.
  const grade = train.route.elevation(position + .5) - train.route.elevation(position - .5)
  const stopDistance = serviceStoppingDistance(train.vehicle, speed, acceleration, grade, .15, state.stoppingGrip)
  if ((speed > 0 && remaining < stopDistance + 3) || (speed > 0 && state.brake === 5 && remaining < 75)) {
    setNotches(train, 0, 5)
    return
  }

  const kmh = speed * 3.6
  const maximumSpeed = train.vehicle.maximumSpeedKmh
  if (maximumSpeed !== undefined && permitted >= maximumSpeed && kmh <= maximumSpeed + .1 && remaining >= 55) {
    setNotches(train, powerNotches, 0)
    return
  }
  const target = Math.min(Math.max(0, permitted - 4), remaining < 55 ? 8 : Infinity)
  if (target < 1) setNotches(train, 0, speed > .4 ? 5 : 1)
  else if (kmh > target + .75) setNotches(train, 0, kmh - target > 8 ? 4 : 3)
  else if (kmh < target - 2.5) setNotches(train, remaining < 55 ? 2 : 4, 0)
  else setNotches(train, 0, 0)
}
