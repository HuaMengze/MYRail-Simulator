import type { RailRoute } from '../routes/model'
import type { TrainModel } from '../trains/model'
import { RainMotion, wiperStroke } from './rain-motion'

export function destinationFor(route: RailRoute, direction: 1 | -1) {
  return route.stations[direction === 1 ? route.calls.at(-1)! : route.calls[0]].name
}

// Ambient trains use their own automatic controls. A pooled model can be
// assigned to another working, so never inherit the last train's wipe phase.
const motion = new WeakMap<TrainModel, { id: string; rain: RainMotion }>()
export function updateTrafficExterior(train: TrainModel, route: RailRoute, working: { id: string; direction: 1 | -1 },
  seconds: number, rain: number) {
  if (!train.updateExterior) return
  let controller = motion.get(train)
  if (!controller || controller.id !== working.id) {
    controller = { id: working.id, rain: new RainMotion() }
    motion.set(train, controller)
  }
  const { blade } = controller.rain.update(seconds, rain, 0, 0, 'auto')
  train.updateExterior(destinationFor(route, working.direction), wiperStroke(blade))
}
