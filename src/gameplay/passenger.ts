import type { Snapshot, TrainSimulation } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import { runningResistance, serviceBrakeWorkMargin, serviceStoppingDistance } from '../physics/motion'
import { brakeNotches, powerNotches } from '../physics/controls'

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
  const grade = train.route.elevation(position + .5) - train.route.elevation(position - .5)
  const grip = state.stoppingGrip
  const gated = train.route.stations[state.stationIndex].gateTolerance !== undefined
  // Let the initial approach keep its margin. In the platform, release
  // brake effort as needed to bring the doors onto the queue marks.
  if (speed > 0 && remaining < 48 && (state.brake || speed > 2.2 || remaining < 6)) {
    const stock = train.vehicle
    // A crest at the platform entrance can remove gravity braking before
    // the marker. Use the remaining height change, with a tapering reserve
    // for brake slew and the final 100 ms control interval at gated stops.
    const meanGrade=gated && remaining>.1
      ? (train.route.elevation(position+remaining)-train.route.elevation(position))/remaining : grade
    const free = runningResistance(stock,speed)/stock.massKg + 9.81*meanGrade
    const reserve=gated ? Math.min(remaining*.12,speed*.22) : 0
    const desired = speed**2/(2*Math.max(.02,remaining-reserve))
    const rated = stock.serviceDeceleration * (train.usesAdhesionLimit ? 1 : grip)
    const brake = Math.round((desired-free)*brakeNotches/rated)
    setNotches(train,0,remaining <= .08 ? brakeNotches : Math.max(1,Math.min(brakeNotches,brake)))
    return
  }
  const profileApproach = (train.usesAdhesionLimit && grip < 1 || train.route.electrification === 'third-rail')
    && remaining < speed ** 2 / .70 + 130
  // After a speed restriction lifts on a descent, the train may still be
  // accelerating during the transition from traction to service braking.
  // Reserve the kinetic energy added before acceleration reaches zero.
  const extraSpeed = Math.max(0, acceleration) ** 2 / (2 * train.vehicle.comfortJerk)
  const margin = gated ? 7 + extraSpeed * (speed + extraSpeed / 2) / (train.vehicle.serviceDeceleration * grip) : 3
  const brakeForStation = profileApproach
    ? serviceBrakeWorkMargin(train.vehicle, { speed, acceleration, grade, distance: remaining - margin, grip, controlDelay: .15 },
      distance => train.route.elevation(position + distance)) <= 0
    : remaining < serviceStoppingDistance(train.vehicle, speed, acceleration, grade, .15, grip) + 3
  if (speed > 0 && (brakeForStation || (state.brake === 5 && remaining < 75))) {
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
