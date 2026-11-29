import { serviceRoutes } from '../routes/erl'
import type { Route } from '../routes/erl'
import { services } from '../routes/services'
import { putrajayaRoutes } from '../routes/putrajaya'
import type { PutrajayaRoute } from '../routes/putrajaya'
import { erlVehicle } from '../trains/rolling-stock'
import { putrajayaVehicle } from '../trains/putrajaya-stock'

export type DriveRoute = Route | PutrajayaRoute
export type DriveService = DriveRoute['serviceId']
export type DriveDirection = DriveRoute['direction']

const routeOptions = {
  transit: Object.values(serviceRoutes.transit),
  express: Object.values(serviceRoutes.express),
  'mrt-putrajaya': Object.values(putrajayaRoutes),
} satisfies Record<DriveService, readonly DriveRoute[]>

export const driveServices = {
  transit: services.transit.name,
  express: services.express.name,
  'mrt-putrajaya': putrajayaRoutes.southbound.service,
} satisfies Record<DriveService, string>

export function driveRoutesFor(service: DriveService): readonly DriveRoute[] {
  return routeOptions[service]
}

export function findDriveRoute(service: unknown, direction: unknown): DriveRoute | undefined {
  if (typeof service !== 'string' || !Object.hasOwn(routeOptions, service)) return
  return driveRoutesFor(service as DriveService).find(route => route.direction === direction)
}

export function driveVehicle(route: DriveRoute) {
  return route.serviceId === 'mrt-putrajaya' ? putrajayaVehicle : erlVehicle
}

export function isErlRoute(route: DriveRoute): route is Route {
  return route.serviceId !== 'mrt-putrajaya'
}
