import * as T from 'three'
import type { RailRoute, TrackStructure } from '../routes/model'
import { tunnelSpans } from '../routes/rail-cover'
import { stationShoulder } from './station-clearance'
import { laidOutStations } from '../routes/platform-layout'
import { tunnelRightWall } from './tunnel-profile'

export function renderedStructures(route: RailRoute): TrackStructure[] {
  const station = route.stations.find(stop => stop.id === 'putrajaya')
  const tunnels = tunnelSpans(route).filter(([from, to]) => !station
    || !(from <= station.position && to >= station.position && to - from < 200))
  const bridges = route.structures.filter(([from, to, kind]) =>
    kind === 'bridge' && !tunnels.some(([start, end]) => start <= from && to <= end))
  const platforms = laidOutStations(route).filter(station => station.structure === 'elevated')
  if (!platforms.length) return [...tunnels, ...bridges].sort((a, b) => a[0] - b[0])
  const decks: TrackStructure[] = []
  for (const station of platforms) {
    const radius = station.platformLength / 2 + 20
    bridges.push([station.position - radius, station.position + radius, 'bridge'])
  }
  for (const [from, to] of bridges.sort((a, b) => a[0] - b[0])) {
    const previous = decks.at(-1)
    if (previous && from <= previous[1]) decks[decks.length - 1] = [previous[0], Math.max(to, previous[1]), 'bridge']
    else decks.push([from, to, 'bridge'])
  }
  return [...tunnels, ...decks].sort((a, b) => a[0] - b[0])
}

type Track = (position: number, lateral: number, height: number) => T.Vector3

export function makeTunnelShell(group: T.Group, route: RailRoute, track: Track, from: number, to: number, portalStart: boolean, portalEnd: boolean) {
  const positions: number[] = [], indices: number[] = []
  const color: number[] = []
  const topColor = new T.Color('#384149'), wallColor = new T.Color('#424c53')
  const floorColor = new T.Color('#343b40')
  const divisions = Math.max(1, Math.ceil((to - from) / 4))
  const floor = route.fullSceneryClearance
  const pairCount = floor ? 4 : 3
  const rows = divisions + 1
  for (let row = 0; row < rows; row++) {
    const position = T.MathUtils.lerp(from, to, row / divisions)
    const left = -7.19 - 1.7 * stationShoulder(route, position)
    const right = tunnelRightWall(route, position)
    const profile = [
      [left, -.78], [left, 7.12],
      [left, 7.12], [right, 7.12],
      [right, 7.12], [right, -.78],
    ]
    if (floor) profile.push([right, -.28], [left, -.28])
    for (const [i, [x, y]] of profile.entries()) {
      const point = track(position, x, y)
      positions.push(point.x, point.y, point.z)
      const tint = i >= 6 ? floorColor : i === 2 || i === 3 ? topColor : wallColor
      color.push(tint.r, tint.g, tint.b)
    }
    if (row > 0) for (let side = 0; side < pairCount; side++) {
      const b = 2 * (row * pairCount + side), a = b - pairCount * 2
      indices.push(a, a + 1, b, a + 1, b + 1, b)
    }
  }
  const shell = new T.BufferGeometry()
  shell.setIndex(indices)
  shell.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  shell.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  const lining = new T.Mesh(shell, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))
  lining.name = 'tunnel lining'
  group.add(lining)

  const portalVertices: number[] = []
  const addPortal = (s: number) => {
    const left = -7.19 - 1.7 * stationShoulder(route, s)
    const right = tunnelRightWall(route, s)
    const frame = [
      [[left -.48, -.78], [left, -.78], [left, 7.12], [left -.48, 7.12]],
      [[left -.48, 7.12], [right + .48, 7.12], [right + .48, 7.55], [left -.48, 7.55]],
      [[right, -.78], [right + .48, -.78], [right + .48, 7.12], [right, 7.12]],
    ]
    for (const [a, b, c, d] of frame) for (const [x, y] of [a, b, c, a, c, d]) {
      const point = track(s, x, y)
      portalVertices.push(point.x, point.y, point.z)
    }
  }
  if (portalStart) addPortal(from)
  if (portalEnd) addPortal(to)
  if (portalVertices.length) {
    const portal = new T.BufferGeometry()
    portal.setAttribute('position', new T.Float32BufferAttribute(portalVertices, 3))
    portal.computeVertexNormals()
    group.add(new T.Mesh(portal, new T.MeshStandardMaterial({ color: '#858883', side: T.DoubleSide, roughness: .8 })))
  }
}
