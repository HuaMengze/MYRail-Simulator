import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowLeftRight, ChevronsDown, Cloud, CloudFog, CloudRain, Layers3, Moon, Menu,
  Camera, CircleHelp, Clock3, History, Globe, HardDrive, Keyboard, MapPin, Megaphone, Play, Armchair, AudioLines,
  Maximize, Minimize, RotateCcw, Route as RouteIcon, ScanEye, Sun, TrainFront,
  TriangleAlert, Trophy, Volume2, VolumeX, X, Zap,
} from 'lucide-react'
import { railwayKeys, formatClock, formatDistance } from './format'
import { routes, serviceRoutes } from '../routes/erl'
import { brakeNotches } from '../physics/controls'
import { vehicleForService } from '../gameplay/erl-catalog'
import type { Direction, Route } from '../routes/erl'
import { services } from '../routes/services'
import type { ServiceId } from '../routes/services'
import { TrainSimulation } from '../engine/simulation'
import type { Action, Notice, Snapshot } from '../engine/simulation'
import type { CameraMode, RailwayView } from '../rendering/railway-view'
import { TrainAudio } from '../audio/sound'
import type { ListeningPosition } from '../audio/sound'
import { lineText, locales, messages } from '../locales/messages'
import { signalText } from '../locales/signals'
import { diagramsFor, formatServiceClock, timetableCalls, timetableSources } from '../gameplay/timetable'
import { timetableText } from '../locales/timetable'
import { readRuns, storeRun } from '../gameplay/run-history'
import { loadRun, saveRun } from '../engine/run-save'
import type { RunSlot } from '../engine/run-save'
import { checkpointText } from '../locales/checkpoint'
import { DrivingLesson, tutorialOrigin, tutorialRoute } from '../gameplay/tutorial'
import type { LessonStep } from '../gameplay/tutorial'
import { TutorialPanel } from './tutorial-panel'
import { tutorialText } from '../locales/tutorial'
import { defaultEnvironment, environmentAt, weatherModes, wiperModes } from '../environment/weather'
import type { EnvironmentFrame, EnvironmentSettings, WeatherMode, WiperMode } from '../environment/weather'
import { environmentText } from '../locales/environment'
import type { RunRecord } from '../gameplay/run-history'
import type { Locale, Message } from '../locales/messages'
import { AnnouncementCues } from '../audio/announcements'
import type { Announcement } from '../audio/announcements'
import { drivePassengerTrain, parseRideSpeed, rideSpeeds } from '../gameplay/passenger'
import { passengerText } from '../locales/passenger'
import type { SeatView } from '../trains/model'
import { photoKeys } from '../rendering/photo-camera'
import type { PhotoDirection } from '../rendering/photo-camera'
import { photoText } from '../locales/photo'
import { PhotoPanel } from './photo-panel'
import { DriverHud } from './driver-hud'
import { GeographicMap } from './geographic-map'
import { RunSetup } from './run-setup'
import type { RunSetupValues } from './run-setup'
import { sessionText } from '../locales/session'
import { qualityText } from '../locales/quality'
import { defaultQuality, parseQuality, qualityPresets } from '../rendering/quality'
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

function savedQuality(): Quality {
  try { return parseQuality(localStorage.getItem(qualityStorage)) }
  catch { return defaultQuality }
}

