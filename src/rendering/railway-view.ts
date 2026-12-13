import { airportPortal } from './airport-approach'
import { buildMrtStation, opposingBoarding } from './mrt-station'
import { buildCabShell } from './cab-shell'
import { vergeGrass } from './verge-grass'
import { LandscapeMaterials } from './landscape-materials'
import { CorridorLighting, registerSunlight } from './station-lighting'
import { bandarVault } from './bandar-platform'
import { boardingMarks } from './boarding-marks'
import { makeKwasa, splitDeck, splitPiers } from './kwasa-damansara'
import { buildWiper } from './windscreen'
import { bandarCut } from '../routes/bandar-crossing'
import * as T from 'three'
import type { RailRoute as Route, Station, TrackStructure } from '../routes/model'
import type { Snapshot } from '../engine/simulation'
import { aspectAt } from '../signalling/blocks'
import type { SignalAspect } from '../signalling/blocks'
import { seatViews } from '../trains/model'
import type { DoorSide, FleetModels, SeatView, TrainModel } from '../trains/model'
import { sidingOffsetAt } from '../engine/traffic'
import type { Siding } from '../engine/traffic'
import type { ScenerySource, Region } from './corridor'
import { makeMappedScenery } from './corridor-mesh'
import { StationClearance, stationShoulder } from './station-clearance'
import { destinationFor, updateTrafficExterior } from './train-exterior'
import { wiperStroke } from './rain-motion'
import { continuousBallast, continuousRail } from './continuous-rail'
import { corridorFrame, groundOffset, mappedHeight } from './corridor-ground'
import { corridorTerrainGeometry } from './corridor-terrain'
import { trackRainExposure } from '../routes/rail-cover'
import { boardingHeight, boardingEdge, erlPlatformWidth, opposingTrackHeight, opposingTrackOffset, parallelTrackSpacing, sidePlatformShoulder, sidePlatformWidth } from '../routes/platform-layout'
import { Atmosphere, setWetSurface, tagTrackWetSurface } from './atmosphere'
import type { EnvironmentFrame } from '../environment/weather'
import type { ListeningPosition, PlatformSpeaker } from '../audio/sound'
import { defaultQuality, qualityPresets, renderRatio } from './quality'
import type { Quality } from './quality'
import { passingTrainSound, trainFrontOffset, TrainPlacement } from './train-placement'
import type { MovingConsist } from './train-placement'
import type { PassingTrainSound } from '../audio/passing-trains'
import { CabDesk } from './cab-desk'
import { TrainHeadlight } from './train-headlight'
import { PhotoCamera } from './photo-camera'
import type { PhotoDirection } from './photo-camera'
import { passengerDisplayFor } from '../gameplay/passenger-display'
import { barkTrunk, broadleafCrown, palmFrond, rootHeightSampler } from './tropical-vegetation'
import { sleeperClips } from './track-clips'
import { sentralHall } from './sentral-hall'
import { finishStation } from './station-finish'
import { RailSurfaces } from './rail-surfaces'
import { makeSalakPlatforms, salakRoofReference } from './salak-platform'
import { furnishKliaT1Platform, kliaT1WaitingCeiling } from './klia-t1-platform'
import { buildPutrajayaPlatform, putrajayaPlatform } from './putrajaya-platform'
import { erlPlatformInfo } from '../routes/erl-wayfinding'
import type { ErlPlatformInfo } from '../routes/erl-wayfinding'
import { erlPlatformSign } from './erl-platform-sign'
import { interchangeDrawDistance, interchangeTrack, putrajayaInterchangeRegion, PutrajayaInterchangeView } from './putrajaya-interchange'
import type { InterchangeRenderData } from './putrajaya-interchange'
import { makeTunnelShell, renderedStructures, tunnelCeilingAtTrackLevel, tunnelCrossSection } from './tunnel-shell'
import { tunnelStationLight } from './tunnel-profile'
import { overviewPlatformAt } from './overview-camera'
import { platformWeatherRoof, RailwayWeatherShelter, stationShellEdges } from './weather-shelter'
import type { TrackEye } from './weather-shelter'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'
import type { ChunkWork, RenderWork } from './journey-benchmark'

import { LookControls, cameraModes, type CameraMode } from './look-controls'
import { consistLength } from '../trains/consist'
export type { CameraMode } from './look-controls'

const chunkSize = 546
const chunkPreparationDistance = 140
const interchangePreparationDistance = 560
const interchangeReleaseDistance = 600
const box = new T.BoxGeometry(1, 1, 1)
const clips = sleeperClips()
const trunk = barkTrunk()
const foliage = new T.IcosahedronGeometry(1, 1)
const crownShape = broadleafCrown()
const leaf = palmFrond()

function material(color: string, roughness = 0.86) {
  return new T.MeshStandardMaterial({ color, roughness })
}

function addBox(parent: T.Object3D, mat: T.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
  const mesh = new T.Mesh(box, mat)
  mesh.position.set(x, y, z)
  mesh.scale.set(w, h, d)
  parent.add(mesh)
  return mesh
}

