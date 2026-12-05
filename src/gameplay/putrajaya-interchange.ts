import { routes } from '../routes/erl'
import { putrajayaRoutes } from '../routes/putrajaya'
import type { DriveRoute } from './drive-catalog'
import { erlFreeOpposingSchedule } from './erl-traffic'
import { putrajayaOpposingSchedule } from './putrajaya-traffic'

export function interchangeService(active: DriveRoute, weekday: number) {
  const mrt = active.serviceId === 'mrt-putrajaya'
  const station = active.stations.find(stop => stop.id === (mrt ? 'mrt-py-35' : 'putrajaya'))
  if (!station) return
  const opposite = mrt ? routes.airport : putrajayaRoutes.northbound
  const mirror = mrt ? routes.city : putrajayaRoutes.southbound
  const otherStop = opposite.stations.find(stop => stop.id === (mrt ? 'putrajaya' : 'mrt-py-35'))!
  const mirrorStop = mirror.stations.find(stop => stop.id === otherStop.id)!
  const clock = { second: 0, weekday }
  const traffic = mrt ? erlFreeOpposingSchedule(routes.airport, clock) : putrajayaOpposingSchedule(putrajayaRoutes.northbound, clock)
  const reverse = mrt ? erlFreeOpposingSchedule(routes.city, clock) : putrajayaOpposingSchedule(putrajayaRoutes.southbound, clock)
  const nearby = (trains: ReturnType<typeof traffic>, stop: number) => trains
    .filter(train => (!mrt || train.service === 'transit') && Math.abs(train.front - stop) < 200)
    .sort((a, b) => Math.abs(a.front - stop) - Math.abs(b.front - stop))[0]
  return {
    route: opposite,
    playerStop: station.position,
    otherStop: otherStop.position,
    prepare: (time: number) => {
      traffic(time)
      reverse(time)
    },
    trainsAt: (time: number) => {
      const inbound = nearby(traffic(time), otherStop.position)
      const outbound = nearby(reverse(time), mirrorStop.position)
      return [
        ...(inbound ? [inbound] : []),
        ...(outbound ? [{ ...outbound, direction: 1 as const, front: otherStop.position + mirrorStop.position - outbound.front }] : []),
      ]
    },
  }
}
