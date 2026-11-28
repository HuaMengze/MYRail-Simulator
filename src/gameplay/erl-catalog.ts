import { serviceRoutes } from '../routes/erl'
import type { Direction } from '../routes/erl'
import type { ServiceId } from '../routes/services'
import { erlVehicle } from '../trains/rolling-stock'
import type { VehicleSpec } from '../trains/rolling-stock'

const stock: Record<ServiceId, readonly VehicleSpec[]> = { transit: [erlVehicle], express: [erlVehicle] }

export function findErlRoute(service: unknown, direction: unknown) {
  if (typeof service !== 'string' || typeof direction !== 'string' || !Object.hasOwn(serviceRoutes, service)) return
  const variants = serviceRoutes[service as ServiceId]
  return Object.hasOwn(variants, direction) ? variants[direction as Direction] : undefined
}

export function vehicleForService(service: ServiceId): VehicleSpec
export function vehicleForService(service: ServiceId, savedId: unknown): VehicleSpec | undefined
export function vehicleForService(service: ServiceId, savedId?: unknown) {
  const choices = stock[service]
  return savedId === undefined ? choices[0] : choices.find(vehicle => vehicle.id === savedId)
}
