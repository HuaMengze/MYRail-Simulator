import type { Group, Object3D } from 'three'
import type { ConsistLayout } from './consist'

export const seatViews = ['leftSeat', 'aisleSeat', 'rightSeat'] as const
export type SeatView = typeof seatViews[number]
export type DoorSide = 'left' | 'right'
export type SeatCameras = Record<SeatView, { eye: readonly [number, number, number]; target: readonly [number, number, number] }>
export interface PassengerDisplayState {
  readonly status: 'destination' | 'next' | 'arrived' | 'terminus' | 'interrupted'
  readonly station: string
}

export interface TrainModel {
  readonly root: Group
  readonly cars: readonly Group[]
  readonly bogies?: readonly (readonly [Group, Group])[]
  readonly layout: ConsistLayout
  readonly doorCenters?: readonly number[]
  readonly connections?: readonly Object3D[]
  readonly observation?: { readonly car: number; readonly seats: SeatCameras; readonly coaches?: readonly number[] }
  animateDoors(amount: number, side?: DoorSide): void
  /** Normalized stroke from the parked position to full sweep. */
  updateExterior?(destination: string, sweep: number): void
  updatePassengerDisplay?(display: PassengerDisplayState): void
}

export interface FleetModels {
  readonly player: TrainModel
  readonly preceding: { readonly service: string; readonly model: TrainModel }
  readonly opposing: { readonly service: string; readonly model: TrainModel }
  createServiceTrain?(service: string): TrainModel | undefined
}
