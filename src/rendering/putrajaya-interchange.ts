import * as T from 'three'
import type { RailRoute } from '../routes/model'
import type { TrafficTrain } from '../engine/traffic'
import type { TrainModel } from '../trains/model'
import type { Region, ScenerySource } from './corridor'
import { trainFrontOffset, TrainPlacement } from './train-placement'
import type { MovingConsist } from './train-placement'
import { opposingTrackOffset } from '../routes/platform-layout'
import { updateTrafficExterior } from './train-exterior'
import { continuousRail } from './continuous-rail'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'
import { buildPutrajayaPlatform, putrajayaPlatform } from './putrajaya-platform'
import { buildPutrajayaTransfer, erlTransferLanding, isPutrajayaTransferPath, transferHallBuildingId } from './putrajaya-transfer'

const sectionLength = 145
const beamLength = 5
export const interchangeDrawDistance = 420

export interface InterchangeRenderData {
  route: RailRoute
  playerStop: number
  otherStop: number
  trainsAt(elapsed: number): readonly TrafficTrain[]
  makeTrain(service: TrafficTrain['service']): TrainModel
}

export function interchangeRailLift(route: RailRoute, position: number) {
  if (route.electrification === 'third-rail') return 0
  const stop = route.stations.find(station => station.id === 'putrajaya')
  if (!stop) return 0
  const t = Math.max(0, 1 - Math.max(0, Math.abs(position - stop.position) - 120) / 450)
  // The mapped ERL passage is a covered station, not a bored tunnel.
  return 13 * t * t * (3 - 2 * t)
}

function interchangeFrame(route: RailRoute, terrain: ScenerySource, s: number) {
  return {
    ...route.trackFrame(s),
    y: route.elevation(s) + terrain.railDatum(route, s) + interchangeRailLift(route, s),
  }
}

function offsetPoint(frame: ReturnType<typeof interchangeFrame>, lateral: number, lift: number) {
  return new T.Vector3(frame.x + frame.nx * lateral, frame.y + lift, frame.z + frame.nz * lateral)
}

export function interchangeTrack(route: RailRoute, terrain: ScenerySource, s: number, lateral = 0, lift = 0) {
  return offsetPoint(interchangeFrame(route, terrain, s), lateral, lift)
}

function erlLandingHeight(route: RailRoute, terrain: ScenerySource) {
  const station = route.stations.find(stop => stop.id === 'putrajaya')!
  const platform = putrajayaPlatform(station)!
  let position = station.position, nearest = Infinity
  for (let s = platform.from; s <= platform.to; s++) {
    const { x, z } = route.point(s)
    const distance = (x - erlTransferLanding.x) ** 2 + (z - erlTransferLanding.z) ** 2
    if (distance >= nearest) continue
    nearest = distance
    position = s
  }
  return interchangeFrame(route, terrain, position).y + platform.top
}

export function putrajayaInterchangeRegion(region: Region): Region {
  return {
    ...region,
    paths: region.paths.filter(path => !isPutrajayaTransferPath(path)),
    nearbyBuildings: region.nearbyBuildings.filter(row => row[1] !== transferHallBuildingId),
    buildings: region.buildings.filter(row => row[1] !== transferHallBuildingId).map(row => {
      if (row[1] === 961422433) return [row[0], row[1], 'mrt-terminal', row[3], row[4], row[5], ...row.slice(6)] as typeof row
      if (row[1] === 1164909159) return [row[0], row[1], 'station', 'Putrajaya & Cyberjaya · ERL', row[4], row[5], ...row.slice(6)] as typeof row
      return row
    }),
  }
}

export class PutrajayaInterchangeView {
  readonly root = new T.Group()
  readonly movingTrains: MovingConsist[] = []
  private readonly placement = new TrainPlacement()
  private readonly trains = new Map<string, TrainModel>()

