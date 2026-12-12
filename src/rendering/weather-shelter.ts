import { erlCanopyHeight } from '../routes/platform-layout'
import type { RailRoute, Station, TrackStructure } from '../routes/model'
import type { WeatherShelter } from '../environment/weather'
import { parallelTrackSpacing } from '../routes/platform-layout'
import { airportHallHalfLength } from '../routes/rail-cover'
import { tunnelCrossSection } from './tunnel-shell'
import { underSalakCanopy } from './salak-platform'
import { putrajayaPlatform } from './putrajaya-platform'

type Point = { x: number; y: number; z: number }
type TrackFrame = Point & { nx: number; nz: number }
type Roof = { from: number; to: number; center: number; width: number; height: number; depth: number }
export type TrackEye = readonly [position: number, lateral: number, height: number]

function airportWeatherRoofs(station: Station, tunnels: readonly TrackStructure[]): Roof[] {
  const hall = airportHallHalfLength(station)
  if (!hall) return []
  const end = station.position + hall
  let start = station.position - hall
  const roofs: Roof[] = []
  const add = (to: number) => {
    if (start < to) roofs.push({ from: start, to, center: 1.1, width: 18.9, height: 8.04, depth: .75 })
  }
  for (const [from, to] of tunnels) {
    if (to <= start) continue
    if (from >= end) break
    add(from)
    start = to
  }
  add(end)
  return roofs
}

export function platformWeatherRoof(station: Station, shellEdges: readonly number[]) {
  const from = station.position - station.platformLength / 2, to = station.position + station.platformLength / 2
  if (!station.structure && station.id !== 'salak') return { from, to, center: -5.2, width: 6.84, height: erlCanopyHeight, depth: .29 }
  if (station.structure !== 'elevated' || station.id === 'mrt-py-35') return undefined
  const layout = station.platformLayout
  if (layout?.kind === 'split') return { from,to,center:-5.8,width:16.9,height:7.68,depth:.31 }
  return { from, to, center: layout ? layout.trackSpacing / 2 : 0,
    width: layout ? shellEdges[1] - shellEdges[0] + .6 : 17.6, height: 7.75, depth: .33 }
}

export function stationShellEdges(station: Station) {
  const layout = station.platformLayout
  const gap = layout?.trackSpacing ?? parallelTrackSpacing
  if (layout?.kind === 'island') return [-3.05, gap + 3.05] as const
  if (layout?.kind === 'side' || layout?.kind === 'stacked') return [-8.23, gap + 8.23] as const
  return [-8.23, 8.16] as const
}

export class RailwayWeatherShelter {
  private readonly tunnels: readonly TrackStructure[]
  private readonly roofs: Roof[] = []
  private readonly airportRoofs = new Map<string, readonly Roof[]>()

  constructor(private readonly route: RailRoute, structures: readonly TrackStructure[], private readonly salakRoofCenter?: number) {
    this.tunnels = structures.filter(([, , kind]) => kind === 'tunnel')
    for (const station of route.stations) {
      const airport = airportWeatherRoofs(station, this.tunnels)
      if (airport.length) this.airportRoofs.set(station.id, airport)
      this.roofs.push(...airport)
      const interchange = putrajayaPlatform(station)
      if (interchange) this.roofs.push(...interchange.roofs)
      else {
        const roof = platformWeatherRoof(station, stationShellEdges(station))
        if (roof) this.roofs.push(roof)
      }
    }
  }

  airportAtStation(station: Station): readonly Roof[] { return this.airportRoofs.get(station.id) ?? [] }

  at([position, lateral, height]: TrackEye): WeatherShelter {
    if (this.tunnels.some(([from, to]) => position >= from && position < to)) {
      const { left, right, ceiling, bottom } = tunnelCrossSection(this.route, position)
      if (lateral >= left && lateral <= right && height >= bottom - .78 && height < ceiling) return 'tunnel'
    }
    if (this.salakRoofCenter !== undefined && underSalakCanopy(this.salakRoofCenter, position, lateral, height)) return 'roof'
    return this.roofs.some(roof => position >= roof.from && position < roof.to
      && Math.abs(lateral - roof.center) <= roof.width / 2 && height >= -1 && height < roof.height - roof.depth / 2)
      ? 'roof' : 'open'
  }

  fromWorld(eye: Point, near: number, frame: (position: number) => TrackFrame): WeatherShelter {
    // The free camera can move away from the train and around curves.
    const from = Math.max(0, near - 220), to = Math.min(this.route.length, near + 220)
    let nearest = from, best = Infinity
    const sample = (position: number) => {
      const center = frame(position)
      const distance = (eye.x - center.x) ** 2 + (eye.z - center.z) ** 2
      if (distance < best) { best = distance; nearest = position }
    }
    for (let position = from; position < to; position += 16) sample(position)
    sample(to)
    const coarse = nearest
    for (let position = Math.max(from, coarse - 16); position < Math.min(to, coarse + 16); position += 2) sample(position)
    const guess = frame(nearest)
    const along = (eye.x - guess.x) * guess.nz - (eye.z - guess.z) * guess.nx
    const position = nearest + along
    const center = frame(position)
    const lateral = (eye.x - center.x) * center.nx + (eye.z - center.z) * center.nz
    return this.at([position, lateral, eye.y - center.y])
  }
}
