import type { Snapshot } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import type { PassengerDisplayState } from '../trains/model'

export function passengerDisplayFor(route: RailRoute, state: Pick<Snapshot, 'phase' | 'stationIndex'>): PassengerDisplayState {
  switch (state.phase) {
    case 'ready':
      return { status: 'destination', station: route.stations[route.calls.at(-1)!].name }
    case 'overrun':
      return { status: 'interrupted', station: '' }
    case 'berth':
    case 'dwelling':
      return { status: 'arrived', station: route.stations[state.stationIndex].name }
    case 'complete':
      return { status: 'terminus', station: route.stations[state.stationIndex].name }
    default:
      return { status: 'next', station: route.stations[state.stationIndex].name }
  }
}