export function App() {
  const [locale, setLocale] = useState<Locale>(savedLocale)
  const [quality, setQuality] = useState(savedQuality)
  const qualityRef = useRef(quality)
  const graphics = qualityText[locale]
  const [direction, setDirection] = useState<Direction>('airport')
  const [startIndex, setStartIndex] = useState(0)
  const [service, setService] = useState<ServiceId>('transit')
  const route = serviceRoutes[service][direction]
  const [diagramId, setDiagramId] = useState<string | null>(null)
  const [lessonStep, setLessonStep] = useState<LessonStep | null>(null)
  const [environment, setEnvironment] = useState(defaultEnvironment)
  const environmentRef = useRef(environment)
  const [weatherStatus, setWeatherStatus] = useState(() => environmentAt(defaultEnvironment, 0))
  const weatherStatusRef = useRef(weatherStatus)
  const diagrams = diagramsFor(service, direction)
  const diagram = diagrams.find(item => item.id === diagramId)
  const [runId, setRunId] = useState(createRunId)
  const [history, setHistory] = useState(() => { try { return readRuns(localStorage) } catch { return [] } })
  const [simRef] = useState(() => ({ current: new TrainSimulation(routes.airport, 0, vehicleForService(routes.airport.serviceId)) }))
  const [state, setState] = useState(() => simRef.current.state)
  const [slot, setSlot] = useState<RunSlot>({ status: 'empty' })
  const [slotFeedback, setSlotFeedback] = useState<'saved' | 'writeError' | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [currentAnnouncement, setCurrentAnnouncement] = useState<Announcement | null>(null)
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
  const [inspection, setInspection] = useState<string | null>(null)
  const [setup, setSetup] = useState<RunSetupValues | null>(null)
  const [screenControls, setScreenControls] = useState(() => matchMedia('(pointer: coarse)').matches)
  const menuEntry = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDialogElement>(null)
  const routeRef = useRef<HTMLDialogElement>(null)
  const [full, setFull] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sceneError, setSceneError] = useState<'webgl' | 'mapError' | 'sceneLoadError' | null>(null)
  const [cuesRef] = useState(() => ({ current: new AnnouncementCues(routes.airport.stations) }))
  const lessonRef = useRef<DrivingLesson | null>(null)
  const audioRef = useRef<TrainAudio | null>(null)
  const viewRef = useRef<RailwayView | null>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const helpRef = useRef<HTMLDialogElement>(null)
  const historyRef = useRef<HTMLDialogElement>(null)
  const checkpointRef = useRef<HTMLDialogElement>(null)
  const lastCue = useRef<Announcement | null>(null)
  const savedRun = useRef<string | null>(null)
  const feedbackTimer = useRef(0)
  const subtitleTimer = useRef(0)
  const t = messages[locale]
  const line = lineText[locale]
  const signal = signalText[locale]
  const schedule = timetableText[locale]
  const checkpoint = checkpointText[locale]
  const training = tutorialText[locale]
  const climate = environmentText[locale]
  const riding = passengerText[locale]
  const photography = photoText[locale]
  const session = sessionText[locale]
  const WeatherIcon = weatherStatus.condition === 'storm' ? CloudRain : weatherStatus.condition === 'fog' ? CloudFog
    : weatherStatus.condition === 'overcast' ? Cloud : weatherStatus.daylight < .3 ? Moon : Sun
  const lessonOutcome = lessonRef.current?.outcome(state) ?? null
  const saved = slot.status === 'ready' ? slot.run : null
  const savedState = useMemo(() => saved?.sim.state, [saved])
  const origin = route.stations[startIndex]
  const destination = route.stations.at(-1)!
  const next = route.stations[state.stationIndex]
  const lastScore = state.scores.at(-1)
  const drivingScore = state.scores.length ? state.scores.reduce((sum, score) => sum + score.total, 0) / state.scores.length : null
  const punctuality = state.timetable?.punctuality ?? null
  const runScore = drivingScore === null ? null : Math.round(punctuality === null ? drivingScore : drivingScore * 0.75 + punctuality * 0.25)
  const ended = state.phase === 'complete' || state.phase === 'overrun'
  const underground = route.structures.some(([from, to, kind]) => kind === 'tunnel' && state.position >= from && state.position < to)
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
      outcome, score: outcome === 'complete' ? runScore : null, punctuality, energyKWh: state.energyKWh,
      ...(lessonOutcome ? { lesson: lessonOutcome } : {}),
    }
    try { setHistory(storeRun(localStorage, record, history)) }
    catch { setHistory(history => [record, ...history].slice(0, 24)) }
  }, [ended, runId, service, direction, origin.name, diagram, runScore, punctuality, state.phase, state.signalPassed, state.energyKWh, history, lessonOutcome, passenger])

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
    let doorRun = simRef.current
    let cached = simRef.current.state
    let lastPublished = cached
    let needsFrame = true
    let signalFrame = ''
    let animateDoorsUntil = 0
    let lastEnvironmentPaint = -1
    let frameWeather = environmentAt(environmentRef.current, simRef.current.simulatedSeconds, cached.timetable?.time)
    let paused = false
    const invalidate = () => { needsFrame = true }
    const resizeObserver = new ResizeObserver(invalidate)
    resizeObserver.observe(hostRef.current)
    const host = hostRef.current
    let cancelled = false
    let sceneLabel: string | null = null
    setCameraMode(passengerRef.current ? 'passenger' : 'cab')
    setSeat('leftSeat')
    setInspection(null)
    setSceneError(null)
    setLoading(true)
    async function prepareScene() {
      let stage: NonNullable<typeof sceneError> = 'sceneLoadError'
      try {
        const [{ RailwayView }, { createErlFleet }, map] = await Promise.all([
          import('../rendering/railway-view'),
          import('../trains/erl-fleet'),
          import('../rendering/corridor').then(({ loadCorridor }) =>
            loadCorridor().then(corridor => ({ corridor }), error => ({ error } as const))),
        ])
        if (cancelled) return
        if ('error' in map) {
          stage = 'mapError'
          throw map.error
        }
        stage = 'webgl'
        const { corridor } = map
        const view = new RailwayView(host, route, corridor, createErlFleet(route.serviceId), qualityRef.current, unitRef.current)
        if (passengerRef.current) view.setView('passenger')
        viewRef.current = view
        needsFrame = true
      } catch (error) {
        if (cancelled) return
        console.warn('Railway scene initialization failed', error)
        setSceneError(stage)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void prepareScene()
    const tick = (now: number) => {
      if (photoRef.current || menuRef.current?.open || routeRef.current?.open || helpRef.current?.open || historyRef.current?.open || checkpointRef.current?.open || simRef.current.route !== route) {
        if (!paused) {
          sound?.update(0, 0, 0)
          sound?.setRain(0, true)
        }
        paused = true
        previous = 0
        if (photoRef.current && simRef.current.route === route) {
          const delta = photoPrevious ? Math.min(.1, (now - photoPrevious) / 1000) : 0
          photoPrevious = now
          const input = new Set([...photoHeld.current].map(key => photoKeys[key]))
          const moved = input.size && viewRef.current?.movePhoto(input, delta * 19)
          if (needsFrame || moved || photoDirty.current) {
            drawScene(simRef.current.state)
            photoDirty.current = false
            needsFrame = false
          }
        }
        animation = requestAnimationFrame(tick)
        return
      }
      if (paused) {
        photoPrevious = 0
        sound?.update(speed, throttle, brake, listening)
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
        frameWeather = environmentFor(cached)
        announceWeather(frameWeather)
        const view = viewRef.current
        sound?.setRain(view?.weatherExposed(cached.position) ? frameWeather.rain : 0, view?.insideTrain ?? true)
        observeLesson(cached)
        const brakeDemand = cached.emergency || cached.protection === 'intervening' ? brakeNotches : cached.brake
        const nextListening = view?.listeningPosition ?? 'cab'
        if (cached.speed !== speed || cached.throttle !== throttle || brakeDemand !== brake || listening !== nextListening) {
          listening = nextListening
          ;({ speed, throttle } = cached)
          brake = brakeDemand
          sound?.update(speed, throttle, brake, listening)
        }
        const signalKey = cached.signals.restrictive.join(',')
        if (cached.position !== lastPublished.position || cached.speed !== lastPublished.speed || signalKey !== signalFrame ||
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
        doorRun = simRef.current
        lastPublished = cached
        const cue = cuesRef.current.cue(cached)
        if (cue) present(cue)
        lastPublish = now
      }
      const movingTraffic = cached.traffic?.trains.some(train => train.speed > 0 && Math.abs(train.front - cached.position) < 1530)
      const view = viewRef.current
      const fastWeather = (view?.weatherExposed(cached.position) && frameWeather.rain > .025) || (view?.inCab && frameWeather.wipers === 'on')
      const environmentPaint = Math.floor(simRef.current.simulatedSeconds * (fastWeather ? 60 : 5))
      if (needsFrame || cached.speed > 0 || position !== cached.position || movingTraffic || now < animateDoorsUntil || environmentPaint !== lastEnvironmentPaint) {
        const current = publish ? cached : simRef.current.state
        position = current.position
        drawScene(current)
        lastEnvironmentPaint = environmentPaint
        const label = viewRef.current?.inspectionName ?? null
        if (label !== sceneLabel) { sceneLabel = label; setInspection(label) }
        needsFrame = false
      }
      animation = requestAnimationFrame(tick)
    }
    const onVisibility = () => { previous = 0; photoPrevious = 0; photoHeld.current.clear() }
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
      viewRef.current?.dispose()
      viewRef.current = null
    }
  }, [route])

  function notify(message: Feedback | null) {
    clearTimeout(feedbackTimer.current)
    setFeedback(message)
    if (message) feedbackTimer.current = window.setTimeout(() => setFeedback(null), 4200)
  }
  function present(cue: Announcement) {
    clearTimeout(subtitleTimer.current)
    setCurrentAnnouncement(cue)
    setLastAnnouncement(cue)
    lastCue.current = cue
    subtitleTimer.current = window.setTimeout(() => setCurrentAnnouncement(null), cue.duration)
    void audioRef.current?.announce(cue.id)
  }
  function environmentFor(snapshot: Snapshot) {
    return environmentAt(environmentRef.current, simRef.current.simulatedSeconds, snapshot.timetable?.time)
  }
  function announceWeather(frame: EnvironmentFrame) {
    const previous = weatherStatusRef.current
    if (frame.condition === previous.condition && Math.floor(frame.localTime / 60) === Math.floor(previous.localTime / 60)
      && (frame.daylight < .3) === (previous.daylight < .3)) return
    weatherStatusRef.current = frame
    setWeatherStatus(frame)
  }
  function drawScene(snapshot: Snapshot) {
    viewRef.current?.draw(snapshot, environmentFor(snapshot))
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
    environmentRef.current = settings
    setEnvironment(settings)
    const snapshot = simRef.current.state
    announceWeather(environmentFor(snapshot))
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
    if (passengerRef.current || photoRef.current || phase === 'complete' || phase === 'overrun') return
    if (!audioWanted.current) return
    const sound = audioRef.current
    if (sound) void sound.setEnabled(true).then(enabled => {
      if (enabled) sound.horn(viewRef.current?.listeningPosition ?? 'cab')
    }).catch(() => notify('audioError'))
  }

  function apply(action: Action) {
    if (passengerRef.current) return
    const result = simRef.current.apply(action)
    const snapshot = simRef.current.state
    observeLesson(snapshot)
    setState(snapshot)
    notify(result ?? null)
  }
  function configure(nextDirection: Direction, index: number, nextService = service, selection = diagramId, ride = passengerRef.current) {
    const nextRoute = serviceRoutes[nextService][nextDirection]
    const options = diagramsFor(nextService, nextDirection)
    const nextDiagram = selection === null ? null : options.find(option => option.id === selection) ?? options[0]
    const start = nextDiagram ? nextRoute.calls[0] : index
    installRun(new TrainSimulation(nextRoute, start, vehicleForService(nextRoute.serviceId), true, nextDiagram),
      new AnnouncementCues(nextRoute.stations, start, nextService), createRunId(), start, nextDiagram?.id ?? null, null, null, environmentRef.current, ride)
  }
  function startLesson() {
    const sim = new TrainSimulation(tutorialRoute, tutorialOrigin, vehicleForService(tutorialRoute.serviceId), false)
    const cues = new AnnouncementCues(tutorialRoute.stations, tutorialOrigin, tutorialRoute.serviceId)
    installRun(sim, cues, createRunId(), tutorialOrigin, null, null, new DrivingLesson())
  }
  function installRun(sim: TrainSimulation<Route>, cues: AnnouncementCues, id: string, start: number, selectedDiagram: string | null, announcement: Announcement | null, lesson: DrivingLesson | null = null, settings = environmentRef.current, ride = false) {
    const nextRoute = sim.route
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
    environmentRef.current = settings
    setEnvironment(settings)
    const snapshot = sim.state
    setState(snapshot)
    announceWeather(environmentFor(snapshot))
    if (nextRoute === route && viewRef.current) {
      if (changedRide) setCameraMode(viewRef.current.setView(ride ? 'passenger' : 'cab'))
      setSeat(viewRef.current.currentSeat)
      drawScene(snapshot)
      setInspection(viewRef.current.inspectionName)
    }
    notify(null)
    clearTimeout(subtitleTimer.current)
    setCurrentAnnouncement(null)
    setLastAnnouncement(announcement)
    lastCue.current = announcement
    audioRef.current?.stopAnnouncement()
  }
  function openDriveMenu() {
    const snapshot = simRef.current.state
    setSetup({ service, direction, startIndex, diagramId, mode: lessonRef.current ? 'tutorial' : passengerRef.current ? 'passenger' : diagramId ? 'scheduled' : 'free' })
    setState(snapshot)
    menuRef.current?.showModal()
  }
  function launchSetup(draft: RunSetupValues) {
    if (draft.mode === 'tutorial') startLesson()
    else configure(draft.direction, draft.startIndex, draft.service, draft.diagramId, draft.mode === 'passenger')
    menuRef.current?.close()
  }
  function openMenuDialog(dialog: HTMLDialogElement | null) {
    menuRef.current?.close()
    dialog?.showModal()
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
      const run = saveRun(localStorage, { id: runId, service, direction, startIndex, diagramId },
        simRef.current, cuesRef.current, lastCue.current?.id ?? null, lessonRef.current, environmentRef.current, passengerRef.current)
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
    installRun(sim, cues, identity.id, identity.startIndex, identity.diagramId, announcement, lesson, latest.run.environment, latest.run.passenger)
    checkpointRef.current?.close()
  }
  function reset() {
    if (lessonRef.current) startLesson()
    else configure(direction, startIndex)
  }
  function togglePhoto() {
    const view = viewRef.current
    if (!view) return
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
      const image = await view.capturePhoto(snapshot, environmentFor(snapshot))
      const url = URL.createObjectURL(image)
      const download = document.createElement('a')
      download.href = url
      download.download = 'MYRail-' + new Date().toISOString().replace(/[:.]/g, '-') + '.png'
      download.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 15_000)
    } catch { setPhotoFailed(true) }
  }
  function toggleView() {
    if (!viewRef.current) return
    setCameraMode(viewRef.current.toggleView())
    drawScene(simRef.current.state)
    setInspection(viewRef.current.inspectionName)
  }
  function changeSeat() {
    if (!viewRef.current || !viewRef.current.insideTrain || viewRef.current.inCab) return
    setSeat(viewRef.current.nextSeat())
    drawScene(simRef.current.state)
  }
  async function toggleAudio() {
    try {
      const next = !audioWanted.current
      audioWanted.current = next
      setAudio(next)
      if (await audioRef.current?.setEnabled(next) && currentAnnouncement) present(currentAnnouncement)
    } catch { notify('audioError') }
  }
  async function replay() {
    if (!lastAnnouncement) return
    try {
      audioWanted.current = true
      setAudio(true)
      await audioRef.current?.setEnabled(true)
      present(lastAnnouncement)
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
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) return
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
      if (key === 'escape') { menuEntry.current?.click(); return }
      if (key === 'p') { togglePhoto(); return }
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

  const announcement = currentAnnouncement && <div className="announcement" aria-live="polite" aria-label={line.announcement}>
    <Megaphone size={17} /><div><p lang="ms">{currentAnnouncement.ms}</p><p lang="en">{currentAnnouncement.en}</p></div>
  </div>

  return <>
    <main className={'layout' + (photo ? ' photo-active' : '')} ref={frameRef}>
      <div className="drive-layout">
        <section className={'viewport' + (photo ? ' photo-viewport' : '')} aria-label={photo ? photography.title : t.viewport}>
          <div className="scene" ref={hostRef} data-testid="scene" />
          {photo && <PhotoPanel locale={locale} clean={photoClean} failed={photoFailed} toggleClean={() => setPhotoClean(value => !value)}
            close={togglePhoto} capture={() => void savePhoto()} move={movePhoto} rotate={rotatePhoto} zoom={zoomPhoto} />}
          {loading && <div className="scene-message">{t.loading}</div>}
          {sceneError && <div className="scene-message">{t[sceneError]}</div>}
          <div className="scene-top">
            <div className="drive-label">
              <button className="glass-button" ref={menuEntry} onClick={openDriveMenu} aria-label={session.menu} title={session.menu + ' (Esc)'}><Menu size={20} /></button>
              <div><h1>{route.service}</h1><small>{origin.name} → {destination.name}</small></div>
            </div>
            <div className="view-tags">
              {cameraMode !== 'cab' && <div className="view-tag">{cameraMode === 'passenger' ? riding.passenger + ' · ' + riding[seat] : t[cameraMode]}</div>}
              {cameraMode === 'overview' && inspection && <div className="view-tag landmark-label" data-testid="landmark">{inspection}</div>}
              <div className="weather" aria-label={climate.weather}>{underground && cameraMode !== 'overview' ? <Layers3 size={14} /> : <WeatherIcon size={14} />}
                <span>{underground && cameraMode !== 'overview' ? line.tunnel : climate[weatherStatus.condition]}</span>
                <strong data-testid={state.timetable ? 'service-clock' : 'environment-clock'}>{formatServiceClock(state.timetable?.time ?? weatherStatus.localTime, Boolean(state.timetable))}</strong>
              </div>
            </div>
          </div>
          {lessonStep && !ended && <TutorialPanel step={lessonStep} outcome={lessonOutcome} state={state} locale={locale} />}
          {state.timetable && state.timetable.waitRemaining > 0 && <div className="departure-clock" data-testid="timetable-hold">{schedule.opensIn} · {formatClock(Math.ceil(state.timetable.waitRemaining))}</div>}
          <div className="drive-dock">
            <div className="scene-bottom">
              {!ended && announcement}
              {(feedback || state.signalPassed || (!lessonStep && !passenger && (state.phase === 'berth' || state.phase === 'dwelling'))) && <div className="hint" aria-live="polite"><span className="hint-icon">{feedback || state.phase === 'overrun' ? <TriangleAlert size={16} /> : <MapPin size={16} />}</span>{hint}</div>}
              <div className="camera-actions">
                {passenger && !ended && <select className="ride-speed" aria-label={riding.speed} title={riding.speed} value={rideSpeed} onChange={event => {
                  const next = parseRideSpeed(event.target.value)
                  rideSpeedRef.current = next
                  setRideSpeed(next)
                  try { localStorage.setItem(rideSpeedStorage, String(next)) } catch { /* storage is optional */ }
                }}>
                  {rideSpeeds.map(rate => <option key={rate} value={rate}>{rate}×</option>)}
                </select>}
                {cameraMode === 'passenger' && <button className="glass-button" onClick={changeSeat} aria-label={riding.changeSeat} title={riding.changeSeat + ' (C)'}><Armchair size={17} /></button>}
                <button className="glass-button" ref={ended ? undefined : photoEntry} onClick={togglePhoto} disabled={loading || Boolean(sceneError)} aria-label={photography.title} title={photography.title + ' (P)'}><Camera size={17} /></button>
                <button className="glass-button" onClick={toggleView} disabled={loading || Boolean(sceneError)} aria-label={t.view} title={t.view + ' (V)'}><ScanEye size={17} /></button>
                {typeof document.documentElement.requestFullscreen === 'function' && <button className="glass-button" onClick={() => void toggleFull().catch(() => setFull(false))} aria-label={full ? t.exitFullscreen : t.fullscreen} title={full ? t.exitFullscreen : t.fullscreen}>{full ? <Minimize size={17} /> : <Maximize size={17} />}</button>}
              </div>
            </div>
            {!ended && <DriverHud state={state} route={route} locale={locale} passenger={passenger} controls={screenControls}
              apply={apply} horn={playHorn} routeDetails={() => routeRef.current?.showModal()} toggleControls={() => setScreenControls(value => !value)} />}
          </div>
          {ended && announcement}
          {ended && <div className="finish-overlay">
            <div className="finish-card" role="status">
              <span className="finish-icon">{state.phase === 'complete' && lessonOutcome !== 'incomplete' ? <Trophy size={24} /> : <TriangleAlert size={24} />}</span>
              <h2>{passenger ? riding[state.phase === 'complete' ? 'complete' : 'failed'] : lessonOutcome ? training[lessonOutcome] : state.phase === 'complete' ? line.runScore : state.signalPassed ? signal.signalPassed : t.overrun}</h2>
              {lessonOutcome === 'incomplete' && <p className="tutorial-result">{state.phase === 'overrun' ? state.signalPassed ? signal.signalPassed : t.overrun : training.missing}</p>}
              {!passenger && state.phase === 'complete' && runScore !== null && <>
                <div className="total" data-testid="score">{runScore}<span> / 100</span></div>
                <dl>
                  {punctuality !== null && <div><dt>{schedule.punctuality}</dt><dd>{punctuality} / 100</dd></div>}
                  <div><dt>{schedule.energy}</dt><dd>{state.energyKWh.toFixed(1)} kWh</dd></div>
                  {state.scores.map(score => <div key={score.stationIndex}><dt>{route.stations[score.stationIndex].name}</dt><dd>{score.total} / 100 · {score.error.toFixed(1)} m</dd></div>)}
                </dl>
              </>}
              <div className="finish-actions"><button className="primary" onClick={reset}><RotateCcw size={15} />{t.restart}</button>
                <button className="header-button" ref={photoEntry} onClick={togglePhoto} disabled={loading || Boolean(sceneError)}><Camera size={16} />{photography.title}</button></div>
            </div>
          </div>}
        </section>
      </div>
    </main>
    <dialog className="help-dialog drive-menu" ref={menuRef} aria-labelledby="drive-menu-title" onClose={() => setSetup(null)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line"><div className="panel-heading"><TrainFront size={20} /><h2 id="drive-menu-title">{session.menu}</h2></div>
          <button className="header-button icon-only" onClick={() => menuRef.current?.close()} aria-label={session.resume} title={session.resume}><X size={19} /></button></div>
        {setup && <RunSetup initial={setup} locale={locale} launch={launchSetup} />}
        <div className="drive-menu-links">
          <button className="header-button" onClick={() => { menuRef.current?.close(); openCheckpoint() }}><HardDrive size={16} />{checkpoint.title}</button>
          <button className="header-button" onClick={() => openMenuDialog(historyRef.current)}><History size={16} />{schedule.history}</button>
          <button className="header-button" onClick={() => openMenuDialog(helpRef.current)}><CircleHelp size={16} />{t.help}</button>
          <button className="header-button" onClick={() => openMenuDialog(routeRef.current)}><RouteIcon size={16} />{t.route}</button>
          <button className="header-button" onClick={() => { menuRef.current?.close(); reset() }}><RotateCcw size={16} />{t.reset}</button>
        </div>
        <details className="drive-options"><summary>{session.panels}</summary>
          <div className="drive-preferences">
          <label className="language"><Globe size={16} /><select aria-label={t.language} value={locale} onChange={event => setLocale(event.target.value as Locale)}>{Object.entries(locales).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          <button type="button" className="header-button icon-only" onClick={toggleAudio} aria-label={audio ? t.audioOn : t.audioOff} title={audio ? t.audioOn : t.audioOff}>{audio ? <Volume2 size={17} /> : <VolumeX size={17} />}</button>
          </div>
      <div className="cab-environment" role="group" aria-label={climate.panel}>
        <label><WeatherIcon size={16} aria-hidden="true" /><span>{climate.weather}</span><select aria-label={climate.weather} value={environment.weather} onChange={event => changeEnvironment({ ...environment, weather: event.target.value as WeatherMode })}>
          {weatherModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
        </select></label>
        {!diagram && <label><Clock3 size={15} aria-hidden="true" /><span>{climate.start}</span><input type="time" aria-label={climate.start} value={formatServiceClock(environment.startMinute * 60)} onInput={event => {
          const value = event.currentTarget.value
          if (!/^\d{2}:\d{2}$/.test(value)) return
          const [hours, minutes] = value.split(':').map(Number)
          changeEnvironment({ ...environment, startMinute: hours * 60 + minutes })
        }} /></label>}
        <label><span>{graphics.label}</span><select value={quality} onChange={event => changeQuality(parseQuality(event.target.value))}>
          {(Object.keys(qualityPresets) as Quality[]).map(level => <option key={level} value={level}>{graphics[level]}</option>)}
        </select></label>
        <label><span>{climate.wipers}</span><select aria-label={climate.wipers} value={environment.wipers} onChange={event => changeEnvironment({ ...environment, wipers: event.target.value as WiperMode })}>
          {wiperModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
        </select><kbd>F</kbd></label>
        {!diagram && <div className="environment-clock"><span>{climate.local}</span> <strong data-testid="environment-clock">{formatServiceClock(weatherStatus.localTime)}</strong></div>}
      </div>
        </details>
      </div>
    </dialog>
    <dialog className="help-dialog route-dialog" ref={routeRef} aria-label={t.route} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line"><div className="panel-heading"><RouteIcon size={20} /><h2>{t.route}</h2></div>
          <button className="header-button icon-only" onClick={() => routeRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      <section className="route-panel">
        <div className="elapsed"><Clock3 size={14} /> <span>{t.elapsed}</span> <strong>{formatClock(state.elapsed)}</strong></div>
        <div className="full-route">
          <GeographicMap route={route} position={state.position} locale={locale} />
          <div className="line-detail">
            <div className="line-meta"><span><strong>{formatDistance(route.length, locale)}</strong> · {line.stationCount}</span>
            </div>
            <ol className="station-list" style={{ '--station-count': route.stations.length } as CSSProperties}>
              {route.stations.map((station, index) => <li key={station.id} className={!route.calls.includes(index) ? 'bypassed' : index >= startIndex && (index < state.stationIndex || state.scores.some(score => score.stationIndex === index)) ? 'served' : index === state.stationIndex ? 'target' : ''} aria-current={index === state.stationIndex ? 'step' : undefined}>
                <span className="station-node" aria-hidden="true" />
                <strong>{station.name}</strong>
                <small title={index === 0 ? t.start : line.segment + ' · ' + formatDistance(station.position - route.stations[index - 1].position, locale)}>{!route.calls.includes(index) ? line.passThrough : index === 0 ? '0 km' : formatDistance(station.position, locale)}</small>
              </li>)}
            </ol>
            <a className="osm-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
          </div>
        </div>
      </section>

      {diagram && state.timetable && <section className="route-panel schedule-sheet">
        <div className="section-line"><div className="panel-heading"><Clock3 size={17} /><h2>{schedule.timetable}</h2></div>
          <a className="osm-credit" href={timetableSources[service]} target="_blank" rel="noreferrer">{schedule.source}</a></div>
        <table className="schedule-table"><thead><tr><th>{schedule.station}</th><th>{schedule.event}</th><th>{schedule.planned}</th><th>{schedule.actual}</th><th>{schedule.delta}</th></tr></thead>
          <tbody>{timetableCalls(route, diagram).map(call => {
            const actual = state.timetable?.timings.find(item => item.stationIndex === call.stationIndex)
            return <tr key={call.stationIndex}><td>{route.stations[call.stationIndex].name}</td><td>{schedule[call.kind]}</td><td>{formatServiceClock(call.planned)}</td>
              <td>{actual ? formatServiceClock(actual.actual, true) : '—'}</td><td>{actual ? (actual.delay > 0 ? '+' : actual.delay < 0 ? '−' : '') + formatClock(Math.abs(actual.delay)) : '—'}</td></tr>
          })}</tbody>
        </table>
      </section>}
        {lastScore && <p>{route.stations[lastScore.stationIndex].name} · {lastScore.total}/100 · {t.precision} {lastScore.error.toFixed(1)} m</p>}
        <button className="header-button" onClick={() => void replay()} disabled={!lastAnnouncement}><Play size={15} />{line.replay}</button>
      </div>
    </dialog>
    <dialog className="help-dialog checkpoint-dialog" ref={checkpointRef} aria-labelledby="checkpoint-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line"><div className="panel-heading"><HardDrive size={20} /><h2 id="checkpoint-title">{checkpoint.title}</h2></div>
          <button className="header-button icon-only" onClick={() => checkpointRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
        <p>{checkpoint.pause}</p>
        {saved && savedState ? <>
          <div className="checkpoint-card">
            <div><strong>{saved.sim.route.service}</strong><span>{saved.sim.route.stations[saved.identity.startIndex].name} → {saved.sim.route.stations.at(-1)!.name}</span>
              <span>{checkpoint.next} · {saved.sim.route.stations[savedState.stationIndex].name}</span></div>
            <div><strong>{formatDistance(savedState.position, locale)}</strong>
              <span>{saved.lesson ? training.mode : saved.passenger ? riding.mode : saved.identity.diagramId ? schedule.timetable : schedule.free} · {formatClock(savedState.elapsed)}</span>
              <time dateTime={new Date(saved.savedAt).toISOString()}>{new Date(saved.savedAt).toLocaleString(locale)}</time></div>
          </div>
          <p>{checkpoint.loadHelp}</p>
        </> : <p role="status">{checkpoint[slot.status === 'ready' ? 'empty' : slot.status]}</p>}
        {ended && <p>{checkpoint.ended}</p>}
        {slotFeedback && <p role="status">{checkpoint[slotFeedback]}</p>}
        <div className="checkpoint-actions">
          <button className={saved ? 'header-button' : 'primary'} onClick={saveCheckpoint} disabled={ended || slot.status === 'unavailable'}>{saved || slot.status === 'invalid' ? checkpoint.replace : checkpoint.save}</button>
          {saved && <button className="primary" onClick={resumeCheckpoint}><Play size={14} />{checkpoint.resume}</button>}
        </div>
      </div>
    </dialog>
    <dialog className="help-dialog history-dialog" ref={historyRef} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line"><div className="panel-heading"><History size={20} /><h2>{schedule.history}</h2></div><button className="header-button icon-only" onClick={() => historyRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
        {history.length === 0 ? <p>{schedule.empty}</p> : <ol className="history-runs">
          {history.map(entry => <li key={entry.id}>
            <div><strong>{services[entry.service].name}</strong><small>{entry.origin} → {entry.direction === 'airport' ? 'KLIA T2' : 'KL Sentral'}</small><small>{entry.lesson ? training.mode + ' · ' + training[entry.lesson] : entry.departure ?? schedule.free} · {new Date(entry.endMs).toLocaleDateString(locale)}</small></div>
            <div><strong>{entry.score === null ? schedule[entry.outcome === 'complete' ? 'completed' : entry.outcome] : entry.score + ' / 100'}</strong>
              <small>{entry.energyKWh.toFixed(1)} kWh</small>{entry.punctuality !== null && <small>{schedule.punctuality} {entry.punctuality} / 100</small>}</div>
          </li>)}
        </ol>}
      </div>
    </dialog>
    <dialog className="help-dialog" ref={helpRef} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="help-content">
        <div className="section-line"><div className="panel-heading"><Keyboard size={20} /><h2>{t.keyboard}</h2></div><button className="header-button icon-only" onClick={() => helpRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
        <p>{t.helpBody}</p>
        {!lessonStep && <button className="header-button" onClick={() => { helpRef.current?.close(); startLesson() }}><TrainFront size={16} />{training.mode}</button>}
        <ul>
          <li><Zap size={17} />{t.power}<span><kbd>W / ↑</kbd><kbd>S / ↓</kbd></span></li>
          <li><ChevronsDown size={17} />{t.brake}<span><kbd>Q</kbd><kbd>E</kbd></span></li>
          <li><AudioLines size={17} />{session.horn}<span><kbd>H</kbd></span></li>
          <li><ArrowLeftRight size={17} />{t.doors}<span><kbd>D</kbd></span></li>
          <li><TriangleAlert size={17} />{t.emergency}<span><kbd>SPACE</kbd></span></li>
          <li><TriangleAlert size={17} />{signal.acknowledge}<span><kbd>R</kbd></span></li>
          <li><Camera size={17} />{photography.title}<span><kbd>P</kbd></span></li>
          <li><ScanEye size={17} />{t.view}<span><kbd>V</kbd></span></li>
          <li><Armchair size={17} />{riding.changeSeat}<span><kbd>C</kbd></span></li>
          <li><CloudRain size={17} />{climate.wipers}<span><kbd>F</kbd></span></li>
        </ul>
      </div>
    </dialog>
  </>
}
