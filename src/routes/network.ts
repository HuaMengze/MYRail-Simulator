import { routes } from './erl'
import { putrajayaRoutes } from './putrajaya'

export const networkTransfer = {
  erl: routes.airport.stations.find(station => station.id === 'putrajaya')!,
  mrt: putrajayaRoutes.southbound.stations.at(-1)!,
}
