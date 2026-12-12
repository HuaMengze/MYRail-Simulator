import { useEffect, useMemo, useRef, useState } from 'react'
import { version } from '../../package.json'
import {
  Layers3, Menu, Camera, Play, Settings2, ArrowRight, Volume2, VolumeX, Keyboard, SlidersHorizontal, CircleHelp, History, HardDrive, Map, MapPin, Megaphone, Armchair,
  Maximize, Minimize, RotateCcw, ScanEye, TrainFront, TriangleAlert, Trophy, X,
} from 'lucide-react'
import { interfaceText } from '../locales/interface'
import { RailMark } from './rail-art'
import { railwayKeys, formatClock } from './format'
import { routes } from '../routes/erl'
import { brakeNotches } from '../physics/controls'
import { erlTractionReference } from '../gameplay/erl-catalog'
import { passengerTransfers } from '../gameplay/passenger-transfer'
import { driveVehicle, findDriveRoute, isErlRoute } from '../gameplay/drive-catalog'
import type { DriveDirection, DriveRoute, DriveService } from '../gameplay/drive-catalog'
import { TrainSimulation } from '../engine/simulation'
import type { Action, Notice, Snapshot } from '../engine/simulation'
import type { CameraMode, RailwayView } from '../rendering/railway-view'
import { TrainAudio } from '../audio/sound'
import type { ListeningPosition } from '../audio/sound'
import { lineText, locales, messages } from '../locales/messages'
import { signalText } from '../locales/signals'
import { formatServiceClock } from '../gameplay/timetable'
import { findDiagram, publishedDiagrams } from '../gameplay/erl-timetable'
import { erlFreeOpposingSchedule, erlOpposingSchedule, erlWorkingWeekday } from '../gameplay/erl-traffic'
import { putrajayaOpposingSchedule } from '../gameplay/putrajaya-traffic'
import { timetableText } from '../locales/timetable'
import { readRuns, storeRun } from '../gameplay/run-history'
import { assessRun } from '../gameplay/run-assessment'
import { RunBreakdownRows } from './run-breakdown'
import { loadRun, saveRun } from '../engine/run-save'
import type { RunSlot } from '../engine/run-save'
import { checkpointText } from '../locales/checkpoint'
import { DrivingLesson, tutorialOrigin, tutorialRoute } from '../gameplay/tutorial'
import type { LessonStep } from '../gameplay/tutorial'
import { TutorialPanel } from './tutorial-panel'
import { tutorialText } from '../locales/tutorial'
import { continueWeather, defaultEnvironment, environmentAt, weatherRailGrip, wiperModes } from '../environment/weather'
import { advanceServiceClock, EnvironmentClock } from '../environment/clock'
import type { ServiceClock } from '../environment/clock'
import type { EnvironmentFrame, EnvironmentSettings } from '../environment/weather'
import { environmentText } from '../locales/environment'
import type { RunRecord } from '../gameplay/run-history'
import type { Locale, Message } from '../locales/messages'
import { AnnouncementCues } from '../audio/announcements'
import type { Announcement } from '../audio/announcements'
import { platformApproachCue, stationSpeakerPosition } from '../audio/station-announcements'
import { drivePassengerTrain, parseRideSpeed, rideSpeeds } from '../gameplay/passenger'
import { passengerText } from '../locales/passenger'
import type { SeatView } from '../trains/model'
import { photoKeys } from '../rendering/photo-camera'
import type { PhotoDirection } from '../rendering/photo-camera'
import { photoText } from '../locales/photo'
import { PhotoPanel } from './photo-panel'
import { DriverHud } from './driver-hud'
import { useCabPointer } from './cab-input'
import { RouteDialog } from './route-dialog'
import { CheckpointDialog, HistoryDialog } from './run-record-dialogs'
import { DrivePreferences, weatherIcon } from './drive-preferences'
import { ControlsDialog } from './controls-dialog'
import { BenchmarkPanel } from './benchmark-panel'
import { FrameBenchmark } from '../rendering/frame-benchmark'
import { JourneyBenchmark } from '../rendering/journey-benchmark'
import type { RenderWork } from '../rendering/journey-benchmark'
import { RunSetup } from './run-setup'
import type { RunSetupValues } from './run-setup'
import { platformAnnouncementText, sessionText } from '../locales/session'
import { defaultQuality, parseQuality } from '../rendering/quality'
import type { Quality } from '../rendering/quality'

type Feedback = Message | Notice

function createRunId(): string { return crypto.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) }

function browserSlot(): RunSlot {
  try { return loadRun(localStorage) } catch { return { status: 'unavailable' } }
}

function savedLocale(): Locale {
  try {
    const choice = localStorage.getItem('myrail-language')
    return choice && Object.hasOwn(locales, choice) ? choice as Locale : 'en'
  } catch { return 'en' }
}

const qualityStorage = 'myrail-graphics-quality'
const rideSpeedStorage = 'myrail-ride-speed'
const screenControlsQuery = '(pointer: coarse), (max-width: 600px), (max-width: 690px) and (orientation: portrait), (max-width: 1020px) and (max-height: 500px)'
const benchmarkParams = new URLSearchParams(window.location.search)
const benchmarkMode = benchmarkParams.get('benchmark')
const wantsCruiseBenchmark = benchmarkMode === '1'
const wantsJourneyBenchmark = benchmarkMode === 'journey'
const requestedSampleMetres = Number(benchmarkParams.get('sampleMetres'))
const benchmarkSampleMetres = requestedSampleMetres > 0 && Number.isFinite(requestedSampleMetres) ? requestedSampleMetres : undefined
const benchmarkBuffer = (wantsCruiseBenchmark || wantsJourneyBenchmark) && benchmarkParams.get('buffer') === '1080p'
  ? { width: 1920, height: 1080 } : undefined

function savedQuality(): Quality {
  try { return parseQuality(localStorage.getItem(qualityStorage)) }
  catch { return defaultQuality }
}

function afterLoadingPaint() {
  return new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
}

