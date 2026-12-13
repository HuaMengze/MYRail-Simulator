import { buildMrtBore } from './mrt-bore'
import * as T from 'three'
import type { RailRoute, TrackStructure } from '../routes/model'
import { tunnelSpans } from '../routes/rail-cover'
import { stationShoulder } from './station-clearance'
import { laidOutStations, opposingTrackHeight } from '../routes/platform-layout'
import { tunnelRightWall, tunnelStationLight } from './tunnel-profile'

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

const stackedSlabHeight = 7.9
const stackedSlabUnderside = -.58

type Track = (position: number, lateral: number, height: number) => T.Vector3

export function tunnelCrossSection(route: RailRoute, position: number) {
  const other = opposingTrackHeight(route, position)
  return { left: -7.19 - 1.7 * stationShoulder(route, position), right: tunnelRightWall(route, position),
    other, ceiling: 7.12 + Math.max(0, other), bottom: Math.min(0, other) }
}

export function tunnelCeilingAtTrackLevel(route: RailRoute, position: number, railHeight: number) {
  const section = tunnelCrossSection(route, position)
  const upper = Math.max(0, section.other)
  return Math.abs(section.other) >= stackedSlabHeight && railHeight < upper
    ? upper + stackedSlabUnderside : section.ceiling
}

export function makeTunnelShell(group: T.Group, route: RailRoute, track: Track, from: number, to: number, portalStart: boolean, portalEnd: boolean, finish?: T.Texture) {
  if(route.electrification==='third-rail')buildMrtBore(group,route,track,from,to)
  const positions: number[] = [], indices: number[] = [], divider: number[] = []
  const color: number[] = [], uv: number[] = []
  const topColor = new T.Color('#384149'), wallColor = new T.Color('#424c53')
  const floorColor = new T.Color('#343b40')
  const litWall = new T.Color('#aebbc0'), litSoffit = new T.Color('#778993'), tint = new T.Color()
  const divisions = Math.max(1, Math.ceil((to - from) / 4))
  const floor = route.fullSceneryClearance
  const pairCount = floor ? 4 : 3
  const rows = divisions + 1
  for (let row = 0; row < rows; row++) {
    const position = T.MathUtils.lerp(from, to, row / divisions)
    const { left, right, other, ceiling, bottom } = tunnelCrossSection(route, position)
    const glow = tunnelStationLight(route, position)
    const profile = [
      [left, bottom - .78], [left, ceiling],
      [left, ceiling], [right, ceiling],
      [right, ceiling], [right, bottom - .78],
    ]
    if (floor) profile.push([right, bottom - .28], [left, bottom - .28])
    for (const [i, [x, y]] of profile.entries()) {
      const point = track(position, x, y)
      positions.push(point.x, point.y, point.z)
      const soffit = i === 2 || i === 3
      uv.push(position / 10, i === 0 || i === 5 || i === 2 || i === 6 ? 0 : 1)
      tint.copy(i >= 6 ? floorColor : soffit ? topColor : wallColor)
      if (i < 6) tint.lerp(soffit ? litSoffit : litWall, glow)
      if (i === 0 || i === 5) tint.multiplyScalar(.54)
      color.push(tint.r, tint.g, tint.b)
    }
    if (row > 0) for (let side = 0; side < pairCount; side++) {
      const b = 2 * (row * pairCount + side), a = b - pairCount * 2
      indices.push(a, a + 1, b, a + 1, b + 1, b)
    }
    if (row > 0 && Math.abs(other) >= stackedSlabHeight) {
      const previous = T.MathUtils.lerp(from, to, (row - 1) / divisions)
      const previousOther = opposingTrackHeight(route, previous)
      if (Math.abs(previousOther) >= stackedSlabHeight) {
        // The lower face conceals the upper guideway's 0.465 m deep ballast.
        for (const slabFace of [-.28, stackedSlabUnderside]) {
          const a = track(previous, -7.19 - 1.7 * stationShoulder(route, previous), Math.max(0, previousOther) + slabFace)
          const b = track(previous, tunnelRightWall(route, previous), Math.max(0, previousOther) + slabFace)
          const c = track(position, right, Math.max(0, other) + slabFace)
          const d = track(position, left, Math.max(0, other) + slabFace)
          for (const corner of [a, b, c, a, c, d]) divider.push(corner.x, corner.y, corner.z)
        }
      }
    }
  }
  const shell = new T.BufferGeometry()
  shell.setIndex(indices)
  shell.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  shell.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  shell.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  const lining = new T.Mesh(shell, new T.MeshBasicMaterial({ vertexColors: true, map: finish ?? null, side: T.DoubleSide }))
  lining.name = 'tunnel lining'
  group.add(lining)
  if (divider.length) {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(divider, 3))
    const slab = new T.Mesh(geometry, new T.MeshBasicMaterial({ color: floorColor, side: T.DoubleSide }))
    slab.name = 'Stacked platform slab'
    group.add(slab)
  }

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
