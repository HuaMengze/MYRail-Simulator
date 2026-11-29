import type { VehicleSpec } from './rolling-stock'

// Four cars and 100 km/h are published by MRT Corp. Dimensions and remaining
// performance values are gameplay estimates until more detailed data is available.
export const putrajayaVehicle: VehicleSpec = {
  id: 'mrt-putrajaya-hyundai-rotem',
  consist: { carLength: 22, carPitch: 22.4, carCount: 4, bogieSpacing: 15.2 },
  massKg: 176_000,
  tractionN: 204_000,
  powerW: 3_100_000,
  maximumSpeedKmh: 100,
  resistance: [2750, 100, 10],
  serviceDeceleration: 1.06,
  emergencyDeceleration: 1.4,
  comfortJerk: 0.82,
  emergencyJerk: 2.5,
}
