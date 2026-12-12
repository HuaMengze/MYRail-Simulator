import type { VehicleSpec } from '../trains/rolling-stock'
import { brakeNotches, powerNotches } from './controls'

interface MotionInput {
  speed: number
  acceleration: number
  throttle: number
  brake: number
  emergency: boolean
  intervention: boolean
  grade: number
  grip?: number
  limitByAdhesion?: boolean
}

export type AdhesionStatus = 'normal' | 'tractionLimited' | 'brakeLimited'

export function runningResistance(vehicle: VehicleSpec, speed: number) {
  const [constant, linear, quadratic] = vehicle.resistance
  return constant + linear * speed + quadratic * speed * speed
}

function governedAcceleration(gap: number, jerk: number, dt: number) {
  if (gap <= 0) return Math.max(-.8, gap * .7)
  if (gap === Infinity || jerk <= 0 || dt <= 0) return Infinity
  const tickChange = jerk * dt
  // Invert the sum of the positive acceleration steps needed to reach zero
  // acceleration at the speed cap. A continuous curve can overshoot by a fraction of a tick.
  const steps = Math.max(1, Math.ceil((Math.sqrt(1 + 8 * (gap / (tickChange * dt))) - 1) / 2))
  return gap / (steps * dt) + tickChange * (steps - 1) / 2
}

export function serviceStoppingDistance(vehicle: VehicleSpec, speed: number, acceleration: number,
  grade: number, controlDelay: number, grip = 1) {
  const deceleration = Math.max(.55, vehicle.serviceDeceleration * grip + runningResistance(vehicle, speed) / vehicle.massKg + 9.81 * grade)
  const buildUp = Math.max(0, (acceleration + deceleration) / (2 * vehicle.comfortJerk))
  return speed ** 2 / (2 * deceleration) + speed * (buildUp + controlDelay)
}

interface ServiceBrakeApproach {
  speed: number
  acceleration: number
  grade: number
  distance: number
  grip: number
  controlDelay: number
}

/** Braking work minus kinetic energy, per kilogram, up to the stop. */
export function serviceBrakeWorkMargin(vehicle: VehicleSpec, approach: ServiceBrakeApproach, elevationAt: (distance: number) => number) {
  const { speed, acceleration, grade, distance, grip, controlDelay } = approach
  const flatRetardation = vehicle.serviceDeceleration * grip + runningResistance(vehicle, 0) / vehicle.massKg
  const currentRetardation = Math.max(0, flatRetardation + 9.81 * grade)
  const buildUp = Math.max(0, (acceleration + currentRetardation) / (2 * vehicle.comfortJerk))
  const end = Math.max(0, distance)
  const ready = Math.min(end, speed * (buildUp + controlDelay))
  // Gravity contributes work through the actual change in elevation over the braking interval.
  const brakingWork = flatRetardation * (end - ready) + 9.81 * (elevationAt(end) - elevationAt(ready))
  return brakingWork - speed ** 2 / 2
}

function motionForces(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  const { speed, throttle, brake, emergency, intervention, grade, grip = 1, limitByAdhesion } = input
  const { massKg, tractionN, powerW, serviceDeceleration, emergencyDeceleration, comfortJerk } = vehicle
  const resistanceAndSlope = runningResistance(vehicle, speed) / massKg + 9.81 * grade
  const speedGap = vehicle.maximumSpeedKmh === undefined ? Infinity : vehicle.maximumSpeedKmh / 3.6 - speed
  const speedGovernor = governedAcceleration(speedGap, comfortJerk, dt)
  const ratedTraction = Math.min(tractionN, powerW / Math.max(1, speed))
  const requestedTraction = ratedTraction * throttle / powerNotches
  const governedTraction = Math.max(0, (speedGovernor + resistanceAndSlope) * massKg)
  const traction = limitByAdhesion
    ? Math.min(requestedTraction, governedTraction, ratedTraction * grip)
    : Math.min(requestedTraction * grip, governedTraction)
  const ratedBraking = emergency ? emergencyDeceleration : serviceDeceleration
  const requestedBraking = ratedBraking * (emergency || intervention ? 1 : brake / brakeNotches)
  const braking = limitByAdhesion ? Math.min(requestedBraking, ratedBraking * grip) : requestedBraking * grip
  const target = Math.min(traction / massKg - resistanceAndSlope - braking, speedGovernor)
  const adhesion: AdhesionStatus = limitByAdhesion && speed > .25 && requestedBraking - braking > .01 ? 'brakeLimited'
    : limitByAdhesion && Math.min(requestedTraction, governedTraction) - traction > massKg * .01 ? 'tractionLimited'
      : 'normal'
  return { target, traction, adhesion }
}

export function adhesionStatus(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  return motionForces(vehicle, input, dt).adhesion
}

export function integrateMotion(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  const { speed, acceleration, emergency } = input
  const { comfortJerk, emergencyJerk } = vehicle
  const { target, traction } = motionForces(vehicle, input, dt)
  const maxChange = (emergency ? emergencyJerk : comfortJerk) * dt
  const change = Math.max(-maxChange, Math.min(maxChange, target - acceleration))
  const nextAcceleration = acceleration + change
  const nextSpeed = Math.max(0, speed + nextAcceleration * dt)
  const distance = (speed + nextSpeed) * .5 * dt
  return { nextSpeed, acceleration: nextAcceleration, change, distance, energyKWh: traction * distance / 3600000 }
}