export function App() {
  const [locale, setLocale] = useState<Locale>(savedLocale)
  const [benchmarkReport, setBenchmarkReport] = useState<string | null>(null)
  const [quality, setQuality] = useState(savedQuality)
  const qualityRef = useRef(quality)
  const [direction, setDirection] = useState<DriveDirection>('airport')
  const [startIndex, setStartIndex] = useState(0)
  const [service, setService] = useState<DriveService>('transit')
  const route = findDriveRoute(service, direction)!
  const [diagramId, setDiagramId] = useState<string | null>(null)
  const [lessonStep, setLessonStep] = useState<LessonStep | null>(null)
  const [environment, setEnvironment] = useState<EnvironmentSettings>(() => ({
    ...defaultEnvironment, weatherSeed: crypto.getRandomValues(new Uint32Array(1))[0],
  }))
  const [worldClock] = useState(() => new EnvironmentClock(defaultEnvironment.startMinute * 60, performance.now()))
  const trafficClock = useRef<ServiceClock | undefined>({
    second: defaultEnvironment.startMinute * 60, weekday: new Date(Date.now() + 8 * 3600_000).getUTCDay(),
  })
  const interchangeOrigin = useRef<ServiceClock>(trafficClock.current!)
  const environmentRef = useRef(environment)
  const [weatherStatus, setWeatherStatus] = useState(() => environmentAt(environment, 0))
  const weatherStatusRef = useRef(weatherStatus)
  const diagram = isErlRoute(route) ? findDiagram(route.serviceId, route.direction, diagramId) : undefined
  const [runId, setRunId] = useState(createRunId)
  const [history, setHistory] = useState(() => { try { return readRuns(localStorage) } catch { return [] } })
  const [simRef] = useState(() => {
    const current = new TrainSimulation<DriveRoute>(routes.airport, 0, driveVehicle(routes.airport), false,
      null, erlFreeOpposingSchedule(routes.airport, trafficClock.current!))
    current.setRailGripSource(weatherRailGrip(environment, routes.airport))
    return { current }
  })
  const [state, setState] = useState(() => simRef.current.state)
  const [slot, setSlot] = useState<RunSlot>({ status: 'empty' })
  const [slotFeedback, setSlotFeedback] = useState<'saved' | 'writeError' | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [currentAnnouncement, setCurrentAnnouncement] = useState<Announcement | null>(null)
  const [platformCaption, setPlatformCaption] = useState<{ ms: string; en: string } | null>(null)
  const [lastAnnouncement, setLastAnnouncement] = useState<Announcement | null>(null)
  const [audio, setAudio] = useState(true)
  const audioWanted = useRef(true)
  const unitRef = useRef(messages[locale].speedUnit)
  const [photo, setPhoto] = useState(false)
  const [photoClean, setPhotoClean] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const photoRef = useRef(false)
  const photoDirty = useRef(false)
  const photoHeld = useRef(new Set<string>())
  const photoEntry = useRef<HTMLButtonElement>(null)
  const [cameraMode, setCameraMode] = useState<CameraMode>('cab')
  const [passenger, setPassenger] = useState(false)
  const [rideSpeed, setRideSpeed] = useState(() => {
    try { return parseRideSpeed(localStorage.getItem(rideSpeedStorage)) }
    catch { return 1 as const }
  })
  const rideSpeedRef = useRef(rideSpeed)
  const passengerRef = useRef(false)
  const [seat, setSeat] = useState<SeatView>('leftSeat')
  const [coach, setCoach] = useState<number | null>(null)
  const [inspection, setInspection] = useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [setup, setSetup] = useState<RunSetupValues | null>(null)
  const [automaticScreenControls, setAutomaticScreenControls] = useState(() => matchMedia(screenControlsQuery).matches)
  const [screenControls, setScreenControls] = useState(true)
  useEffect(() => {
    const query = matchMedia(screenControlsQuery)
    const update = () => setAutomaticScreenControls(query.matches)
    query.addEventListener('change', update)
    update()
    return () => query.removeEventListener('change', update)
  }, [])
  const menuEntry = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDialogElement>(null)
  const routeRef = useRef<HTMLDialogElement>(null)
  const [routeOpen, setRouteOpen] = useState(false)
  const [full, setFull] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sceneError, setSceneError] = useState<'webgl' | 'mapError' | 'sceneLoadError' | null>(null)
  const [cuesRef] = useState(() => ({ current: new AnnouncementCues(routes.airport.stations) }))
  const lessonRef = useRef<DrivingLesson | null>(null)
  const audioRef = useRef<TrainAudio | null>(null)
  const viewRef = useRef<RailwayView | null>(null)
  const preparingRun = useRef<TrainSimulation<DriveRoute> | null>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const helpRef = useRef<HTMLDialogElement>(null)
  const historyRef = useRef<HTMLDialogElement>(null)
  const checkpointRef = useRef<HTMLDialogElement>(null)
  const lastCue = useRef<Announcement | null>(null)
  const savedRun = useRef<string | null>(null)
  const feedbackTimer = useRef(0)
  const subtitleTimer = useRef(0)
  const platformTimer = useRef(0)
  const t = messages[locale]
  const line = lineText[locale]
  const signal = signalText[locale]
  const schedule = timetableText[locale]
  const checkpoint = checkpointText[locale]
  const training = tutorialText[locale]
  const climate = environmentText[locale]
  const riding = passengerText[locale]
  const photography = photoText[locale]
  const session = sessionText[locale], copy = interfaceText[locale]
  const WeatherIcon = weatherIcon(weatherStatus)
  const lessonOutcome = lessonRef.current?.outcome(state) ?? null
  const origin = route.stations[startIndex]
  const destination = route.stations.at(-1)!
  const next = route.stations[state.stationIndex]
  const punctuality = state.timetable?.punctuality ?? null
  const ended = state.phase === 'complete' || state.phase === 'overrun'
  const transferOptions = passenger ? passengerTransfers(route, state) : []
  const vehicle = simRef.current.vehicle
  const assessment = useMemo(() => state.phase === 'complete' && !passenger
    ? assessRun(state.scores, punctuality, state.energyKWh, isErlRoute(route) ? erlTractionReference(route, startIndex, vehicle) : undefined)
    : null, [state.phase, state.scores, state.energyKWh, punctuality, passenger, route, startIndex, vehicle])
  const underground = viewRef.current?.cabInTunnel(state.position)
    ?? route.structures.some(([from, to, kind]) => kind === 'tunnel' && state.position >= from && state.position < to)
  const hint = state.signalPassed ? signal.signalFailed
    : feedback === 'waitSchedule' || (state.timetable && state.timetable.waitRemaining > 0 && state.phase === 'ready') ? schedule.waitSchedule
    : feedback === 'waitDwell' ? line.waitDwell
    : feedback === 'signalHold' || feedback === 'protectionWait' || feedback === 'protectionReset' ? signal[feedback]
    : feedback ? t[feedback]
    : state.phase === 'dwelling' ? state.dwellRemaining > 0 ? line.dwellingHelp : line.dwellDone
    : t[`${state.phase}Help`]

  useEffect(() => {
    document.documentElement.lang = locale
    unitRef.current = messages[locale].speedUnit
    viewRef.current?.setSpeedUnit(unitRef.current)
    if (simRef.current.route === route) drawScene(simRef.current.state)
    try { localStorage.setItem('myrail-language', locale) } catch { /* storage is optional */ }
  }, [locale])

  useEffect(() => {
    if (passenger || !ended || savedRun.current === runId) return
    savedRun.current = runId
    const outcome = state.phase === 'complete' ? 'complete' : state.signalPassed ? 'red' : 'overrun'
    const record: RunRecord = {
      id: runId, endMs: Date.now(), service, direction, origin: origin.name,
      diagram: diagram?.id ?? null, departure: diagram?.times[0] ?? null,
      outcome, score: assessment?.total ?? null, punctuality, energyKWh: state.energyKWh,
      ...(assessment ? { breakdown: assessment.breakdown } : {}),
      ...(lessonOutcome ? { lesson: lessonOutcome } : {}),
    }
    try { setHistory(storeRun(localStorage, record, history)) }
    catch { setHistory(history => [record, ...history].slice(0, 24)) }
  }, [ended, runId, service, direction, origin.name, diagram, assessment, punctuality, state.phase, state.signalPassed, state.energyKWh, history, lessonOutcome, passenger])

  useEffect(() => {
    const sound = new TrainAudio()
    audioRef.current = sound
    const removeActivation = () => {
      window.removeEventListener('pointerdown', activate, true)
      window.removeEventListener('keydown', activate, true)
    }
    const activate = () => {
      if (!audioWanted.current) return
      void sound.setEnabled(true).then(enabled => {
        if (enabled) removeActivation()
      }).catch(() => {})
    }
    window.addEventListener('pointerdown', activate, true)
    window.addEventListener('keydown', activate, true)
    return () => {
      removeActivation()
      clearTimeout(feedbackTimer.current)
      clearTimeout(subtitleTimer.current)
      clearTimeout(platformTimer.current)
      sound.dispose()
    }
  }, [])

  useEffect(() => {
    if (!hostRef.current) return
    const sound = audioRef.current
    let animation = 0
    let previous = 0
    let photoPrevious = 0
    let lastPublish = -Infinity
    let speed = 0, throttle = 0, brake = 0, position = Number.NaN
    let listening: ListeningPosition = 'cab'
    let covered = false
    let exposedToRain = false
    let doorRun = simRef.current
    let platformCall = -1
    let speakerAt: number | undefined
    let cached = simRef.current.state
    let lastPublished = cached
    let needsFrame = true
    let signalFrame = ''
    let animateDoorsUntil = 0
    let lastEnvironmentPaint = -1
    let lastWorldPaint = -1
    let frameWeather = environmentFor()
    let paused = false
    let benchmark = wantsCruiseBenchmark ? new FrameBenchmark() : null
    let journeyRun = simRef.current
    let journey = wantsJourneyBenchmark ? new JourneyBenchmark(cached.position) : null
    let nextResourceSample = 0
    let sampledCall = -1
    const journeyConfigurations = new Set<string>()
    const renderWork: RenderWork = { chunksBuilt: 0, streamingMs: 0, sceneMs: 0, submitMs: 0, drawCalls: 0, triangles: 0 }
    const invalidate = () => { needsFrame = true }
    const resizeObserver = new ResizeObserver(invalidate)
    resizeObserver.observe(hostRef.current)
    const host = hostRef.current
    let cancelled = false
    let preparingView: RailwayView | undefined
    let sceneLabel: string | null = null
    setCameraMode(passengerRef.current ? 'passenger' : 'cab')
    setSeat('leftSeat')
    setCoach(null)
    setInspection(null)
    setSceneError(null)
    if (benchmark || journey) setBenchmarkReport(null)
    setLoading(true)
    worldClock.setPaused(performance.now(), true)
    async function prepareScene() {
      const obsolete = () => cancelled || simRef.current.route !== route
      let stage: NonNullable<typeof sceneError> = 'sceneLoadError'
      try {
        const [{ RailwayView }, fleet, map, interchange] = await Promise.all([
          import('../rendering/railway-view'),
          isErlRoute(route) ? import('../trains/erl-fleet').then(({ createErlFleet }) => createErlFleet(route.serviceId))
            : import('../trains/putrajaya-fleet').then(({ createPutrajayaFleet }) => createPutrajayaFleet()),
          (isErlRoute(route) ? import('../rendering/corridor').then(({ loadCorridor }) => loadCorridor())
            : import('../rendering/putrajaya-scenery').then(({ loadPutrajayaScenery }) => loadPutrajayaScenery()))
            .then(corridor => ({ corridor }), error => ({ error } as const)),
          import('../gameplay/putrajaya-interchange').then(async ({ interchangeService }) => {
            const data = interchangeService(route, () => interchangeOrigin.current)
            if (!data) return
            const makeTrain = isErlRoute(route)
              ? (await import('../trains/putrajaya-fleet')).createPutrajayaTrain
              : await import('../trains/emu-model').then(({ EmuModel }) =>
                (service?: string) => new EmuModel(service === 'express' ? 'express' : 'transit'))
            return { ...data, makeTrain }
          }),
        ])
        if (obsolete()) return
        if ('error' in map) {
          stage = 'mapError'
          throw map.error
        }
        // Let the loading overlay paint even when the route modules are cached.
        await afterLoadingPaint()
        if (obsolete()) return
        interchange?.prepare(simRef.current.simulatedSeconds)
        stage = 'webgl'
        const { corridor } = map
        const view = new RailwayView(host, route, corridor, fleet, qualityRef.current, unitRef.current, interchange, benchmarkBuffer)
        preparingView = view
        await prepareRunFrame(view, obsolete)
        if (obsolete()) return
        preparingView = undefined
        viewRef.current = view
        setCameraMode(passengerRef.current ? 'passenger' : 'cab')
        setCoach(view.currentCoach)
        needsFrame = true
      } catch (error) {
        if (obsolete()) return
        preparingView?.dispose()
        preparingView = undefined
        console.warn('Railway scene initialization failed', error)
        setSceneError(stage)
      } finally {
        if (!obsolete()) setLoading(false)
      }
    }
    void prepareScene()
    const tick = (now: number) => {
      const shouldPause = Boolean(!viewRef.current || preparingRun.current === simRef.current ||
        photoRef.current || menuRef.current?.open || routeRef.current?.open || helpRef.current?.open ||
        historyRef.current?.open || checkpointRef.current?.open)
      worldClock.setPaused(now, shouldPause)
      if (shouldPause || simRef.current.route !== route) {
        benchmark?.reset()
        journey?.pause()
        if (!paused) {
          sound?.update(0, 0, 0)
          sound?.setRain(0, true, 'open')
          sound?.setThunder(0, true, false)
          sound?.mixPassingTrains([], false, false)
          cancelPlatformAnnouncement()
          speakerAt = undefined
        }
        paused = true
        previous = 0
        // Resizing clears a WebGL canvas even when the simulation is paused.
        if (needsFrame && !photoRef.current && viewRef.current && !preparingRun.current && simRef.current.route === route) {
          drawScene(simRef.current.state, now)
          needsFrame = false
        }
        if (photoRef.current && simRef.current.route === route) {
          const delta = photoPrevious ? Math.min(.1, (now - photoPrevious) / 1000) : 0
          photoPrevious = now
          const input = new Set([...photoHeld.current].map(key => photoKeys[key]))
          const moved = input.size && viewRef.current?.movePhoto(input, delta * 19)
          if (needsFrame || moved || photoDirty.current) {
            drawScene(simRef.current.state, now)
            photoDirty.current = false
            needsFrame = false
          }
        }
        animation = requestAnimationFrame(tick)
        return
      }
      const worldSecond = Math.floor(worldClock.read(now))
      if (wantsJourneyBenchmark && journeyRun !== simRef.current) {
        journeyRun = simRef.current
        cached = journeyRun.state
        journey = new JourneyBenchmark(cached.position)
        nextResourceSample = 0
        sampledCall = -1
        journeyConfigurations.clear()
        setBenchmarkReport(null)
      }
      if (paused) {
        photoPrevious = 0
        sound?.update(speed, throttle, brake, listening, covered)
        paused = false
      }
      if (previous && viewRef.current) {
        const riding = passengerRef.current
        simRef.current.advance((now - previous) / 1000, riding ? drivePassengerTrain : undefined, riding ? rideSpeedRef.current : 1)
      }
      previous = now
      const publish = now - lastPublish >= 65
      if (publish) {
        cached = simRef.current.state
        frameWeather = environmentFor(now)
        announceWeather(frameWeather)
        const view = viewRef.current
        const shelter = view?.weatherShelter(cached.position)
        const nextCovered = shelter === 'tunnel'
        exposedToRain = shelter === 'open'
        sound?.setRain(frameWeather.rain, view?.insideTrain ?? true, shelter ?? 'tunnel')
        const running = cached.phase !== 'complete' && cached.phase !== 'overrun'
        const heardThunder = view && running ? frameWeather.thunder : 0
        sound?.setThunder(heardThunder, view?.insideTrain ?? true, nextCovered)
        if (audioWanted.current && view && sound) {
          const voices = sound.mixPassingTrains(running ? view.passingTrainSounds() : [], view.insideTrain, nextCovered)
          journey?.recordPassingTrains(voices)
        }
        observeLesson(cached)
        const brakeDemand = cached.emergency || cached.protection === 'intervening' ? brakeNotches : cached.brake
        const nextListening = view?.listeningPosition ?? 'cab'
        if (cached.speed !== speed || cached.throttle !== throttle || brakeDemand !== brake || listening !== nextListening || covered !== nextCovered) {
          listening = nextListening
          covered = nextCovered
          ;({ speed, throttle } = cached)
          brake = brakeDemand
          sound?.update(speed, throttle, brake, listening, covered)
        }
        const signalKey = cached.signals.restrictive.join(',')
        const trafficChanged = cached.traffic?.trains.map(train => train.id).join() !== lastPublished.traffic?.trains.map(train => train.id).join()
        if (trafficChanged) needsFrame = true
        if (cached.position !== lastPublished.position || cached.speed !== lastPublished.speed || signalKey !== signalFrame || trafficChanged ||
          Math.round(cached.railGrip * 100) !== Math.round(lastPublished.railGrip * 100) || cached.adhesion !== lastPublished.adhesion ||
          cached.elapsed !== lastPublished.elapsed || cached.phase !== lastPublished.phase || cached.doors !== lastPublished.doors ||
          cached.signals.aspect !== lastPublished.signals.aspect || cached.protection !== lastPublished.protection ||
          cached.traffic?.occupyingAhead !== lastPublished.traffic?.occupyingAhead ||
          Math.floor(cached.timetable?.time ?? 0) !== Math.floor(lastPublished.timetable?.time ?? 0) ||
          Math.ceil(cached.signals.releaseIn ?? 0) !== Math.ceil(lastPublished.signals.releaseIn ?? 0)) setState(cached)
        if (cached.protection !== 'normal' && cached.protection !== lastPublished.protection) sound?.protectionAlarm(cached.protection === 'intervening')
        if (signalKey !== signalFrame) { needsFrame = true; signalFrame = signalKey }
        if (cached.doors !== lastPublished.doors) {
          animateDoorsUntil = now + 1020
          if (doorRun === simRef.current) sound?.doors(cached.doors, listening)
        }
        if (doorRun !== simRef.current) {
          platformCall = -1
          speakerAt = undefined
        }
        const station = route.stations[cached.stationIndex]
        const outside = view && nextListening === 'outside'
        if (speakerAt !== undefined) {
          const spatial = outside ? view.platformSpeakerAt(speakerAt) : undefined
          if (spatial && spatial.distance >= 175) {
            cancelPlatformAnnouncement()
            speakerAt = undefined
          } else sound?.setPlatformSpeaker(spatial)
        }
        if (outside && platformCall !== cached.stationIndex && !cached.doors && cached.phase !== 'overrun'
          && (!passengerRef.current || rideSpeedRef.current === 1)) {
          const cue = platformApproachCue(route, cached.stationIndex, cached.remaining, cached.speed)
          if (cue) {
            const at = stationSpeakerPosition(station)
            const spatial = view.platformSpeakerAt(at)
            if (spatial.distance < 128) {
              platformCall = cached.stationIndex
              speakerAt = at
              sound?.setPlatformSpeaker(spatial)
              void sound?.announcePlatform(cue.id, (duration = 17000) => {
                clearTimeout(platformTimer.current)
                setPlatformCaption(cue)
                platformTimer.current = window.setTimeout(() => setPlatformCaption(null), duration)
              })
            }
          }
        }
        doorRun = simRef.current
        lastPublished = cached
        const cue = cuesRef.current.cue(cached)
        if (cue) {
          journey?.recordAnnouncement(cue.id, cached.elapsed)
          present(cue)
        }
        lastPublish = now
      }
      const view = viewRef.current
      const movingTraffic = view?.hasMovingAdjacentTrains
        || cached.traffic?.trains.some(train => train.speed > 0 && Math.abs(train.front - cached.position) < 1530)
      const fastWeather = (frameWeather.rain > .025 && exposedToRain)
        || view?.glassAnimationActive || (view?.inCab && frameWeather.wipers === 'on')
      const environmentPaint = Math.floor(simRef.current.simulatedSeconds * (fastWeather ? 60 : 5))
      let measuredWork: RenderWork | undefined
      if (needsFrame || cached.speed > 0 || position !== cached.position || movingTraffic || now < animateDoorsUntil ||
        environmentPaint !== lastEnvironmentPaint || worldSecond !== lastWorldPaint) {
        const current = publish ? cached : simRef.current.state
        position = current.position
        measuredWork = journey && view && !document.hidden ? renderWork : undefined
        drawScene(current, now, measuredWork)
        if (benchmark && view) {
          if (document.hidden || current.speed < 20 || (passengerRef.current && rideSpeedRef.current !== 1)) {
            benchmark.reset()
          } else {
            const configuration = view.benchmarkConfiguration
            const result = benchmark.record(now, current.position, JSON.stringify(configuration))
            if (result) {
              setBenchmarkReport(JSON.stringify({
                version, service: route.service, direction: route.direction, ...configuration,
                renderer: view.benchmarkRenderer, ...result,
              }, null, 2))
              benchmark = null
            }
          }
        }
        lastEnvironmentPaint = environmentPaint
        lastWorldPaint = worldSecond
        const label = viewRef.current?.inspectionName ?? null
        if (label !== sceneLabel) { sceneLabel = label; setInspection(label) }
        needsFrame = false
      }
      if (journey && view && !document.hidden && cached.elapsed > 0) {
        const sampleStart = measuredWork ? performance.now() : 0
        journey.recordSpeed(cached.speed)
        const finished = cached.phase === 'complete' || cached.phase === 'overrun'
        const sampleComplete = benchmarkSampleMetres !== undefined && cached.position - journey.origin >= benchmarkSampleMetres
        const stationSample = (cached.phase === 'dwelling' || cached.phase === 'complete') && sampledCall !== cached.stationIndex
          ? { station: route.stations[cached.stationIndex].name, positionMetres: Math.round(cached.position),
            simulatedSeconds: Number(cached.elapsed.toFixed(2)), stoppingErrorMetres: Number((-cached.remaining).toFixed(2)) }
          : undefined
        if (stationSample) sampledCall = cached.stationIndex
        if (finished || sampleComplete || stationSample || now >= nextResourceSample) {
          const heapBytes = (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize
          journey.sampleResources({ ...view.benchmarkResources, heapMiB: heapBytes === undefined ? null : Math.round(heapBytes / 1048576) }, stationSample)
          journeyConfigurations.add(JSON.stringify({
            ...view.benchmarkConfiguration, rate: passengerRef.current ? rideSpeedRef.current : 1,
            weather: environmentRef.current.weather,
          }))
          nextResourceSample = now + 1000
        }
        if (measuredWork) measuredWork.sampleMs = performance.now() - sampleStart
        journey.record(now, measuredWork ? position : cached.position, measuredWork)
        if (finished || sampleComplete) {
          setBenchmarkReport(JSON.stringify({
            version, service: route.service, direction: route.direction, outcome: finished ? cached.phase : 'sample',
            simulatedSeconds: Number(cached.elapsed.toFixed(2)), renderer: view.benchmarkRenderer,
            configurations: [...journeyConfigurations].map(entry => JSON.parse(entry)),
            ...journey.report(cached.position),
          }, null, 2))
          journey = null
        }
      } else journey?.pause()
      animation = requestAnimationFrame(tick)
    }
    const onVisibility = () => { previous = 0; photoPrevious = 0; photoHeld.current.clear(); benchmark?.reset(); journey?.pause() }
    const onFull = () => setFull(document.fullscreenElement === frameRef.current)
    document.addEventListener('visibilitychange', onVisibility)
    document.addEventListener('fullscreenchange', onFull)
    animation = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(animation)
      clearTimeout(feedbackTimer.current)
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      document.removeEventListener('fullscreenchange', onFull)
      preparingView?.dispose()
      viewRef.current?.dispose()
      viewRef.current = null
    }
  }, [route])

  function notify(message: Feedback | null) {
    clearTimeout(feedbackTimer.current)
    setFeedback(message)
    if (message) feedbackTimer.current = window.setTimeout(() => setFeedback(null), 4200)
  }
  function cancelPlatformAnnouncement() {
    clearTimeout(platformTimer.current)
    setPlatformCaption(null)
    audioRef.current?.stopPlatformAnnouncement()
  }
  function present(cue: Announcement, replay = false) {
    if (!replay) {
      setLastAnnouncement(cue)
      lastCue.current = cue
    }
    const caption = (duration = cue.duration) => {
      clearTimeout(subtitleTimer.current)
      setCurrentAnnouncement(cue)
      subtitleTimer.current = window.setTimeout(() => setCurrentAnnouncement(null), duration)
    }
    const stationIndex = simRef.current.state.stationIndex
    const relevant = !replay && (cue.kind === 'next' || cue.kind === 'approach') ? () => {
      const state = simRef.current.state
      return state.stationIndex === stationIndex && !state.doors
        && state.phase !== 'complete' && state.phase !== 'overrun'
    } : undefined
    const audio = audioRef.current
    if (audio) audio.announce({ id: cue.id, kind: cue.kind, replay, relevant, caption,
      accelerated: passengerRef.current && rideSpeedRef.current > 1 })
    else caption()
  }
  function environmentFor(now = performance.now()) {
    return environmentAt(environmentRef.current, simRef.current.simulatedSeconds, worldClock.read(now))
  }
  function announceWeather(frame: EnvironmentFrame) {
    const previous = weatherStatusRef.current
    if (frame.condition === previous.condition && Math.floor(frame.localTime) === Math.floor(previous.localTime)
      && (frame.daylight < .3) === (previous.daylight < .3)) return
    weatherStatusRef.current = frame
    setWeatherStatus(frame)
  }
  function drawScene(snapshot: Snapshot, now?: number, work?: RenderWork) {
    if (!preparingRun.current) viewRef.current?.draw(snapshot, environmentFor(now), work)
  }

  async function prepareRunFrame(view: RailwayView, obsolete: () => boolean) {
    while (!obsolete()) {
      const sim = simRef.current
      const settings = environmentRef.current
      const graphics = qualityRef.current
      const unit = unitRef.current
      const riding = passengerRef.current
      view.setQuality(graphics)
      view.setSpeedUnit(unit)
      // A same-route launch keeps the chosen seat or exterior camera.
      if (viewRef.current !== view) view.setView(riding ? 'passenger' : 'cab')
      view.draw(sim.state, environmentFor())
      await view.waitForInitialFrame(obsolete)
      if (sim === simRef.current && settings === environmentRef.current && graphics === qualityRef.current
        && unit === unitRef.current && riding === passengerRef.current) return
    }
  }
  function changeQuality(next: Quality) {
    qualityRef.current = next
    setQuality(next)
    try { localStorage.setItem(qualityStorage, next) } catch { /* storage is optional */ }
    if (simRef.current.route !== route) return
    viewRef.current?.setQuality(next)
    drawScene(simRef.current.state)
  }

  function changeEnvironment(settings: EnvironmentSettings) {
    const current = environmentRef.current
    if (settings.startMinute !== current.startMinute) worldClock.setTime(performance.now(), settings.startMinute * 60)
    const next = settings.weather === 'dynamic' && settings.weatherSeed === undefined
      ? { ...settings, weatherSeed: crypto.getRandomValues(new Uint32Array(1))[0] }
      : settings
    environmentRef.current = next
    setEnvironment(next)
    if (next.weather !== current.weather || next.weatherSeed !== current.weatherSeed) {
      simRef.current.setRailGripSource(weatherRailGrip(next, simRef.current.route))
    }
    const snapshot = simRef.current.state
    setState(snapshot)
    announceWeather(environmentFor())
    drawScene(snapshot)
  }
  function cycleWipers() {
    const current = environmentRef.current
    changeEnvironment({ ...current, wipers: wiperModes[(wiperModes.indexOf(current.wipers) + 1) % wiperModes.length] })
  }
  function observeLesson(snapshot: Snapshot) {
    const lesson = lessonRef.current
    if (!lesson) return
    const previous = lesson.step
    lesson.observe(snapshot)
    if (lesson.step !== previous) setLessonStep(lesson.step)
  }
  function playHorn() {
    const { phase } = simRef.current.state
    if (!viewRef.current || preparingRun.current || passengerRef.current || photoRef.current || phase === 'complete' || phase === 'overrun') return
    if (!audioWanted.current) return
    const sound = audioRef.current
    if (sound) void sound.setEnabled(true).then(enabled => {
      if (enabled) sound.horn(viewRef.current?.listeningPosition ?? 'cab')
    }).catch(() => notify('audioError'))
  }

  function apply(action: Action, steps = 1) {
    if (!viewRef.current || preparingRun.current || passengerRef.current) return
    let result
    for (let i = 0; i < steps; i++) {
      result = simRef.current.apply(action)
      if (result) break
    }
    const snapshot = simRef.current.state
    observeLesson(snapshot)
    setState(snapshot)
    notify(result ?? null)
  }
  function configure(nextDirection: DriveDirection, index: number, nextService = service, selection = diagramId, ride = passengerRef.current, transfer = false) {
    const nextRoute = findDriveRoute(nextService, nextDirection)
    if (!nextRoute) return
    const erl = isErlRoute(nextRoute)
    const nextDiagram = selection !== null && erl
      ? findDiagram(nextRoute.serviceId, nextRoute.direction, selection) ?? publishedDiagrams(nextRoute.serviceId, nextRoute.direction)[0] : null
    const start = nextDiagram ? (nextDiagram.startIndex ?? nextRoute.calls[0]) : index
    const clock = transfer ? advanceServiceClock(interchangeOrigin.current, simRef.current.simulatedSeconds) : {
      second: Math.floor(worldClock.read(performance.now())),
      weekday: new Date(Date.now() + 8 * 3600_000).getUTCDay(),
    }
    trafficClock.current = nextDiagram ? undefined : clock
    const opposing = erl ? (nextDiagram ? erlOpposingSchedule(nextRoute, nextDiagram) : erlFreeOpposingSchedule(nextRoute, clock))
      : putrajayaOpposingSchedule(nextRoute, clock)
    installRun(new TrainSimulation(nextRoute, start, driveVehicle(nextRoute), Boolean(nextDiagram), nextDiagram, opposing),
      new AnnouncementCues(nextRoute.stations, start, nextService), createRunId(), start, nextDiagram?.id ?? null, null, null, environmentRef.current, ride,
      transfer ? { transferWeatherTime: simRef.current.simulatedSeconds } : undefined)
  }
  function startLesson() {
    trafficClock.current = undefined
    const sim = new TrainSimulation(tutorialRoute, tutorialOrigin, driveVehicle(tutorialRoute), false)
    const cues = new AnnouncementCues(tutorialRoute.stations, tutorialOrigin, tutorialRoute.serviceId)
    installRun(sim, cues, createRunId(), tutorialOrigin, null, null, new DrivingLesson())
  }
  async function prepareRunView(view: RailwayView, sim: TrainSimulation<DriveRoute>) {
    const obsolete = () => simRef.current !== sim || viewRef.current !== view
    preparingRun.current = sim
    worldClock.setPaused(performance.now(), true)
    setLoading(true)
    try {
      await afterLoadingPaint()
      await prepareRunFrame(view, obsolete)
      if (!obsolete()) setInspection(view.inspectionName)
    } catch (error) {
      if (obsolete()) return
      console.warn('Could not prepare the railway scene for this run', error)
      view.dispose()
      viewRef.current = null
      setSceneError('webgl')
    } finally {
      if (preparingRun.current === sim) {
        preparingRun.current = null
        if (simRef.current === sim) setLoading(false)
      }
    }
  }

  function installRun(sim: TrainSimulation<DriveRoute>, cues: AnnouncementCues, id: string, start: number, selectedDiagram: string | null, announcement: Announcement | null, lesson: DrivingLesson | null = null, settings = environmentRef.current, ride = false, continuity?: { restoredClock?: number; transferWeatherTime?: number }) {
    const nextRoute = sim.route
    preparingRun.current = null
    if (nextRoute !== route) setLoading(true)
    simRef.current = sim
    cuesRef.current = cues
    lessonRef.current = lesson
    const changedRide = passengerRef.current !== ride
    passengerRef.current = ride
    setPassenger(ride)
    setLessonStep(lesson?.step ?? null)
    setService(nextRoute.serviceId)
    setDirection(nextRoute.direction)
    setDiagramId(selectedDiagram)
    setRunId(id)
    setStartIndex(start)
    const restoredClock = continuity?.restoredClock
    const transferWeatherTime = continuity?.transferWeatherTime
    let nextSettings = settings
    if (transferWeatherTime !== undefined) {
      nextSettings = continueWeather(settings, transferWeatherTime)
    } else if (restoredClock === undefined) {
      nextSettings = { ...settings, weatherOffset: undefined,
        weatherSeed: settings.weather === 'dynamic' ? crypto.getRandomValues(new Uint32Array(1))[0] : settings.weatherSeed }
    }
    if (restoredClock === undefined) sim.setRailGripSource(weatherRailGrip(nextSettings, nextRoute))
    environmentRef.current = nextSettings
    setEnvironment(nextSettings)
    const snapshot = sim.state
    const now = performance.now()
    const nextTime = restoredClock ?? snapshot.timetable?.time
    interchangeOrigin.current = snapshot.timetable
      ? { second: snapshot.timetable.time - sim.simulatedSeconds, weekday: erlWorkingWeekday(selectedDiagram) }
      : trafficClock.current ?? { second: (nextTime ?? worldClock.read(now)) - sim.simulatedSeconds,
        weekday: new Date(Date.now() + 8 * 3600_000).getUTCDay() }
    if (nextTime !== undefined) worldClock.setTime(now, nextTime)
    worldClock.setRate(now, ride ? rideSpeedRef.current : 1)
    setState(snapshot)
    announceWeather(environmentFor(now))
    if (nextRoute === route && viewRef.current) {
      viewRef.current.resetWeatherEffects()
      if (changedRide) setCameraMode(viewRef.current.setView(ride ? 'passenger' : 'cab'))
      setSeat(viewRef.current.currentSeat)
      setCoach(viewRef.current.currentCoach)
      void prepareRunView(viewRef.current, sim)
    }
    notify(null)
    clearTimeout(subtitleTimer.current)
    setCurrentAnnouncement(null)
    setLastAnnouncement(announcement)
    lastCue.current = announcement
    audioRef.current?.stopAnnouncement()
    cancelPlatformAnnouncement()
  }
  function openRouteDetails() {
    const dialog = routeRef.current
    if (!dialog || dialog.open) return
    setState(simRef.current.state)
    dialog.showModal()
    dialog.scrollTo(0, 0)
    setRouteOpen(true)
  }
  function openDriveMenu() {
    const snapshot = simRef.current.state
    setSettingsOpen(false)
    setSetup({ service, direction, startIndex, diagramId, mode: lessonRef.current ? 'tutorial' : passengerRef.current ? 'passenger' : diagramId ? 'scheduled' : 'free' })
    setState(snapshot)
    menuRef.current?.showModal()
    menuRef.current?.scrollTo(0, 0)
  }
  function launchSetup(draft: RunSetupValues) {
    if (draft.mode === 'tutorial') startLesson()
    else configure(draft.direction, draft.startIndex, draft.service, draft.diagramId, draft.mode === 'passenger')
    menuRef.current?.close()
  }
  function openCheckpoint() {
    setSlotFeedback(null)
    setSlot(browserSlot())
    const snapshot = simRef.current.state
    observeLesson(snapshot)
    setState(snapshot)
    checkpointRef.current?.showModal()
  }
  function saveCheckpoint() {
    try {
      const schedule = service === 'mrt-putrajaya' ? { mrtTraffic: trafficClock.current } : { erlTraffic: trafficClock.current }
      const run = saveRun(localStorage, { id: runId, service, direction, startIndex, diagramId, ...schedule },
        simRef.current, cuesRef.current, lastCue.current?.id ?? null, lessonRef.current, environmentRef.current, passengerRef.current, worldClock.read(performance.now()))
      setSlot({ status: 'ready', run })
      setSlotFeedback('saved')
    } catch { setSlotFeedback('writeError') }
  }
  function resumeCheckpoint() {
    const latest = browserSlot()
    setSlot(latest)
    setSlotFeedback(null)
    if (latest.status !== 'ready') return
    const { sim, cues, identity, announcement, lesson } = latest.run
    trafficClock.current = identity.mrtTraffic ?? identity.erlTraffic
    installRun(sim, cues, identity.id, identity.startIndex, identity.diagramId, announcement, lesson, latest.run.environment, latest.run.passenger, { restoredClock: latest.run.environmentClock })
    checkpointRef.current?.close()
    menuRef.current?.close()
  }
  function reset() {
    if (lessonRef.current) startLesson()
    else configure(direction, startIndex)
  }
  function togglePhoto() {
    const view = viewRef.current
    if (!view || preparingRun.current) return
    photoRef.current = !photoRef.current
    photoHeld.current.clear()
    setPhoto(photoRef.current)
    if (photoRef.current) {
      setPhotoClean(false)
      setPhotoFailed(false)
      view.enterPhoto(simRef.current.state)
      audioRef.current?.stopAnnouncement()
      photoDirty.current = true
    } else {
      view.exitPhoto()
      drawScene(simRef.current.state)
      requestAnimationFrame(() => photoEntry.current?.focus({ preventScroll: true }))
    }
  }
  function movePhoto(direction: PhotoDirection) {
    if (viewRef.current?.movePhoto([direction], 4)) photoDirty.current = true
  }
  function rotatePhoto(dx: number, dy: number) {
    viewRef.current?.rotatePhoto(dx, dy)
    photoDirty.current = true
  }
  function zoomPhoto(degrees: number) {
    viewRef.current?.zoomPhoto(degrees)
    photoDirty.current = true
  }
  async function savePhoto() {
    const view = viewRef.current
    if (!view || !photoRef.current) return
    const snapshot = simRef.current.state
    setPhotoFailed(false)
    try {
      const image = await view.capturePhoto(snapshot, environmentFor())
      const url = URL.createObjectURL(image)
      const download = document.createElement('a')
      download.href = url
      download.download = 'MYRail-' + new Date().toISOString().replace(/[:.]/g, '-') + '.png'
      download.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 15_000)
    } catch { setPhotoFailed(true) }
  }
  function toggleView() {
    if (!viewRef.current || preparingRun.current) return
    setCameraMode(viewRef.current.toggleView())
    drawScene(simRef.current.state)
    setInspection(viewRef.current.inspectionName)
  }
  function changeSeat() {
    if (!viewRef.current || !viewRef.current.insideTrain || viewRef.current.inCab) return
    setSeat(viewRef.current.nextSeat())
    drawScene(simRef.current.state)
  }
  function changeCoach(next: number) {
    const view = viewRef.current
    if (!view) return
    setCoach(view.setPassengerCoach(next))
    drawScene(simRef.current.state)
  }
  async function toggleAudio() {
    try {
      const run = cuesRef.current
      const next = !audioWanted.current
      audioWanted.current = next
      setAudio(next)
      if (await audioRef.current?.setEnabled(next) && run === cuesRef.current && currentAnnouncement) present(currentAnnouncement, true)
    } catch { notify('audioError') }
  }
  async function replay() {
    if (!lastAnnouncement) return
    const run = cuesRef.current
    try {
      audioWanted.current = true
      setAudio(true)
      await audioRef.current?.setEnabled(true)
      if (run === cuesRef.current) present(lastAnnouncement, true)
    } catch { notify('audioError') }
  }
  async function toggleFull() {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (frameRef.current?.requestFullscreen) await frameRef.current.requestFullscreen()
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || menuRef.current?.open || routeRef.current?.open || helpRef.current?.open || historyRef.current?.open || checkpointRef.current?.open) return
      const key = event.key.toLowerCase()
      if (event.target instanceof HTMLInputElement && event.target.type === 'range') {
        // Up and Down must adjust the focused range instead of changing traction elsewhere.
        if (key === 'arrowup' || key === 'arrowdown') return
      } else if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return
      if (photoRef.current) {
        if (Object.hasOwn(photoKeys, key)) {
          event.preventDefault()
          photoHeld.current.add(key)
        } else if (!event.repeat) {
          if (key === 'escape' || key === 'p') togglePhoto()
          else if (key === 'h') setPhotoClean(value => !value)
          else if (key === 'g') void savePhoto()
        }
        return
      }
      if (event.repeat) return
      if (key === 'escape') {
        event.preventDefault()
        menuEntry.current?.click()
        return
      }
      if (key === 'p') { togglePhoto(); return }
      if (key === 'm') { openRouteDetails(); return }
      if (key === ' ' && event.target instanceof HTMLElement && event.target.closest('button') && event.target.matches(':focus-visible')) return
      if (key === 'v') { toggleView(); return }
      if (key === 'f') { cycleWipers(); return }
      if (key === 'h') { playHorn(); return }
      if (key === 'c') { changeSeat(); return }
      if (!Object.hasOwn(railwayKeys, key)) return
      event.preventDefault()
      apply(railwayKeys[key])
    }
    const releaseKey = (event: KeyboardEvent) => { photoHeld.current.delete(event.key.toLowerCase()) }
    const releaseAll = () => { photoHeld.current.clear() }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', releaseKey)
    window.addEventListener('blur', releaseAll)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', releaseKey)
      window.removeEventListener('blur', releaseAll)
    }
  }, [])

  const platformListening = Boolean(platformCaption) && cameraMode !== 'cab' && cameraMode !== 'passenger'
  const caption = platformListening ? platformCaption : currentAnnouncement
  const announcement = caption && <div className="announcement" aria-live="polite" aria-label={platformListening ? platformAnnouncementText[locale] : line.announcement}>
    <Megaphone size={17} /><div><p lang="ms">{caption.ms}</p><p lang="en">{caption.en}</p></div>
  </div>
  const cabPointer = useCabPointer(
    () => !preparingRun.current && !passengerRef.current && !photoRef.current && viewRef.current?.inCab
      && !menuRef.current?.open && !routeRef.current?.open && !helpRef.current?.open
      && !historyRef.current?.open && !checkpointRef.current?.open && !ended ? simRef.current : undefined,
    (x, y) => viewRef.current?.cabControlAt(x, y),
    (action, steps) => action === 'horn' ? playHorn() : apply(action, steps),
  )
  const transferActions = transferOptions.map(({ route, startIndex }) => (
    <button key={route.id + route.direction} className="header-button transfer-action" onClick={() => {
      const options = passengerTransfers(simRef.current.route, simRef.current.state)
      if (options.some(option => option.route === route && option.startIndex === startIndex)) {
        configure(route.direction, startIndex, route.serviceId, null, true, true)
      }
    }}><TrainFront size={16} />{riding.transfer} {route.service} · {route.stations.at(-1)?.name}</button>
  ))
  const manualDashboard = !photo && !ended && !passenger && screenControls

  return <>
    <main className={'layout' + (photo ? ' photo-active' : '')} ref={frameRef}>
      <div className="drive-layout">
        <section data-map-service={route.serviceId} className={'viewport' + (photo ? ' photo-viewport' : '') + (manualDashboard ? ' manual-dashboard' : '')} aria-label={photo ? photography.title : t.viewport}>
          <div className={cameraMode === 'cab' && !photo && !passenger ? 'scene cab-scene' : 'scene'} ref={hostRef} data-testid="scene" {...cabPointer} />
          {photo && <PhotoPanel locale={locale} compact={automaticScreenControls} clean={photoClean} failed={photoFailed} toggleClean={() => setPhotoClean(value => !value)}
            close={togglePhoto} capture={() => void savePhoto()} move={movePhoto} rotate={rotatePhoto} zoom={zoomPhoto} />}
          {loading && <div className="scene-message" role="status" data-testid="scene-loading"><RailMark /><span>{route.service}</span><i />{t.loading}</div>}
          {sceneError && <div className="scene-message" role="alert"><TriangleAlert size={32} /><p>{t[sceneError]}</p><button className="primary" onClick={() => location.reload()}><RotateCcw size={16} />{copy.retry}</button></div>}
          {(wantsCruiseBenchmark || wantsJourneyBenchmark) && <BenchmarkPanel locale={locale} report={benchmarkReport} journey={wantsJourneyBenchmark} />}
          <div className="scene-top">
            <div className="drive-label">
              <button className="glass-button" ref={menuEntry} onClick={openDriveMenu} aria-haspopup="dialog" aria-label={session.menu} title={session.menu + ' (Esc)'}><Menu size={20} /></button>
              <div><h1 className="service-name">{route.service}</h1><small>{origin.name} <ArrowRight size={12} /> {destination.name}</small></div>
            </div>
            <div className="view-tags">
              {cameraMode !== 'cab' && <div className="view-tag">{cameraMode === 'passenger' ? riding.passenger + ' · ' + riding[seat] : t[cameraMode]}</div>}
              {cameraMode === 'overview' && inspection && <div className="view-tag landmark-label" data-testid="landmark">{inspection}</div>}
              <div className="weather" aria-label={climate.weather}>{underground && cameraMode !== 'overview' ? <Layers3 size={14} /> : <WeatherIcon size={14} />}
                <span>{underground && cameraMode !== 'overview' ? line.tunnel : climate[weatherStatus.condition]}</span>
                <strong data-testid="environment-clock">{formatServiceClock(weatherStatus.localTime, true)}</strong>
              </div>
            </div>
          </div>
          {!ended && <div className="drive-messages">
            {lessonStep && <TutorialPanel step={lessonStep} outcome={lessonOutcome} state={state} locale={locale} />}
            {state.timetable && state.timetable.waitRemaining > 0 && <div className="departure-clock" data-testid="timetable-hold">{schedule.opensIn} · {formatClock(Math.ceil(state.timetable.waitRemaining))}</div>}
            {transferActions}
            {(feedback || state.signalPassed || (!lessonStep && !passenger && (state.phase === 'berth' || state.phase === 'dwelling'))) && <div className="hint" aria-live="polite"><span className="hint-icon">{feedback || state.phase === 'overrun' ? <TriangleAlert size={16} /> : <MapPin size={16} />}</span>{hint}</div>}
            {announcement}
          </div>}
          {!ended && <div className="drive-dock">
            <div className="camera-actions">
              {passenger && !ended && <select className="ride-speed" aria-label={riding.speed} title={riding.speed} value={rideSpeed} onChange={event => {
                const next = parseRideSpeed(event.target.value)
                worldClock.setRate(performance.now(), next)
                rideSpeedRef.current = next
                setRideSpeed(next)
                try { localStorage.setItem(rideSpeedStorage, String(next)) } catch { /* storage is optional */ }
              }}>
                {rideSpeeds.map(rate => <option key={rate} value={rate}>{rate}×</option>)}
              </select>}
              {cameraMode === 'passenger' && <button className="glass-button" onClick={changeSeat} aria-label={riding.changeSeat} title={riding.changeSeat + ' (C)'}><Armchair size={17} /></button>}
              {cameraMode === 'passenger' && coach !== null && (viewRef.current?.passengerCoaches.length ?? 0) > 1 &&
                <select className="ride-speed" aria-label={riding.coach} value={coach} onChange={event => changeCoach(Number(event.currentTarget.value))}>
                  {viewRef.current?.passengerCoaches.map(index => <option key={index} value={index}>{riding.coach} {index + 1}</option>)}
                </select>}
              <button className="glass-button" ref={photoEntry} onClick={togglePhoto} disabled={loading || Boolean(sceneError)} aria-label={photography.title} title={photography.title + ' (P)'}><Camera size={17} /></button>
              <button className="glass-button" onClick={toggleView} disabled={loading || Boolean(sceneError)} aria-label={t.view} title={t.view + ' (V)'}><ScanEye size={17} /></button>
              <button className="glass-button audio-action" onClick={toggleAudio} aria-label={audio ? t.audioOn : t.audioOff} title={audio ? t.audioOn : t.audioOff}>{audio ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
              {!passenger && <>
                <button className="glass-button keyboard-help" onClick={() => helpRef.current?.showModal()} aria-label={t.help} aria-haspopup="dialog" title={t.help}><Keyboard size={18} /></button>
                <button className="glass-button" onClick={() => setScreenControls(value => !value)} aria-label={session.controls} aria-expanded={screenControls} aria-controls={screenControls ? 'screen-drive-controls' : undefined} title={session.controls}><SlidersHorizontal size={18} /></button>
              </>}
              {typeof document.documentElement.requestFullscreen === 'function' && <button className="glass-button" onClick={() => void toggleFull().catch(() => setFull(false))} aria-label={full ? t.exitFullscreen : t.fullscreen} title={full ? t.exitFullscreen : t.fullscreen}>{full ? <Minimize size={17} /> : <Maximize size={17} />}</button>}
            </div>
            <DriverHud maximumSpeed={vehicle.maximumSpeedKmh} startIndex={startIndex} state={state} route={route} locale={locale} passenger={passenger} controls={screenControls} wipers={environment.wipers}
              apply={apply} horn={playHorn} cycleWipers={cycleWipers} routeDetails={openRouteDetails} />
          </div>}
          {ended && <div className="finish-overlay">
            <div className="finish-card" role="status">
              <div className="service-name">{route.service}</div>
              <small>{origin.name} → {destination.name}</small>
              <span className="finish-icon">{state.phase === 'complete' && lessonOutcome !== 'incomplete' ? <Trophy size={24} /> : <TriangleAlert size={24} />}</span>
              <h2>{passenger ? riding[state.phase === 'complete' ? 'complete' : 'failed'] : lessonOutcome ? training[lessonOutcome] : state.phase === 'complete' ? line.runScore : state.signalPassed ? signal.signalPassed : t.overrun}</h2>
              {lessonOutcome === 'incomplete' && <p className="tutorial-result">{state.phase === 'overrun' ? state.signalPassed ? signal.signalPassed : t.overrun : training.missing}</p>}
              {assessment && <>
                <div className="total" data-testid="score">{assessment.total}<span> / 100</span></div>
                <dl>
                  <RunBreakdownRows breakdown={assessment.breakdown} locale={locale} />
                  {punctuality !== null && <div><dt>{schedule.punctuality}</dt><dd>{punctuality} / 100</dd></div>}
                  <div><dt>{schedule.energy}</dt><dd>{state.energyKWh.toFixed(1)} kWh</dd></div>
                  </dl>
                <dl className="finish-stops">
                  {state.scores.map(score => <div key={score.stationIndex}><dt>{route.stations[score.stationIndex].name}</dt><dd>{score.total} / 100 · {score.error.toFixed(1)} m</dd></div>)}
                </dl>
              </>}
              <div className="finish-actions"><button className="header-button" onClick={openDriveMenu}><Menu size={16} />{session.menu}</button><button className="primary" onClick={reset}><RotateCcw size={15} />{t.reset}</button>
                <button className="header-button" ref={photoEntry} onClick={togglePhoto} disabled={loading || Boolean(sceneError)}><Camera size={16} />{photography.title}</button>
                <button className="header-button" onClick={openRouteDetails} aria-haspopup="dialog"><Map size={16} />{t.route}</button></div>
              {transferActions.length > 0 && <div className="finish-actions">{transferActions}</div>}
            </div>
            {announcement}
          </div>}
        </section>
      </div>
    </main>
    <dialog className="help-dialog drive-menu" ref={menuRef} aria-labelledby="drive-menu-title" onClose={() => setSetup(null)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line">
          <RailMark />
          <h2 className="sr-only" id="drive-menu-title">{session.menu}</h2>
          <button className="header-button resume" onClick={() => menuRef.current?.close()} aria-label={ended ? t.close : session.resume}>
            {ended ? <X size={17} /> : <Play size={15} fill="currentColor" />}{ended ? t.close : session.resume}<kbd>Esc</kbd>
          </button>
        </div>
        <div className="menu-tabs" role="group" aria-label={session.menu}>
          <button aria-pressed={!settingsOpen} onClick={() => setSettingsOpen(false)}><TrainFront size={17} />{copy.newRun}</button>
          <button aria-pressed={settingsOpen} onClick={() => setSettingsOpen(true)}><Settings2 size={17} />{session.panels}</button>
        </div>
        <div hidden={settingsOpen}>{setup && <RunSetup initial={setup} locale={locale} launch={launchSetup} />}</div>
        {settingsOpen && <DrivePreferences locale={locale} setLocale={setLocale} audio={audio} toggleAudio={toggleAudio} environment={environment}
          changeEnvironment={changeEnvironment} quality={quality} changeQuality={changeQuality} scheduled={Boolean(diagram)} weatherStatus={weatherStatus} />}
        <div className="drive-menu-links">
          <button className="header-button" aria-haspopup="dialog" onClick={openCheckpoint}><HardDrive size={16} />{checkpoint.title}</button>
          <button className="header-button" onClick={() => historyRef.current?.showModal()}><History size={16} />{schedule.history}</button>
          <button className="header-button" onClick={() => helpRef.current?.showModal()}><CircleHelp size={16} />{t.help}</button>
          <button className="header-button restart" onClick={() => { menuRef.current?.close(); reset() }}><RotateCcw size={16} />{t.reset}</button>
        </div>
      </div>
    </dialog>
    <RouteDialog routeRef={routeRef} open={routeOpen} onClose={() => setRouteOpen(false)} route={route} state={state} locale={locale} startIndex={startIndex} diagram={diagram} canReplay={Boolean(lastAnnouncement)} replay={replay} />
    <CheckpointDialog checkpointRef={checkpointRef} locale={locale} slot={slot} slotFeedback={slotFeedback} ended={ended} saveCheckpoint={saveCheckpoint} resumeCheckpoint={resumeCheckpoint} />
    <HistoryDialog historyRef={historyRef} locale={locale} history={history} />
    <ControlsDialog helpRef={helpRef} locale={locale} lessonActive={Boolean(lessonStep)} startLesson={() => { menuRef.current?.close(); startLesson() }} />
  </>
}
