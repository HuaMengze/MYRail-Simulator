import { EmuModel } from './emu-model'
import type { FleetModels } from './model'
import { putrajayaVehicle } from './putrajaya-stock'

const appearance = {
  layout: putrajayaVehicle.consist,
  serviceName: 'MRT Putrajaya Line',
  bandColor: '#4c80a1',
}

export function createPutrajayaFleet(): FleetModels {
  return {
    player: new EmuModel(appearance, true),
    preceding: new EmuModel(appearance),
    opposing: new EmuModel(appearance),
  }
}
