import { routes } from '../routes/erl'
import { putrajayaRoutes } from '../routes/putrajaya'
import type { DriveRoute } from './drive-catalog'
import { erlOpposingSchedule } from './erl-traffic'
import { publishedDiagrams } from './erl-timetable'
import { putrajayaOpposingSchedule } from './putrajaya-traffic'

export function interchangeService(active: DriveRoute, weekday: number) {
  const mrt = active.serviceId === 'mrt-putrajaya'
  const station = active.stations.find(stop => stop.id === (mrt ? 'mrt-py-35' : 'putrajaya'))
  if (!station) return
  const opposite = mrt ? routes.airport : putrajayaRoutes.northbound
  const otherStop = opposite.stations.find(stop => stop.id === (mrt ? 'putrajaya' : 'mrt-py-35'))!
  const day = weekday === 0 || weekday === 6 ? 'weekend' : 'weekday'
  const traffic = mrt ? erlOpposingSchedule(routes.airport, publishedDiagrams('transit', 'airport', day)[0])
    : putrajayaOpposingSchedule(putrajayaRoutes.northbound, { second: 0, weekday })
  return {
    route: opposite,
    playerStop: station.position,
    otherStop: otherStop.position,
    trainAt: (clock: number) => traffic(clock)
      .filter(train => !mrt || train.service === 'transit')
      .find(train => Math.abs(train.front - otherStop.position) < 200),
  }
}
