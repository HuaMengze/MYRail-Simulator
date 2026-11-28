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

export function integrateMotion(vehicle: VehicleSpec, input: MotionInput, dt: number) {
  const { speed, acceleration, throttle, brake, emergency, intervention, grade } = input
  const { massKg, tractionN, powerW, resistance, serviceDeceleration, emergencyDeceleration, comfortJerk, emergencyJerk } = vehicle
  const traction = Math.min(tractionN, powerW / Math.max(1, speed)) * throttle / powerNotches
  const [constant, linear, quadratic] = resistance
  const runningResistance = constant + linear * speed + quadratic * speed * speed
  const braking = emergency ? emergencyDeceleration : serviceDeceleration * (intervention ? 1 : brake / brakeNotches)
  const target = (traction - runningResistance) / massKg - 9.81 * grade - braking
  const maxChange = (emergency ? emergencyJerk : comfortJerk) * dt
  const change = Math.max(-maxChange, Math.min(maxChange, target - acceleration))
  const nextAcceleration = acceleration + change
  const nextSpeed = Math.max(0, speed + nextAcceleration * dt)
  const distance = (speed + nextSpeed) * .5 * dt
  return { nextSpeed, acceleration: nextAcceleration, change, distance, energyKWh: traction * distance / 3600000 }
}
