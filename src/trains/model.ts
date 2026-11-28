import type { Group } from 'three'
import type { ConsistLayout } from './consist'

export interface TrainModel {
  readonly root: Group
  readonly cars: readonly Group[]
  readonly layout: ConsistLayout
  animateDoors(amount: number): void
}

export interface FleetModels {
  readonly player: TrainModel
  readonly preceding: TrainModel
  readonly opposing: TrainModel
}
