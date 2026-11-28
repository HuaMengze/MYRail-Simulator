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
}

function runningResistance(vehicle: VehicleSpec, speed: number) {
  const [constant, linear, quadratic] = vehicle.resistance
  return constant + linear * speed + quadratic * speed * speed
}

export function serviceStoppingDistance(vehicle: VehicleSpec, speed: number, acceleration: number, grade: number, controlDelay: number) {
  const deceleration = Math.max(.55, vehicle.serviceDeceleration + runningResistance(vehicle, speed) / vehicle.massKg + 9.81 * grade)
  const buildUp = Math.max(0, (acceleration + deceleration) / (2 * vehicle.comfortJerk))
  return speed ** 2 / (2 * deceleration) + speed * (buildUp + controlDelay)
}

export function integrateMotion(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  const { speed, acceleration, throttle, brake, emergency, intervention, grade } = input
  const { massKg, tractionN, powerW, serviceDeceleration, emergencyDeceleration, comfortJerk, emergencyJerk } = vehicle
  const resistanceAndSlope = runningResistance(vehicle, speed) / massKg + 9.81 * grade
  const speedGovernor = vehicle.maximumSpeedKmh === undefined ? Infinity : Math.max(-.8, (vehicle.maximumSpeedKmh / 3.6 - speed) * .7)
  const requestedTraction = Math.min(tractionN, powerW / Math.max(1, speed)) * throttle / powerNotches
  const traction = Math.min(requestedTraction, Math.max(0, (speedGovernor + resistanceAndSlope) * massKg))
  const braking = emergency ? emergencyDeceleration : serviceDeceleration * (intervention ? 1 : brake / brakeNotches)
  const target = Math.min(traction / massKg - resistanceAndSlope - braking, speedGovernor)
  const maxChange = (emergency ? emergencyJerk : comfortJerk) * dt
  const change = Math.max(-maxChange, Math.min(maxChange, target - acceleration))
  const nextAcceleration = acceleration + change
  const nextSpeed = Math.max(0, speed + nextAcceleration * dt)
  const distance = (speed + nextSpeed) * .5 * dt
  return { nextSpeed, acceleration: nextAcceleration, change, distance, energyKWh: traction * distance / 3600000 }
}
