import type { ServiceId } from '../routes/services'
import { EmuModel } from './emu-model'
import type { FleetModels } from './model'

export function createErlFleet(service: ServiceId): FleetModels {
  return {
    player: new EmuModel(service, true),
    preceding: new EmuModel(service),
    opposing: new EmuModel(service === 'transit' ? 'express' : 'transit'),
    createServiceTrain: id => id === 'transit' || id === 'express' ? new EmuModel(id) : undefined,
  }
}
