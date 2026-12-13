import { defineRoute, sampleTrackPoint } from './model'
import type { RailRoute, TrackPoint, TrackStructure } from './model'
import trackData from './putrajaya-track.json'
import { putrajayaElevation } from './putrajaya-profile'
import { elevatedIslandStations, elevatedSideStations, trenchIslandStations, undergroundIslandStations, undergroundStackedStations } from './putrajaya-platforms'
import type { Station } from './model'
import { splitApproach, buildStackedProfile, stackedTrackDepth } from './platform-layout'

type Direction = 'southbound' | 'northbound'
export type PutrajayaRoute = RailRoute<'mrt-putrajaya', string, Direction>

function buildTrace(data: typeof trackData[number]): TrackPoint[] {
  // Match the ERL local axes: metres east and south of KL Sentral.
  let distance = 0
  return data.track.map(([latitude, longitude], index) => {
    const x = (longitude - 101.6866388) * 111_195 * Math.cos(3.1338872 * Math.PI / 180)
    const z = (3.1338872 - latitude) * 111_195
    const previous = index ? data.track[index - 1] : null
    if (previous) distance += 111_195 * Math.hypot(latitude - previous[0],
      (longitude - previous[1]) * Math.cos((latitude + previous[0]) * Math.PI / 360))
    return [distance, x, z]
  })
}

const traces = trackData.map(buildTrace)

function stationPlatform(index: number, station: number, position: number, name: string): Station['platformLayout'] {
  const underground = undergroundIslandStations.has(name)
  const island = underground || trenchIslandStations.has(name) || elevatedIslandStations.has(name)
  const kind = island ? 'island' : elevatedSideStations.has(name) ? 'side' : undergroundStackedStations.has(name) ? 'stacked' : undefined
  const split = name === 'Kwasa Damansara'
  if (!kind && !split) return undefined
  const trace = traces[index]
  const peerStops = trackData[1 - index].stops
  const [peerNode, peerName] = peerStops[peerStops.length - 1 - station]
  if (peerName !== name) throw new Error('Mismatched MRT stop: ' + name)
  const [, x, z] = traces[1 - index][Number(peerNode)]
  const anchor = sampleTrackPoint(trace, position)
  const before = sampleTrackPoint(trace, position - 10)
  const after = sampleTrackPoint(trace, position + 10)
  const dx = after.x - before.x, dz = after.z - before.z
  const offset = ((z - anchor.z) * dx - (x - anchor.x) * dz) / Math.hypot(dx, dz)
  // Upper platform photo shows 04 on the terminating side. PY03 departs below.
  if (split) return { kind: 'split', trackSpacing: Math.round(offset * 10) / 10, level: index === 0 ? 'lower' : 'upper' }
  if (!kind) return undefined
  if (kind === 'stacked') return { kind, trackSpacing: Math.round(offset * 10) / 10, level: index === 0 ? 'upper' : 'lower' }
  const [min, max] = kind === 'island' ? [10, underground ? 32 : 23] : [4, 8]
  if (offset < min || offset > max) throw new Error('MRT track layout is outside the supported width: ' + name)
  return { kind, trackSpacing: Math.round(offset * 10) / 10 }
}

function makeRoute(index: number, direction: Direction): PutrajayaRoute {
  const data = trackData[index], trace = traces[index]
  const distance = trace.at(-1)![0]
  const stations = data.stops.map(([node, label], i) => {
    const ordinal = direction === 'southbound' ? i : 35 - i
    // Jalan Ipoh is a partially below-grade transition. Sentul Barat through
    // Chan Sow Lin are the nine enclosed underground stations.
    const structure = ordinal === 13 ? 'trench' : ordinal >= 14 && ordinal <= 22 ? 'underground' : 'elevated'
    const position = trace[Number(node)][0], name = String(label)
    const platformLayout = stationPlatform(index, i, position, name)
    // Estimated usable deck includes both ends of the 89.2 m train at ±12 m stopping tolerance.
    return { id: `mrt-py-${ordinal}`, name, position, platformLength: 114, dwellSeconds: 30, gateTolerance: .5, structure,
      ...(platformLayout ? { platformLayout } : {}) }
  }) as unknown as PutrajayaRoute['stations']
  const structures: TrackStructure[] = data.sections.map(([start, end, kind]) =>
    [trace[Number(start)][0], trace[Number(end)][0], kind === 'tunnel' ? 'tunnel' : 'bridge'])
  // Gameplay limits for station approaches, pending surveyed speed profiles.
  const speedZones = [{ from: 0, limit: 45 }]
  for (const [index, station] of stations.slice(1).entries()) {
    const previous = stations[index].position
    const gap = station.position - previous
    speedZones.push(
      { from: previous + Math.min(110, gap * .2), limit: 100 },
      { from: station.position - Math.min(300, gap * .45), limit: 65 },
      { from: station.position - Math.min(110, gap * .18), limit: 45 },
    )
  }
  const terminal = stations.find(stop => stop.platformLayout?.kind === 'split')!
  const baseline = putrajayaElevation([...structures, [terminal.position-90,terminal.position+90,'bridge'] as TrackStructure]
    .sort((a,b) => a[0]-b[0]))
  const profile = buildStackedProfile(stations)
  const elevation = (position: number) => baseline(position) - (direction === 'northbound' ? stackedTrackDepth * (profile(position) - splitApproach(terminal,position)) : 0)
  return defineRoute({
    id: `mrt-putrajaya-${direction}`, direction, serviceId: 'mrt-putrajaya', service: 'MRT Putrajaya Line',
    stations, calls: stations.map((_, i) => i), length: distance, trace, structures,
    designSpeed: 100, speedZones, electrification: 'third-rail', positionReference: 'center', fullSceneryClearance: true,
    elevation, landscape: () => 'city',
  })
}

export const putrajayaRoutes = {
  southbound: makeRoute(0, 'southbound'),
  northbound: makeRoute(1, 'northbound'),
}
