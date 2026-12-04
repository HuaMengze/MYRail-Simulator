import { AnnouncementCues, announcementFromId } from '../audio/announcements'
import { checkpointNumber, checkpointObject } from './checkpoint-data'
import { TrainSimulation } from './simulation'
import type { OpposingSchedule } from './opposing-schedule'
import { driveVehicle, findDriveRoute, isErlRoute } from '../gameplay/drive-catalog'
import type { DriveDirection, DriveRoute, DriveService } from '../gameplay/drive-catalog'
import { findDiagram } from '../gameplay/erl-timetable'
import { erlFreeOpposingSchedule, erlOpposingSchedule } from '../gameplay/erl-traffic'
import { putrajayaOpposingSchedule } from '../gameplay/putrajaya-traffic'
import { DrivingLesson } from '../gameplay/tutorial'
import { environmentSettings, weatherRailGrip } from '../environment/weather'
import type { EnvironmentSettings } from '../environment/weather'
import { secondsPerDay, timeOfDay } from '../environment/clock'
import type { ServiceClock } from '../environment/clock'

const key = 'myrail-checkpoint'
// Increment when physical route, timetable or simulation state compatibility changes.
const version = 1
const sizeLimit = 32_768

interface RunIdentity {
  readonly id: string
  readonly service: DriveService
  readonly direction: DriveDirection
  readonly startIndex: number
  readonly diagramId: string | null
  readonly mrtTraffic?: ServiceClock
  readonly erlTraffic?: ServiceClock
}

export interface SavedRun {
  readonly identity: RunIdentity
  readonly savedAt: number
  readonly sim: TrainSimulation<DriveRoute>
  readonly cues: AnnouncementCues
  readonly announcement: ReturnType<typeof announcementFromId> | null
  readonly lesson: DrivingLesson | null
  readonly environment: EnvironmentSettings
  readonly environmentClock: number
  readonly passenger: boolean
}

export type RunSlot = { status: 'empty' | 'invalid' | 'unavailable' } | { status: 'ready'; run: SavedRun }
type Reader = Pick<Storage, 'getItem'>
type Writer = Pick<Storage, 'setItem'>

export function readCheckpoint(value: unknown): SavedRun {
  const save = checkpointObject(value)
  if (save.version !== version || typeof save.vehicle !== 'string') throw new Error('Unsupported checkpoint')
  const id = save.id
  const route = findDriveRoute(save.service, save.direction)
  if (typeof id !== 'string' || !/^[a-z0-9-]{1,80}$/i.test(id) || !route) throw new Error('Invalid saved service')
  const { serviceId: service, direction } = route
  const vehicle = driveVehicle(route)
  if (vehicle.id !== save.vehicle) throw new Error('Saved vehicle is unavailable')
  const startIndex = checkpointNumber(save.startIndex, [0, route.stations.length - 2, true])
  const diagram = save.diagramId === null ? null : isErlRoute(route) ? findDiagram(route.serviceId, route.direction, save.diagramId) : undefined
  if (diagram === undefined || save.route !== route.id || save.length !== route.length) throw new Error('Saved track or timetable is unavailable')
  const savedAt = checkpointNumber(save.savedAt, [0, 8.64e15, true])
  const simulation = checkpointObject(save.simulation)
  const environment = environmentSettings(save.environment)
  let opposing: OpposingSchedule | undefined
  let mrtTraffic: ServiceClock | undefined
  let erlTraffic: ServiceClock | undefined
  if (simulation.scheduledOpposing === true) {
    if (!diagram && simulation.traffic === null) {
      const erl = isErlRoute(route)
      const saved = checkpointObject(erl ? save.erlTraffic : save.mrtTraffic)
      const clock = { second: checkpointNumber(saved.second, [0, secondsPerDay - 1, true]),
        weekday: checkpointNumber(saved.weekday, [0, 6, true]) }
      if (erl) { erlTraffic = clock; opposing = erlFreeOpposingSchedule(route, clock) }
      else { mrtTraffic = clock; opposing = putrajayaOpposingSchedule(route, clock) }
    }
    else if (isErlRoute(route) && diagram && simulation.traffic !== null) opposing = erlOpposingSchedule(route, diagram)
  }
  const model = simulation.weatherAdhesion
  const grip = model === 'localized' || model === 'force-cap' ? weatherRailGrip(environment, route, model)
    : model === true ? weatherRailGrip(environment) : undefined
  const sim = TrainSimulation.fromCheckpoint(route, startIndex, diagram, simulation, vehicle, opposing, grip)
  const state = sim.state
  if (state.phase === 'complete' || state.phase === 'overrun') throw new Error('Run has ended')
  const cues = new AnnouncementCues(route.stations, startIndex, service)
  cues.restore(save.cues, route.calls.slice(route.calls.indexOf(startIndex)), state.stationIndex)
  const announcement = save.announcementId === null ? null : announcementFromId(save.announcementId, service, route.stations)
  const lesson = save.lesson == null ? null : DrivingLesson.restore(save.lesson, route, startIndex, state)
  const passenger = save.passenger === undefined ? false : save.passenger
  if (typeof passenger !== 'boolean' || (passenger && (diagram || lesson))) throw new Error('Invalid passenger working')
  const environmentClock = save.environmentClock === undefined
    ? timeOfDay(state.timetable?.time ?? environment.startMinute * 60 + sim.simulatedSeconds)
    : checkpointNumber(save.environmentClock, [0, secondsPerDay])
  if (environmentClock === secondsPerDay) throw new Error('Invalid environment time')
  return { identity: { id, service, direction, startIndex, diagramId: diagram?.id ?? null,
    ...(mrtTraffic ? { mrtTraffic } : {}), ...(erlTraffic ? { erlTraffic } : {}) },
    savedAt, sim, cues, announcement, lesson, environment, environmentClock, passenger }
}

export function loadRun(storage: Reader): RunSlot {
  let encoded: string | null
  try { encoded = storage.getItem(key) } catch { return { status: 'unavailable' } }
  if (encoded === null) return { status: 'empty' }
  if (encoded.length > sizeLimit) return { status: 'invalid' }
  try { return { status: 'ready', run: readCheckpoint(JSON.parse(encoded)) } }
  catch { return { status: 'invalid' } }
}

export function saveRun(storage: Writer, identity: RunIdentity, sim: TrainSimulation<DriveRoute>, cues: AnnouncementCues, announcementId: string | null, lesson?: DrivingLesson | null, environment?: EnvironmentSettings, passenger = false, environmentClock?: number) {
  const checkpoint = {
    ...identity, version, savedAt: Date.now(), vehicle: sim.vehicle.id, route: sim.route.id, length: sim.route.length,
    simulation: sim.checkpoint(), cues: cues.checkpoint(), announcementId, lesson: lesson?.checkpoint() ?? null, environment, passenger, environmentClock,
  }
  const run = readCheckpoint(checkpoint)
  storage.setItem(key, JSON.stringify(checkpoint))
  return run
}
