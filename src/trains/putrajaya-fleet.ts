import { EmuModel } from './emu-model'
import type { EmuAppearance } from './emu-model'
import type { FleetModels } from './model'
import { putrajayaVehicle } from './putrajaya-stock'
import { putrajayaGold, putrajayaNose, putrajayaRed, putrajayaSkirt } from './putrajaya-body'

const appearance: EmuAppearance = {
  layout: putrajayaVehicle.consist,
  serviceName: 'MRT Putrajaya Line',
  bandColor: putrajayaRed,
  doorColor: putrajayaGold,
  sillColor: putrajayaSkirt,
  coach: {
    doors: [-7.5, -2.5, 2.5, 7.5], windows: [-5, 0, 5], longitudinalSeats: true,
    seatCameras: {
      leftSeat: { eye: [-.72, 2, .14], target: [-1.85, 1.90, .04] },
      aisleSeat: { eye: [0, 2.12, 7.85], target: [0, 1.88, -3] },
      rightSeat: { eye: [.72, 2, .14], target: [1.85, 1.90, .04] },
    },
  },
  makeCabEnd: putrajayaNose,
}

export function createPutrajayaFleet(): FleetModels {
  return {
    player: new EmuModel(appearance, true),
    preceding: { service: 'mrt-putrajaya', model: new EmuModel(appearance) },
    opposing: { service: 'mrt-putrajaya', model: new EmuModel(appearance) },
    createServiceTrain: service => service === 'mrt-putrajaya' ? new EmuModel(appearance) : undefined,
  }
}

export function createPutrajayaTrain() {
  return new EmuModel(appearance)
}
