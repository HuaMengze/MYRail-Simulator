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
}

function runningResistance(vehicle: VehicleSpec, speed: number) {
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

export function serviceStoppingDistance(vehicle: VehicleSpec, speed: number, acceleration: number, grade: number, controlDelay: number, grip = 1) {
  const deceleration = Math.max(.55, vehicle.serviceDeceleration * grip + runningResistance(vehicle, speed) / vehicle.massKg + 9.81 * grade)
  const buildUp = Math.max(0, (acceleration + deceleration) / (2 * vehicle.comfortJerk))
  return speed ** 2 / (2 * deceleration) + speed * (buildUp + controlDelay)
}

export function integrateMotion(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  const { speed, acceleration, throttle, brake, emergency, intervention, grade, grip = 1 } = input
  const { massKg, tractionN, powerW, serviceDeceleration, emergencyDeceleration, comfortJerk, emergencyJerk } = vehicle
  const resistanceAndSlope = runningResistance(vehicle, speed) / massKg + 9.81 * grade
  const speedGap = vehicle.maximumSpeedKmh === undefined ? Infinity : vehicle.maximumSpeedKmh / 3.6 - speed
  const speedGovernor = governedAcceleration(speedGap, comfortJerk, dt)
  const requestedTraction = Math.min(tractionN, powerW / Math.max(1, speed)) * throttle / powerNotches * grip
  const traction = Math.min(requestedTraction, Math.max(0, (speedGovernor + resistanceAndSlope) * massKg))
  const braking = grip * (emergency ? emergencyDeceleration : serviceDeceleration * (intervention ? 1 : brake / brakeNotches))
  const target = Math.min(traction / massKg - resistanceAndSlope - braking, speedGovernor)
  const maxChange = (emergency ? emergencyJerk : comfortJerk) * dt
  const change = Math.max(-maxChange, Math.min(maxChange, target - acceleration))
  const nextAcceleration = acceleration + change
  const nextSpeed = Math.max(0, speed + nextAcceleration * dt)
  const distance = (speed + nextSpeed) * .5 * dt
  return { nextSpeed, acceleration: nextAcceleration, change, distance, energyKWh: traction * distance / 3600000 }
}
