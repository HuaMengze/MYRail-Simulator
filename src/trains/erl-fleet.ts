import type { ServiceId } from '../routes/services'
import { EmuModel } from './emu-model'
import type { FleetModels } from './model'

export function createErlFleet(service: ServiceId): FleetModels {
  const opposite = service === 'transit' ? 'express' : 'transit'
  return {
    player: new EmuModel(service, true),
    preceding: { service, model: new EmuModel(service) },
    opposing: { service: opposite, model: new EmuModel(opposite) },
    createServiceTrain: id => id === 'transit' || id === 'express' ? new EmuModel(id) : undefined,
  }
}
