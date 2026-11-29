import type { Snapshot } from '../engine/simulation'
import { networkTransfer } from '../routes/network'
import { driveRoutesFor } from './drive-catalog'
import type { DriveRoute } from './drive-catalog'

export function passengerTransfers(route: DriveRoute, state: Pick<Snapshot, 'phase' | 'doors' | 'stationIndex'>) {
  if (!state.doors || (state.phase !== 'dwelling' && state.phase !== 'complete')) return []
  const station = route.stations[state.stationIndex]
  if (!station) return []
  const fromTransit = route.serviceId === 'transit' && station.id === networkTransfer.erl.id
  const fromMrt = route.serviceId === 'mrt-putrajaya' && station.id === networkTransfer.mrt.id
  if (!fromTransit && !fromMrt) return []

  const connectingService = fromTransit ? 'mrt-putrajaya' : 'transit'
  const connectingStation = fromTransit ? networkTransfer.mrt.id : networkTransfer.erl.id
  return driveRoutesFor(connectingService).flatMap(route => {
    const startIndex = route.stations.findIndex(station => station.id === connectingStation)
    return route.calls.slice(0, -1).includes(startIndex) ? [{ route, startIndex }] : []
  })
}
