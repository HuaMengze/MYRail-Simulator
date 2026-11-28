import { erlConsist } from './consist'
import type { ConsistLayout } from './consist'

export interface VehicleSpec {
  readonly id: string
  readonly consist: ConsistLayout
  readonly massKg: number
  readonly tractionN: number
  readonly powerW: number
  readonly maximumSpeedKmh?: number
  readonly resistance: readonly [constantN: number, linear: number, quadratic: number]
  readonly serviceDeceleration: number
  readonly emergencyDeceleration: number
  readonly comfortJerk: number
  readonly emergencyJerk: number
}

// Gameplay parameters for the current ERL train. These values are estimates.
export const erlVehicle: VehicleSpec = {
  id: 'erl-emu-simulation',
  consist: erlConsist,
  massKg: 186000,
  tractionN: 200000,
  powerW: 4700000,
  maximumSpeedKmh: 140,
  resistance: [2850, 105, 9],
  serviceDeceleration: 1.035,
  emergencyDeceleration: 1.43,
  comfortJerk: 0.8,
  emergencyJerk: 2.6,
}
