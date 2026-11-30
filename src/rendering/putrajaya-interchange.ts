import * as T from 'three'
import type { RailRoute } from '../routes/model'
import type { TrafficTrain } from '../engine/traffic'
import type { TrainModel } from '../trains/model'
import type { Region, ScenerySource } from './corridor'
import { trainFrontOffset, TrainPlacement } from './train-placement'
import { boardingEdge, opposingTrackOffset } from '../routes/platform-layout'

export interface InterchangeRenderData {
  route: RailRoute
  playerStop: number
  otherStop: number
  trainsAt(clock: number): readonly TrafficTrain[]
  makeTrain(): TrainModel
}

export function interchangeRailLift(route: RailRoute, position: number) {
  if (route.electrification === 'third-rail') return 0
  const stop = route.stations.find(station => station.id === 'putrajaya')
  if (!stop) return 0
  const t = Math.max(0, 1 - Math.max(0, Math.abs(position - stop.position) - 120) / 450)
  // The mapped ERL passage is a covered station, not a bored tunnel.
  return 13 * t * t * (3 - 2 * t)
}

export function interchangeTrack(route: RailRoute, terrain: ScenerySource, s: number, lateral = 0, lift = 0) {
  const point = route.point(s), before = route.point(s - .8), after = route.point(s + .8)
  const nx = before.z - after.z, nz = after.x - before.x
  const length = Math.hypot(nx, nz) || 1
  return new T.Vector3(point.x + nx / length * lateral,
    route.elevation(s) + terrain.railDatum(route, s) + interchangeRailLift(route, s) + lift,
    point.z + nz / length * lateral)
}

export function putrajayaInterchangeRegion(region: Region): Region {
  return {
    ...region,
    buildings: region.buildings.map(row => {
      if (row[1] === 961422433) return [row[0], row[1], 'mrt-terminal', row[3], row[4], row[5], ...row.slice(6)] as typeof row
      if (row[1] === 1164909159) return [row[0], row[1], 'station', 'Putrajaya & Cyberjaya · ERL', row[4], row[5], ...row.slice(6)] as typeof row
      return row
    }),
  }
}

export class PutrajayaInterchangeView {
  private readonly group = new T.Group()
  private readonly placement = new TrainPlacement()
  private readonly trains: readonly TrainModel[]
  private readonly box = new T.BoxGeometry()
  private readonly steel = new T.MeshStandardMaterial({ color: '#9c9f9f', roughness: .4 })
  private readonly deck = new T.MeshStandardMaterial({ color: '#858a88', roughness: .88 })

  constructor(scene: T.Scene, private readonly data: InterchangeRenderData, private readonly terrain: ScenerySource) {
    this.trains = [data.makeTrain(), data.makeTrain()]
    this.group.name = 'Putrajaya adjacent railway'
    this.group.add(...this.trains.map(train => train.root))
    scene.add(this.group)
    const isErl = data.route.electrification !== 'third-rail'
    const island = data.route.stations.find(stop => stop.position === data.otherStop)?.platformLayout
    const start = Math.max(-290, -data.otherStop - 110)
    const end = Math.min(290, data.route.length - data.otherStop + 110)
    for (let at = start; at < end; at += 5) {
      const s = data.otherStop + at
      const offset = opposingTrackOffset(data.route, s), nextOffset = opposingTrackOffset(data.route, s + 5)
      this.beam(s, 0, -.36, 3.5, .48, this.deck)
      this.beam(s, offset, -.36, 3.5, .48, this.deck, nextOffset)
      for (const lateral of [-.75, .75]) {
        this.beam(s, lateral, .04, .075, .12, this.steel)
        this.beam(s, offset + lateral, .04, .075, .12, this.steel, nextOffset + lateral)
      }
      if (Math.abs(at) < 55) {
        if (island?.kind === 'island') this.beam(s, offset / 2, .55, offset - 2 * boardingEdge, 1.86, this.deck)
        if (isErl) for (const platform of [-3.75, offset + 3.75]) {
          this.beam(s, platform, -.03, 3.5, .48, this.deck)
          this.beam(s, platform, 4.8, 3.6, .19, this.steel)
        }
      }
    }
  }

  private track = (s: number, lateral = 0, lift = 0) =>
    interchangeTrack(this.data.route, this.terrain, s, lateral, lift)

  private beam(s: number, lateral: number, lift: number, width: number, depth: number, material: T.Material, endLateral = lateral) {
    const from = this.track(s, lateral, lift), to = this.track(s + 5, endLateral, lift)
    const direction = to.clone().sub(from)
    const mesh = new T.Mesh(this.box, material)
    mesh.position.copy(from).lerp(to, .5)
    mesh.scale.set(width, depth, direction.length() + .02)
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), direction.normalize())
    this.group.add(mesh)
  }

  draw(position: number, clock: number) {
    this.group.visible = Math.abs(position - this.data.playerStop) < 420
    if (!this.group.visible) return
    for (const train of this.trains) train.root.visible = false
    for (const traffic of this.data.trainsAt(clock)) {
      const train = this.trains[traffic.direction < 0 ? 0 : 1]
      train.root.visible = true
      const front = traffic.front + traffic.direction * trainFrontOffset(this.data.route, train.layout)
      this.placement.place(train, front, traffic.direction, s =>
        this.track(s, traffic.direction < 0 ? opposingTrackOffset(this.data.route, s) : 0, .13))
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
