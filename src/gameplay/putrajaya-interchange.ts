import { routes } from '../routes/erl'
import { putrajayaRoutes } from '../routes/putrajaya'
import type { DriveRoute } from './drive-catalog'
import { erlFreeOpposingSchedule } from './erl-traffic'
import { putrajayaOpposingSchedule } from './putrajaya-traffic'
import type { ServiceClock } from '../environment/clock'

export function interchangeService(active: DriveRoute, origin: () => ServiceClock) {
  const mrt = active.serviceId === 'mrt-putrajaya'
  const station = active.stations.find(stop => stop.id === (mrt ? 'mrt-py-35' : 'putrajaya'))
  if (!station) return
  const opposite = mrt ? routes.airport : putrajayaRoutes.northbound
  const mirror = mrt ? routes.city : putrajayaRoutes.southbound
  const otherStop = opposite.stations.find(stop => stop.id === (mrt ? 'putrajaya' : 'mrt-py-35'))!
  const mirrorStop = mirror.stations.find(stop => stop.id === otherStop.id)!
  const schedule = (clock: ServiceClock) => mrt
    ? [erlFreeOpposingSchedule(routes.airport, clock), erlFreeOpposingSchedule(routes.city, clock)] as const
    : [putrajayaOpposingSchedule(putrajayaRoutes.northbound, clock), putrajayaOpposingSchedule(putrajayaRoutes.southbound, clock)] as const
  let clock = origin()
  let schedules = schedule(clock)
  const currentSchedules = () => {
    const current = origin()
    if (clock !== current) {
      clock = current
      schedules = schedule(clock)
    }
    return schedules
  }
  const nearby = (trains: ReturnType<(typeof schedules)[number]>, stop: number) => trains
    .filter(train => Math.abs(train.front - stop) < 200)
    .sort((a, b) => Math.abs(a.front - stop) - Math.abs(b.front - stop))[0]
  return {
    route: opposite,
    playerStop: station.position,
    otherStop: otherStop.position,
    prepare: (elapsed: number) => {
      for (const schedule of currentSchedules()) schedule(elapsed)
    },
    trainsAt: (elapsed: number) => {
      const [traffic, reverse] = currentSchedules()
      const inbound = nearby(traffic(elapsed), otherStop.position)
      const outbound = nearby(reverse(elapsed), mirrorStop.position)
      return [
        ...(inbound ? [inbound] : []),
        ...(outbound ? [{ ...outbound, direction: 1 as const, front: otherStop.position + mirrorStop.position - outbound.front }] : []),
      ]
    },
  }
}
