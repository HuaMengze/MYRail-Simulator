import type { RailRoute, Station } from './model'
import { services } from './services'
import type { StationId } from './services'

const connections: Partial<Record<StationId, string>> = {
  sentral: 'KTM Komuter · LRT Kelana Jaya · KL Monorail',
  bandar: 'Terminal Bersepadu Selatan · KTM Komuter · LRT Sri Petaling',
  putrajaya: 'MRT Putrajaya Line',
}

export interface ErlPlatformInfo {
  name: string
  service: string
  destination: string | null
  connection?: string
  platform?: 'A' | 'B'
}

export function erlPlatformInfo(route: RailRoute, station: Station, opposing = false): ErlPlatformInfo | undefined {
  const stationId = services.transit.stopIds.find(id => id === station.id)
  if (!stationId || (route.serviceId !== 'transit' && route.serviceId !== 'express')) return
  if (route.direction !== 'city' && route.direction !== 'airport') return
  const service = route.serviceId === 'express' && services.express.stopIds.some(id => id === stationId)
    ? services.express : services.transit
  const airport = (route.direction === 'airport') !== opposing
  const destination = route.stations.find(stop => stop.id === (airport ? 'terminal2' : 'sentral'))
  if (!destination) return
  return {
    name: station.name, service: service.name, destination: stationId === destination.id ? null : destination.name,
    connection: connections[stationId],
    platform: stationId === 'terminal1' ? service === services.express ? 'A' : 'B' : undefined,
  }
}