  constructor(private readonly data: InterchangeRenderData, private readonly terrain: ScenerySource, primaryRoute: RailRoute) {
    this.root.name = 'Putrajaya adjacent railway'
    const box = new T.BoxGeometry()
    const steel = new T.MeshStandardMaterial({ color: '#cbd1d8', roughness: .4, vertexColors: true })
    const deck = new T.MeshStandardMaterial({ color: '#858a88', roughness: .88 })
    const station = data.route.stations.find(stop => stop.position === data.otherStop)
    const start = Math.max(-290, -data.otherStop - 110)
    const end = Math.min(290, data.route.length - data.otherStop + 110)
    let from = interchangeFrame(data.route, terrain, data.otherStop + start)
    let offset = opposingTrackOffset(data.route, data.otherStop + start)
    for (let section = start; section < end; section += sectionLength) {
      const decks: Placement[] = []
      for (let at = section; at < Math.min(section + sectionLength, end); at += beamLength) {
        const s = data.otherStop + Math.min(at + beamLength, end)
        const to = interchangeFrame(data.route, terrain, s)
        const nextOffset = opposingTrackOffset(data.route, s)
        const beam = (placements: Placement[], lateral: number, lift: number, width: number, depth: number, next = lateral) =>
          placements.push(segment(offsetPoint(from, lateral, lift), offsetPoint(to, next, lift), width, depth, .02))
        beam(decks, 0, -.36, 3.5, .48)
        beam(decks, offset, -.36, 3.5, .48, nextOffset)
        from = to
        offset = nextOffset
      }
      batch(this.root, box, deck, decks)
      const rails = continuousRail(data.route, s => interchangeFrame(data.route, terrain, s),
        data.otherStop + section, data.otherStop + Math.min(end, section + sectionLength), () => 1)
      this.root.add(new T.Mesh(rails, steel))
    }
    const profile = station && putrajayaPlatform(station)
    if (profile) {
      const platform = new T.Group()
      buildPutrajayaPlatform(platform, profile, box, this.track)
      this.root.add(platform)
    }
    const erl = primaryRoute.electrification === 'third-rail' ? data.route : primaryRoute
    this.root.add(buildPutrajayaTransfer(box, terrain, erlLandingHeight(erl, terrain)))
  }

  private track = (s: number, lateral = 0, lift = 0) =>
    interchangeTrack(this.data.route, this.terrain, s, lateral, lift)

  private trainKey(traffic: TrafficTrain) { return traffic.direction + ':' + (traffic.service ?? '') }

  private createTrain(traffic: TrafficTrain) {
    const train = this.data.makeTrain(traffic.service)
    train.root.visible = false
    this.trains.set(this.trainKey(traffic), train)
    this.root.add(train.root)
    return train
  }

  prepareTrain(elapsed: number) {
    const traffic = this.data.trainsAt(elapsed).find(train => !this.trains.has(this.trainKey(train)))
    if (!traffic) return false
    this.createTrain(traffic)
    return true
  }

  draw(position: number, elapsed: number, rain = 0) {
    this.movingTrains.length = 0
    this.root.visible = Math.abs(position - this.data.playerStop) < interchangeDrawDistance
    if (!this.root.visible) return
    for (const train of this.trains.values()) train.root.visible = false
    for (const traffic of this.data.trainsAt(elapsed)) {
      const train = this.trains.get(this.trainKey(traffic)) ?? this.createTrain(traffic)
      train.root.visible = true
      const front = traffic.front + traffic.direction * trainFrontOffset(this.data.route, train.layout)
      this.placement.place(train, front, traffic.direction, s =>
        this.track(s, traffic.direction < 0 ? opposingTrackOffset(this.data.route, s) : 0, .13))
      // The interchange canopy covers the platforms, leaving the ERL rails open.
      updateTrafficExterior(train, this.data.route, traffic, elapsed, rain)
      if (traffic.speed >= .3) this.movingTrains.push({ id: 'adjacent:' + traffic.id, speed: traffic.speed, model: train })
    }
  }

  photoView(player: T.Vector3) {
    const peer = this.track(this.data.otherStop, opposingTrackOffset(this.data.route, this.data.otherStop) / 2)
    const towardPeer = peer.clone().sub(player).setY(0).normalize()
    const target = player.clone().lerp(peer, .5)
    const along = new T.Vector3(-towardPeer.z, 0, towardPeer.x)
    if (along.z > 0) along.negate()
    const eye = target.clone().addScaledVector(along, 123)
    eye.y = Math.max(player.y, peer.y) + 16
    return { eye, target }
  }
}
