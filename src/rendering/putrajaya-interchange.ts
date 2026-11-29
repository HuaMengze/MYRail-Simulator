import * as T from 'three'
import type { RailRoute } from '../routes/model'
import type { TrafficTrain } from '../engine/traffic'
import type { TrainModel } from '../trains/model'
import type { Region, ScenerySource } from './corridor'
import { trainFrontOffset, TrainPlacement } from './train-placement'

export interface InterchangeRenderData {
  route: RailRoute
  playerStop: number
  otherStop: number
  trainAt(clock: number): TrafficTrain | undefined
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
  private readonly train: TrainModel
  private readonly box = new T.BoxGeometry()
  private readonly steel = new T.MeshStandardMaterial({ color: '#9c9f9f', roughness: .4 })
  private readonly deck = new T.MeshStandardMaterial({ color: '#858a88', roughness: .88 })

  constructor(scene: T.Scene, private readonly data: InterchangeRenderData, private readonly terrain: ScenerySource) {
    this.train = data.makeTrain()
    this.group.name = 'Putrajaya adjacent railway'
    this.group.add(this.train.root)
    scene.add(this.group)
    const isErl = data.route.electrification !== 'third-rail'
    const start = Math.max(-290, -data.otherStop - 110)
    const end = Math.min(290, data.route.length - data.otherStop + 110)
    for (let at = start; at < end; at += 5) {
      const s = data.otherStop + at
      this.beam(s, 3.9, -.36, 3.5, .48, this.deck)
      for (const lateral of [3.15, 4.65]) this.beam(s, lateral, .04, .075, .12, this.steel)
      if (Math.abs(at) < 58) {
        this.beam(s, 7.8, -.03, 3.5, .48, this.deck)
        if (isErl) this.beam(s, 7.7, 4.8, 3.6, .19, this.steel)
      }
    }
  }

  private track = (s: number, lateral = 3.9, lift = 0) =>
    interchangeTrack(this.data.route, this.terrain, s, lateral, lift)

  private beam(s: number, lateral: number, lift: number, width: number, depth: number, material: T.Material) {
    const from = this.track(s, lateral, lift), to = this.track(s + 5, lateral, lift)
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
    const traffic = this.data.trainAt(clock)
    this.train.root.visible = Boolean(traffic)
    if (traffic) {
      const front = traffic.front + traffic.direction * trainFrontOffset(this.data.route, this.train.layout)
      this.placement.place(this.train, front, traffic.direction, this.track)
    }
  }

  photoView(player: T.Vector3) {
    const peer = this.track(this.data.otherStop)
    const towardPeer = peer.clone().sub(player).setY(0).normalize()
    const target = player.clone().lerp(peer, .5)
    const along = new T.Vector3(-towardPeer.z, 0, towardPeer.x)
    if (along.z > 0) along.negate()
    const eye = target.clone().addScaledVector(along, 123)
    eye.y = Math.max(player.y, peer.y) + 16
    return { eye, target }
  }
}