type TrackPlacement = Placement & { rainExposure: number }
type RailFrame = ReturnType<typeof corridorFrame>
type ChunkBuild = {
  index: number
  group: T.Group
  region: Region
  frames: Map<number, ReturnType<typeof corridorFrame>>
  mapped: boolean
}
function placement(x: number, y: number, z: number, sx: number, sy: number, sz: number, yaw = 0): Placement {
  return { p: new T.Vector3(x, y, z), s: new T.Vector3(sx, sy, sz), yaw }
}
function railPoint(frame: RailFrame, offset: number, lift: number) {
  return new T.Vector3(frame.x + offset * frame.nx, frame.y + lift, frame.z + offset * frame.nz)
}
function batchWetTrack(scene: T.Object3D, geometry: T.BufferGeometry, mat: T.MeshStandardMaterial, placements: TrackPlacement[]) {
  const wetGeometry = geometry.clone()
  wetGeometry.setAttribute('trackRainExposure', new T.InstancedBufferAttribute(
    Float32Array.from(placements, item => item.rainExposure), 1,
  ))
  batch(scene, wetGeometry, mat, placements)
}
function randomGenerator(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export class RailwayView {
  private scene = new T.Scene()
  private camera = new T.PerspectiveCamera(56, 1, 0.14, 1550)
  private readonly cabRay = new T.Raycaster()
  private readonly cabPointer = new T.Vector2()
  private readonly shelter: RailwayWeatherShelter
  private readonly salakRoofCenter?: number
  readonly look = new LookControls()
  private rig = new T.Group()
  private cab = new T.Group()
  private desk: CabDesk
  private surfaceSet?: RailSurfaces
  private landscapeSet?: LandscapeMaterials
  private get landscape() { return this.landscapeSet ??= new LandscapeMaterials() }
  private get surfaces() { return this.surfaceSet ??= new RailSurfaces() }
  private renderer: T.WebGLRenderer
  private observer: ResizeObserver
  private lighting: CorridorLighting
  private atmosphere: Atmosphere
  private headlight: TrainHeadlight
  private stationClearance: StationClearance
  private structures: readonly TrackStructure[]
  private trackExposure: ReturnType<typeof trackRainExposure>
  private wiper = new T.Group()
  private readonly cityNight = { value: 0 }
  private wetness = 0
  private roadCars = new WeakMap<T.Group, NonNullable<ReturnType<typeof makeMappedScenery>>>()
  private movingCars=false
  private chunkSurfaces = new WeakMap<T.Group, T.MeshStandardMaterial[]>()
  private chunks = new Map<number, T.Group>()
  private preparedChunk?: ChunkBuild
  private signalHeads = new Map<number, { chunk: number; lenses: Record<SignalAspect, T.MeshBasicMaterial>; aspect?: SignalAspect }>()
  private lastChunk = Number.NaN
  private quality: Quality
  private sampleCache?: Map<number, { x: number; y: number; z: number; nx: number; nz: number }>
  private mode: CameraMode = 'cab'
  private photo: PhotoCamera | null = null
  private seat: SeatView = 'aisleSeat'
  private coach: number | null
  readonly passengerCoaches: readonly number[]
  private aim = new T.Vector3()
  private siding: Siding | null = null
  private switchBlades: T.Group | null = null
  private trafficModels = new Map<string, TrainModel[]>()
  private readonly movingTrains: MovingConsist[] = []
  private readonly listeningRight = new T.Vector3()
  private playerTrain: TrainModel
  private readonly playerFrontOffset: number
  private platformGates = new WeakMap<T.Group, NonNullable<ReturnType<typeof buildMrtStation>>>()
  private readonly opposingDoors = new Map<Station,number>()
  private doorAmount = 0
  private doorSide: DoorSide = 'left'
  private lastDraw = 0
  private trainPlacement = new TrainPlacement()
  private interchangeView?: PutrajayaInterchangeView

  constructor(private host: HTMLElement, private route: Route, private corridor: ScenerySource,
    private models: FleetModels, quality = defaultQuality, speedUnit = 'km/h',
    private interchange?: InterchangeRenderData, private fixedBuffer?: { width: number; height: number }) {
    this.quality = quality
    this.desk = new CabDesk(route.designSpeed, speedUnit, this.surfaces.get('grip'))
    this.renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.14
    this.renderer.domElement.setAttribute('aria-hidden', 'true')
    if (fixedBuffer) this.renderer.domElement.style.objectFit = 'contain'
    host.append(this.renderer.domElement)
    this.atmosphere = new Atmosphere(this.scene, this.rig, this.cab)
    this.headlight = new TrainHeadlight(this.scene)
    this.applyQuality()
    this.structures = renderedStructures(route)
    this.salakRoofCenter = route.stations.some(station => station.id === 'salak') ? corridor.position(route, salakRoofReference) : undefined
    this.shelter = new RailwayWeatherShelter(route, this.structures, this.salakRoofCenter)
    this.trackExposure = trackRainExposure(route)
    this.stationClearance = new StationClearance(route, s => this.track(s), this.structures, interchange && {
      stop: interchange.otherStop,
      route: interchange.route,
      track: s => interchangeTrack(interchange.route, corridor, s),
    })
    for (const { service, model } of [models.preceding, models.opposing]) {
      const pool = this.trafficModels.get(service) ?? []
      pool.push(model)
      this.trafficModels.set(service, pool)
      registerSunlight(model.root,true)
      this.scene.add(model.root)
    }
    this.playerTrain = models.player
    this.playerFrontOffset = trainFrontOffset(route, this.playerTrain.layout)
    const observation = this.playerTrain.observation
    this.coach = observation?.car ?? null
    this.passengerCoaches = observation?.coaches ?? (observation ? [observation.car] : [])
    this.scene.add(this.rig, this.playerTrain.root)
    this.lighting = new CorridorLighting(this.scene,this.renderer,this.atmosphere.sun)
    registerSunlight(this.playerTrain.root,true)
    this.rig.add(this.camera, this.cab)
    this.camera.rotation.x = -0.027
    this.makeCab()
    this.observer = new ResizeObserver(() => this.resize())
    this.observer.observe(host)
    this.resize()
  }

  private frame(s: number) {
    const known = this.sampleCache?.get(s)
    if (known) return known
    const point = corridorFrame(this.route, this.corridor, s)
    this.sampleCache?.set(s, point)
    return point
  }

  private track(s: number, x = 0, y = 0) {
    return railPoint(this.frame(s), x, y)
  }

  private groundOffset(s: number, x: number, worldX?: number, worldZ?: number) {
    const center = this.frame(s)
    return groundOffset(this.route, this.corridor, this.structures, center, s, x, worldX, worldZ)
  }

  private updateChunks(position: number, work?: RenderWork) {
    if (work) work.chunkWork = undefined
    const current = Math.floor(position / chunkSize)
    const ahead = qualityPresets[this.quality].ahead
    if (current === this.lastChunk) {
      const index = current + ahead + 1
      // Prepare at most one chunk, in two draws, before its existing visibility boundary.
      if ((current + 1) * chunkSize - position <= chunkPreparationDistance && !this.chunks.has(index)) {
        if (!this.preparedChunk) this.preparedChunk = this.buildChunkBase(index, this.chunkTiming(index, work))
        else if (!this.preparedChunk.mapped) this.buildChunkMap(this.preparedChunk, this.chunkTiming(index, work))
      }
      return 0
    }
    this.lastChunk = current
    let built = 0
    if (this.preparedChunk && (this.preparedChunk.index < current - 1 || this.preparedChunk.index > current + ahead)) {
      this.discardPreparedChunk()
    }
    for (const [index, group] of this.chunks) {
      if (index >= current - 1 && index <= current + ahead) continue
      if (this.switchBlades?.parent === group) this.switchBlades = null
      this.scene.remove(group)
      this.disposeMeshes(group)
      this.chunks.delete(index)
      for (const [id, head] of this.signalHeads) if (head.chunk === index) this.signalHeads.delete(id)
    }
    for (let index = current - 1; index <= current + ahead; index++) {
      if (this.chunks.has(index)) continue
      const timing = this.chunkTiming(index, work)
      const chunk = this.preparedChunk?.index === index ? this.preparedChunk : this.buildChunkBase(index, timing)
      if (chunk === this.preparedChunk) this.preparedChunk = undefined
      if (!chunk.mapped) this.buildChunkMap(chunk, timing)
      this.installChunk(chunk, timing)
      built++
    }
    return built
  }

  private chunkTiming(index: number, work?: RenderWork) {
    if (!work) return
    const sample: ChunkWork = { startMetres: index * chunkSize, terrainMs: 0, trackMs: 0, sceneryMs: 0, mappedMs: 0, structuresMs: 0 }
    ;(work.chunkWork ??= []).push(sample)
    return sample
  }

  private buildChunkBase(index: number, timing?: ChunkWork): ChunkBuild {
    const start = index * chunkSize, end = start + chunkSize
    const group = new T.Group()
    const frames: ChunkBuild['frames'] = new Map()
    const begin = timing ? performance.now() : 0
    this.sampleCache = frames
    try {
      const mapped = this.corridor.region(this.route, start, end)
      const region = this.interchange && start < this.interchange.playerStop + 480 && end > this.interchange.playerStop - 480
        ? putrajayaInterchangeRegion(mapped) : mapped
      const terrain = this.makeTerrain(group, start, end, region)
      const terrainEnd = timing ? performance.now() : 0
      this.makeRailway(group, start, end)
      const trackEnd = timing ? performance.now() : 0
      this.makeScenery(group, start, end, region, terrain)
      if (timing) {
        timing.terrainMs = terrainEnd - begin
        timing.trackMs = trackEnd - terrainEnd
        timing.sceneryMs = performance.now() - trackEnd
      }
      return { index, group, region, frames, mapped: false }
    } finally { this.sampleCache = undefined }
  }

  private buildChunkMap(chunk: ChunkBuild, timing?: ChunkWork) {
    const { group, region, frames } = chunk
    const begin = timing ? performance.now() : 0
    this.sampleCache = frames
    try {
      const cars=makeMappedScenery(group, region, (s, x, z) => mappedHeight(this.route, this.corridor, this.structures, position => this.frame(position), s, x, z),
        (name, x, y, z, facing, width) => {
          const label = new T.Group()
          label.position.set(x, y, z)
          label.rotation.y = facing
          this.sign(label, name, 0, 0, 0, width, Math.max(1.45, width * 0.11), '#1f5061', '#fff4d3')
          group.add(label)
        }, s => this.route.point(this.corridor.position(this.route, s)), this.stationClearance,
        this.route.stations.some(station => station.id === 'sentral'), this.cityNight, this.landscape.texture('plastered_wall_02/Diffuse'),this.landscape)
      if(cars)this.roadCars.set(group,cars)
      chunk.mapped = true
      if (timing) timing.mappedMs = performance.now() - begin
    } finally { this.sampleCache = undefined }
  }

  private installChunk({ group, index, frames }: ChunkBuild, timing?: ChunkWork) {
    const start = index * chunkSize, end = start + chunkSize
    const begin = timing ? performance.now() : 0
    this.sampleCache = frames
    try {
      // Signal heads and switch blades become live only when the whole chunk enters the scene.
      this.makeStructures(group, start, end)
      this.makeSignals(group, index, start, end)
      this.makeSiding(group, start, end)
    } finally { this.sampleCache = undefined }
    const surfaces: T.MeshStandardMaterial[] = []
    group.traverse(object => {
      if (!(object instanceof T.Mesh) || !(object.material instanceof T.MeshStandardMaterial) || !object.material.userData.wetSurface) return
      surfaces.push(object.material)
      setWetSurface(object.material, this.wetness)
    })
    registerSunlight(group)
    this.chunkSurfaces.set(group, surfaces)
    this.chunks.set(index, group)
    this.scene.add(group)
    if (timing) timing.structuresMs = performance.now() - begin
  }

  private discardPreparedChunk() {
    if (!this.preparedChunk) return
    this.disposeMeshes(this.preparedChunk.group)
    this.preparedChunk = undefined
  }

  private makeSiding(group: T.Group, start: number, end: number) {
    const siding = this.siding
    if (!siding || siding.end <= start || siding.from >= end) return
    const ties: TrackPlacement[] = [], ballast: TrackPlacement[] = []
    const contact: Placement[] = []
    const offset = (s: number) => sidingOffsetAt(siding, s)
    const first = Math.max(0, Math.ceil((start - siding.from) / 2.7))
    for (let s = siding.from + first * 2.7; s < Math.min(end, siding.end); s += 2.7) {
      const next = Math.min(s + 2.7, siding.end)
      const middle = (s + next) / 2
      const rainExposure = this.trackExposure(middle, middle)
      if (offset(s) < -2.6) ballast.push({
        ...segment(this.track(s, offset(s), -.30), this.track(next, offset(next), -.30), 2.47, .37), rainExposure,
      })
      if (s >= siding.from + 74) contact.push(segment(this.track(s, offset(s), 5.73), this.track(next, offset(next), 5.73), 0.021, 0.021))
    }
    const firstTie = Math.max(0, Math.ceil((start - siding.from) / 0.76))
    for (let s = siding.from + firstTie * 0.76; s < Math.min(end, siding.end); s += 0.76) {
      const p = this.track(s, offset(s), -0.066)
      ties.push({ ...placement(p.x, p.y, p.z, 2.15, 0.15, 0.25, this.signHeading(s)), rainExposure: this.trackExposure(s, s) })
    }
    this.addRails(group, Math.max(start, siding.from), Math.min(end, siding.end), offset)
    if (ballast.length) batchWetTrack(group, box, tagTrackWetSurface(material('#5c564a'), .63, .32), ballast)
    batchWetTrack(group, box, tagTrackWetSurface(material('#777367'), .46, .30), ties)
    batch(group, box, material('#404b41'), contact)
    if (siding.from >= start && siding.from < end) {
      const bladeOrigin = new T.Group()
      const s = siding.from + 2.8
      bladeOrigin.position.copy(this.track(s, -0.04, 0.125))
      bladeOrigin.rotation.y = this.signHeading(s)
      const blade = material('#bac6bf', 0.39)
      for (const gauge of [-0.61, 0.61]) addBox(bladeOrigin, blade, gauge, 0, -1.95, 0.067, 0.072, 5.8)
      const actuator = this.track(s, -1.65, 0.18)
      addBox(group, material('#716d4f'), actuator.x, actuator.y, actuator.z, 0.68, 0.43, 0.66)
      group.add(bladeOrigin)
      this.switchBlades = bladeOrigin
    }
    if (siding.end >= start && siding.end < end) {
      const p = this.track(siding.end, offset(siding.end), 0.57)
      addBox(group, material('#7e4840'), p.x, p.y, p.z, 2.43, 1.03, 0.48).rotation.y = this.signHeading(siding.end)
      const marker = new T.Group()
      marker.position.copy(this.track(siding.end, offset(siding.end) - 1.54))
      marker.rotation.y = this.signHeading(siding.end)
      addBox(marker, material('#6e7167'), 0, .73, 0, .08, 1.47, .09)
      this.sign(marker, 'SIDING', 0, 1.51, 0, 1.12, .33, '#465255', '#fff2d2')
      group.add(marker)
    }
  }

  private makeSignals(group: T.Group, chunk: number, start: number, end: number) {
    const signals = this.route.signals.filter(signal => signal.position + this.playerFrontOffset >= start
      && signal.position + this.playerFrontOffset < end)
    if (!signals.length) return
    const steel = material('#777d77')
    const black = material('#252c2e')
    for (const signal of signals) {
      const s = signal.position + this.playerFrontOffset
      const mast = new T.Group()
      mast.position.copy(this.track(s, -2.9))
      mast.rotation.y = this.signHeading(s)
      group.add(mast)
      const deck = this.structures.some(([a,b,kind])=>kind==='bridge' && s>=a && s<b)
      const base = deck ? -.44 : Math.min(-.08, this.groundOffset(s,-2.9)-.2)
      addBox(mast, steel, 0, (3.1+base)/2, 0, .18, 3.1-base, .2)
      addBox(mast, black, 0, 3.31, 0.08, 0.49, 1.44, 0.24)
      addBox(mast, black, 0, 4.08, 0.19, 0.57, 0.14, 0.4)
      this.sign(mast, 'S' + (signal.id + 1), 0, 2.23, 0.17, 0.44, 0.225, '#223435', '#fff1cb')
      const lens = new T.CircleGeometry(0.145, 18)
      const create = (height: number) => {
        const tint = new T.MeshBasicMaterial({ color: '#232729' })
        const lamp = new T.Mesh(lens, tint)
        lamp.position.set(0, height, 0.209)
        mast.add(lamp)
        return tint
      }
      this.signalHeads.set(signal.id, { chunk, lenses: { danger: create(3.72), caution: create(3.31), clear: create(2.9) } })
    }
  }

  private makeTerrain(group: T.Group, start: number, end: number, region: Region) {
    const clearance = this.route.fullSceneryClearance ? this.stationClearance : undefined
    const geometry = corridorTerrainGeometry(this.route, this.corridor, this.structures, s => this.frame(s), start, end, region, clearance)
    group.add(new T.Mesh(geometry, this.landscape.terrain()))
    return geometry
  }

  private addRails(group: T.Group, start: number, end: number, siding?: (s: number) => number) {
    const steel = material('#cbd1d8', .29)
    steel.vertexColors = true
    steel.metalness = .24
    const profile = continuousRail(this.route, s => this.frame(s), start, end, this.trackExposure, siding)
    const rails = new T.Mesh(profile, tagTrackWetSurface(steel, .16, .14))
    rails.name = siding ? 'Siding rails' : 'Running rails'
    group.add(rails)
  }

  private makeRailway(group: T.Group, start: number, end: number) {
    const sleepers: TrackPlacement[] = [], ballast: TrackPlacement[] = [], stones: TrackPlacement[] = []
    const wires: Placement[] = [], posts: Placement[] = [], hangers: Placement[] = [], footings: Placement[] = []
    const markers: Placement[] = []
    const random = randomGenerator(213 + start)
    const thirdRail = this.route.electrification === 'third-rail'
    let fromFrame = this.frame(start)
    let opposite = opposingTrackOffset(this.route, start), lift = opposingTrackHeight(this.route, start)
    for (let s = start; thirdRail && s < end; s += 3) {
      const rainExposure = this.trackExposure(s + 1.5, s + 1.5)
      const nextFrame = this.frame(s + 3)
      const next = opposingTrackOffset(this.route, s + 3), nextLift = opposingTrackHeight(this.route, s + 3)
      for (const [offset, to, fromHeight, toHeight] of [[0, 0, 0, 0], [opposite, next, lift, nextLift]]) {
        ballast.push({
          ...segment(railPoint(fromFrame, offset, fromHeight - .29), railPoint(nextFrame, to, toHeight - .29), 2.65, 0.35), rainExposure,
        })
      }
      wires.push(segment(railPoint(fromFrame, -1.25, .13), railPoint(nextFrame, -1.25, .13), .09, .13))
      wires.push(segment(railPoint(fromFrame, opposite + 1.25, lift + .13),
        railPoint(nextFrame, next + 1.25, nextLift + .13), .09, .13))
      fromFrame = nextFrame
      opposite = next
      lift = nextLift
    }
    for (let index = Math.ceil(start / 0.76); index * 0.76 < end; index++) {
      const s = index * 0.76
      const frame = this.frame(s)
      const yaw = Math.atan2(-frame.nz, frame.nx)
      const rainExposure = this.trackExposure(s, s)
      const opposite = opposingTrackOffset(this.route, s)
      for (const offset of [0, opposite]) {
        const lift = offset === 0 ? 0 : opposingTrackHeight(this.route, s)
        const point = railPoint(frame, offset, lift - .066)
        const next = offset === 0 || opposite === parallelTrackSpacing ? undefined : this.track(s + .5, opposingTrackOffset(this.route, s + .5))
        const heading = next ? Math.atan2(next.x - point.x, next.z - point.z) : yaw
        sleepers.push({ ...placement(point.x, point.y, point.z, 2.16, 0.15, 0.25, heading), rainExposure })
        // Random ballast samples are unique to this instance, so they do not need a cached frame.
        const stoneFrame = corridorFrame(this.route, this.corridor, s + random() * .5)
        const stone = railPoint(stoneFrame, offset + (random() - .5) * 2.55, lift - .11)
        stones.push({ ...placement(stone.x, stone.y, stone.z, 0.09 + random() * 0.14, 0.06, 0.09 + random() * 0.15, random() * 6),
          color: new T.Color().setHSL(.08, .15, .23 + random() * .24), rainExposure })
      }
    }
    const salak = this.route.stations.find(station => station.id === 'salak')
    const putrajaya = this.route.stations.find(station => station.id === 'putrajaya')
    for (let s = start; !thirdRail && s < end; s += 39) {
      const betweenTracks = putrajaya && Math.abs(s - putrajaya.position) <= putrajaya.platformLength / 2
      const mast = betweenTracks ? parallelTrackSpacing / 2
        : salak && Math.abs(s - salak.position) < salak.platformLength / 2 ? 5.66 : 6.6
      const gateway=this.route.stations.find(stop=>stop.id==='terminal1' && (Math.abs(s-stop.position)<stop.platformLength*.41 || Math.abs(Math.abs(s-stop.position)-stop.platformLength/2-13.5)<10))
      const airportTunnel=this.inTunnel(s) && this.route.stations.some(stop=>stop.id==='terminal2' && Math.abs(s-stop.position)<1500)
      if(airportTunnel || gateway){
        const cap=airportTunnel ? 7.12 : Math.abs(s-gateway!.position)>111 ? 7.58 : 7.665
        for(const x of [0,parallelTrackSpacing]){
          posts.push(segment(this.track(s,x,6.51),this.track(s,x,cap+.06),.095,.095))
          posts.push(segment(this.track(s,x-.38,cap-.07),this.track(s,x+.38,cap-.07),.18,.14))
        }
      }else{
        const base = this.track(s, mast)
        posts.push(placement(base.x, base.y + 3.35, base.z, 0.22, 7.45, 0.24))
        footings.push(placement(base.x, base.y - 0.1, base.z, betweenTracks ? 0.42 : 0.68, 0.63, 0.62))
        posts.push(segment(this.track(s, -1.22, 6.58), this.track(s, mast, 6.58), 0.145, 0.16))
        posts.push(segment(this.track(s, mast, 6.06), this.track(s, mast - 1.85, 6.58), 0.08, 0.08))
        if (betweenTracks) {
          posts.push(segment(this.track(s, mast, 6.58), this.track(s, parallelTrackSpacing + 1.22, 6.58), 0.145, 0.16))
          posts.push(segment(this.track(s, mast, 6.06), this.track(s, mast + 1.85, 6.58), 0.08, 0.08))
        }
      }
      for (const offset of [0, parallelTrackSpacing]) {
        for (let i = 0; i < 39; i += 6.5) {
          const a = Math.sin(i / 39 * Math.PI) * 0.48
          const b = Math.sin((i + 6.5) / 39 * Math.PI) * 0.48
          wires.push(segment(this.track(s + i, offset, 5.73), this.track(s + i + 6.5, offset, 5.73), 0.022, 0.022))
          wires.push(segment(this.track(s + i, offset, 6.51 - a), this.track(s + i + 6.5, offset, 6.51 - b), 0.018, 0.018))
          hangers.push(segment(this.track(s + i, offset, 5.73), this.track(s + i, offset, 6.51 - a), 0.018, 0.018))
        }
      }
    }
    for (let s = Math.ceil(start / 64) * 64; s < end; s += 64) {
      if (Math.abs(opposingTrackOffset(this.route, s) - parallelTrackSpacing) > .6) continue
      const point = this.track(s, 2.03)
      markers.push(placement(point.x, point.y - 0.08, point.z, 0.2, 0.64, 0.19))
    }
    const ties = material('#aaa494')
    ties.map = this.surfaces.get('sleepers')
    const rock = material('#8c8780')
    rock.map = this.surfaces.get('ballast')
    this.addRails(group, start, end)
    batchWetTrack(group, box, tagTrackWetSurface(ties, .46, .30), sleepers)
    const clip = material('#776050', .62)
    clip.side = T.DoubleSide
    batchWetTrack(group, clips, tagTrackWetSurface(clip, .24, .16), sleepers)
    tagTrackWetSurface(rock, .63, .32)
    if (thirdRail) batchWetTrack(group, box, rock, ballast)
    else {
      rock.vertexColors = true
      rock.side = T.DoubleSide
      rock.color.set('#a69d92')
      const bed = new T.Mesh(continuousBallast(this.route,s=>this.frame(s),start,end,this.trackExposure),rock)
      bed.name = 'Ballast shoulders'
      group.add(bed)
    }
    batchWetTrack(group, foliage, tagTrackWetSurface(material('#ffffff'), .63, .32), stones)
    batch(group, box, material('#565e58'), posts)
    batch(group, box, material('#878376'), footings)
    batch(group, box, material('#343f37'), wires.concat(hangers))
    batch(group, box, material('#bcb7a2'), markers)
  }

  private besideSiding(position: number, offset: number) {
    const siding = this.siding
    return siding && position >= siding.from && position <= siding.end && Math.abs(offset - sidingOffsetAt(siding, position)) < 4
  }

  private makeScenery(group: T.Group, start: number, end: number, region: Region, terrain?: T.BufferGeometry) {
    const sampleRoot = terrain ? rootHeightSampler(terrain) : (p: T.Vector3) => p.y
    const random = randomGenerator(52 + start)
    const trunks: Placement[] = [], palmTrunks: Placement[] = [], crowns: Placement[] = [], palms: Placement[] = [], brush: Placement[] = []
    const metro=this.route.electrification==='third-rail'
    const shades = ['#38572b', '#4c6830', '#657a34', '#788a3b', '#496e46', '#274f36'].map(color => new T.Color(color))
    const clear = (x: number, y: number, z: number, height: number, radius: number) =>
      !this.stationClearance.intersectsScenery(x, z, y, y + height, radius)
    for (let s = start; s < end; s += 4.1) {
      const land = this.route.landscape(s)
      if (this.inTunnel(s, 5)) continue
      if ((land === 'city' && random() < (metro ? .27 : .66)) || (land === 'airport' && random() < 0.54)) continue
      for (const side of [-1, 1]) {
        const depth = 9 + random() * 62
        const along = Math.min(end - .05, s + random() * 4)
        if (this.route.stations.some(station => Math.abs(along - station.position) < station.platformLength * 0.62 && depth < 19)) continue
        if (this.besideSiding(along, side * depth)) continue
        const root = this.track(along, side * depth, this.groundOffset(along, side * depth))
        const { x, z } = root
        const y = sampleRoot(root)
        if (y === undefined) continue
        const height = 3.6 + random() * 9.7
        const shade = shades[Math.floor(random() * shades.length)]
        const palm = random() < (metro ? .34 : .56)
        const crownRadius = palm ? 4.4 : 2.28 * (2.25 + height * .19)
        const fits = !this.corridor.occupied(region, x, z, crownRadius) && clear(x, y - .04 * height, z, height * 1.36 + 2.7, crownRadius)
        if(metro && fits){
          for(let k=0;k<3;k++){
            const base=root.clone()
            base.x+=Math.cos(k*2.09+along)*2.1
            base.z+=Math.sin(k*2.09+along)*2.1
            const soil=sampleRoot(base)
            if(soil===undefined || this.corridor.occupied(region,base.x,base.z,1.55) || !clear(base.x,soil,base.z,2,1.55))continue
            brush.push({...placement(base.x,soil+.4,base.z,1.2,.72+.26*Math.sin(along+k),1.25,k*2),color:shades[(k+Math.floor(along))%shades.length]})
          }
        }
        if (fits) (palm?palmTrunks:trunks).push(placement(x, y + height * 0.47, z, 0.77 + height * 0.049, height, 0.77 + height * 0.049))
        if (palm) {
          const rotation = random() * 6.28
          for (let frond = 0; frond < 9; frond++) {
            const scale = 0.7 + random() * 0.81
            if (fits) {
              const yaw = rotation + frond * .698
              palms.push({ ...placement(x, y + height * .96, z, scale, scale, scale, yaw), color: shade })
              palms.push({ ...placement(x, y + height * .96, z, scale * .66, scale * .9, scale * .83),
                q: new T.Quaternion().setFromEuler(new T.Euler(0, yaw + .35, .54, 'YXZ')), color: shade })
            }
          }
        } else {
          for (let crown = 0; crown < 4; crown++) {
            const size = 1.25 + height * 0.19 + random()
            const crownX = x + (random() - .5) * size * 1.8, crownY = y + height + (random() - .5) * size
            const crownZ = z + (random() - .5) * size * 1.8, yaw = random() * 6
            if (fits) crowns.push({ ...placement(crown ? crownX : x, crown ? crownY : y + height, crown ? crownZ : z, size, size * .68, size, yaw), color: shade })
          }
        }
        const verge = side * (8 + random() * 12)
        if (this.besideSiding(along, verge) || (Math.abs(verge) < 11 && stationShoulder(this.route, along))) continue
        const shrub = this.track(along, verge, this.groundOffset(along, verge) + 0.31)
        const base = sampleRoot(shrub)
        if (base === undefined || this.corridor.occupied(region, shrub.x, shrub.z, 2.4)) continue
        shrub.y = base + .19
        const width = 1.1 + random() * 1.25, heightScale = .48 + random() * .77, yaw = random() * 6
        if (clear(shrub.x, shrub.y - heightScale, shrub.z, heightScale * 2, Math.max(width, 1.2))) {
          brush.push({ ...placement(shrub.x, shrub.y, shrub.z, width, heightScale, 1.2, yaw), color: shade })
        }
      }
    }
    if (terrain) {
      const grass: Placement[] = []
      const rng = randomGenerator(207+start)
      for (let s=start; s<end; s+=.86) {
        if (this.inTunnel(s,5)) continue
        for (const side of [-1,1]) {
          const margin = side*(9.55+Math.pow(rng(),2)*15)
          if (this.besideSiding(s,margin) || Math.abs(margin-opposingTrackOffset(this.route,s))<3.7) continue
          const center = this.track(s,margin)
          if (this.corridor.occupied(region,center.x,center.z,1.62)) continue
          const height = .28+rng()*.82
          for (let i=0;i<5;i++) {
            const p = center.clone()
            p.x+=rng()*1.42-.71
            p.z+=rng()*1.42-.71
            const y=sampleRoot(p)
            if (y===undefined || !clear(p.x,y,p.z,.42,.6) || this.corridor.cover(region,p.x,p.z)==='solid') continue
            const size=.57+rng()*.78
            grass.push({...placement(p.x,y-.012,p.z,size,height,size,rng()*6.28),
              color:new T.Color().setHSL(.185+rng()*.052,.31+rng()*.32,.18+rng()*.21)})
          }
        }
      }
      vergeGrass(group,grass)
    }
    batch(group, trunk, this.landscape.bark(false), trunks).name = 'Tree trunks'
    batch(group, trunk, this.landscape.bark(true), palmTrunks).name = 'Tree trunks'
    batch(group, crownShape, this.landscape.leaves(), crowns.concat(brush)).name = 'Tree crowns'
    const palmMat = material('#ffffff')
    palmMat.vertexColors = true
    palmMat.side = T.DoubleSide
    batch(group, leaf, palmMat, palms).name = 'Palm fronds'
    for (const station of this.route.stations) {
      if (station.position >= start && station.position < end) this.makeStation(group, station)
    }
    this.makeSpeedSigns(group, start, end)
  }

  private makeSpeedSigns(group: T.Group, start: number, end: number) {
    const lateral = -2.6
    for (const { from, limit } of this.route.speedZones.slice(1)) {
      const s = from + this.playerFrontOffset
      if (s < start || s >= end) continue
      const onBridge = this.structures.some(([a, b, kind]) => kind === 'bridge' && s >= a && s < b)
      const foot = onBridge ? -.46 : Math.min(-.05, this.groundOffset(s, lateral) - .12)
      const sign = new T.Group()
      sign.position.copy(this.track(s, lateral))
      sign.rotation.y = this.signHeading(s)
      addBox(sign, material('#7d8377'), 0, (1.98 + foot) / 2, 0, 0.08, 1.98 - foot, 0.08)
      addBox(sign,material('#485760'),0,2.1,0,.85,.65,.075)
      this.sign(sign, String(limit), 0, 2.1, .041, 0.8, 0.6, '#e9d399', '#1a2226')
      group.add(sign)
    }
  }

  private makeStructures(group: T.Group, start: number, end: number) {
    const bridgeDeck: Placement[] = [], pillars: Placement[] = []
    const tunnelLamps: Placement[] = [], lampBrackets: Placement[] = []
    const walkways: Placement[] = [], seams: Placement[] = []
    for (const [a, b, kind] of this.structures) {
      if (b <= start || a >= end) continue
      if (kind === 'tunnel') {
        const t2=this.route.stations.find(stop=>stop.id==='terminal2')
        if(t2 && a<t2.position && b>t2.position){
          const outward=t2.position===0?1:-1
          const mouth=outward===1?b:a
          if(mouth>=start && mouth<end)airportPortal(group,box,(s,x,y)=>this.track(s,x,y),mouth,outward,false)
        }
        makeTunnelShell(group, this.route, (s, x, y) => this.track(s, x, y), Math.max(start, a), Math.min(end, b), a >= start, b <= end, this.surfaces.get('panel'))
      }
      for (let s = Math.max(start, a); s < Math.min(end, b); s += 5) {
        const next = Math.min(s + 5, end, b)
        const fromShoulder = stationShoulder(this.route, s)
        const toShoulder = stationShoulder(this.route, next)
        const average = (fromShoulder + toShoulder) / 2
        if (kind === 'tunnel') {
          const from = tunnelCrossSection(this.route, s), to = tunnelCrossSection(this.route, next)
          // The tread stays at rail level while its base overlaps the lining and floor.
          if (!average) walkways.push(segment(this.track(s, from.left + .47, -.105),
            this.track(next, to.left + .47, -.105), 1.16, .46))
          walkways.push(segment(this.track(s, from.right - .47, from.other - .105),
            this.track(next, to.right - .47, to.other - .105), 1.16, .46))
        } else {
          if (splitDeck(this.route, (s,x,y)=>this.track(s,x,y),s,next,bridgeDeck)) continue
          const oppositeFrom = opposingTrackOffset(this.route, s), oppositeTo = opposingTrackOffset(this.route, next)
          const leftFrom = -2.9 - 5.85 * fromShoulder, leftTo = -2.9 - 5.85 * toShoulder
          const rightFrom = oppositeFrom + 2.9 + 5.85 * sidePlatformShoulder(this.route, s)
          const rightTo = oppositeTo + 2.9 + 5.85 * sidePlatformShoulder(this.route, next)
          const width = .8 + (rightFrom - leftFrom + rightTo - leftTo) / 2
          bridgeDeck.push(segment(this.track(s, (leftFrom + rightFrom) / 2, -0.79),
            this.track(next, (leftTo + rightTo) / 2, -0.79), width, 0.88))
          bridgeDeck.push(segment(this.track(s, leftFrom, 0.18), this.track(next, leftTo, 0.18), 0.26, 0.64))
          bridgeDeck.push(segment(this.track(s, rightFrom, .18), this.track(next, rightTo, .18), .26, .64))
        }
      }
      for (let s = Math.ceil(Math.max(start, a) / 26) * 26; s < Math.min(end, b); s += 26) {
        const yaw = this.signHeading(s)
        if (kind === 'tunnel') {
          const { left, right, other } = tunnelCrossSection(this.route, s)
          for (const [x, wall, lift] of [[-5.8, left, 0], [right - 1.885, right, other]]) {
            const light = this.track(s, x, 6.88 + lift)
            tunnelLamps.push(placement(light.x, light.y, light.z, .24, .13, 3.4, yaw))
            const bracket = this.track(s, (x + wall) / 2, 6.975 + lift)
            lampBrackets.push(placement(bracket.x, bracket.y, bracket.z, Math.abs(wall - x) + .28, .12, .26, yaw))
          }
          for (const [x, lift] of [[left + .07, 0], [right - .065, other]]) {
            const seam = this.track(s, x, 3.35 + lift)
            seams.push(placement(seam.x, seam.y, seam.z, 0.14, 6.8, 0.22, yaw))
          }
        } else if (s >= a + 5 && s <= b - 5) {
          if (splitPiers(this.route,(a,x,y)=>this.track(a,x,y),s,x=>this.groundOffset(s,x),pillars)) continue
          const lateral = opposingTrackOffset(this.route, s) / 2
          const head = -.94 + Math.min(0,opposingTrackHeight(this.route,s))
          const foot = Math.min(head - .15, this.groundOffset(s, lateral) - .45)
          const p = this.track(s, lateral, (head + foot) / 2)
          if ((this.route.direction === 'airport' || this.route.direction === 'city') && bandarCut(p.x, p.z) > .98) continue
          pillars.push(placement(p.x, p.y, p.z, 2.46, head - foot, 2, yaw))
        }
      }
    }
    if (walkways.length) {
      batch(group, box, new T.MeshBasicMaterial({ color: '#524e49' }), walkways).name = 'Tunnel maintenance walkways'
      const metal = new T.MeshBasicMaterial({ color: '#252e35' })
      batch(group, box, metal, seams)
      batch(group, box, metal, lampBrackets).name = 'Tunnel lamp brackets'
      batch(group, box, new T.MeshBasicMaterial({ color: '#f1d3a8' }), tunnelLamps).name = 'Tunnel lamps'
    }
    if (bridgeDeck.length) batch(group, box, material('#7e827e'), bridgeDeck.concat(pillars)).name = 'Rail viaduct'
  }

  private sign(group: T.Object3D, label: string, x: number, y: number, z: number, w: number, h: number, background: string, foreground: string) {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 128
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = background
    ctx.fillRect(0, 0, 512, 128)
    ctx.fillStyle = foreground
    ctx.font = 'bold 76px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, 256, 69, 465)
    const texture = new T.CanvasTexture(canvas)
    texture.colorSpace = T.SRGBColorSpace
    const sign = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: texture }))
    sign.position.set(x, y, z)
    group.add(sign)
  }

  private signHeading(s: number) {
    const { nx, nz } = this.frame(s)
    return Math.atan2(-nz, nx)
  }

  private makeErlWayfinding(group: T.Group, info: ErlPlatformInfo, along: number, lateral: number, deck: number,
    facing: 'approach' | 'own-track' | 'opposing-track' | 'suspended') {
    if (facing === 'suspended') {
      const board = erlPlatformSign(info, .84, 3.24, true)
      board.name = 'ERL suspended wayfinding'
      board.position.copy(this.track(along, lateral, deck - .84))
      board.rotation.y = this.signHeading(along)
      group.add(board)
      return
    }
    const approach = facing === 'approach'
    const height = approach ? 1.94 : 2.12
    const board = erlPlatformSign(info, height, approach ? 2.9 : 4.05)
    board.position.copy(this.track(along, lateral, deck + height))
    board.rotation.y = this.signHeading(along) + (approach ? 0 : facing === 'opposing-track' ? -Math.PI / 2 : Math.PI / 2)
    group.add(board)
  }

  private makeStation(group: T.Group, station: Station) {
    const { position: s, name, platformLength: length, id, structure } = station
    const index = this.route.stations.indexOf(station)
    if (this.route.calls.includes(index) && this.playerTrain?.doorCenters) {
      boardingMarks(group,box,station,this.playerTrain,s+this.playerFrontOffset,
        (along,x,y)=>this.track(along,x,y))
    }
    if(station.platformLayout && this.playerTrain?.doorCenters){
      const gates=buildMrtStation(group,box,station,this.playerTrain,s+this.playerFrontOffset,
        (along,x,y)=>this.track(along,x,y),opposingTrackHeight(this.route,s))
      if(gates)this.platformGates?.set(group,gates)
    }
    if (station.platformLayout?.kind === 'split') {
      makeKwasa(group,box,station,(s,x,y)=>this.track(s,x,y),
        (board,text)=>this.sign(board,text,0,0,0,5.4,.82,'#213b51','#ffffff'))
      this.makeStopSign(group,s,-boardingEdge-.5,boardingHeight)
      return
    }
    const wayfinding = erlPlatformInfo(this.route, station)
    if (id === 'salak') {
      const roofCenter = this.salakRoofCenter ?? s
      const oppositeWayfinding = erlPlatformInfo(this.route, station, true)
      makeSalakPlatforms(group, (along, lateral, height) => this.track(along, lateral, height), s, roofCenter, length,
        (along, lateral, _height, side) => {
          const info = side > 0 ? oppositeWayfinding : wayfinding
          if (info) this.makeErlWayfinding(group, info, along, lateral - side * .25, boardingHeight, side > 0 ? 'opposing-track' : 'own-track')
        }, this.surfaces)
      if (wayfinding) {
        this.makeErlWayfinding(group, wayfinding, s - length * .36, -5.85, boardingHeight, 'approach')
        this.makeErlWayfinding(group, wayfinding, s + 11, -5.03, boardingHeight, 'approach')
      }
      this.makeStopSign(group, s)
      return
    }
    if(id==='terminal1')for(const sign of [-1,1])
      airportPortal(group,box,(s,x,y)=>this.track(s,x,y),s+sign*(length/2+3.5),sign,true)
    const terminal = id === 'sentral' || id === 'terminal1' || id === 'terminal2'
    const platform = material(id === 'sentral' ? '#cfbea5' : terminal ? '#dedad0' : '#c1c6bc', .52)
    platform.map = this.surfaces.get('tile')
    if (id === 'bandar') {
      platform.color.set('#f2efe8')
      platform.roughness = .94
      this.surfaces.concrete(platform,erlPlatformWidth,5)
    }
    const stationLights = new T.MeshBasicMaterial({ color: '#f2d9a2' })
    const line = material('#ffd550')
    line.map = this.surfaces.get('tactile')
    const canopy = material(terminal ? '#354955' : id === 'bandar' ? '#acb8be' : id === 'putrajaya' ? '#808f8d' : '#567069')
    const airportRoofs = this.shelter.airportAtStation(station)
    const hallRoof = airportRoofs.length ? material('#9fa6a6') : null
    if (hallRoof) hallRoof.map = this.surfaces.get('panel')
    const pillar = material('#b8c3c3', .52)
    const stationBox = structure === 'elevated' && id !== 'mrt-py-35'
    const stationShell = stationBox ? material('#99a5aa') : null
    const stationGlass = stationBox ? new T.MeshStandardMaterial({ color: '#526e78', opacity: .33, transparent: true, depthWrite: false }) : null
    const layout = station.platformLayout
    const gap = layout?.trackSpacing ?? parallelTrackSpacing
    const island = layout?.kind === 'island'
    const stacked = layout?.kind === 'stacked'
    const side = layout?.kind === 'side' || stacked
    const sideCenter = boardingEdge + sidePlatformWidth / 2
    const platformCenters = island ? [gap / 2] : side ? [-sideCenter, gap + sideCenter] : [-5.05]
    const platformWidth = island ? gap - 2 * boardingEdge : side ? sidePlatformWidth : erlPlatformWidth
    if(layout && id!=='mrt-py-35')this.surfaces.concrete(platform,platformWidth,5)
    const platformTop = boardingHeight
    const platformBottom = layout ? -.4 : -.2
    const shellEdges = stationShellEdges(station)
    const roof = platformWeatherRoof(station, shellEdges)
    const stripe = boardingEdge + .18
    const stripeEdges = island ? [stripe, gap - stripe] : side ? [-stripe, gap + stripe] : [-2.09]
    const level = (lateral: number) => stacked && lateral > gap ? opposingTrackHeight(this.route, s) : 0
    const interchangePlatform = putrajayaPlatform(station)
    const overheadRoof = roof ?? interchangePlatform?.roofs[0]
    const ceilingAt = (position: number, railHeight: number) => overheadRoof
      ? overheadRoof.height - overheadRoof.depth / 2
      : this.inTunnel(position) ? tunnelCeilingAtTrackLevel(this.route, position, railHeight) : undefined
    if (interchangePlatform) buildPutrajayaPlatform(group, interchangePlatform, box, (along, lateral, height) => this.track(along, lateral, height), this.surfaces)
    else for (let offset = -length / 2; offset < length / 2; offset += 5) {
      const from = s + offset
      const to = Math.min(s + length / 2, from + 5)
      const deckHeight = (platformTop + platformBottom) / 2
      const parts = platformCenters.map(center => ({
        geometry: segment(this.track(from, center, deckHeight + level(center)),
          this.track(to, center, deckHeight + level(center)), platformWidth, platformTop - platformBottom), mat: platform as T.Material,
      }))
      for (const edge of stripeEdges) parts.push({
        geometry: segment(this.track(from, edge, platformTop + .014 + level(edge)),
          this.track(to, edge, platformTop + .014 + level(edge)), .18, .026), mat: line,
      })
      if (roof) parts.push({ geometry: segment(this.track(from, roof.center, roof.height),
        this.track(to, roof.center, roof.height), roof.width, roof.depth), mat: stationShell ?? canopy })
      if (stationShell && stationGlass) {
        for (const edge of shellEdges) {
          parts.push(
            { geometry: segment(this.track(from, edge, 1.28), this.track(to, edge, 1.28), .23, 2.06), mat: stationShell },
            { geometry: segment(this.track(from, edge, 4.55), this.track(to, edge, 4.55), .10, 4.5), mat: stationGlass },
            { geometry: segment(this.track(from, edge, 7.18), this.track(to, edge, 7.18), .32, .86), mat: stationShell },
          )
        }
      }
      if (structure) {
        const mountAt = (from + to) / 2
        const lightOffset = Math.max(0, Math.min(2.3, platformWidth / 2 - .32))
        const lights = island && lightOffset > 0 ? [gap / 2 - lightOffset, gap / 2 + lightOffset] : platformCenters
        for (const x of lights) {
          const lift = level(x)
          const ceiling = ceilingAt(mountAt, lift)
          if (ceiling === undefined) continue
          const height = Math.min(5.6 + lift, ceiling - .18)
          const light = segment(this.track(from, x, height), this.track(to, x, height), .12, .08)
          const tube = addBox(group, stationLights, light.p.x, light.p.y, light.p.z, light.s.x, light.s.y, light.s.z)
          tube.name = 'Station light tube'
          tube.quaternion.copy(light.q!)
          const hanger = this.track(mountAt, x, (height + ceiling) / 2)
          addBox(group, pillar, hanger.x, hanger.y, hanger.z, .095, ceiling - height + .10, .095).name = 'Station light hanger'
        }
      }
      if (hallRoof) for (const hall of airportRoofs) {
        const start = Math.max(from, hall.from), end = Math.min(to, hall.to)
        if (start >= end) continue
        const ceiling = hall.height - hall.depth / 2
        const wallBottom = -.52, wallTop = ceiling + .08
        const wallHeight = (wallBottom + wallTop) / 2
        const lightHeight = ceiling - .03
        for (const [name, mat, geometry] of [
          ['Airport hall roof', hallRoof, segment(this.track(start, hall.center, hall.height),
            this.track(end, hall.center, hall.height), hall.width, hall.depth)],
          ['Airport hall side wall', hallRoof, segment(this.track(start, 8.1, wallHeight),
            this.track(end, 8.1, wallHeight), .31, wallTop - wallBottom)],
          ['Airport hall light strip', stationLights, segment(this.track(start, 2.8, lightHeight),
            this.track(end, 2.8, lightHeight), .28, .095)],
        ] as const) {
          const mesh = addBox(group, mat, geometry.p.x, geometry.p.y, geometry.p.z, geometry.s.x, geometry.s.y, geometry.s.z)
          mesh.name = name
          mesh.quaternion.copy(geometry.q!)
        }
      }
      for (const { geometry, mat } of parts) {
        const mesh = addBox(group, mat, geometry.p.x, geometry.p.y, geometry.p.z, geometry.s.x, geometry.s.y, geometry.s.z)
        if (mat === platform) mesh.name = 'Station platform deck'
        if (mat === canopy) mesh.name = 'Station canopy'
        mesh.quaternion.copy(geometry.q!)
      }
      if (Math.round((offset + length / 2) / 5) % 3 === 0) {
        const mountingPoint = (from + to) / 2
        if (!structure && roof && !(id === 'terminal1' && airportRoofs.some(hall => mountingPoint >= hall.from && mountingPoint < hall.to))) {
          const cap = roof.height - roof.depth/2 + .06
          const foot = platformTop - .06
          const p = this.track(mountingPoint,-5.27,(foot+cap)/2)
          if (id !== 'bandar') addBox(group, pillar, p.x, p.y, p.z, .34, cap-foot, .37).name = 'Station canopy column'
          const lamp = this.track(mountingPoint, -3.45, roof.height - roof.depth / 2 - .027)
          const fixture = addBox(group, stationLights, lamp.x, lamp.y, lamp.z, .14, .1, 2.8)
          fixture.name = 'Station canopy lamp'
          fixture.rotation.y = this.signHeading(mountingPoint)
        }
        if (structure === 'trench' && ceilingAt(from + 1, 0) === undefined) {
          for (const x of platformCenters) {
            const lampPosition = from + 1
            const stand = this.track(lampPosition, x, platformTop + 1.5)
            addBox(group, pillar, stand.x, stand.y, stand.z, .12, 3.1, .12).name = 'Station lamp post'
            const lamp = this.track(lampPosition, x, platformTop + 3)
            addBox(group, stationLights, lamp.x, lamp.y, lamp.z, .4, .14, .58)
          }
        }
        if (stationShell) for (const edge of shellEdges) {
          const support = this.track(from, edge, 3.96)
          addBox(group, stationShell, support.x, support.y, support.z, .40, 7.55, .47)
        }
      }
    }
    for (const hall of airportRoofs) {
      const span = hall.to - hall.from
      const bays = Math.max(1, Math.ceil(span / 15))
      const top = hall.height - hall.depth / 2 + .08
      const foot = platformTop - .08
      for (let bay = 0; bay < bays; bay++) {
        const along = hall.from + span * (bay + .5) / bays
        const support = this.track(along, id === 'terminal1' ? -7.72 : -7.45, (top + foot) / 2)
        const pier = addBox(group, pillar, support.x, support.y, support.z, .49, top - foot, .53)
        pier.name = 'Airport hall column'
        pier.rotation.y = this.signHeading(along)
      }
    }
    const decks = interchangePlatform?.centers ?? platformCenters
    const soffit = (center: number, index: number) => {
      const cover = interchangePlatform?.roofs[index] ?? roof
      return { center, width: interchangePlatform?.width ?? platformWidth, top: platformTop + level(center),
        roof: cover ? cover.height - cover.depth / 2 : undefined }
    }
    if (id === 'bandar' && roof) bandarVault(group, box, (a,x,y) => this.track(a,x,y), roof)
    finishStation(group, box, (along, lateral, y) => this.track(along, lateral, y), station,
      decks.map(soffit), airportRoofs, along => this.inTunnel(along))
    if (id === 'sentral') sentralHall(group, box, (along, lateral, height) => this.track(along, lateral, height),
      s, length, along => this.inTunnel(along))
    if (id === 'terminal1') furnishKliaT1Platform(group, box, (along, lateral, height) => this.track(along, lateral, height),
      s, platformTop, airportRoofs)
    if (wayfinding) {
      const { carLength, carPitch } = this.playerTrain.layout
      const leadCoach = this.playerFrontOffset - carLength / 2
      const rearCoach = leadCoach - (this.playerTrain.cars.length - 1) * carPitch
      for (const offset of [rearCoach, leadCoach - carPitch, leadCoach]) {
        this.makeErlWayfinding(group, wayfinding, s + offset, -3.48, platformTop, 'own-track')
      }
      const canopyBottom = soffit(-5.05, 0).roof
      if (canopyBottom && id !== 'terminal1') {
        for (const offset of id === 'bandar' ? [-39, 6, 36] : [-44, 11, 41]) {
          if (Math.abs(offset) < length / 2) this.makeErlWayfinding(group, wayfinding, s + offset, -4.29, canopyBottom, 'suspended')
        }
      }
      if (id === 'sentral' && canopyBottom && typeof document !== 'undefined') {
        for (const offset of [-63,-19,64]) {
          const board = erlPlatformSign(wayfinding,.72,3.72,true,true)
          board.name = 'Sentral exit lightbox'
          board.position.copy(this.track(s+offset,-4.62,canopyBottom-.72))
          board.rotation.y = this.signHeading(s+offset)
          group.add(board)
        }
      }
      if (id === 'putrajaya') {
        const opposite = erlPlatformInfo(this.route, station, true)
        if (opposite && canopyBottom) this.makeErlWayfinding(group, opposite, s + 11, gap + 4.29, canopyBottom, 'suspended')
        if (opposite) for (const offset of [-65, 0, 65]) {
          this.makeErlWayfinding(group, opposite, s + offset, parallelTrackSpacing + 3.48, platformTop, 'opposing-track')
        }
      }
      if (s > 0) this.makeErlWayfinding(group, wayfinding, s - length * .43, -5.84, platformTop, 'approach')
      if (id === 'terminal1') for (const offset of [-64, -25, 25, 64]) {
        const along = s + offset
        if (!airportRoofs.some(hall => along >= hall.from && along < hall.to)) continue
        const boardHeight = 3.79
        const board = erlPlatformSign(wayfinding, kliaT1WaitingCeiling - boardHeight, 2.82, true)
        board.name = 'KLIA T1 suspended wayfinding'
        board.position.copy(this.track(along, -4.28, boardHeight))
        board.rotation.y = this.signHeading(along)
        group.add(board)
      }
    } else for (const offset of [-length * 0.35, 21]) for (const center of layout ? platformCenters : [-3.35]) {
      const label = new T.Group()
      label.name = 'Station name board'
      const along = s + offset, lift = level(center)
      const ceiling = ceilingAt(along, lift)
      const base = platformTop + lift
      const signHeight = (layout ? 3.8 : 3.12) + lift
      const width = Math.min(3, platformWidth - .45)
      label.position.copy(this.track(along, center, signHeight))
      this.sign(label, name, 0, 0, 0, width, .9, '#155851', '#fff4ce')
      if (island) {
        this.sign(label, name, 0, 0, -.045, width, .9, '#155851', '#fff4ce')
        label.children.at(-1)!.rotation.y = Math.PI
      }
      const mount = ceiling ?? base
      const signEdge = signHeight + (ceiling === undefined ? -.37 : .37)
      for (const x of [-width * .36, width * .36]) {
        addBox(label, pillar, x, (mount + signEdge) / 2 - signHeight, -.024,
          .068, Math.abs(mount - signEdge) + .09, .075).name = 'Station name board support'
      }
      label.rotation.y = this.signHeading(along) + (side && center > gap ? Math.PI : 0)
      group.add(label)
    }
    if (interchangePlatform?.enclosure) {
      for (const [along, inward] of [[interchangePlatform.from, 1], [interchangePlatform.to, -1]]) {
        const locations = gap > 13.5 ? [4.86, gap - 4.86] : [gap / 2]
        for (const lateral of locations) {
          const panel = new T.Group()
          panel.name = 'MRT terminal end sign'
          panel.position.copy(this.track(along + inward * .35, lateral, 4.32))
          panel.rotation.y = this.signHeading(along) + (inward > 0 ? Math.PI : 0)
          this.sign(panel, name, 0, 0, 0, 3.28, .82, '#163950', '#fcf4db')
          group.add(panel)
        }
      }
    }
    if (layout) {
      const seat = material('#405e65')
      for (const offset of [-25, 25]) for (const center of platformCenters) {
        const bench = new T.Group()
        bench.position.copy(this.track(s + offset, center, platformTop + level(center)))
        bench.rotation.y = this.signHeading(s + offset)
        for (const x of [-.38, .38]) addBox(bench, seat, x, .48, 0, .69, .10, 3.1)
        addBox(bench, seat, 0, .78, 0, .17, .58, 3.1)
        for (const z of [-1.19, 1.19]) addBox(bench, pillar, 0, .22, z, .95, .44, .13)
        group.add(bench)
      }
    }
    this.makeStopSign(group, s, layout ? (island ? 1 : -1) * (boardingEdge + .5) : undefined,
      platformTop)
  }

  private makeStopSign(group: T.Group, position: number, lateral = -2.38, height = boardingHeight) {
    const front = position + this.playerFrontOffset
    if (front <= 0) return
    const stop = new T.Group()
    stop.name = 'Platform stop marker'
    stop.position.copy(this.track(front, lateral, height))
    stop.rotation.y = this.signHeading(front)
    addBox(stop, material('#c0c0a8'), 0, 0.9, 0, 0.09, 1.8, 0.09)
    addBox(stop,material('#424f55'),0,1.8,0,1.09,.55,.085).name = 'Stop board backplate'
    for (const y of [1.64,1.96]) {
      addBox(stop,material('#8a99a2'),0,y,-.062,.98,.045,.045)
      addBox(stop,material('#bac2bf'),0,y,-.095,.16,.102,.035)
    }
    this.sign(stop, 'STOP', 0, 1.8, .046, 1.04, .5, '#8a3e2d', '#fff4da')
    group.add(stop)
  }

  private makeCab() {
    const trim = material('#354659')
    const seal = material('#162029')
    const gasket = material('#536471', .48)
    // Layered moulding and inside faces keep the window enclosed on wide displays.
    buildCabShell(this.cab, this.route.electrification === 'third-rail')
    addBox(this.cab, gasket, 0, .882, -1.926, 3.55, .045, .038)
    addBox(this.cab, seal, 0, -.45, -1.956, 3.56, .055, .076)
    addBox(this.cab, gasket, 0, -.487, -1.901, 3.55, .042, .076)
    for (const side of [-1, 1]) {
      addBox(this.cab, seal, side * 1.654, .19, -1.85, .074, 1.69, .048).rotation.z = side * .085
      addBox(this.cab, gasket, side * 1.723, .19, -1.835, .045, 1.68, .048).rotation.z = side * .085
    }
    addBox(this.cab, trim, 0, -1.13, -2.04, 5.4, 1.36, 0.14)
    addBox(this.cab, trim, 0, 1.05, -2.05, 5, 0.37, 0.26)
    for (const side of [-1, 1]) {
      const pillar = addBox(this.cab, trim, side * 1.74, 0.19, -1.98, 0.18, 1.7, 0.27)
      pillar.rotation.z = side * 0.085
    }
    buildWiper(this.wiper)
    this.cab.add(this.desk.root, this.wiper)
  }

  setSpeedUnit(unit: string) { this.desk.setUnit(unit) }

  get benchmarkConfiguration() {
    const canvas = this.renderer.domElement
    return {
      quality: this.quality, camera: this.mode,
      ...(this.mode === 'passenger' && this.coach !== null ? { coach: this.coach + 1, seat: this.seat } : {}),
      viewport: [this.host.clientWidth, this.host.clientHeight],
      buffer: [canvas.width, canvas.height],
    }
  }

  get benchmarkRenderer() {
    const context = this.renderer.getContext()
    const debug = context.getExtension('WEBGL_debug_renderer_info')
    return String(context.getParameter(debug?.UNMASKED_RENDERER_WEBGL ?? context.RENDERER))
  }

  get benchmarkResources() {
    const { geometries, textures } = this.renderer.info.memory
    return { chunks: this.chunks.size, geometries, textures }
  }

  setQuality(quality: Quality) {
    if (quality === this.quality) return
    this.quality = quality
    this.discardPreparedChunk()
    this.lastChunk = Number.NaN
    this.applyQuality()
    this.resize()
  }

  private applyQuality() {
    const { range, rainDensity } = qualityPresets[this.quality]
    this.camera.far = range
    this.atmosphere.setRenderRange(range, rainDensity)
  }

  private resize() {
    const width = this.fixedBuffer?.width ?? this.host.clientWidth
    const height = this.fixedBuffer?.height ?? this.host.clientHeight
    if (!width || !height) return
    const ratio = Math.min(this.fixedBuffer ? 1 : renderRatio(this.quality, devicePixelRatio),
      this.renderer.capabilities.maxTextureSize / Math.max(width, height))
    if (this.renderer.getPixelRatio() !== ratio) this.renderer.setPixelRatio(ratio)
    this.camera.aspect = width / height
    const horizontalFov = 2 * Math.atan((this.mode === 'passenger' ? 1.91 : 1.8) / 2.02)
    const verticalFov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan(horizontalFov / 2) / this.camera.aspect))
    // Keep the emergency button below the dial in frame on wide displays and
    // both lever grips in frame on tall phones. Never change the photo lens.
    const leverFov = T.MathUtils.radToDeg(2 * Math.atan(.36 / this.camera.aspect))
    const cabFov = Math.max(56, leverFov, Math.min(verticalFov, 62))
    this.camera.fov = this.photo?.fov ?? (this.inCab ? cabFov : Math.min(verticalFov, 90))
    this.camera.updateProjectionMatrix()
    const canvas = this.renderer.domElement
    if (!this.fixedBuffer || canvas.width !== Math.floor(width * ratio) || canvas.height !== Math.floor(height * ratio)) {
      this.renderer.setSize(width, height, false)
    }
  }

  enterPhoto(state: Snapshot) {
    const front = state.position + this.playerFrontOffset
    const platform = overviewPlatformAt(this.route.stations, state.position)
    const salak = this.salakRoofCenter !== undefined && Math.abs(state.position - this.salakRoofCenter) <= 70
      ? this.track(front + 9.5, -5.1, 2.85) : undefined
    const terminalOne = this.route.stations.find(station => station.id === 'terminal1' && Math.abs(state.position - station.position) <= 46)
    const airportEye = terminalOne && this.track(front + 7, -3.55, boardingHeight + 1.56)
    const platformEnd = platform ? platform.position + platform.platformLength / 2 : Infinity
    const layout = platform?.platformLayout
    const tunnel = this.inTunnel(front)
    const besidePlatform = platform && platformEnd >= front + 4
    const eye = salak ?? airportEye ?? (besidePlatform
      ? this.track(Math.min(front + (layout ? 4 : 9.5), platformEnd - 2),
        layout?.kind === 'island' ? layout.trackSpacing * .68 : layout ? -6.2 : -4.55,
        layout ? 4.5 : boardingHeight + 1.55)
      : tunnel ? this.track(front + 12, -3.5, 2.65) : this.track(front + 10, 14, 7.9))
    const target = this.track(front - (salak || airportEye || layout ? 19 : 4), 0, 1.85)
    const transfer = this.interchange && Math.abs(state.position - this.interchange.playerStop) <= 50
      ? this.interchangeView?.photoView(this.track(this.interchange.playerStop)) : undefined
    this.photo = transfer ? new PhotoCamera(transfer.eye, transfer.target)
      : new PhotoCamera(eye, target)
    if (!this.playerTrain.root.visible) this.doorAmount = state.doors ? 1 : 0
    this.cab.visible = false
    this.resize()
  }

  exitPhoto() {
    this.photo = null
    this.setView(this.mode)
  }

  movePhoto(directions: Iterable<PhotoDirection>, distance: number) { return this.photo?.move(directions, distance) ?? false }
  rotatePhoto(dx: number, dy: number) { this.photo?.rotate(dx, dy) }
  zoomPhoto(degrees: number) {
    if (!this.photo) return
    this.photo.zoom(degrees)
    this.camera.fov = this.photo.fov
    this.camera.updateProjectionMatrix()
  }

  capturePhoto(state: Snapshot, environment: EnvironmentFrame): Promise<Blob> {
    if (!this.photo) return Promise.reject(new Error('Photo mode is inactive'))
    this.resize()
    this.draw(state, environment)
    return new Promise((resolve, reject) => this.renderer.domElement.toBlob(blob => {
      if (blob) resolve(blob)
      else reject(new Error('Could not capture the railway scene'))
    }, 'image/png'))
  }

  toggleView() {
    const views = this.playerTrain.observation ? cameraModes : cameraModes.slice(0, -1)
    return this.setView(views[(views.indexOf(this.mode) + 1) % views.length])
  }

  setView(mode: CameraMode) {
    this.look.reset()
    if (mode === 'passenger' && this.mode !== mode) this.seat = 'aisleSeat'
    this.mode = mode === 'passenger' && !this.playerTrain.observation ? 'cab' : mode
    this.cab.visible = this.mode === 'cab'
    this.resize()
    return this.mode
  }

  nextSeat() {
    this.look.reset()
    this.seat = seatViews[(seatViews.indexOf(this.seat) + 1) % seatViews.length]
    return this.seat
  }

  get currentSeat() { return this.seat }
  get currentCoach() { return this.coach }

  setPassengerCoach(index: number) {
    if (this.passengerCoaches.includes(index)) this.coach = index
    return this.coach
  }

  get inCab() { return this.mode === 'cab' }
  get glassAnimationActive() { return (this.inCab || this.playerTrain.root.visible) && this.atmosphere.glassAnimationActive }
  resetWeatherEffects() { this.atmosphere.resetRainMotion() }
  get insideTrain() { return this.inCab || this.mode === 'passenger' }
  get listeningPosition(): ListeningPosition { return this.inCab ? 'cab' : this.insideTrain ? 'passenger' : 'outside' }
  get hasMovingAdjacentTrains() { return this.movingCars || (this.interchangeView?.movingTrains.length ?? 0) > 0 }

  passingTrainSounds(): PassingTrainSound[] {
    const right = this.listeningRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion).applyQuaternion(this.rig.quaternion)
    const sounds: PassingTrainSound[] = []
    for (const trains of [this.movingTrains, this.interchangeView?.movingTrains ?? []]) {
      for (const train of trains) {
        const sound = passingTrainSound(train, this.rig.position, right)
        if (sound) sounds.push(sound)
      }
    }
    return sounds
  }

  platformSpeakerAt(position: number): PlatformSpeaker {
    const relative = this.track(position, -4.2, 4.3).sub(this.rig.position)
    const distance = relative.length()
    const { x } = relative.applyQuaternion(this.rig.quaternion.clone().invert())
    return { distance, pan: T.MathUtils.clamp(x / Math.max(distance * .75, 1), -1, 1) }
  }

  cabControlAt(clientX: number, clientY: number) {
    if (!this.cab.visible || this.photo) return
    const bounds = this.renderer.domElement.getBoundingClientRect()
    if (!bounds.width || !bounds.height || clientX < bounds.left || clientX >= bounds.right
      || clientY < bounds.top || clientY >= bounds.bottom) return
    this.cabPointer.set(2 * (clientX - bounds.left) / bounds.width - 1, 1 - 2 * (clientY - bounds.top) / bounds.height)
    this.camera.updateWorldMatrix(true, false)
    this.cabRay.setFromCamera(this.cabPointer, this.camera)
    return this.desk.controlAt(this.cabRay)
  }

  inTunnel(position: number, margin = 0) {
    return this.structures.some(([a, b, kind]) => kind === 'tunnel' && position >= a - margin && position < b + margin)
  }

  cabInTunnel(position: number) { return this.inTunnel(position + this.playerFrontOffset) }

  private overviewEye(position: number, platform?: Station): TrackEye {
    if (platform) {
      const end = platform.position + platform.platformLength / 2
      // Keep the terminal shot below the enclosure and beyond the stopped train's nose.
      return [end + (platform.id === 'mrt-py-35' ? -5 : 16), 2, 5.1]
    }
    const front = position + this.playerFrontOffset
    const enclosed = this.inTunnel(front) || this.inTunnel(front + 23)
    if (enclosed) return [front + 16, 3, 4.6]
    const approach = this.route.stations.reduce((nearest, station) =>
      Math.min(nearest, Math.abs(position - station.position) - station.platformLength / 2), Infinity)
    const open = T.MathUtils.smoothstep(approach, 38, 76)
    return [front + T.MathUtils.lerp(16, 23, open), T.MathUtils.lerp(2, 7.1, open), T.MathUtils.lerp(5.1, 8.8, open)]
  }

  private chaseEye(position: number): TrackEye {
    const rear = position + this.playerFrontOffset - consistLength(this.playerTrain.layout)
    const eye = rear - 11
    const near = this.route.stations.reduce((d,stop) => Math.min(d,Math.abs(stop.position-eye)-stop.platformLength/2),Infinity)
    const tunnel = this.structures.reduce((d,[a,b,kind]) => kind==='tunnel' ? Math.min(d,Math.max(a-eye,eye-b)) : d,Infinity)
    const open = T.MathUtils.smoothstep(Math.min(near,tunnel),10,55)
    return [eye,1.15+2.05*open,3.7+3.2*open]
  }

  weatherShelter(position: number) {
    const front = position + this.playerFrontOffset
    if (this.photo) return this.shelter.fromWorld(this.photo.position, front, s => this.frame(s))
    if (this.mode === 'chase') return this.shelter.at(this.chaseEye(position))
    if (this.mode === 'passenger' && this.coach !== null && this.playerTrain.observation) {
      const { carLength, carPitch } = this.playerTrain.layout
      const [x, height, z] = this.playerTrain.observation.seats[this.seat].eye
      return this.shelter.at([front - carLength / 2 - this.coach * carPitch - z, x, height + .13])
    }
    if (this.inCab) return this.cabWeatherShelter(front)
    return this.shelter.at([front, .09, 2.78])
  }

  private cabWeatherShelter(front: number) { return this.shelter.at([front, .09, 3.18]) }

  private placeTrain(model: TrainModel, train: { front: number; direction: 1 | -1 }, siding: Siding | null) {
    const offset = (s: number) => train.direction === -1 ? opposingTrackOffset(this.route, s) : siding ? sidingOffsetAt(siding, s) : 0
    const front = train.front + train.direction * trainFrontOffset(this.route, model.layout)
    this.trainPlacement.place(model, front, train.direction, s =>
      this.track(s, offset(s), (train.direction === -1 ? opposingTrackHeight(this.route, s) : 0) + .13))
  }

  private updateInterchange(position: number, elapsed: number, chunkBusy: boolean, work?: RenderWork) {
    if (work) {
      work.interchangeBuildMs = 0
      work.interchangeDrawMs = 0
      work.interchangePreloadMs = 0
      work.interchangeActivated = false
    }
    if (!this.interchange) return
    const distance = Math.abs(position - this.interchange.playerStop)
    const visible = distance < interchangeDrawDistance
    if (distance > interchangeReleaseDistance) {
      this.releaseInterchange()
      return
    }
    const canPrepare = distance <= interchangePreparationDistance && !chunkBusy
    let built = false
    if (!this.interchangeView && (visible || canPrepare)) {
      const begin = work ? performance.now() : 0
      this.interchangeView = new PutrajayaInterchangeView(this.interchange, this.corridor, this.route)
      if (work) work.interchangeBuildMs = performance.now() - begin
      built = true
    }
    const root = this.interchangeView?.root
    if (root && visible && !root.parent) {
      this.scene.add(root)
      if (work) work.interchangeActivated = true
    } else if (this.interchangeView && root && !root.parent && canPrepare && !built) {
      const begin = work ? performance.now() : 0
      if (this.interchangeView.prepareTrain(elapsed) && work) work.interchangePreloadMs = performance.now() - begin
    }
  }

  private releaseInterchange() {
    if (!this.interchangeView) return
    const { root } = this.interchangeView
    root.removeFromParent()
    this.disposeMeshes(root)
    this.interchangeView = undefined
  }

  draw(state: Snapshot, environment: EnvironmentFrame, work?: RenderWork) {
    const { position, speed } = state
    const drawStart = work ? performance.now() : 0
    const front = position + this.playerFrontOffset
    const siding = state.traffic?.siding ?? null
    if (this.siding !== siding) { this.siding = siding; this.lastChunk = Number.NaN; this.clearChunks() }
    this.cityNight.value = 1 - environment.daylight
    if (this.surfaceSet) this.surfaceSet.night.value = this.cityNight.value
    const wetness = Math.round(environment.wet * 32) / 32
    if (wetness !== this.wetness) {
      this.wetness = wetness
      for (const group of this.chunks.values()) for (const surface of this.chunkSurfaces.get(group) ?? []) setWetSurface(surface, wetness)
    }
    const pending = this.preparedChunk
    const mapped = pending?.mapped
    const chunksBuilt = this.updateChunks(position, work)
    this.movingCars=false
    for(const group of this.chunks.values()){
      const cars=this.roadCars.get(group)
      if(cars){cars.update(environment.seconds);this.movingCars=true}
    }
    this.updateInterchange(position, environment.seconds,
      chunksBuilt > 0 || this.preparedChunk !== pending || this.preparedChunk?.mapped !== mapped, work)
    if (work) work.trafficBuildMs = 0
    const streamEnd = work ? performance.now() : 0
    if (this.interchangeView?.root.parent) {
      const begin = work ? performance.now() : 0
      this.interchangeView.draw(position, environment.seconds, environment.rain)
      if (work) work.interchangeDrawMs = performance.now() - begin
    }
    if (this.switchBlades && siding) this.switchBlades.position.copy(this.track(siding.from + 2.8, state.traffic?.turnout === 'diverging' ? -0.19 : -0.04, 0.125))
    this.movingTrains.length = 0
    this.opposingDoors.clear()
    for (const pool of this.trafficModels.values()) for (const model of pool) model.root.visible = false
    for (const train of state.traffic?.trains ?? []) {
      if (Math.abs(train.front - position) > 1450) continue
      const key = train.service ?? (train.id === 'preceding' ? this.models.preceding.service : this.models.opposing.service)
      const pool = this.trafficModels.get(key) ?? []
      let model = pool.find(candidate => !candidate.root.visible)
      if (!model) {
        const begin = work ? performance.now() : 0
        model = this.models.createServiceTrain?.(key)
        if (model) {
          pool.push(model)
          this.trafficModels.set(key, pool)
          registerSunlight(model.root,true)
          this.scene.add(model.root)
        }
        if (work) work.trafficBuildMs! += performance.now() - begin
      }
      if (!model) continue
      model.root.visible = true
      this.placeTrain(model, train, train.id === 'preceding' ? this.siding : null)
      if(this.route.electrification==='third-rail'){
        const boarding=opposingBoarding(train,this.route.stations)
        // The pool can assign a previously berthed car to a through service.
        model.animateDoors(boarding?.amount ?? 0,boarding?.side)
        if(boarding)this.opposingDoors.set(boarding.station,boarding.amount)
      }
      if (model.updateExterior) {
        const nose = train.front + train.direction * this.playerFrontOffset
        const track = train.direction === -1 ? opposingTrackOffset(this.route, nose) : 0
        const open = this.shelter.at([nose, track, 3.18]) === 'open'
        updateTrafficExterior(model, this.route, train, environment.seconds, open ? environment.rain : 0)
      }
      if (train.speed >= .3) this.movingTrains.push({ id: train.id, speed: train.speed, model })
    }
    this.playerTrain.root.visible = !!this.photo || this.mode === 'chase' || this.mode === 'passenger'
    if(this.playerTrain.root.visible || this.route.electrification==='third-rail'){
      const now=performance.now()
      const rate=this.photo?0:Math.min(.12,(now-(this.lastDraw||now))/850)
      this.doorAmount=T.MathUtils.clamp(this.doorAmount+(state.doors?rate:-rate),0,1)
      this.lastDraw=now
      for(const chunk of this.chunks.values())this.platformGates.get(chunk)?.(position,this.doorAmount,this.opposingDoors)
    }
    if (this.playerTrain.root.visible) {
      if (this.playerTrain.updatePassengerDisplay) this.playerTrain.updatePassengerDisplay(passengerDisplayFor(this.route, state))
      this.placeTrain(this.playerTrain, { front: position, direction: 1 }, null)
      if (state.doors) this.doorSide = this.route.stations[state.stationIndex].platformLayout?.kind === 'island' ? 'right' : 'left'
      this.playerTrain.animateDoors(this.doorAmount, this.doorSide)
    }
    const colors = { danger: '#ff313a', caution: '#ffcd50', clear: '#64ff9b' }
    for (const [id, head] of this.signalHeads) {
      const aspect = aspectAt(this.route.signals, id, state.signals.restrictive)
      if (head.aspect === aspect) continue
      for (const key of ['danger', 'caution', 'clear'] as const) head.lenses[key].color.set(key === aspect ? colors[key] : '#252a29')
      head.aspect = aspect
    }
    if (this.photo) {
      const { position: eye, pitch, yaw } = this.photo
      this.rig.position.set(eye.x, eye.y, eye.z)
      this.rig.rotation.set(pitch, yaw, 0, 'YXZ')
      this.camera.rotation.set(0, 0, 0)
    } else if (this.mode === 'passenger' && this.playerTrain.observation && this.coach !== null) {
      const observation = this.playerTrain.observation
      const car = this.playerTrain.cars[this.coach]
      const { eye, target } = observation.seats[this.seat]
      this.rig.position.copy(car.localToWorld(this.rig.position.set(...eye)))
      car.localToWorld(this.aim.set(...target))
      this.camera.rotation.set(0, 0, 0)
      this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position, 2))
    } else if (this.mode === 'chase') {
      this.rig.position.copy(this.track(...this.chaseEye(position)))
      this.aim.copy(this.track(front - consistLength(this.playerTrain.layout) + 10, 0, 2.26))
      this.camera.rotation.x = 0
      this.rig.lookAt(this.aim.multiplyScalar(-1).addScaledVector(this.rig.position, 2))
    } else {
      const bump = Math.sin(position * 0.67) * Math.min(speed / 27, 1) * 0.014
      this.rig.position.copy(this.track(front, 0.09, (this.mode === 'cab' ? 3.18 : 2.78) + bump))
      this.camera.rotation.x = -0.027
      this.rig.rotation.set(0, this.signHeading(front), Math.sin(position * 0.054) * Math.min(speed / 30, 1) * 0.003)
    }
    if (!this.photo) {
      this.camera.rotation.set(this.look.pitch + (this.inCab ? -.027 : 0),this.look.yaw,0,'YXZ')
      this.look.dirty=false
    }
    const shelter = this.weatherShelter(position)
    const dome = this.atmosphere.sky
    dome.position.copy(this.rig.position)
    const heading = this.frame(front)
    const cameraSpeed = this.photo ? 0 : speed
    const weather = environment.lightning && (state.phase === 'complete' || state.phase === 'overrun')
      ? { ...environment, lightning: 0 } : environment
    const cabVisible = !this.photo && this.inCab
    this.wiper.rotation.z = this.atmosphere.update(weather, cameraSpeed, shelter, cabVisible,
      { x: heading.nz, z: -heading.nx }, cabVisible ? shelter : this.cabWeatherShelter(front),
      tunnelStationLight(this.route, position))
    if (this.playerTrain.root.visible) {
      this.playerTrain.updateExterior?.(destinationFor(this.route, 1), wiperStroke(this.wiper.rotation.z))
    }
    if (this.cab.visible) this.desk.update(state)
    this.headlight.update(heading, this.frame(TrainHeadlight.sampleBehind(front)).y, weather, this.inTunnel(front))
    this.lighting.update(this.rig.position,weather,this.quality,shelter==='tunnel')
    const submitStart = work ? performance.now() : 0
    this.renderer.render(this.scene, this.camera)
    if (work) {
      work.submitMs = performance.now() - submitStart
      work.sceneMs = submitStart - streamEnd
      work.streamingMs = streamEnd - drawStart
      work.chunksBuilt = chunksBuilt
      work.drawCalls = this.renderer.info.render.calls
      work.triangles = this.renderer.info.render.triangles
    }
  }

  private clearChunks() {
    this.discardPreparedChunk()
    for (const group of this.chunks.values()) {
      this.scene.remove(group)
      this.disposeMeshes(group)
    }
    this.chunks.clear()
    this.signalHeads.clear()
    this.switchBlades = null
  }

  async waitForInitialFrame(cancelled: () => boolean) {
    const gl = this.renderer.getContext()
    if (!('fenceSync' in gl)) return
    const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    if (!fence) return
    gl.flush()
    const deadline = performance.now() + 1500
    try {
      while (!cancelled() && performance.now() < deadline) {
        await new Promise<void>(resolve => window.setTimeout(resolve, 16))
        if (cancelled() || gl.clientWaitSync(fence, 0, 0) !== gl.TIMEOUT_EXPIRED) break
      }
    } finally {
      if (!gl.isContextLost()) gl.deleteSync(fence)
    }
  }

  dispose() {
    this.observer.disconnect()
    this.discardPreparedChunk()
    this.releaseInterchange()
    this.disposeMeshes(this.scene)
    this.signalHeads.clear()
    this.lighting.dispose()
    this.landscapeSet?.dispose()
    this.surfaceSet?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }

  private disposeMeshes(root: T.Object3D) {
    const geometries = new Set<T.BufferGeometry>()
    const materials = new Set<T.Material>()
    root.traverse(object => {
      if (!(object instanceof T.Mesh) && !(object instanceof T.LineSegments)) return
      geometries.add(object.geometry)
      for (const mat of Array.isArray(object.material) ? object.material : [object.material]) materials.add(mat)
      if (object instanceof T.InstancedMesh) object.dispose()
    })
    for (const geometry of geometries) {
      if (geometry !== box && geometry !== trunk && geometry !== foliage && geometry !== crownShape && geometry !== leaf) geometry.dispose()
    }
    for (const mat of materials) {
      if (mat instanceof T.MeshBasicMaterial && mat.map instanceof T.CanvasTexture) mat.map.dispose()
      mat.dispose()
    }
  }
}
