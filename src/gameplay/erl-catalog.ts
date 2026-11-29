import { serviceRoutes } from '../routes/erl'
import type { Direction } from '../routes/erl'
import type { Route } from '../routes/erl'
import type { ServiceId } from '../routes/services'
import { erlVehicle } from '../trains/rolling-stock'
import type { VehicleSpec } from '../trains/rolling-stock'

const stock: Record<ServiceId, readonly VehicleSpec[]> = { transit: [erlVehicle], express: [erlVehicle] }

// Per stop-to-stop leg, measured with the automatic driver on a clear line.
const tractionReference = {
  transit: { airport: [88, 156.4, 125.3, 94.5, 43.8], city: [50, 86.7, 122.5, 169, 85.8] },
  express: { airport: [364.9, 43.9], city: [50, 360.1] },
}

export function erlTractionReference(route: Route, startIndex: number, vehicle: VehicleSpec) {
  if (vehicle !== erlVehicle || route !== serviceRoutes[route.serviceId][route.direction]) return
  const firstLeg = route.calls.indexOf(startIndex)
  if (firstLeg < 0) return
  return tractionReference[route.serviceId][route.direction].slice(firstLeg).reduce((sum, kWh) => sum + kWh, 0)
}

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
