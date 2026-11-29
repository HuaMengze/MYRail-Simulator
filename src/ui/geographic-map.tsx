import { useMemo } from 'react'
import type { RailRoute } from '../routes/model'
import { routes } from '../routes/erl'
import { networkTransfer } from '../routes/network'
import { putrajayaRoutes } from '../routes/putrajaya'
import { lineText } from '../locales/messages'
import type { Locale } from '../locales/messages'

export function GeographicMap({ route, position, locale, next }: { route: RailRoute; position: number; locale: Locale; next?: number }) {
  const compact = next !== undefined
  const width = compact ? 300 : 122
  const height = compact ? 54 : 104
  const map = useMemo(() => {
    const start = route.point(0)
    const end = route.point(route.length)
    const angle = compact ? Math.atan2(end.z - start.z, end.x - start.x) : 0
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const rotate = (x: number, z: number) => [x * cos + z * sin, z * cos - x * sin]
    const points = route.mapTrace.map(([, x, z]) => rotate(x, z))
    const mrt = compact ? [] : putrajayaRoutes.southbound.mapTrace.map(([, x, z]) => rotate(x, z))
    const bounds = points.concat(mrt)
    const xs = bounds.map(([x]) => x)
    const ys = bounds.map(([, y]) => y)
    const left = Math.min(...xs)
    const right = Math.max(...xs)
    const top = Math.min(...ys)
    const bottom = Math.max(...ys)
    const scale = Math.min((width - 22) / Math.max(1, right - left), (height - 16) / Math.max(1, bottom - top))
    const fit = ([x, y]: number[]) => [width / 2 + (x - (left + right) / 2) * scale, height / 2 + (y - (top + bottom) / 2) * scale]
    const project = ({ x, z }: { x: number; z: number }) => fit(rotate(x, z))
    const path = (line: number[][]) => line.map(point => fit(point).map(value => value.toFixed(2)).join(',')).join(' ')
    const mrtRoute = putrajayaRoutes.southbound
    const mrtStops = compact ? [] : mrtRoute.stations.map(station => ({
      ...station, screen: project(mrtRoute.point(station.position)),
    }))
    const transfer = [routes.airport.point(networkTransfer.erl.position), mrtRoute.point(networkTransfer.mrt.position)]
      .map(point => rotate(point.x, point.z))
    return { project, path: path(points), mrt: path(mrt), mrtStops, transfer: path(transfer),
      stations: route.stations.map(station => project(route.point(station.position))) }
  }, [route, compact, width, height])
  const [cx, cy] = map.project(route.point(Math.max(0, Math.min(position, route.length))))
  return <svg className={compact ? 'mini-geo-map' : 'geo-map'} viewBox={`0 0 ${width} ${height}`}
    role={compact ? undefined : 'img'} aria-hidden={compact || undefined} aria-label={compact ? undefined : lineText[locale].map}>
    {!compact && <>
      <path d="M14 22 V12 M11 15 L14 12 L17 15" className="map-north" />
      <text x="14" y="30" textAnchor="middle">N</text>
    </>}
    <polyline points={map.path} className="map-trace" />
    {!compact && <>
      <polyline points={map.mrt} fill="none" stroke="#ffcc00" strokeWidth="1.3" />
      {map.mrtStops.map(({ id, name, screen: [x, y] }) => <circle key={id} cx={x} cy={y} r="0.8" fill="#ffdf56"><title>{name}</title></circle>)}
      <polyline points={map.transfer} fill="none" stroke="white" strokeWidth="1.8" />
    </>}
    {map.stations.map(([x, y], i) => <circle key={route.stations[i].id} cx={x} cy={y}
      r={i === next ? 3.6 : 2.6} className={'map-stop' + (i === next ? ' next-stop' : compact && !route.calls.includes(i) ? ' pass-stop' : '')}>
      <title>{route.stations[i].name}</title>
    </circle>)}
    <circle cx={cx} cy={cy} r="4" className="map-train" data-testid={compact ? 'map-train' : undefined} />
  </svg>
}
