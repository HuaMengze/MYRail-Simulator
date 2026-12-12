import { useMemo } from 'react'
import type { RailRoute } from '../routes/model'
import { lineText } from '../locales/messages'
import type { Locale } from '../locales/messages'
import type { DriveRoute } from '../gameplay/drive-catalog'
import { driveRoutesFor, driveServices } from '../gameplay/drive-catalog'
import { networkTransfer } from '../routes/network'
import { northLabel, routeMapText } from '../locales/route-map'

type Projection = (point: { x: number; z: number }) => readonly [number, number]

const sampledPaths = new WeakMap<RailRoute, { x: number; z: number }[]>()
function mapPoints(route: RailRoute) {
  let path = sampledPaths.get(route)
  if (!path) {
    const samples = Math.ceil(route.length / 25)
    path = Array.from({ length: samples + 1 }, (_, i) => route.point(route.length * i / samples))
    sampledPaths.set(route, path)
  }
  return path
}

function fitNorthUp(routes: readonly RailRoute[], size: number, insetX: number, insetY: number): Projection {
  let west = Infinity, east = -Infinity, north = Infinity, south = -Infinity
  for (const route of routes) for (const { x, z } of mapPoints(route)) {
    west = Math.min(west, x)
    east = Math.max(east, x)
    north = Math.min(north, z)
    south = Math.max(south, z)
  }
  const scale = Math.min((size - 2 * insetX) / Math.max(1, east - west), (size - 2 * insetY) / Math.max(1, south - north))
  return ({ x, z }) => [size / 2 + (x - (west + east) / 2) * scale, size / 2 + (z - (north + south) / 2) * scale]
}

function routePath(route: RailRoute, project: Projection) {
  return mapPoints(route).map(point => project(point).map(value => value.toFixed(2)).join(',')).join(' ')
}

function Compass({ locale }: { locale: Locale }) {
  return <g className="map-compass" aria-hidden="true">
    <text x="15" y="16" textAnchor="middle">{northLabel[locale]}</text>
    <path d="M15 36 V22 M11 26 L15 22 L19 26" />
  </g>
}

export function GeographicMap({ route, position, locale, compact = false, activeStop, selectedStop }: {
  route: RailRoute; position?: number; locale: Locale; compact?: boolean; activeStop?: number; selectedStop?: number
}) {
  const size = compact ? 154 : 360
  const map = useMemo(() => {
    const project = fitNorthUp([route], size, compact ? 15 : 25, compact ? 26 : 23)
    return { project, path: routePath(route, project), stations: route.stations.map(station => project(route.point(station.position))) }
  }, [route, compact, size])
  const marker = position === undefined ? undefined : map.project(route.point(Math.max(0, Math.min(position, route.length))))
  const selected = selectedStop ?? activeStop
  const focus = selected !== undefined && route.calls.includes(selected) && !compact ? map.stations[selected] : null
  return <svg className={compact ? 'mini-geo-map' : 'geo-map'} viewBox={`0 0 ${size} ${size}`}
    role={compact ? undefined : 'img'} aria-hidden={compact || undefined} aria-label={compact ? undefined : lineText[locale].map}
    data-map-service={route.serviceId}>
    <Compass locale={locale} />
    <polyline points={map.path} className="map-trace" />
    {route.calls.map(i => {
      const [x, y] = map.stations[i]
      return <circle key={route.stations[i].id} cx={x} cy={y}
        r={i === activeStop ? (compact ? 4.8 : 6.5) : route.calls.length > 12 ? (compact ? 1.55 : 2.5) : 3.2} className={i === activeStop ? 'map-stop active-stop' : 'map-stop'}>
        <title>{route.stations[i].name}</title>
      </circle>
    })}
    {focus && selected !== undefined && <g className="stop-pin">
      <circle cx={focus[0]} cy={focus[1]} r="10" />
      <text x={Math.min(size - 100, Math.max(100, focus[0]))} y={focus[1] < 40 ? focus[1] + 27 : focus[1] - 18} textAnchor="middle">{route.stations[selected].name}</text>
    </g>}
    {marker && <circle cx={marker[0]} cy={marker[1]} r="4" className="map-train" data-testid={compact ? 'map-train' : undefined} />}
  </svg>
}

const networkRoutes = (Object.keys(driveServices) as (keyof typeof driveServices)[]).map(service => driveRoutesFor(service)[0])
const transfer = networkRoutes.flatMap(route => {
  const station = route.stations.findIndex(stop => stop.id === (route.serviceId === 'transit' ? networkTransfer.erl.id : networkTransfer.mrt.id))
  return route.calls.includes(station) ? [route.point(route.stations[station].position)] : []
})
const networkSize = 360
const networkProject = fitNorthUp(networkRoutes, networkSize, 35, 22)
const networkTraces = networkRoutes.map(route => routePath(route, networkProject))
const networkLabels = networkRoutes.filter(route => route.serviceId !== 'express').flatMap(route =>
  [route.stations[0], route.stations.at(-1)!].filter(station => station.id !== networkTransfer.mrt.id).map(station => ({
    id: station.id, name: station.name, xy: networkProject(route.point(station.position)),
  })))

export function NetworkMap({ route, position, locale }: { route: DriveRoute; position: number; locale: Locale }) {
  const t = routeMapText[locale]
  const marker = networkProject(route.point(Math.max(0, Math.min(position, route.length))))
  const [erl, mrt] = transfer.map(networkProject)
  return <svg className="geo-map network-map" viewBox={`0 0 ${networkSize} ${networkSize}`} role="img" aria-label={t.network}>
    <Compass locale={locale} />
    {networkRoutes.map((line, i) => <polyline key={line.serviceId} points={networkTraces[i]} className="map-trace" data-map-service={line.serviceId} />)}
    <line className="map-connection" x1={erl[0]} y1={erl[1]} x2={mrt[0]} y2={mrt[1]}><title>{t.connection}</title></line>
    {networkRoutes.map(line => <g key={line.serviceId} data-map-service={line.serviceId}>
      {line.calls.map(index => {
        const station = line.stations[index]
        const [x, y] = networkProject(line.point(station.position))
        return <circle key={station.id} cx={x} cy={y} r={line.serviceId === 'express' ? 1.6 : line.serviceId === 'mrt-putrajaya' ? 1.9 : 3} className="map-stop">
          <title>{station.name}</title>
        </circle>
      })}
    </g>)}
    {networkLabels.map(({ id, name, xy: [x, y] }) => <text key={id} x={x > networkSize / 2 ? x - 8 : x + 8} y={y + 3} textAnchor={x > networkSize / 2 ? 'end' : 'start'}>{name}</text>)}
    <circle cx={(erl[0] + mrt[0]) / 2} cy={(erl[1] + mrt[1]) / 2} r="5" className="map-interchange" />
    <text x={Math.max(erl[0], mrt[0]) + 9} y={(erl[1] + mrt[1]) / 2 + 3}>{t.connection}</text>
    <circle cx={marker[0]} cy={marker[1]} r="3.8" className="map-train" />
  </svg>
}
