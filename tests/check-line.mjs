import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { Group, Scene, MeshStandardMaterial, Vector3 } from 'three'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
const vite = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null }, appType: 'custom' })
let TrainSimulation, AnnouncementCues, routes, serviceRoutes, stopTolerance, RailTraffic, trainLength, sidingOffsetAt, EmuModel, legacyDiagramsFor, publishedDiagrams, findDiagram, timetableCalls, formatServiceClock, readRuns, storeRun, loadRun, saveRun, DrivingLesson, tutorialRoute, tutorialOrigin, lessonSteps, approachCue, defaultEnvironment, environmentAt, EnvironmentClock, Atmosphere, dryWiperAngle, setWetSurface, tagWetSurface, tagTrackWetSurface, erlVehicle, defineRoute, drivePassengerTrain, PhotoCamera
let headlightModule
let erlOpposingSchedule, erlFreeOpposingSchedule, putrajayaOpposingSchedule
let driveServices, driveRoutesFor, driveVehicle
let assessRun, erlTractionReference
let continueWeather, weatherRailGrip, tunnelSpans, integrateMotion, serviceStoppingDistance, supervisedSpeed
try {
  const { useCabPointer } = await vite.ssrLoadModule('/src/ui/cab-input.ts')
  const {LookControls,cameraModes}=await vite.ssrLoadModule('/src/rendering/look-controls.ts')
  const look=new LookControls()
  assert.deepEqual(cameraModes,['cab','chase','passenger'])
  const commands = [], captured = []
  let activeCabRun = {}
  let cabHandlers
  function PointerHarness() {
    cabHandlers = useCabPointer(() => activeCabRun, x => x === 10 ? 'power' : x === 20 ? 'emergency' : undefined,
      (dx,dy,width)=>look.drag('cab',dx,dy,width),()=>look.reset(),
      (action, steps) => commands.push([action, steps]))
    return null
  }
  renderToStaticMarkup(createElement(PointerHarness))
  const pointerTarget = { clientWidth:800, style: {}, setPointerCapture(id) { captured.push(id) } }
  const pointer = (pointerId, clientX, clientY, options = {}) => ({
    button: 0, isPrimary: true, pointerType: 'touch', pointerId, clientX, clientY,
    currentTarget: pointerTarget, preventDefault() {}, ...options,
  })
  cabHandlers.onPointerDown(pointer(1, 10, 100))
  cabHandlers.onPointerDown(pointer(2, 20, 100, { isPrimary: false }))
  cabHandlers.onPointerMove(pointer(2, 20, 56, { isPrimary: false }))
  cabHandlers.onPointerCancel(pointer(2, 20, 56, { isPrimary: false }))
  cabHandlers.onPointerMove(pointer(1, 10, 55))
  cabHandlers.onPointerMove(pointer(1, 10, 11))
  cabHandlers.onPointerUp(pointer(1, 10, 11))
  cabHandlers.onPointerDown(pointer(3, 20, 40))
  cabHandlers.onPointerCancel(pointer(3, 20, 40))
  cabHandlers.onPointerUp(pointer(3, 20, 40))
  cabHandlers.onPointerDown(pointer(4, 20, 40))
  activeCabRun = {}
  cabHandlers.onPointerUp(pointer(4, 20, 40))
  cabHandlers.onPointerDown(pointer(5, 20, 40, { pointerType: 'mouse' }))
  cabHandlers.onPointerUp(pointer(5, 21, 40, { pointerType: 'mouse' }))
  cabHandlers.onPointerDown(pointer(6, 20, 40))
  cabHandlers.onLostPointerCapture(pointer(5, 20, 40, { pointerType: 'mouse' }))
  cabHandlers.onPointerUp(pointer(6, 20, 40))
  assert.deepEqual(captured, [1, 3, 4, 5, 6])
  assert.deepEqual(commands, [['powerUp', 2], ['powerUp', 2], ['emergency', undefined]])
  assert.equal(look.yaw,0)
  cabHandlers.onPointerDown(pointer(7,40,110))
  cabHandlers.onPointerMove(pointer(7,780,115))
  assert.equal(look.yaw,-Math.PI/2)
  cabHandlers.onPointerMove(pointer(7,30,115))
  assert.equal(look.yaw,Math.PI/2)
  cabHandlers.onPointerUp(pointer(7,30,115))
  cabHandlers.onDoubleClick(pointer(7,30,115))
  assert.equal(look.yaw,0)
  console.log('Cab touch and mouse gestures preserve pointer ownership and cancel safely.')

  headlightModule = await vite.ssrLoadModule('/src/rendering/train-headlight.ts')
  const { putrajayaRoutes } = await vite.ssrLoadModule('/src/routes/putrajaya.ts')
  const { networkTransfer } = await vite.ssrLoadModule('/src/routes/network.ts')
  const { passengerTransfers } = await vite.ssrLoadModule('/src/gameplay/passenger-transfer.ts')
  const { routes: erlRoutes } = await vite.ssrLoadModule('/src/routes/erl.ts')
  const { southbound, northbound } = putrajayaRoutes
  ;({ putrajayaOpposingSchedule } = await vite.ssrLoadModule('/src/gameplay/putrajaya-traffic.ts'))
  ;({ driveServices, driveRoutesFor, driveVehicle } = await vite.ssrLoadModule('/src/gameplay/drive-catalog.ts'))
  const { interchangeService } = await vite.ssrLoadModule('/src/gameplay/putrajaya-interchange.ts')
  const { announcement: stationAnnouncement, announcementAudioPath } = await vite.ssrLoadModule('/src/audio/announcements.ts')
  const { platformAnnouncements, mrtPlatformAnnouncements, terminatingPlatformAnnouncement, platformApproachCue } = await vite.ssrLoadModule('/src/audio/station-announcements.ts')
  const { serviceRoutes: erlServices } = await vite.ssrLoadModule('/src/routes/erl.ts')
  for (const byDirection of Object.values(erlServices)) for (const route of Object.values(byDirection)) {
    const stop = route.calls[1]
    assert.equal(platformApproachCue(route, stop, 90, 10), platformAnnouncements[route.serviceId][route.direction])
    assert.equal(platformApproachCue(route, stop, 200, 10), undefined)
    assert.equal(platformApproachCue(route, stop, 80, 27), undefined)
    assert.equal(platformApproachCue(route, route.calls.at(-1), 50, 8), terminatingPlatformAnnouncement)
    const through = route.stations.findIndex((_station, index) => !route.calls.includes(index))
    if (through >= 0) assert.equal(platformApproachCue(route, through, 25, 2), undefined)
  }
  for (const [route, destination] of [[southbound, 'Putrajaya Sentral'], [northbound, 'Kwasa Damansara']]) {
    const cue = platformApproachCue(route, route.calls[1], 60, 8)
    assert.equal(cue, mrtPlatformAnnouncements[route.direction])
    assert(cue.ms.includes(destination) && cue.en.includes(destination))
    assert.equal(platformApproachCue(route, route.calls.at(-1), 50, 8), terminatingPlatformAnnouncement)
  }
  const transfer = stationAnnouncement('terminal', 'mrt-py-35', southbound.serviceId, 'Putrajaya Sentral')
  assert.match(transfer.ms, /tukar ke KLIA Transit/)
  assert.match(transfer.en, /change to KLIA Transit/)
  for (const cue of [terminatingPlatformAnnouncement, ...Object.values(mrtPlatformAnnouncements),
    ...Object.values(platformAnnouncements).flatMap(byDirection => Object.values(byDirection))]) {
    assert(statSync(new URL('../public/' + announcementAudioPath(cue.id), import.meta.url)).size > 20_000)
  }
  for (const [index, station] of southbound.stations.entries()) {
    const kinds = ['next', 'approach', 'arrival']
    if (index === 0 || index === southbound.stations.length - 1) kinds.push('welcome', 'terminal')
    for (const kind of kinds) {
      const cue = stationAnnouncement(kind, station.id, southbound.serviceId, station.name)
      assert(cue.ms.includes(station.name) && cue.en.includes(station.name))
      const path = announcementAudioPath(cue.id)
      assert(path.endsWith('.mp3'))
      assert(statSync(new URL('../public/' + path, import.meta.url)).size > 10_000)
    }
  }
  assert.equal(announcementAudioPath('next-putrajaya'), 'pa/next-putrajaya.mp3')
  const arrival = { doors: true, phase: 'complete', stationIndex: southbound.stations.length - 1 }
  const fromMrt = passengerTransfers(southbound, arrival)
  assert.deepEqual(fromMrt.map(({ route, startIndex }) => [route.direction, route.stations[startIndex].id]), [
    ['airport', networkTransfer.erl.id], ['city', networkTransfer.erl.id],
  ])
  for (const { route, startIndex } of fromMrt) {
    const stop = { doors: true, phase: 'dwelling', stationIndex: startIndex }
    assert.deepEqual(passengerTransfers(route, stop), [{ route: northbound, startIndex: 0 }])
    assert.deepEqual(passengerTransfers(route, { ...stop, doors: false }), [])
    assert.deepEqual(passengerTransfers(route, { ...stop, phase: 'approach' }), [])
  }
  assert.deepEqual(passengerTransfers(northbound, { ...arrival, stationIndex: 0, phase: 'ready' }), [])
  assert.equal(southbound.calls.length, 36)
  assert.equal(northbound.calls.length, 36)
  assert.deepEqual(northbound.stations.map(stop => stop.id), southbound.stations.map(stop => stop.id).reverse())
  for (const line of [southbound, northbound]) {
    assert(line.length > 54_000 && line.length < 60_000)
    assert(line.structures.some(([, , kind]) => kind === 'tunnel'))
    assert(line.structures.some(([, , kind]) => kind === 'bridge'))
    const heights = Array.from({ length: Math.ceil(line.length / 10) }, (_, i) => line.elevation(i * 10))
    assert(Math.min(...heights) < -10 && Math.max(...heights) > 6)
    assert(heights.every((height, i) => i === 0 || Math.abs(height - heights[i - 1]) < 0.85),
      'The estimated MRT profile must connect structure spans without sudden height steps')
    assert.equal(line.stations.filter(stop => stop.structure === 'underground').length, 9)
    assert.equal(line.stations.find(stop => stop.structure === 'trench').name, 'Jalan Ipoh')
    const timetable = putrajayaOpposingSchedule(line, { second: 7 * 3600, weekday: 1 })
    assert.equal(putrajayaOpposingSchedule(line, { second: 4 * 3600, weekday: 1 })(0).length, 0)
    const dwellStations = new Set()
    for (let time = 0; time <= 85 * 60; time++) {
      const traffic = timetable(time)
      assert(traffic.length >= 2 && traffic.length <= 24)
      let lastFront = -Infinity
      for (const train of traffic) {
        assert.equal(train.direction, -1)
        assert(train.front >= 0 && train.front <= line.length && train.front - lastFront >= 185)
        assert(train.speed >= 0 && train.speed <= 100 / 3.6 + 1e-6)
        if (train.speed === 0) {
          const station = line.stations.find(stop => Math.abs(stop.position - train.front) < .001)
          assert(station, 'A stopped opposing train should be aligned with a station')
          dwellStations.add(station.id)
        }
        lastFront = train.front
      }
    }
    assert(dwellStations.size >= 35)
  }
  const erlTransfer = erlRoutes.airport.point(networkTransfer.erl.position)
  const mrtTransfer = southbound.point(networkTransfer.mrt.position)
  assert(Math.hypot(erlTransfer.x - mrtTransfer.x, erlTransfer.z - mrtTransfer.z) < 500)
  for (const weekday of [0, 1]) for (const route of [northbound, ...fromMrt.map(item => item.route)]) {
    const origin = { second: 0, weekday }
    const interchange = interchangeService(route, () => origin)
    const times = Array.from({ length: 600 }, (_, i) => 8 * 3600 + i * 6)
    assert(times.some(t => interchange.trainsAt(t).some(train => train.speed === 0 && Math.abs(train.front - interchange.otherStop) < 1)),
      route.direction + ' should have a scheduled adjacent train stopping at Putrajaya')
    assert.deepEqual(new Set(times.flatMap(t => interchange.trainsAt(t).map(train => train.direction))), new Set([-1, 1]))
    assert.equal(interchange.trainsAt(4 * 3600).length, 0)
    if (route === northbound) {
      assert(times.some(t => interchange.trainsAt(t).some(train => train.service === 'express' && train.speed > 0)),
        'MRT passengers can see a non-stopping Ekspres passing Putrajaya')
    }
  }
  for (const route of [northbound, erlRoutes.airport]) {
    let origin = { second: 23 * 3600, weekday: 5 }
    const interchange = interchangeService(route, () => origin)
    const nextDay = { second: 0, weekday: 6 }
    const nextSchedule = interchangeService(route, () => nextDay)
    const morning = Array.from({ length: 120 }, (_, i) => 6 * 3600 + i * 60)
    const overnight = morning.map(time => interchange.trainsAt(time + 3600))
    assert(overnight.some(trains => trains.length > 0))
    assert.deepEqual(overnight, morning.map(time => nextSchedule.trainsAt(time)),
      'The adjacent timetable advances from Friday into Saturday')
    const friday = { second: 0, weekday: 5 }
    const fridaySchedule = interchangeService(route, () => friday)
    const late = Array.from({ length: 36 }, (_, i) => i * 60)
    assert.deepEqual(late.map(time => interchange.trainsAt(time + 3600)),
      late.map(time => fridaySchedule.trainsAt(time + 86400)),
      'After midnight, late workings still belong to the preceding operating day')
    origin = { second: 7 * 3600, weekday: 1 }
    assert.deepEqual(morning.map(time => interchange.trainsAt(time - 6 * 3600)),
      morning.map(time => interchangeService(route, () => ({ second: 3600, weekday: 1 })).trainsAt(time)),
      'A new run on the same view updates the adjacent timetable origin')
  }
  const [physics, announcements, railway, traffic, trainModel, schedule, records, saves, tutorial, environment, atmosphere, stops, rollingStock, routeModel, consist, passenger, camera] = await Promise.all([
    vite.ssrLoadModule('/src/engine/simulation.ts'),
    vite.ssrLoadModule('/src/audio/announcements.ts'),
    vite.ssrLoadModule('/src/routes/erl.ts'),
    vite.ssrLoadModule('/src/engine/traffic.ts'),
    vite.ssrLoadModule('/src/trains/emu-model.ts'),
    vite.ssrLoadModule('/src/gameplay/timetable.ts'),
    vite.ssrLoadModule('/src/gameplay/run-history.ts'),
    vite.ssrLoadModule('/src/engine/run-save.ts'),
    vite.ssrLoadModule('/src/gameplay/tutorial.ts'),
    vite.ssrLoadModule('/src/environment/weather.ts'),
    vite.ssrLoadModule('/src/rendering/atmosphere.ts'),
    vite.ssrLoadModule('/src/gameplay/stops.ts'),
    vite.ssrLoadModule('/src/trains/rolling-stock.ts'),
    vite.ssrLoadModule('/src/routes/model.ts'),
    vite.ssrLoadModule('/src/trains/consist.ts'),
    vite.ssrLoadModule('/src/gameplay/passenger.ts'),
    vite.ssrLoadModule('/src/rendering/photo-camera.ts'),
  ])
  TrainSimulation = physics.TrainSimulation
  const { TrainAudio } = await vite.ssrLoadModule('/src/audio/sound.ts')
  const nativeAudio = globalThis.AudioContext
  const nativeDocument = globalThis.document
  const nativeFetch = globalThis.fetch
  const oscillators = [], buffers = [], gainLevels = [], panners = []
  const parameter = () => ({
    value: 0,
    setTargetAtTime(value) { this.value = value },
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
  })
  function mockNode() {
    return {
      connect(node) { return node },
      disconnect() {},
      start() { this.started = true },
      stop() { this.stopped = true },
      frequency: parameter(),
      gain: parameter(),
      Q: parameter(),
      delayTime: parameter(),
      pan: parameter(),
    }
  }
  globalThis.AudioContext = class {
    currentTime = 0
    sampleRate = 16
    destination = {}
    resume() { return Promise.resolve() }
    close() { return Promise.resolve() }
    createGain() { const node = mockNode(); gainLevels.push(node.gain); return node }
    createOscillator() { const node = mockNode(); oscillators.push(node); return node }
    createBiquadFilter() { return mockNode() }
    createStereoPanner() { const node = mockNode(); panners.push(node); return node }
    createDelay() { return mockNode() }
    createBuffer() { return { getChannelData: () => new Float32Array(4) } }
    createBufferSource() { const node = mockNode(); buffers.push(node); return node }
    async decodeAudioData() { return { duration: 7 } }
  }
  try {
    const audio = new TrainAudio()
    audio.horn('cab')
    assert.equal(oscillators.length, 0, 'Sound is off before the player enables it')
    assert.equal(await audio.toggle(), true)
    const [
      master, reflection, announcementGain, tractionGain, tractionHarmonic, rollingGain, rumbleGain, brakeGain,
      rainGain, thunderGain, nearTrainGain, secondTrainGain,
    ] = gainLevels
    const nearTrain = { id: 'train-1', distance: 5, speed: 31, pan: -.8 }
    const secondTrain = { id: 'train-2', distance: 15, speed: 13, pan: .6 }
    assert.equal(audio.mixPassingTrains([nearTrain, secondTrain, { ...secondTrain, id: 'far', distance: 67 }], false, false), 2)
    const outsidePass = nearTrainGain.value
    assert(outsidePass > secondTrainGain.value && secondTrainGain.value > 0)
    assert.deepEqual(panners.slice(0, 2).map(node => node.pan.value), [-.8, .6])
    assert.equal(audio.mixPassingTrains([{ ...nearTrain, distance: 30 }], true, true), 1)
    assert(nearTrainGain.value > 0 && nearTrainGain.value < outsidePass)
    assert.equal(secondTrainGain.value, 0)
    assert.equal(audio.mixPassingTrains([{ ...nearTrain, speed: 0 }], false, false), 0)
    assert.equal(nearTrainGain.value, 0)
    audio.setRain(.8, false, 'open')
    const openRain = rainGain.value
    const openRainTone = audio.rainBand.frequency.value
    audio.setRain(.8, false, 'roof')
    const roofRain = rainGain.value
    assert(roofRain > 0 && roofRain < openRain && audio.rainBand.frequency.value < openRainTone)
    audio.setRain(.8, true, 'roof')
    assert(rainGain.value > 0 && rainGain.value < roofRain)
    audio.setRain(.8, true, 'tunnel')
    assert.equal(rainGain.value, 0)
    audio.setThunder(.5, false, false)
    const openThunder = thunderGain.value
    audio.setThunder(.5, true, true)
    assert(thunderGain.value > 0 && thunderGain.value < openThunder)
    audio.setThunder(0, true, false)
    assert.equal(thunderGain.value, 0)
    audio.update(18, 3, 5, 'outside')
    const outsideBrake = brakeGain.value
    const outsideAnnouncement = announcementGain.value
    assert(outsideBrake > 0 && tractionGain.value > 0 && tractionHarmonic.value > 0 && master.value > 0)
    assert.equal(reflection.value, 0)
    const outdoorPitch = oscillators[0].frequency.value
    audio.update(26, 3, 5, 'passenger', true)
    assert(brakeGain.value < outsideBrake, 'Coach acoustics attenuate the brake')
    assert(reflection.value > 0 && announcementGain.value > outsideAnnouncement, 'Tunnel reflections and coach PA mix follow the current view')
    assert(oscillators[0].frequency.value > outdoorPitch && oscillators[1].frequency.value > oscillators[0].frequency.value)
    audio.update(26, 0, 0, 'passenger', true)
    assert(rollingGain.value > 0 && rumbleGain.value > 0 && tractionGain.value === 0 && tractionHarmonic.value === 0)
    audio.update(0, 0, 5, 'cab')
    assert.equal(brakeGain.value, 0)
    assert.equal(rollingGain.value, 0)
    assert.equal(rumbleGain.value, 0)
    audio.horn('cab')
    audio.horn('cab')
    assert.equal(oscillators.length, 4, 'Rapid repeated horn input creates a single two-tone burst')
    assert(oscillators.slice(2).every(node => node.started && node.stopped))
    audio.doors(true, 'cab')
    assert.equal(buffers.length, 2)
    assert(buffers[1].started)
    assert.equal(await audio.toggle(), false)
    audio.setThunder(.5, false, false)
    assert.equal(master.value, 0, 'Muting leaves thunder inaudible')
    audio.doors(false, 'outside')
    assert.equal(buffers.length, 2, 'Muted doors add no audio sources')
    audio.update(0, 0, 0, 'outside', true)
    await audio.toggle()
    assert.equal(announcementGain.value, outsideAnnouncement, 'Enable sound with the latest listening position')
    assert(reflection.value > 0)
    audio.dispose()
    const pending = new TrainAudio()
    const activation = pending.setEnabled(true)
    await pending.setEnabled(false)
    assert.equal(await activation, false, 'Muting during browser activation keeps sound off')
    pending.dispose()

    const captions = [], requests = []
    globalThis.document = { baseURI: 'https://localhost/game/', getElementById: () => null }
    globalThis.fetch = async (url, { signal }) => {
      requests.push({ url: url.pathname, signal })
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(0) }
    }
    const pa = new TrainAudio()
    await pa.setEnabled(true)
    const enqueue = (kind, options = {}) => pa.announce({
      id: kind + '-salak', kind, caption: duration => captions.push([kind, duration]), ...options,
    })
    const flush = () => new Promise(resolve => setImmediate(resolve))
    enqueue('next')
    await flush()
    const next = buffers.at(-1)
    enqueue('approach')
    enqueue('arrival')
    assert.equal(requests.length, 1)
    assert(!next.stopped, 'Normal speed lets the bilingual clip finish')
    next.onended()
    await flush()
    assert.deepEqual(captions, [['next', 7520], ['arrival', 7520]])
    assert.equal(requests.at(-1).url, '/game/pa/arrival-salak.mp3')
    buffers.at(-1).onended()

    enqueue('approach')
    await flush()
    const approach = buffers.at(-1)
    enqueue('arrival', { accelerated: true })
    await flush()
    assert(approach.stopped, 'Accelerated travel cuts short approach audio for a stop')
    approach.onended()
    let stillRelevant = true
    enqueue('next', { relevant: () => stillRelevant })
    stillRelevant = false
    buffers.at(-1).onended()
    assert.equal(requests.length, 4, 'Expired announcements are skipped before fetching')

    enqueue('welcome')
    const welcome = requests.at(-1)
    enqueue('replay', { kind: 'arrival', replay: true })
    await flush()
    assert(welcome.signal.aborted, 'Manual replay supersedes a loading clip')
    const replay = buffers.at(-1)
    enqueue('terminal', { accelerated: true })
    assert(!replay.stopped, 'Accelerated cues respect manual replay')
    await pa.setEnabled(false)
    replay.onended()
    assert(replay.stopped)
    assert.equal(requests.length, 6, 'Muting clears pending audio')
    enqueue('terminal')
    assert.deepEqual(captions.at(-1), ['terminal', undefined], 'Muted gameplay still gets captions')
    pa.dispose()

    const platform = new TrainAudio()
    await platform.setEnabled(true)
    platform.announce({ id: 'approach-terminal1', kind: 'approach', caption() {} })
    await flush()
    const onboard = buffers.at(-1)
    platform.setPlatformSpeaker({ distance: 70, pan: -.5 })
    let duration
    await platform.announcePlatform('platform-transit-airport', value => { duration = value })
    assert.equal(duration, 7000, 'Station captions follow the decoded recording length')
    assert(!onboard.stopped, 'Platform audio uses a separate playback bus')
    const speaker = gainLevels.at(-1)
    const voice = buffers.at(-1)
    const distantLevel = speaker.value
    platform.setPlatformSpeaker({ distance: 20, pan: .65 })
    assert(speaker.value > distantLevel)
    assert.equal(panners.at(-1).pan.value, .65)
    platform.setPlatformSpeaker()
    assert.equal(speaker.value, 0, 'The exterior PA is silent in the coach')
    await platform.setEnabled(false)
    assert(voice.stopped && onboard.stopped)
    platform.dispose()
  } finally {
    if (nativeAudio === undefined) delete globalThis.AudioContext
    else globalThis.AudioContext = nativeAudio
    if (nativeDocument === undefined) delete globalThis.document
    else globalThis.document = nativeDocument
    globalThis.fetch = nativeFetch
  }
  console.log('Traction layers, tunnel and PA acoustics, brake intensity, horn, doors and mute behavior passed.')
  const { qualityPresets, parseQuality, renderRatio } = await vite.ssrLoadModule('/src/rendering/quality.ts')
  assert.equal(parseQuality(null), 'high')
  assert.equal(parseQuality('constructor'), 'high')
  assert.deepEqual(Object.keys(qualityPresets).map(level => parseQuality(level)), ['low', 'medium', 'high', 'ultra'])
  assert.deepEqual(Object.keys(qualityPresets).map(level => renderRatio(level, 1)), [.65, .85, 1, 1.15])
  assert.deepEqual(Object.keys(qualityPresets).map(level => renderRatio(level, 3)), [1, 1.25, 1.6, 2])
  AnnouncementCues = announcements.AnnouncementCues
  routes = railway.routes
  serviceRoutes = railway.serviceRoutes
  const motionModule = await vite.ssrLoadModule('/src/physics/motion.ts')
  ;({ integrateMotion, serviceStoppingDistance } = motionModule)
  const { adhesionStatus } = motionModule
  const dryTest = { speed: 12, acceleration: .25, throttle: 1, brake: 0, emergency: false, intervention: false, grade: 0, limitByAdhesion: true }
  const wetTest = { ...dryTest, grip: .8 }
  const vehicle = rollingStock.erlVehicle
  assert.deepEqual(integrateMotion(vehicle, wetTest, 2), integrateMotion(vehicle, dryTest, 2), 'Low power remains within wet adhesion')
  assert.equal(adhesionStatus(vehicle, wetTest, 1 / 120), 'normal')
  const fullPower = { ...wetTest, throttle: 4 }
  assert.equal(adhesionStatus(vehicle, fullPower, 1 / 120), 'tractionLimited')
  assert(integrateMotion(vehicle, fullPower, 2).nextSpeed < integrateMotion(vehicle, { ...fullPower, grip: 1 }, 2).nextSpeed)
  const mildBrake = { ...wetTest, throttle: 0, brake: 2, acceleration: -.25 }
  assert.deepEqual(integrateMotion(vehicle, mildBrake, 2), integrateMotion(vehicle, { ...mildBrake, grip: 1 }, 2))
  const fullBrake = { ...mildBrake, brake: 5 }
  assert.equal(adhesionStatus(vehicle, fullBrake, 1 / 120), 'brakeLimited')
  assert.equal(adhesionStatus(vehicle, { ...fullBrake, speed: 0 }, 1 / 120), 'normal', 'A stopped train is not sliding')
  assert.deepEqual(integrateMotion(vehicle, fullBrake, 2), integrateMotion(vehicle, { ...fullBrake, limitByAdhesion: false }, 2),
    'Preserve the wet maximum brake force used by stopping forecasts')
  assert.equal(adhesionStatus(vehicle, { ...fullPower, speed: vehicle.maximumSpeedKmh / 3.6 }, 1 / 120), 'normal',
    'At the governed speed a high notch alone cannot trigger an adhesion warning')
  assert.equal(rollingStock.erlVehicle.maximumSpeedKmh, 140)
  let sampleMotion = { speed: 130 / 3.6, acceleration: 0, throttle: 4, brake: 0, emergency: false, intervention: false, grade: -.025 }
  for (let tick = 0; tick < 2400; tick++) {
    const motion = integrateMotion(rollingStock.erlVehicle, sampleMotion, 1 / 120)
    assert(Math.abs(motion.acceleration - sampleMotion.acceleration) <= rollingStock.erlVehicle.comfortJerk / 120 + 1e-12)
    sampleMotion = { ...sampleMotion, speed: motion.nextSpeed, acceleration: motion.acceleration }
    assert(sampleMotion.speed * 3.6 <= 140 + 1e-5, 'The governor respects 140 km/h on a descent')
  }
  assert(Math.abs(sampleMotion.speed * 3.6 - 140) <= 1e-5)
  const { FrameBenchmark } = await vite.ssrLoadModule('/src/rendering/frame-benchmark.ts')
  const benchmark = new FrameBenchmark()
  benchmark.record(0, 0, 'low')
  benchmark.record(3000, 30, 'medium')
  assert.equal(benchmark.record(5990, 60, 'medium'), undefined)
  for (let frame = 0; frame < 1990; frame++) {
    assert.equal(benchmark.record(6000 + frame * 10, 60 + frame * .3, 'medium'), undefined)
  }
  const performance = benchmark.record(26000, 660, 'medium')
  assert.equal(performance.distanceMetres, 600)
  assert.equal(performance.p99Ms, 10)
  assert.equal(performance.worstMs, 110)
  assert.equal(performance.framesOver50Ms, 1)
  const { JourneyBenchmark } = await vite.ssrLoadModule('/src/rendering/journey-benchmark.ts')
  const journey = new JourneyBenchmark(60)
  const chunk = { startMetres: 1092, terrainMs: 3.14159, trackMs: 2, sceneryMs: 1.5, mappedMs: 10, structuresMs: 3 }
  const work = { chunksBuilt: 1, streamingMs: 20.001, sceneMs: 1.1, submitMs: 3.2, drawCalls: 82, triangles: 13600, chunkWork: [chunk] }
  journey.record(0, 60, work)
  journey.record(16, 62, work)
  work.streamingMs = 999
  journey.record(52, 64)
  journey.pause()
  journey.pause()
  journey.record(5000, 80)
  journey.record(5060, 88, { ...work, streamingMs: 2, drawCalls: 89 })
  journey.sampleResources({ chunks: 4, geometries: 90, textures: 7, heapMiB: null })
  const platformResources = { chunks: 5, geometries: 130, textures: 10, heapMiB: 55 }
  const platformSample = { station: 'Platform stop', positionMetres: 88, simulatedSeconds: 50, stoppingErrorMetres: -1.25 }
  journey.recordSpeed(139.85 / 3.6)
  journey.recordPassingTrains(0)
  journey.recordPassingTrains(1)
  journey.recordPassingTrains(2)
  journey.recordSpeed(100 / 3.6)
  journey.recordAnnouncement('approach-terminal1', 42.123)
  journey.recordAnnouncement('arrival-terminal1', 50)
  journey.sampleResources(platformResources, platformSample)
  journey.sampleResources({ chunks: 4, geometries: 94, textures: 8, heapMiB: 41 })
  journey.recordSpeed(60 / 3.6)
  const secondStop = { station: 'Terminal stop', positionMetres: 148, simulatedSeconds: 64, stoppingErrorMetres: 2.5 }
  journey.sampleResources(platformResources, secondStop)
  const journeyReport = journey.report(148)
  assert.deepEqual(journeyReport.passingTrainMix, { samples: 2, peakVoices: 2 })
  assert.deepEqual(journeyReport.chunkSamples, [
    { ...chunk, terrainMs: 3.14, positionMetres: 60, intervalMs: 16 },
    { ...chunk, terrainMs: 3.14, positionMetres: 62, intervalMs: 36 },
  ])
  const interchangeJourney = new JourneyBenchmark(0)
  interchangeJourney.record(0, 100, { ...work, interchangeBuildMs: 4.111 })
  interchangeJourney.record(12, 105, { ...work, interchangePreloadMs: 7.345 })
  interchangeJourney.record(26, 109, { ...work, interchangeActivated: true, interchangeDrawMs: .778 })
  interchangeJourney.record(37, 112, work)
  interchangeJourney.record(48, 114, work)
  assert.deepEqual(interchangeJourney.report(114).interchangeSamples, [
    { positionMetres: 100, intervalMs: 12, buildMs: 4.11, preloadMs: 0, activated: false, drawMs: 0 },
    { positionMetres: 105, intervalMs: 14, buildMs: 0, preloadMs: 7.34, activated: false, drawMs: 0 },
    { positionMetres: 109, intervalMs: 11, buildMs: 0, preloadMs: 0, activated: true, drawMs: .78 },
  ])
  assert.deepEqual(journeyReport.announcementCues, [
    { id: 'approach-terminal1', simulatedSeconds: 42.12 },
    { id: 'arrival-terminal1', simulatedSeconds: 50 },
  ])
  assert.deepEqual(journeyReport.stationSamples, [
    { ...platformSample, legPeakKmh: 139.85, resources: platformResources },
    { ...secondStop, legPeakKmh: 60, resources: platformResources },
  ])
  assert.equal(journeyReport.distanceMetres, 88)
  assert.equal(journeyReport.activeSeconds, .11)
  assert.equal(journeyReport.animationFrames, 3)
  assert.equal(journeyReport.renderedFrames, 2)
  assert.equal(journeyReport.p95Ms, 60)
  assert.equal(journeyReport.framesOver33Ms, 2)
  assert.equal(journeyReport.framesOver50Ms, 1)
  assert.equal(journeyReport.interruptions, 1)
  assert.equal(journeyReport.peakDrawCalls, 89)
  assert.equal(journeyReport.peakTriangles, 13600)
  assert.deepEqual(journeyReport.longestFrames, [
    { intervalMs: 60, positionMetres: 80, render: null },
    { intervalMs: 36, positionMetres: 62, render: { ...work, streamingMs: 20, chunkWork: [{ ...chunk, terrainMs: 3.14 }] } },
  ])
  const busyJourney = new JourneyBenchmark(0)
  let time = 0
  for (let i = 0; i < 30; i++) {
    busyJourney.record(time, i)
    time += 40 + i
  }
  const longestFrames = busyJourney.report(30).longestFrames
  assert.equal(longestFrames.length, 12)
  assert.deepEqual(longestFrames[0], { intervalMs: 68, positionMetres: 28, render: null })
  assert.deepEqual(journeyReport.resources.sampledPeak, { chunks: 5, geometries: 130, textures: 10, heapMiB: 55 })
  for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
    assert.equal(route.designSpeed, 145)
    assert(route.speedZones.every(zone => zone.limit <= 145))
    for (const [index, stop] of route.calls.slice(1).entries()) {
      const departure = route.stations[route.calls[index]].position
      const arrival = route.stations[stop].position
      assert.equal(route.speedLimit((departure + arrival) / 2), 145)
    }
  }
  console.log('All station-to-station cruise limits and downhill vehicle speed governor passed.')
  const { passengerDisplayFor } = await vite.ssrLoadModule('/src/gameplay/passenger-display.ts')
  const airportExpress = serviceRoutes.express.airport
  assert.deepEqual(passengerDisplayFor(airportExpress, { phase: 'ready', stationIndex: 4 }), { status: 'destination', station: 'KLIA T2' })
  assert.deepEqual(passengerDisplayFor(airportExpress, { phase: 'running', stationIndex: 4 }), { status: 'next', station: 'KLIA T1' })
  assert.deepEqual(passengerDisplayFor(airportExpress, { phase: 'dwelling', stationIndex: 4 }), { status: 'arrived', station: 'KLIA T1' })
  assert.deepEqual(passengerDisplayFor(airportExpress, { phase: 'complete', stationIndex: 5 }), { status: 'terminus', station: 'KLIA T2' })
  assert.deepEqual(passengerDisplayFor(airportExpress, { phase: 'overrun', stationIndex: 5 }), { status: 'interrupted', station: '' })
  const cityTransit = serviceRoutes.transit.city
  assert.deepEqual(passengerDisplayFor(cityTransit, { phase: 'approach', stationIndex: 3 }), { status: 'next', station: 'Putrajaya & Cyberjaya' })
  const { GeographicMap, NetworkMap } = await vite.ssrLoadModule('/src/ui/geographic-map.tsx')
  function assertSquareCentred(markup) {
    const [, width, height] = markup.match(/viewBox="0 0 (\d+) (\d+)"/)
    assert.equal(width, height, 'The map drawing area is square')
    const points = Array.from(markup.matchAll(/<polyline points="([^"]+)"/g), match => match[1].split(' '))
      .flat().map(pair => pair.split(',').map(Number))
    for (const axis of [0, 1]) {
      const range = points.map(point => point[axis])
      assert(Math.abs(Math.min(...range) + Math.max(...range) - Number(width)) <= .02, 'Track bounds must be centred')
    }
  }
  for (const [route, count] of [[routes.airport, 6], [serviceRoutes.express.airport, 3], [southbound, 36]]) {
    const map = renderToStaticMarkup(createElement(GeographicMap, { route, locale: 'en' }))
    assertSquareCentred(map)
    assert.equal((map.match(/<polyline\b/g) ?? []).length, 1)
    assert.equal((map.match(/class="map-stop/g) ?? []).length, count)
    assert(!map.includes('class="map-train"'), 'A static map must not show a moving train')
  }
  for (const route of [routes.airport, routes.city, serviceRoutes.express.airport, serviceRoutes.express.city, southbound, northbound]) {
    const mini = position => renderToStaticMarkup(createElement(GeographicMap, { route, position, locale: 'en', compact: true, activeStop: route.calls[1] }))
    const markerY = markup => Number(markup.match(/cy="([\d.]+)"[^>]*data-testid="map-train"/)[1])
    assert.equal(Math.sign(markerY(mini(route.length)) - markerY(mini(0))),
      Math.sign(route.point(route.length).z - route.point(0).z), route.id + ' mini-map must keep north up')
    assert.equal(markerY(mini(route.length + 50)), markerY(mini(route.length)))
    const map = mini(route.stations[1].position)
    assertSquareCentred(map)
    assert.equal((map.match(/class="map-stop/g) ?? []).length, route.calls.length)
    for (const [i, stop] of route.stations.entries()) {
      if (!route.calls.includes(i)) assert(!map.includes(stop.name))
    }
    assert.equal((map.match(/active-stop/g) ?? []).length, 1)
  }
  const { RouteDialog } = await vite.ssrLoadModule('/src/ui/route-dialog.tsx')
  const mapRun = new TrainSimulation(airportExpress, 0, driveVehicle(airportExpress), false)
  const renderProgress = (phase, stationIndex, locale) => renderToStaticMarkup(createElement(RouteDialog, {
    routeRef: { current: null }, open: false, onClose() {}, route: airportExpress,
    state: { ...mapRun.state, phase, stationIndex }, locale, startIndex: 0, canReplay: false, async replay() {},
  }))
  const boardingMap = renderProgress('dwelling', airportExpress.calls[1], 'ms')
  assert(boardingMap.includes('class="map-stop active-stop"><title>KLIA T1</title>'))
  assert(boardingMap.includes('<strong>KLIA T1</strong><span class="stop-status">Stesen semasa</span>'))
  const arrivedMap = renderProgress('complete', airportExpress.calls.at(-1), 'en')
  assert(arrivedMap.includes('<strong>KLIA T2</strong><span class="stop-status">Service complete</span>'))
  assert.doesNotMatch(renderProgress('overrun', airportExpress.calls[1], 'en'), /active-stop|aria-current="step"/)
  const combined = renderToStaticMarkup(createElement(NetworkMap, { route: northbound, position: 0, locale: 'en' }))
  assertSquareCentred(combined)
  assert.equal((combined.match(/<polyline\b/g) ?? []).length, 3)
  for (const id of ['transit', 'express', 'mrt-putrajaya']) assert(combined.includes('class="map-trace" data-map-service="' + id + '"'))
  assert.equal((combined.match(/class="map-stop/g) ?? []).length, 45)
  assert.match(combined, /class="map-connection"[^>]*><title>Putrajaya interchange/)
  assert.match(combined, /class="map-train"/)
  console.log('North-up HUD maps, service stops and the combined network passed for ERL and MRT.')
  stopTolerance = stops.stopTolerance
  erlVehicle = rollingStock.erlVehicle
  defineRoute = routeModel.defineRoute
  drivePassengerTrain = passenger.drivePassengerTrain
  const { putrajayaVehicle } = await vite.ssrLoadModule('/src/trains/putrajaya-stock.ts')
  for (const mrtRoute of [southbound, northbound]) {
    const train = new TrainSimulation(mrtRoute, 0, putrajayaVehicle, false, null,
      putrajayaOpposingSchedule(mrtRoute, { second: 7 * 3600, weekday: 1 }))
    assert.deepEqual(train.state.traffic.blocked, [])
    assert.equal(train.state.traffic.siding, null)
    let peak = 0
    for (let frame = 0; frame < 12_000 && train.state.phase !== 'complete'; frame++) {
      train.advance(.12, drivePassengerTrain, 8)
      const state = train.state
      if (state.phase === 'complete') assert(state.scores.every(score=>score.error<.1),'MRT passenger door alignment')
      assert.notEqual(state.phase, 'overrun', mrtRoute.direction + ' automatic run missed a station')
      peak = Math.max(peak, state.speed * 3.6)
    }
    assert.equal(train.state.phase, 'complete')
    assert.equal(train.state.scores.length, 35)
    assert(peak >= 99 && peak <= 100.01, mrtRoute.direction + ' vehicle governor')
  }
  const { TrainPlacement } = await vite.ssrLoadModule('/src/rendering/train-placement.ts')
  const { exposedWalkway } = await vite.ssrLoadModule('/src/rendering/footprint-clearance.ts')
  const portal = [10, 1, 'station', 'Test terminal', 14, 0, 0, 0, [-5, -4, 5, -4, 5, 4, -5, 4], []]
  assert.deepEqual(exposedWalkway([-10, 2, 0], [10, 2, 0], [portal], () => [0, 14]), [[0, .25], [.75, 1]])
  assert.deepEqual(exposedWalkway([-10, 15, 0], [10, 15, 0], [portal], () => [0, 14]), [[0, 1]])
  assert.deepEqual(exposedWalkway([-10, 2, 5], [10, 2, 5], [portal], () => [0, 14], 2), [[0, .25], [.75, 1]])
  const placement = new TrainPlacement()
  for (const direction of [1, -1]) {
    const model = new trainModel.EmuModel('transit', false)
    const sample = s => new Vector3(s * .6, 3 * Math.sin(s / 28), s * .8)
    placement.place(model, 120, direction, sample)
    const halfWheelbase = model.layout.bogieSpacing / 2
    for (const [index, car] of model.cars.entries()) {
      const nominal = 120 - direction * (model.layout.carLength / 2 + index * model.layout.carPitch)
      const head = sample(nominal + direction * halfWheelbase)
      const rear = sample(nominal - direction * halfWheelbase)
      assert(car.position.distanceTo(head.clone().lerp(rear, .5)) < 1e-8)
      assert(new Vector3(0, 0, -1).applyQuaternion(car.quaternion).dot(head.sub(rear).normalize()) > .999999)
    }
    assert.equal(model.connections.length, model.cars.length - 1)
    for (const [index, connection] of model.connections.entries()) {
      const a = new Vector3(0, 1.49, model.layout.carLength / 2).applyMatrix4(model.cars[index].matrix)
      const b = new Vector3(0, 1.49, -model.layout.carLength / 2).applyMatrix4(model.cars[index + 1].matrix)
      assert(connection.position.distanceTo(a.clone().lerp(b, .5)) < 1e-8)
      assert(Math.abs(connection.scale.z - a.distanceTo(b) - .09) < 1e-8)
    }
  }
  console.log('Elevated walkway clearance and bidirectional grade/connector placement passed.')
  PhotoCamera = camera.PhotoCamera
  ;({ RailTraffic, sidingOffsetAt } = traffic)
  trainLength = consist.consistLength(erlVehicle.consist)
  EmuModel = trainModel.EmuModel
  ;({ timetableCalls, formatServiceClock } = schedule)
  ;({ legacyDiagramsFor, publishedDiagrams, findDiagram } = await vite.ssrLoadModule('/src/gameplay/erl-timetable.ts'))
  ;({ erlOpposingSchedule, erlFreeOpposingSchedule } = await vite.ssrLoadModule('/src/gameplay/erl-traffic.ts'))
  ;({ assessRun } = await vite.ssrLoadModule('/src/gameplay/run-assessment.ts'))
  ;({ erlTractionReference } = await vite.ssrLoadModule('/src/gameplay/erl-catalog.ts'))
  const { RunBreakdownRows } = await vite.ssrLoadModule('/src/ui/run-breakdown.tsx')
  const sample = assessRun([{ stationIndex: 1, total: 72, error: 3, precision: 45, compliance: 15, comfort: 12 }], 88, 40, 40)
  assert.deepEqual(sample, { total: 76, breakdown: { precision: 75, safety: 60, comfort: 80, efficiency: 85 } })
  assert.equal(assessRun([], null, 0), null)
  for (const locale of ['en', 'zh-CN', 'zh-TW', 'ms']) {
    const rows = renderToStaticMarkup(createElement(RunBreakdownRows, { breakdown: sample.breakdown, locale }))
    assert.equal((rows.match(/<dt>/g) ?? []).length, 4)
    assert(rows.includes('85 / 100'))
  }
  ;({ readRuns, storeRun } = records)
  ;({ loadRun, saveRun } = saves)
  {
    const route = routes.airport
    const erlTraffic = { second: 8 * 3600, weekday: 1 }
    const opposing = erlFreeOpposingSchedule(route, erlTraffic)
    assert(opposing(0).length >= 1)
    const sim = new TrainSimulation(route, 0, erlVehicle, false, null, opposing)
    let data
    const storage = { setItem: (_key, value) => { data = value }, getItem: () => data }
    saveRun(storage, { id: 'erl-free', service: route.serviceId, direction: route.direction, startIndex: 0,
      diagramId: null, erlTraffic }, sim, new AnnouncementCues(route.stations, 0, route.serviceId), null)
    const loaded = loadRun(storage)
    assert.equal(loaded.status, 'ready')
    assert.deepEqual(loaded.run.sim.state.traffic, sim.state.traffic)
  }
  for (const route of [southbound, northbound]) {
    const startIndex = 10
    const mrtTraffic = { second: 7 * 3600, weekday: 1 }
    const sim = new TrainSimulation(route, startIndex, putrajayaVehicle, false, null, putrajayaOpposingSchedule(route, mrtTraffic))
    const cues = new AnnouncementCues(route.stations, startIndex, route.serviceId)
    let lastCue
    for (let i = 0; i < 500 && !lastCue; i++) {
      sim.advance(.12, drivePassengerTrain)
      lastCue = cues.cue(sim.state)
    }
    assert(lastCue?.en.includes(route.stations.at(-1).name))
    let payload
    const storage = { setItem: (_key, value) => { payload = value }, getItem: () => payload }
    saveRun(storage, { id: 'mrt-checkpoint', service: route.serviceId, direction: route.direction,
      startIndex, diagramId: null, mrtTraffic }, sim, cues, lastCue.id)
    const loaded = loadRun(storage)
    assert.equal(loaded.status, 'ready')
    assert.equal(loaded.run.sim.route, route)
    assert.deepEqual(loaded.run.announcement, lastCue)
    assert.deepEqual(loaded.run.sim.checkpoint(), sim.checkpoint())
    assert.deepEqual(loaded.run.sim.state.traffic, sim.state.traffic)
    const previous = JSON.parse(payload)
    delete previous.simulation.scheduledOpposing
    assert.equal(loadRun({ getItem: () => JSON.stringify(previous) }).run.sim.state.traffic, null)
  }
  ;({ DrivingLesson, tutorialRoute, tutorialOrigin, lessonSteps, approachCue } = tutorial)
  ;({ continueWeather, defaultEnvironment, environmentAt, weatherRailGrip } = environment)
  ;({ tunnelSpans } = await vite.ssrLoadModule('/src/routes/rail-cover.ts'))
  ;({ supervisedSpeed } = await vite.ssrLoadModule('/src/signalling/protection.ts'))
  ;({ EnvironmentClock } = await vite.ssrLoadModule('/src/environment/clock.ts'))
  ;({ Atmosphere, dryWiperAngle, setWetSurface, tagWetSurface, tagTrackWetSurface } = atmosphere)
} finally {
  await vite.close()
}
const step = 1 / 30
let resumptions = 0
const memorySlot = () => ({ encoded: null, getItem() { return this.encoded }, setItem(_key, value) { this.encoded = value } })

const setControl = (sim, desiredPower, desiredBrake) => {
  let state = sim.state
  if (state.emergency) return
  while (state.throttle > desiredPower) { sim.apply('powerDown'); state = sim.state }
  while (state.brake > desiredBrake) { sim.apply('brakeDown'); state = sim.state }
  while (state.throttle < desiredPower) {
    const before = state.throttle
    sim.apply('powerUp')
    state = sim.state
    if (state.throttle === before) break
  }
  while (state.brake < desiredBrake) { sim.apply('brakeUp'); state = sim.state }
}
function driveToMarker(sim, state) {
  const { position, speed, remaining, limit, nextLimit, limitDistance } = state
  const route = sim.route
  const targetSpeed = Math.min(limit, state.permitted)
  const decel = 1.035 + (2850 + 105 * speed + 9 * speed * speed) / 186000 +
    9.81 * (route.elevation(position + 0.5) - route.elevation(position - 0.5))
  const reaction = Math.max(0, (state.acceleration + decel) / (2 * sim.vehicle.comfortJerk))
  const stoppingDistance = speed ** 2 / (2 * decel) + speed * reaction
  const slowForLimit = nextLimit !== null && speed * 3.6 > nextLimit - 1 &&
    (speed ** 2 - ((nextLimit - 2) / 3.6) ** 2) / 1.5 >= limitDistance - 12
  if (remaining < stoppingDistance + 3 && speed > 0) setControl(sim, 0, 5)
  else if (remaining < 80 && state.brake === 5 && speed > 0) {}
  else if (slowForLimit || speed * 3.6 >= targetSpeed) setControl(sim, 0, 3)
  else if (speed * 3.6 < targetSpeed - 3 && (remaining > 78 || speed < 0.75 || state.throttle > 0)) setControl(sim, 4, 0)
  else setControl(sim, 0, 0)
}
function run(direction, startIndex = 0, service = 'transit', scheduled = false) {
  const route = serviceRoutes[service][direction]
  const diagram = scheduled === true ? legacyDiagramsFor(service, direction)[0] : scheduled || null
  const opposing = diagram && scheduled !== true ? erlOpposingSchedule(route, diagram) : undefined
  let sim = new TrainSimulation(route, startIndex, erlVehicle, true, diagram, opposing)
  let cues = new AnnouncementCues(route.stations, startIndex, service)
  let lastCue = null
  const checkpoints = new Set()
  const identity = { id: 'test-run', service, direction, startIndex, diagramId: diagram?.id ?? null }
  const storage = memorySlot()
  const calls = route.calls.slice(route.calls.indexOf(startIndex) + 1)
  const variant = service === 'express' ? 'express-' : ''
  const bypassed = new Set()
  const ids = []
  let dwellChecks = 0
  assert.equal(sim.state.phase, 'ready')
  assert.equal(sim.state.position, route.stations[startIndex].position)
  assert.equal(sim.apply('doors'), 'doorsLocked')
  if (scheduled) {
    assert.equal(sim.apply('powerUp'), 'waitSchedule')
    assert.equal(sim.state.timetable.waitRemaining, 30)
    assert.equal(sim.state.throttle, 0)
  }
  for (let iteration = 0; iteration < 180000; iteration++) {
    const state = sim.state
    const cue = cues.cue(state)
    if (cue) {
      ids.push(cue.id)
      lastCue = cue
      assert(cue.ms && cue.en)
      assert(statSync(new URL('../public/pa/' + cue.id + '.mp3', import.meta.url)).size > 10000)
    }
    const checkpointMoment = state.phase === 'ready' ? 'ready' : state.traffic?.turnout === 'diverging' ? 'turnout'
      : state.phase === 'dwelling' ? 'dwell' : state.phase === 'running' && state.speed > 5 ? 'moving' : null
    if (checkpointMoment && !checkpoints.has(checkpointMoment)) {
      const expected = sim.checkpoint()
      const expectedCues = cues.checkpoint()
      saveRun(storage, identity, sim, cues, lastCue?.id ?? null)
      const result = loadRun(storage)
      assert.equal(result.status, 'ready')
      const { identity: loadedIdentity, sim: loaded, cues: loadedCues, announcement } = result.run
      assert.deepEqual(loadedIdentity, identity)
      assert.deepEqual(loaded.checkpoint(), expected)
      assert.deepEqual(loaded.state, state)
      assert.deepEqual(loadedCues.checkpoint(), expectedCues)
      assert.deepEqual(announcement, lastCue)
      sim = loaded
      cues = loadedCues
      checkpoints.add(checkpointMoment)
      resumptions++
    }
    const { position } = state
    for (const [index, station] of route.stations.entries()) {
      if (!route.calls.includes(index) && Math.abs(station.position - position) < 5 && !bypassed.has(index)) {
        assert.notEqual(state.stationIndex, index)
        assert.equal(sim.apply('doors'), 'doorsLocked')
        bypassed.add(index)
      }
    }
    if (state.phase === 'complete') break
    assert.notEqual(state.phase, 'overrun', 'Missed ' + route.stations[state.stationIndex].id)
    if (state.protection === 'intervening') sim.apply('acknowledge')
    if (state.phase === 'berth') {
      assert(Math.abs(state.remaining) <= stopTolerance)
      setControl(sim, 0, Math.max(state.brake, 1))
      assert.equal(sim.apply('doors'), undefined)
      assert.equal(sim.state.doors, true)
      if (sim.state.phase !== 'complete') {
        assert.equal(sim.apply('doors'), 'waitDwell')
        assert.equal(sim.apply('powerUp'), 'doorsLocked')
        dwellChecks++
      }
    } else if (state.phase === 'dwelling') {
      if (state.dwellRemaining === 0) sim.apply('doors')
    } else if ((state.timetable?.waitRemaining ?? 0) > 0) {
      assert.equal(sim.apply('powerUp'), 'waitSchedule')
      assert.equal(state.speed, 0)
    } else driveToMarker(sim, state)
    sim.advance(step)
  }
  const s = sim.state
  assert.equal(s.phase, 'complete', direction + ' incomplete at ' + JSON.stringify(s))
  assert.deepEqual(s.scores.map(score => score.stationIndex), calls)
  if (service === 'express' && startIndex === 0) assert.equal(bypassed.size, 3)
  assert.equal(dwellChecks, s.scores.length - 1)
  assert(s.scores.every(score => score.error <= stopTolerance))
  for (const station of calls.map(index => route.stations[index])) {
    assert.equal(ids.filter(id => id === 'next-' + station.id).length, 1)
    assert.equal(ids.filter(id => id === 'approach-' + station.id).length, 1)
  }
  assert.equal(ids[0], variant + 'welcome-' + route.stations.at(-1).id)
  assert.equal(ids.at(-1), variant + 'terminal-' + route.stations.at(-1).id)
  assert.equal(ids.length, 1 + s.scores.length * 3)
  if (diagram) {
    const calls = timetableCalls(route, diagram)
    assert.deepEqual(s.timetable.timings.map(({ stationIndex, kind, planned }) => ({ stationIndex, kind, planned })), calls)
    assert(s.timetable.timings.filter(call => call.kind === 'departure').every(call => call.actual >= call.planned))
    assert(s.timetable.punctuality > 0 && s.timetable.punctuality <= 100)
  }
  assert(s.energyKWh > 0 && Number.isFinite(s.energyKWh))
  console.log(service, direction, { scheduled: diagram?.id ?? false, startIndex, minutes: +(s.elapsed / 60).toFixed(2), km: +(route.length / 1000).toFixed(2),
    dwellChecks, scores: s.scores.map(score => score.total), errors: s.scores.map(score => +score.error.toFixed(2)), announcements: ids.length })
}
run('airport')
run('city')
run('airport', 4)
run('airport', 0, 'express')
run('city', 0, 'express')
for (const service of ['transit', 'express']) for (const direction of ['airport', 'city']) run(direction, 0, service, true)
{
  const ids = new Set()
  for (const [service, day, counts] of [
    ['transit', 'weekday', [51, 53]], ['transit', 'weekend', [41, 42]], ['express', 'weekday', [54, 54]],
  ]) {
    for (const [index, direction] of ['airport', 'city'].entries()) {
      const route = serviceRoutes[service][direction]
      const diagrams = publishedDiagrams(service, direction, day)
      assert.equal(diagrams.length, counts[index], 'Match the regular passenger service PDF')
      let previous = -1
      for (const diagram of diagrams) {
        const calls = timetableCalls(route, diagram)
        const start = calls[0].planned < 3 * 3600 ? calls[0].planned + 86400 : calls[0].planned
        assert(start > previous, 'Keep departure order across midnight')
        previous = start
        assert(calls.slice(1).every((call, i) => call.planned > calls[i].planned))
        assert(calls.at(-1).planned - calls[0].planned <= 41 * 60)
        assert.equal(findDiagram(service, direction, diagram.id), diagram)
        assert(!ids.has(diagram.id))
        ids.add(diagram.id)
      }
    }
  }
  const short = publishedDiagrams('transit', 'airport', 'weekend')[0]
  assert.deepEqual(short.times, ['05:00', '05:07', '05:10'])
  assert.throws(() => new TrainSimulation(routes.airport, 0, erlVehicle, true, short), RangeError)
  run('airport', short.startIndex, 'transit', short)
  const night = findDiagram('transit', 'city', 'weekend-city-2355')
  assert.equal(timetableCalls(routes.city, night).at(-1).planned, 86400 + 35 * 60)
  run('city', 0, 'transit', night)
  const regular = findDiagram('express', 'city', 'express-city-1715')
  assert.deepEqual(regular.times, ['17:15', '17:20', '17:48'])
  assert.throws(() => timetableCalls(routes.city, { ...night, startIndex: 99 }), RangeError)
  for (const [route, diagram] of [[routes.airport, short], [routes.city, night], [serviceRoutes.express.city, regular]]) {
    const schedule = erlOpposingSchedule(route, diagram)
    const IDs = new Set(), stops = new Set()
    let peak = 0
    for (let clock = 3 * 3600; clock < 86400 + 3 * 3600; clock += 5) {
      const trains = [...schedule(clock)].sort((a, b) => a.front - b.front)
      peak = Math.max(peak, trains.length)
      for (const [index, train] of trains.entries()) {
        IDs.add(train.id)
        assert(train.front >= -.0001 && train.front <= route.length + .0001)
        assert(train.speed >= 0 && train.speed * 3.6 <= 140.0001)
        if (index) assert(train.front - trains[index - 1].front >= 185)
        if (train.speed === 0) {
          const station = route.stations.find(station => Math.abs(station.position - train.front) < .001)
          assert(station)
          stops.add(train.service + '-' + station.id)
        }
      }
    }
    assert(IDs.size > 90 && peak > 1)
    assert(stops.has('transit-putrajaya') && !stops.has('express-putrajaya'))
    const weekday = diagram.id.startsWith('weekend-') ? 6 : 1
    const lateService = erlFreeOpposingSchedule(route, { second: 0, weekday })
    assert.deepEqual(schedule(86460), lateService(86460),
      'Scheduled traffic after midnight follows the selected diagram operating day')
    assert.deepEqual(schedule(3 * 3600 + 900), [])
    console.log('Opposite-track dispatch', diagram.id, { workings: IDs.size, peak })
  }
}
const missed = new TrainSimulation(routes.airport, 4, erlVehicle)
for (let i = 0; i < 14000 && missed.state.phase !== 'overrun'; i++) {
  const state = missed.state
  if (state.protection === 'intervening') missed.apply('acknowledge')
  if (state.speed * 3.6 >= Math.min(77, state.permitted) - 2) setControl(missed, 0, 3)
  else if (state.speed * 3.6 <= Math.min(77, state.permitted) - 5) setControl(missed, 4, 0)
  missed.advance(step)
}
assert.equal(missed.state.phase, 'overrun')
assert.equal(missed.state.scores.length, 0)
assert.equal(missed.state.speed, 0)
assert.equal(missed.apply('doors'), undefined)
assert.equal(missed.state.doors, false)
console.log('Missed stop and forced emergency stop passed.')

const midnight = timetableCalls(serviceRoutes.express.airport, {
  id: 'fixture', service: 'express', direction: 'airport', times: ['23:45', '00:15', '00:18'],
})
assert(midnight[2].planned > midnight[1].planned && midnight[1].planned > midnight[0].planned)
assert.equal(formatServiceClock(midnight[2].planned), '00:18')
assert.equal(formatServiceClock(-15, true), '23:59:45')
assert.throws(() => timetableCalls(routes.airport, legacyDiagramsFor('express', 'airport')[0]), RangeError)
const properties = new Map()
const store = { getItem: key => properties.get(key) ?? null, setItem: (key, value) => properties.set(key, value) }
const record = { id: 'test', endMs: 0, service: 'express', direction: 'city', origin: 'KLIA T2', diagram: 'ke-c-0455',
  departure: '04:55', outcome: 'complete', score: 81, punctuality: 78, energyKWh: 245.1 }
storeRun(store, record)
storeRun(store, record)
assert.deepEqual(readRuns(store), [record])
const detailedRecord = { ...record, id: 'with-breakdown', breakdown: { precision: 95, safety: 100, comfort: 80, efficiency: 85 } }
storeRun(store, detailedRecord)
assert.deepEqual(readRuns(store).find(item => item.id === detailedRecord.id), detailedRecord)
assert.deepEqual(readRuns({ getItem: () => JSON.stringify([{ ...detailedRecord, breakdown: { ...detailedRecord.breakdown, comfort: 110 } }]) }), [])
for (let i = 0; i < 30; i++) storeRun(store, { ...record, id: String(i), endMs: i + 1 })
assert.equal(readRuns(store).length, 24)
assert.equal(readRuns(store)[0].id, '29')
assert.deepEqual(readRuns({ getItem: () => '[{"invalid":true}]' }), [])
assert.deepEqual(readRuns({ getItem: () => 'bad-json' }), [])
const unavailable = { getItem() { throw Error('unavailable') }, setItem() { throw Error('unavailable') } }
assert.equal(storeRun(unavailable, { ...record, id: 'new' }, [record]).length, 2)
console.log('Timetable rollover, validation, persisted history, de-duplication and retention passed.')


const drive = new TrainSimulation(routes.airport, 0, erlVehicle)
const duplicate = new TrainSimulation(routes.airport, 0, erlVehicle)
setControl(drive, 4, 0)
setControl(duplicate, 4, 0)
for (let t = 0; t < 120; t++) drive.advance(1 / 30)
for (let t = 0; t < 480; t++) duplicate.advance(1 / 120)
assert.deepEqual(drive.state, duplicate.state)
setControl(drive, 0, 5)
for (let t = 0; t < 300; t++) {
  const before = drive.state
  drive.advance(1 / 120)
  const after = drive.state
  if (before.speed > 0 && after.speed > 0) assert(Math.abs(after.acceleration - before.acceleration) <= drive.vehicle.comfortJerk / 120 + 1e-9)
  assert(after.speed >= 0)
}
assert(drive.state.speed < duplicate.state.speed)
assert.throws(() => new TrainSimulation(serviceRoutes.express.airport, 1, erlVehicle), RangeError)
console.log('Fixed timestep, service braking slew and express starting station checks passed.')

const signalRun = new TrainSimulation(routes.airport, 0, erlVehicle, false)
const departure = signalRun.state.signals.next
assert(departure && signalRun.state.signals.aspect === 'danger')
assert(signalRun.state.permitted < signalRun.state.limit)
signalRun.signalling.setBlockOccupied(departure.id, true)
setControl(signalRun, 4, 0)
for (let i = 0; i < 1200; i++) signalRun.advance(step)
assert.equal(signalRun.state.protection, 'intervening')
assert.equal(signalRun.state.speed, 0)
assert(signalRun.state.position < departure.position)
assert.equal(signalRun.apply('powerUp'), 'protectionWait')
assert.equal(signalRun.apply('acknowledge'), 'protectionWait')
const restoredIntervention = TrainSimulation.fromCheckpoint(routes.airport, 0, null, signalRun.checkpoint(), erlVehicle)
assert.deepEqual(restoredIntervention.state, signalRun.state)
assert.equal(restoredIntervention.apply('acknowledge'), 'protectionWait')
signalRun.signalling.setBlockOccupied(departure.id, false)
assert.equal(signalRun.state.signals.aspect, 'clear')
assert.equal(signalRun.apply('acknowledge'), 'protectionReset')
assert.equal(signalRun.state.protection, 'normal')
restoredIntervention.signalling.setBlockOccupied(departure.id, false)
assert.equal(restoredIntervention.apply('acknowledge'), 'protectionReset')
assert.deepEqual(restoredIntervention.state, signalRun.state)

const redPass = new TrainSimulation(routes.airport, 0, erlVehicle, false)
for (let i = 0; i < 650; i++) redPass.advance(step)
assert.equal(redPass.state.signals.aspect, 'clear')
setControl(redPass, 4, 0)
for (let i = 0; i < 1800 && redPass.state.position < departure.position - 1.3; i++) redPass.advance(step)
assert.equal(redPass.state.signals.next.id, departure.id)
redPass.signalling.setBlockOccupied(departure.id, true)
for (let i = 0; i < 600; i++) redPass.advance(step)
assert.equal(redPass.state.signalPassed, true)
assert.equal(redPass.state.phase, 'overrun')
assert.equal(redPass.state.speed, 0)
assert.equal(redPass.state.emergency, true)

const caution = new TrainSimulation(routes.airport, 0, erlVehicle, false)
for (let i = 0; i < 650; i++) caution.advance(step)
const following = routes.airport.signals[departure.id + 1]
caution.signalling.setBlockOccupied(following.id, true)
assert.equal(caution.state.signals.aspect, 'caution')
caution.signalling.setBlockOccupied(following.id, false)
assert.equal(caution.state.signals.aspect, 'clear')
console.log('Departure release, caution, occupied block hold, protection reset and red-signal overrun passed.')

let workings = 0
for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
  for (const origin of route.calls.slice(0, -1)) {
    const station = route.stations[origin].position
    const flow = new RailTraffic(route, station, trainLength)
    const first = flow.snapshot(station)
    assert(first.siding, 'Expected an available siding after ' + route.stations[origin].id)
    assert(first.occupyingAhead)
    assert.equal(first.trains.length, 2)
    const exit = first.siding.clearance
    const boundary = route.signals.findLast(signal => signal.position < first.siding.from)
    assert(boundary)
    let sawReservation = false, sawRearFouling = false
    let incoming = false, finished = false
    for (let step = 0; step < 47000; step++) {
      flow.step(1 / 30)
      const state = flow.snapshot(station)
      const ahead = state.trains.find(train => train.id === 'preceding')
      const opposing = state.trains.find(train => train.id === 'opposing')
      if (opposing.front < station) incoming = true
      if (state.turnout === 'diverging') {
        sawReservation = true
        assert(state.blocked.includes(boundary.id))
      }
      if (ahead.front > exit && ahead.front - trainLength < exit) {
        sawRearFouling = true
        assert(state.blocked.length > 0)
        assert.equal(state.turnout, 'diverging')
      }
      if (ahead.front - trainLength >= exit && ahead.speed === 0) {
        assert.equal(state.blocked.length, 0)
        assert.equal(state.turnout, 'main')
        assert(ahead.front < first.siding.end)
        assert(sidingOffsetAt(first.siding, ahead.front - trainLength) < -5.0)
        if (route.direction === 'airport' && route.stations[origin].id === 'sentral') {
          assert(ahead.front > 3300 && ahead.front < 3500, 'Locate the parked train on the first siding')
          assert.equal(sidingOffsetAt(first.siding, ahead.front), -6.7)
          assert.equal(sidingOffsetAt(first.siding, ahead.front - trainLength), -6.7)
          assert.deepEqual(flow.snapshot(ahead.front).blocked, [], 'A player alongside the parked train has a clear main route')
        }
        finished = true
        break
      }
    }
    assert(sawReservation && sawRearFouling && incoming && finished, JSON.stringify({ route: route.id, direction: route.direction, origin, sawReservation, sawRearFouling, incoming, finished }))
    workings++
  }
}
for (const service of ['transit', 'express']) {
  const model = new EmuModel(service)
  assert.equal(model.cars.length, 4)
  model.root.traverse(mesh => {
    if (!mesh.isMesh) return
    assert(mesh.geometry.getAttribute('position').array.every(Number.isFinite))
    mesh.geometry.dispose()
    mesh.material.dispose()
  })
}
console.log('AI departure, four-car geometry, turnout lock and rear-clearance checks passed:', workings)




assert(resumptions >= 32, 'Expected checkpoints across ready, diverging turnout, motion and dwell')
{
  const route = serviceRoutes.express.city
  const diagram = legacyDiagramsFor('express', 'city')[1]
  const sim = new TrainSimulation(route, 0, erlVehicle, true, diagram)
  const cues = new AnnouncementCues(route.stations, 0, 'express')
  const storage = memorySlot()
  const identity = { id: 'emergency-test', service: 'express', direction: 'city', startIndex: 0, diagramId: diagram.id }
  assert.equal(loadRun(storage).status, 'empty')
  for (let i = 0; i < 5400; i++) sim.advance(1 / 120)
  assert.equal(sim.apply('powerUp'), undefined)
  let lastCue
  for (let i = 0; i < 200; i++) {
    sim.advance(0.029)
    lastCue = cues.cue(sim.state) ?? lastCue
  }
  sim.apply('emergency')
  sim.signalling.setBlockOccupied(1, true)
  sim.advance(0.0021)
  assert(sim.state.speed > 0)
  assert(sim.state.emergency)
  saveRun(storage, identity, sim, cues, lastCue.id)
  const saved = storage.encoded
  const result = loadRun(storage)
  assert.equal(result.status, 'ready')
  for (let i = 0; i < 300; i++) {
    const delta = (i % 9 + 1) / 137
    sim.advance(delta)
    result.run.sim.advance(delta)
    if (i === 150 || i === 275) assert.equal(result.run.sim.apply('emergency'), sim.apply('emergency'))
    assert.deepEqual(result.run.sim.checkpoint(), sim.checkpoint())
    assert.deepEqual(result.run.cues.cue(result.run.sim.state), cues.cue(sim.state))
  }
  const malformed = [
    () => '{', value => JSON.stringify({ ...value, version: 2 }), value => JSON.stringify({ ...value, diagramId: 'not-found' }),
    value => JSON.stringify({ ...value, simulation: { ...value.simulation, position: 1e50 } }),
    value => JSON.stringify({ ...value, simulation: { ...value.simulation, stationIndex: 2 } }),
    value => JSON.stringify({ ...value, simulation: { ...value.simulation, signalling: { occupied: [1, 1], departure: null } } }),
    value => JSON.stringify({ ...value, simulation: { ...value.simulation, timetable: ['wrong'] } }),
    value => JSON.stringify({ ...value, cues: { ...value.cues, departurePosition: -300 } }),
    value => JSON.stringify({ ...value, announcementId: 'unavailable-audio' }),
  ]
  for (const corrupt of malformed) {
    storage.encoded = corrupt(JSON.parse(saved))
    assert.equal(loadRun(storage).status, 'invalid')
  }
  storage.encoded = saved
  assert.throws(() => saveRun({ setItem() { throw Error('QuotaExceededError') } }, identity, sim, cues, lastCue.id), /QuotaExceededError/)
  assert.equal(storage.encoded, saved)
  assert.equal(loadRun({ getItem() { throw Error('SecurityError') } }).status, 'unavailable')
}
console.log('Checkpoint continuation, corruption handling, emergency braking and exact fixed-step replay passed:', resumptions)

{
  const route = tutorialRoute
  let sim = new TrainSimulation(route, tutorialOrigin, erlVehicle, false)
  let lesson = new DrivingLesson()
  let cues = new AnnouncementCues(route.stations, tutorialOrigin)
  let lastCue = null
  const storage = memorySlot()
  const identity = { id: 'lesson-test', service: 'transit', direction: 'airport', startIndex: tutorialOrigin, diagramId: null }
  const advance = () => {
    sim.advance(step)
    const state = sim.state
    lesson.observe(state)
    lastCue = cues.cue(state) ?? lastCue
  }
  const advanceWhile = (name, limit) => {
    for (let i = 0; lesson.step === name && i < limit; i++) advance()
  }
  const resume = () => {
    saveRun(storage, identity, sim, cues, lastCue?.id ?? null, lesson)
    const decoded = loadRun(storage)
    assert.equal(decoded.status, 'ready')
    assert.deepEqual(decoded.run.sim.state, sim.state)
    assert.deepEqual(decoded.run.lesson.checkpoint(), lesson.checkpoint())
    ;({ sim, cues, lesson } = decoded.run)
  }
  assert.equal(route.stations[tutorialOrigin].id, 'terminal1')
  assert.equal(sim.state.traffic, null)
  assert.equal(lesson.step, lessonSteps[0])
  assert.equal(sim.apply('doors'), 'doorsLocked')
  sim.apply('brakeDown')
  lesson.observe(sim.state)
  assert.equal(lesson.step, 'traction')
  for (let i = 0; i < 610; i++) advance()
  setControl(sim, 3, 0)
  advanceWhile('traction', 1400)
  assert.equal(lesson.step, 'coast')
  setControl(sim, 0, 0)
  for (let i = 0; i < 30; i++) advance()
  assert(lesson.checkpoint().coastFrom !== null)
  resume()
  const legacy = JSON.parse(storage.encoded)
  delete legacy.lesson
  assert.equal(loadRun({ getItem: () => JSON.stringify(legacy) }).run.lesson, null)
  const badLesson = { ...legacy, lesson: { ...lesson.checkpoint(), stepIndex: 9 } }
  assert.equal(loadRun({ getItem: () => JSON.stringify(badLesson) }).status, 'invalid')
  advanceWhile('coast', 450)
  assert.equal(lesson.step, 'brake')
  setControl(sim, 0, 2)
  for (let i = 0; i < 14; i++) advance()
  assert(lesson.checkpoint().brakeFrom !== null)
  resume()
  advanceWhile('brake', 450)
  assert.equal(lesson.step, 'approach')
  assert.equal(approachCue(sim.state), 'cruise')
  for (let i = 0; i < 12000 && lesson.step === 'approach'; i++) {
    const state = sim.state
    assert.notEqual(state.phase, 'overrun')
    if (state.protection === 'intervening') sim.apply('acknowledge')
    driveToMarker(sim, state)
    advance()
  }
  assert.equal(lesson.step, 'doors')
  assert.equal(sim.state.phase, 'berth')
  assert(Math.abs(sim.state.remaining) <= stopTolerance)
  resume()
  setControl(sim, 0, Math.max(sim.state.brake, 1))
  assert.equal(sim.apply('doors'), undefined)
  assert.equal(lesson.outcome(sim.state), 'passed')
  assert.equal(new DrivingLesson().outcome(sim.state), 'incomplete')
  assert.equal(lesson.outcome(redPass.state), 'incomplete')
  const history = memorySlot()
  const entry = { id: 'lesson-pass', service: 'transit', direction: 'airport', origin: 'KLIA T1',
    diagram: null, departure: null, endMs: Date.now(), outcome: 'complete', score: sim.state.scores[0].total,
    punctuality: null, energyKWh: sim.state.energyKWh, lesson: 'passed' }
  storeRun(history, entry)
  assert.deepEqual(readRuns(history), [entry])
  console.log('Full six-step training, three saves, legacy compatibility and training result passed.', { time: sim.state.elapsed, error: sim.state.scores[0].error })
}

{
  const clock = new EnvironmentClock(86_398, 1000)
  assert.equal(clock.read(2000), 86_399)
  clock.setRate(2000, 8)
  assert.equal(clock.read(2500), 3)
  clock.setPaused(2500, true)
  assert.equal(clock.read(5000), 3)
  clock.setRate(5000, 2)
  assert.equal(clock.read(9000), 3)
  clock.setPaused(9000, false)
  assert.equal(clock.read(10_000), 5)
  clock.setTime(10_000, 9 * 3600)
  assert.equal(clock.read(11_000), 9 * 3600 + 2)
  for (const rate of [1, 1.5, 2, 4, 8]) {
    const playback = new EnvironmentClock(0, 0)
    playback.setRate(0, rate)
    assert.equal(playback.read(120_000), 120 * rate)
  }
  const settings = { weather: 'dynamic', startMinute: 23 * 60 + 58, wipers: 'off', weatherSeed: 3842 }
  const frames = Array.from({ length: 2400 }, (_, second) => environmentAt(settings, second))
  assert.deepEqual(new Set(frames.map(frame => frame.condition)), new Set(['clear', 'overcast', 'storm', 'fog']))
  assert.equal(frames[125].localTime, 5)
  assert.equal(frames[125].daylight, 0)
  const firstStorm = frames.findIndex(frame => frame.rain > .6)
  assert(firstStorm > 60 && firstStorm < 250)
  const firstDry = frames.findIndex((frame, at) => at > firstStorm && frame.rain === 0)
  assert(frames[firstDry].wet > .4, 'Rain leaves wet rails and roads')
  assert(frames[firstDry + 50].wet < frames[firstDry].wet, 'Damp roads dry after the showers')
  assert(frames.some((frame, at) => at > 540 && Math.abs(frame.rain - frames[at - 540].rain) > .2), 'Fronts do not loop every nine minutes')
  assert(frames.some(frame => Math.abs(environmentAt({ ...settings, weatherSeed: 927 }, frame.seconds).rain - frame.rain) > .2))
  for (const [index, frame] of frames.slice(1).entries()) {
    for (const key of ['clouds', 'rain', 'fog', 'wet']) {
      assert(frame[key] >= 0 && frame[key] <= 1)
      assert(Math.abs(frame[key] - frames[index][key]) < .085, 'Weather flows across phase boundaries without jumps')
    }
  }
  assert(environmentAt(settings, 125, 13 * 3600).daylight > .98)
  assert(environmentAt(settings, 125, 18.5 * 3600).twilight > .55)
  assert.equal(environmentAt(settings, 125, 0).localTime, 0)
  const route = serviceRoutes.express.city
  const diagram = legacyDiagramsFor('express', 'city')[0]
  const sim = new TrainSimulation(route, 0, erlVehicle, true, diagram)
  const cues = new AnnouncementCues(route.stations, 0, 'express')
  const storage = memorySlot()
  for (let tick = 0; tick < 1100; tick++) sim.advance(.12)
  const identity = { id: 'weather-test', service: 'express', direction: 'city', startIndex: 0, diagramId: diagram.id }
  saveRun(storage, identity, sim, cues, null, null, settings)
  const resumed = loadRun(storage).run
  assert.equal(resumed.environmentClock, environmentAt(settings, sim.simulatedSeconds, sim.state.timetable.time).localTime)
  assert.deepEqual(resumed.environment, settings)
  assert.deepEqual(environmentAt(resumed.environment, resumed.sim.simulatedSeconds, resumed.sim.state.timetable.time),
    environmentAt(settings, sim.simulatedSeconds, sim.state.timetable.time))
  const onward = continueWeather(continueWeather(settings, firstStorm), 15)
  for (const elapsed of [0, 1, 42, 180]) {
    const absolute = firstStorm + 15 + elapsed
    const expected = environmentAt(settings, absolute, 9 * 3600 + elapsed)
    assert.deepEqual(environmentAt(onward, elapsed, 9 * 3600 + elapsed), { ...expected, seconds: elapsed },
      'Changing trains preserves weather, wind and lightning at the same journey time')
    assert.equal(weatherRailGrip(onward)(elapsed), weatherRailGrip(settings)(absolute))
  }
  saveRun(storage, identity, sim, cues, null, null, onward)
  assert.deepEqual(loadRun(storage).run.environment, onward, 'A checkpoint keeps the transfer weather offset')
  const raw = JSON.parse(storage.encoded)
  delete raw.environment
  assert.equal(defaultEnvironment.weather, 'dynamic')
  assert.deepEqual(loadRun({ getItem: () => JSON.stringify(raw) }).run.environment, { ...defaultEnvironment, weather: 'clear' })
  raw.environment = { ...settings, startMinute: 1440 }
  assert.equal(loadRun({ getItem: () => JSON.stringify(raw) }).status, 'invalid')
  raw.environment = { ...settings, weatherOffset: 1e12 }
  assert.equal(loadRun({ getItem: () => JSON.stringify(raw) }).status, 'invalid')
  raw.environment = { ...settings, weatherSeed: 0x100000000 }
  assert.equal(loadRun({ getItem: () => JSON.stringify(raw) }).status, 'invalid')
  const { weatherSeed, ...oldWeather } = settings
  raw.environment = oldWeather
  assert.deepEqual(loadRun({ getItem: () => JSON.stringify(raw) }).run.environment, oldWeather)
  saveRun(storage, identity, sim, cues, null, null, settings, false, 71_000.25)
  assert.equal(loadRun(storage).run.environmentClock, 71_000.25)
  const invalidClock = { ...JSON.parse(storage.encoded), environmentClock: 86_400 }
  assert.equal(loadRun({ getItem: () => JSON.stringify(invalidClock) }).status, 'invalid')

  const stormGrip = weatherRailGrip({ ...defaultEnvironment, weather: 'storm' })
  assert.equal(stormGrip(0), .8)
  for (const directions of Object.values(serviceRoutes)) for (const route of Object.values(directions)) {
    const localized = weatherRailGrip({ ...defaultEnvironment, weather: 'storm' }, route)
    const [from, to] = tunnelSpans(route).find(([start, end]) => end - start > 500)
    const sheltered = to - 170
    assert(Math.abs(localized(0, sheltered) - .98) < 1e-7)
    assert(localized(0, to - 50) < localized(0, sheltered))
    assert.equal(localized(0, sheltered, to + 10), .8, 'Braking forecast looks through a tunnel exit')
    assert(localized(0, sheltered, to - 25) <= localized(0, sheltered))
    const salak = route.stations.find(station => station.id === 'salak').position
    assert.equal(localized(0, salak), .8, 'Open track remains fully exposed')
    const hall = route.stations.find(station => station.id === 'terminal1').position
    assert(Math.abs(localized(0, hall) - .93) < 1e-7, 'KLIA T1 is partly sheltered in both directions')
    for (const approach of [-350, 350]) assert.equal(localized(0, hall + approach), .8, 'Neither approach is fully underground')
    const towardsT2 = route.direction === 'airport' ? 1 : -1
    assert(Math.abs(localized(0, hall + towardsT2 * 1550) - .98) < 1e-7, 'The KLIA T2 bore still shelters the rail')
  }
  const dynamicGrip = weatherRailGrip(settings)
  assert(dynamicGrip(firstDry) < 1 && dynamicGrip(firstDry + 50) > dynamicGrip(firstDry))
  const motion = { speed: 25, acceleration: 0, brake: 0, throttle: 4, emergency: false, intervention: false, grade: 0 }
  assert(integrateMotion(erlVehicle, motion, 1).nextSpeed > integrateMotion(erlVehicle, { ...motion, grip: .8 }, 1).nextSpeed)
  for (const mode of [{ brake: 5 }, { intervention: true }, { emergency: true }]) {
    const braking = { ...motion, ...mode, throttle: 0, acceleration: -.5 }
    assert(integrateMotion(erlVehicle, braking, 1).nextSpeed < integrateMotion(erlVehicle, { ...braking, grip: .8 }, 1).nextSpeed)
  }
  assert(serviceStoppingDistance(erlVehicle, 30, 0, 0, .15, .8) > serviceStoppingDistance(erlVehicle, 30, 0, 0, .15))
  assert(supervisedSpeed(0, 140, [], 500, .8) < supervisedSpeed(0, 140, [], 500))
  const wetSim = new TrainSimulation(routes.airport, 0, erlVehicle, false)
  const wetIdentity = { id: 'wet-run', service: 'transit', direction: 'airport', startIndex: 0, diagramId: null }
  wetSim.setRailGripSource(dynamicGrip)
  const wetSecond = frames.findIndex(frame => frame.wet > .45)
  for (let tick = 0; tick < Math.ceil(wetSecond / .12); tick++) wetSim.advance(.12, drivePassengerTrain)
  assert(wetSim.state.speed > 0 && wetSim.state.railGrip < .97)
  saveRun(storage, wetIdentity, wetSim, new AnnouncementCues(routes.airport.stations, 0, 'transit'), null, null, settings)
  const weatherRestored = loadRun(storage).run.sim
  assert.deepEqual(weatherRestored.state, wetSim.state)
  for (let tick = 0; tick < 125; tick++) {
    wetSim.advance(.083, drivePassengerTrain)
    weatherRestored.advance(.083, drivePassengerTrain)
  }
  assert.deepEqual(weatherRestored.checkpoint(), wetSim.checkpoint(), 'Wet-rail checkpoint replay is deterministic')
  assert.equal(weatherRestored.checkpoint().weatherAdhesion, true, 'Preserve the Alpha 35 uniform model')
  assert.equal(resumed.sim.state.railGrip, 1, 'Legacy visuals-only weather retains dry physics')
  wetSim.setRailGripSource(weatherRailGrip(settings, wetSim.route, 'localized'))
  saveRun(storage, wetIdentity, wetSim, new AnnouncementCues(routes.airport.stations, 0, 'transit'), null, null, settings)
  const restoredLocal = loadRun(storage).run.sim
  assert.equal(restoredLocal.checkpoint().weatherAdhesion, 'localized')
  assert.deepEqual(restoredLocal.state, wetSim.state)
  wetSim.setRailGripSource(weatherRailGrip(settings, wetSim.route))
  saveRun(storage, wetIdentity, wetSim, new AnnouncementCues(routes.airport.stations, 0, 'transit'), null, null, settings)
  const restoredCapped = loadRun(storage).run.sim
  assert.equal(restoredCapped.checkpoint().weatherAdhesion, 'force-cap')
  wetSim.advance(.12, drivePassengerTrain)
  restoredCapped.advance(.12, drivePassengerTrain)
  assert.deepEqual(restoredCapped.checkpoint(), wetSim.checkpoint(), 'Restore the same force cap and motion')

  const scene = new Scene(), rig = new Group(), cab = new Group()
  const sky = new Atmosphere(scene, rig, cab)
  const rain = environmentAt({ ...defaultEnvironment, weather: 'storm' }, 2.3)
  const stormSettings = { ...defaultEnvironment, weather: 'storm', weatherSeed: 3842 }
  const stormFrames = Array.from({ length: 560 }, (_, i) => environmentAt(stormSettings, i / 20))
  const flash = stormFrames.find(frame => frame.lightning > .1)
  const thunder = stormFrames.find(frame => frame.thunder > .025)
  assert(flash && thunder && thunder.seconds - flash.seconds >= .8 && thunder.seconds - flash.seconds <= 5.5)
  assert(stormFrames.filter(frame => frame.lightning > 0).length <= 9, 'Keep only one brief pulse per storm window')
  const clearWeather = { ...defaultEnvironment, weather: 'clear' }
  assert(stormFrames.every(frame => environmentAt(clearWeather, frame.seconds).lightning === 0
    && environmentAt(clearWeather, frame.seconds).thunder === 0))
  assert.deepEqual(environmentAt({ ...stormSettings }, thunder.seconds), thunder, 'Thunder can be restored by simulation time')
  sky.update(flash, 0, 'open', true)
  assert.equal(sky.sky.material.uniforms.lightning.value, flash.lightning)
  sky.update(flash, 0, 'tunnel', true)
  assert.equal(sky.sky.material.uniforms.lightning.value, 0)
  const matchMedia = globalThis.matchMedia
  globalThis.matchMedia = () => ({ matches: true })
  try {
    const calm = new Atmosphere(new Scene(), new Group(), new Group())
    calm.update(flash, 0, 'open', true)
    assert.equal(calm.sky.material.uniforms.lightning.value, 0, 'Reduced motion disables storm flashes')
  } finally {
    if (matchMedia === undefined) delete globalThis.matchMedia
    else globalThis.matchMedia = matchMedia
  }
  assert.equal(sky.update(rain, 0, 'open', true), dryWiperAngle)
  assert.notEqual(sky.update({ ...rain, seconds: 2.5 }, 0, 'open', true), dryWiperAngle)
  assert(rig.children[0].visible && cab.children[0].visible)
  const rainUniforms = rig.children[0].material.uniforms
  const drift = rainUniforms.drift.value.clone()
  sky.update({ ...rain, seconds: 2.5 }, 38, 'open', true)
  assert(rainUniforms.drift.value.equals(drift), 'Speed changes must not jump the rain particle positions')
  assert(rainUniforms.relativeWind.value.y > 2)
  const wetGlass = cab.children[0].material.uniforms.rain
  const initialWater = wetGlass.value
  sky.update({ ...rain, seconds: 2.8 }, 38, 'tunnel', true)
  assert(!rig.children[0].visible && cab.children[0].visible)
  assert(wetGlass.value > 0 && wetGlass.value < initialWater, 'Windshield stays wet when entering a tunnel')
  assert.equal(sky.update({ ...rain, seconds: 45 }, 0, 'tunnel', true), dryWiperAngle)
  assert(!cab.children[0].visible, 'Wipers park and residual water clears in a dry tunnel')
  assert(!sky.glassAnimationActive)
  sky.resetRainMotion()
  sky.update(rain, 0, 'roof', true)
  assert(!rig.children[0].visible && !cab.children[0].visible, 'The station roof shelters rain without switching to tunnel lighting')
  const coveredView = new Group(), coveredCab = new Group()
  const outsideView = new Group(), outsideCab = new Group()
  const wetTrain = new Atmosphere(new Scene(), coveredView, coveredCab)
  const dryTrain = new Atmosphere(new Scene(), outsideView, outsideCab)
  wetTrain.update({ ...rain, seconds: 0 }, 18, 'tunnel', false, undefined, 'open')
  dryTrain.update({ ...rain, seconds: 0 }, 0, 'open', false, undefined, 'roof')
  assert.equal(dryTrain.update({ ...rain, seconds: .6 }, 0, 'open', false, undefined, 'roof'), dryWiperAngle)
  assert(outsideView.children[0].visible, 'The free camera can see rain outside the sheltered train')
  assert(!coveredView.children[0].visible, 'An underground exterior view stays dry while the train nose is exposed')
  assert.notEqual(wetTrain.update({ ...rain, seconds: .6 }, 18, 'open', true), dryWiperAngle)
  assert(coveredCab.children[0].visible, 'Returning to the cab keeps the water accumulated while the camera was sheltered')
  dryTrain.update({ ...rain, seconds: .6 }, 0, 'roof', true)
  assert(!outsideCab.children[0].visible, 'Returning to a sheltered cab does not bring in water from the outside view')
  const wetGlassAfterParking = step => {
    const glass = new Group()
    const atmosphere = new Atmosphere(new Scene(), new Group(), glass)
    atmosphere.update({ ...rain, seconds: 0 }, 18, 'open', true)
    atmosphere.update({ ...rain, seconds: .6 }, 18, 'open', true)
    for (let time = .6 + step; time < 9; time += step) atmosphere.update({ ...rain, seconds: time }, 18, 'tunnel', true)
    assert.equal(atmosphere.update({ ...rain, seconds: 9 }, 18, 'tunnel', true), dryWiperAngle)
    return glass.children[0].material.uniforms.rain.value
  }
  assert(Math.abs(wetGlassAfterParking(20) - wetGlassAfterParking(.1)) < 1e-12,
    'Water dissipates consistently when an update spans the wiper parking moment')
  // Keep the same actual angular coverage regardless of render cadence.
  const swept = times => {
    const pane = new Group()
    const view = new Atmosphere(new Scene(), new Group(), pane)
    const mask = pane.children[0].material.uniforms.wiped.value
    const tick = (seconds, wipers = 'on', shelter = 'open') =>
      view.update({ ...rain, seconds, rain: 1, wipers }, 0, shelter, true)
    tick(0)
    for (const t of times) tick(t)
    return { bytes: mask.image.data, tick, view }
  }
  const partial = swept([.32])
  assert(partial.bytes[4 * 100] < 70 && partial.bytes[4 * 220] === 255, 'Only the swept arc clears')
  const frozen = partial.bytes.slice()
  partial.tick(.32)
  assert.deepEqual(partial.bytes, frozen, 'No change while paused')
  partial.tick(.6, 'off')
  partial.tick(3, 'off')
  assert(partial.bytes[4 * 100] > 180, 'Incoming rain re-wets the parked blade path')
  partial.tick(0, 'off')
  assert.equal(partial.bytes[4 * 100], 255, 'Rewinding clears old wipe history')
  const sheltered = swept([.32])
  sheltered.tick(3, 'off', 'tunnel')
  assert.equal(sheltered.bytes[4 * 100], 0, 'A returning blade cannot collect new rain under cover')
  const slow = swept(Array.from({ length: 480 }, (_, i) => (i + 1) / 60))
  const fast = swept(Array.from({ length: 60 }, (_, i) => (i + 1) * 8 / 60))
  const skipped = swept([8])
  for (let i = 0; i < slow.bytes.length; i++) {
    assert(Math.abs(slow.bytes[i] - fast.bytes[i]) <= 1 && Math.abs(slow.bytes[i] - skipped.bytes[i]) <= 1,
      'Skipped frames and 8x preserve each angular sample')
  }
  const rainGeometry = rig.children[0].geometry
  sky.setRenderRange(770, .38)
  sky.update(rain, 10, 'open', true)
  assert(sky.sky.scale.x < 1)
  assert.equal(rainGeometry.drawRange.count % 2, 0)
  assert(rainGeometry.drawRange.count < rainGeometry.getAttribute('position').count)
  const shortFog = scene.fog.density
  sky.setRenderRange(1550, 1)
  sky.update(rain, 10, 'open', true)
  assert.equal(sky.sky.scale.x, 1)
  assert.equal(rainGeometry.drawRange.count, rainGeometry.getAttribute('position').count)
  assert(scene.fog.density < shortFog)
  const dryVisibility = scene.fog.density
  const fog = environmentAt({ ...defaultEnvironment, weather: 'fog' }, 2.3)
  sky.update(fog, 10, 'open', false)
  assert(scene.fog.density > dryVisibility)
  const { TrainHeadlight } = headlightModule
  const lightScene = new Scene()
  const headlight = new TrainHeadlight(lightScene)
  assert.equal(headlight.beam.parent, lightScene)
  assert.equal(headlight.beam.target.parent, lightScene)
  const trainFront = { x: 5, y: 3, z: -8, nx: 1, nz: 0 }
  const day = { daylight: 1, fog: 0 }
  headlight.update(trainFront, 3, day, true)
  assert.equal(headlight.beam.intensity, 365)
  const tunnelBrightness = headlight.beam.intensity
  sky.update(rain, 0, 'open', false)
  sky.update(rain, 0, 'tunnel', false)
  assert.equal(headlight.beam.intensity, tunnelBrightness, 'Moving the camera across a portal must not alter the train beam')
  const downSlope = headlight.beam.target.position.y
  assert(headlight.beam.target.position.z < headlight.beam.position.z)
  headlight.update({ ...trainFront, nx: -1 }, 3.8, day, false)
  assert(headlight.beam.target.position.z > headlight.beam.position.z, 'Return route must point in the opposite direction')
  assert(headlight.beam.target.position.y < downSlope, 'A descending guideway lowers the beam')
  const daylightIntensity = headlight.beam.intensity
  headlight.update(trainFront, 2.2, { daylight: 0, fog: .5 }, false)
  assert(headlight.beam.target.position.y > downSlope, 'A rising guideway lifts the beam')
  assert(headlight.beam.intensity > Math.max(daylightIntensity, 400))
  console.log('Directional train light follows grade, daylight and train shelter independently of the camera.')
  assert.equal(sky.update({ ...rain, wipers: 'off' }, 0, 'open', true), dryWiperAngle)
  assert(Math.abs(frames[0].windX - frames[16].windX) + Math.abs(frames[0].windZ - frames[16].windZ) > .1)
  const pavement = tagWetSurface(new MeshStandardMaterial({ color: '#606060', roughness: .85 }), .25, .28)
  const dryColor = pavement.color.clone()
  setWetSurface(pavement, 1)
  assert(pavement.color.r < dryColor.r)
  assert.equal(pavement.roughness, .25)
  setWetSurface(pavement, 0)
  assert(pavement.color.equals(dryColor))
  assert.equal(pavement.roughness, .85)
  pavement.dispose()
  const rail = tagTrackWetSurface(new MeshStandardMaterial({ color: '#8e9996', roughness: .38 }), .16, .14)
  const railDryColor = rail.color.clone()
  setWetSurface(rail, .75)
  const shader = {
    uniforms: {},
    vertexShader: '#include <common>\n#include <begin_vertex>',
    fragmentShader: '#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>',
  }
  rail.onBeforeCompile(shader)
  assert.match(shader.vertexShader, /vTrackRainExposure = trackRainExposure/)
  assert.match(shader.fragmentShader, /localWetness = trackWetness \* vTrackRainExposure/)
  assert.equal(shader.uniforms.trackWetness.value, .75)
  assert.equal(shader.uniforms.trackWetRoughness.value, .16)
  assert.equal(shader.uniforms.trackWetDarkening.value, .14)
  setWetSurface(rail, .25)
  assert.equal(shader.uniforms.trackWetness.value, .25)
  assert(rail.color.equals(railDryColor))
  assert.equal(rail.roughness, .38)
  rail.dispose()
  console.log('Weather transitions, timetable daylight, storm occlusion, wiper sweep, wet surfaces and saved environment passed.')
}

{
  const testLine = defineRoute({
    id: 'fixture-line', serviceId: 'fixture', service: 'Fixture', direction: 'north',
    length: 4000, designSpeed: 100, calls: [0, 1],
    stations: [{ id: 'fixture-origin', name: 'Origin', position: 0, platformLength: 120, dwellSeconds: 0 },
      { id: 'fixture-terminal', name: 'Terminal', position: 4000, platformLength: 120, dwellSeconds: 0 }],
    trace: [[0, 10, 2], [2000, 10, 2002], [4000, 610, 3860]],
    speedZones: [{ from: 0, limit: 60 }, { from: 1100, limit: 90 }], structures: [],
    elevation: position => position * .003,
    landscape: () => 'suburb',
  })
  assert.deepEqual(testLine.point(1000), { x: 10, z: 1002 })
  assert.equal(testLine.speedLimit(1100), 90)
  assert.throws(() => defineRoute({ ...testLine, trace: [[0, 0, 0], [1, 0, 1]] }), RangeError)
  const light = { ...erlVehicle, id: 'fixture-light', massKg: 90_000, consist: { carCount: 2, carLength: 17, carPitch: 18 } }
  const heavy = { ...light, id: 'fixture-heavy', massKg: 180_000 }
  const working = new TrainSimulation(testLine, 0, light, false), comparison = new TrainSimulation(testLine, 0, heavy, false)
  for (const train of [working, comparison]) {
    for (let frame = 0; frame < 620; frame++) train.advance(step)
    setControl(train, 4, 0)
    for (let frame = 0; frame < 150; frame++) train.advance(step)
  }
  assert(working.state.speed > comparison.state.speed)
  assert(working.state.position > comparison.state.position)
  const resumed = TrainSimulation.fromCheckpoint(testLine, 0, null, working.checkpoint(), light)
  assert.deepEqual(resumed.state, working.state)
  const portalLine = { ...testLine, structures: [[-300, 300, 'tunnel']],
    signals: [{ id: 0, position: 420 }, { id: 1, position: 4052, terminal: true }],
    speedLimit: () => 100, speedZones: [{ from: 0, limit: 100 }] }
  const portalRun = new TrainSimulation(portalLine, 0, erlVehicle, false)
  portalRun.setRailGripSource(weatherRailGrip({ ...defaultEnvironment, weather: 'storm' }, portalLine))
  portalRun.signalling.setBlockOccupied(0, true)
  const portalState = portalRun.state
  assert.equal(portalState.railGrip, .98)
  assert.equal(portalState.stoppingGrip, .8)
  assert.equal(portalState.permitted, supervisedSpeed(0, 100, portalLine.speedZones, 420, .8),
    'Protection uses wet rail ahead of a red signal beyond the tunnel')
  const rainyDescent = defineRoute({ ...testLine, trace: testLine.mapTrace, signals: undefined,
    structures: [[-100, 3500, 'tunnel']], speedZones: [{ from: 0, limit: 100 }],
    elevation: position => -.06 * Math.max(0, position - 3500),
  })
  function stopPastPortal(model) {
    const train = new TrainSimulation(rainyDescent, 0, erlVehicle, false)
    train.setRailGripSource(weatherRailGrip({ ...defaultEnvironment, weather: 'storm' }, rainyDescent, model))
    let brakePoint = Infinity
    for (let frame = 0; frame < 6000; frame++) {
      train.advance(.12, drivePassengerTrain)
      const state = train.state
      if (state.position > 2000 && state.brake === 5) brakePoint = Math.min(brakePoint, state.position)
      if (state.phase === 'complete' || state.phase === 'overrun') break
    }
    return { brakePoint, state: train.state }
  }
  const legacyDescent = stopPastPortal('localized')
  const forecastDescent = stopPastPortal('force-cap')
  assert.equal(forecastDescent.state.phase, 'complete', 'Reach the downhill stop in heavy rain')
  assert(!forecastDescent.state.signalPassed)
  const margin = legacyDescent.brakePoint - forecastDescent.brakePoint
  assert(forecastDescent.brakePoint < 3500 && margin > 30 && margin < 400,
    'Anticipate the wet descent without applying its steepest grade to the entire approach')
  assert(forecastDescent.state.scores.at(-1).error <= stopTolerance)
  console.log('Wet downhill portal braking margin:', Math.round(margin), 'm')
  console.log('Independent route and injected vehicle integration passed.')
}

{
  function recordCruise(cruiseByLeg, { speed, limit, permitted, stationIndex }) {
    const kmh = speed * 3.6
    assert(kmh <= 140 + 1e-5, 'Passenger driver exceeded the vehicle speed cap')
    const cruise = cruiseByLeg.get(stationIndex) ?? { peak: 0, streak: 0, longest: 0 }
    cruise.peak = Math.max(cruise.peak, kmh)
    cruise.streak = limit === 145 && permitted >= 140 && Math.abs(kmh - 140) <= 1e-5 ? cruise.streak + .12 : 0
    cruise.longest = Math.max(cruise.longest, cruise.streak)
    cruiseByLeg.set(stationIndex, cruise)
  }
  function verifyCruise(route, cruiseByLeg, traffic) {
    for (const stop of route.calls.slice(1)) {
      const { peak, longest } = cruiseByLeg.get(stop)
      assert(longest >= 1, `${route.service} ${route.direction} to ${route.stations[stop].name} (${traffic}): peak ${peak.toFixed(6)} km/h, cruise ${longest.toFixed(2)} s`)
    }
  }
  for (const service of ['transit', 'express']) {
    for (const direction of ['airport', 'city']) {
      const route = serviceRoutes[service][direction]
      let sim = new TrainSimulation(route, 0, erlVehicle)
      let cues = new AnnouncementCues(route.stations, 0, service)
      let saved = false, cue = null
      const trafficCruise = new Map()
      for (let i = 0; i < 50; i++) sim.advance(.12, drivePassengerTrain)
      assert.equal(sim.state.position, route.stations[0].position, 'Passenger driver must wait at the red departure signal')
      const slot = memorySlot()
      const identity = { id: 'passenger-proof', service, direction, startIndex: 0, diagramId: null }
      for (let i = 0; i < 48_000 && sim.state.phase !== 'complete'; i++) {
        sim.advance(.12, drivePassengerTrain)
        const state = sim.state
        recordCruise(trafficCruise, state)
        assert.notEqual(state.phase, 'overrun', service + ' ' + direction + ' automatic driver overran')
        cue = cues.cue(state) ?? cue
        if (!saved && state.phase === 'running' && state.speed > 7) {
          saveRun(slot, identity, sim, cues, cue?.id ?? null, null, defaultEnvironment, true)
          const restored = loadRun(slot)
          assert.equal(restored.status, 'ready')
          assert(restored.run.passenger)
          for (let tick = 0; tick < 30; tick++) {
            sim.advance(.047, drivePassengerTrain)
            restored.run.sim.advance(.047, drivePassengerTrain)
          }
          assert.deepEqual(restored.run.sim.checkpoint(), sim.checkpoint())
          ;({ sim, cues } = restored.run)
          saved = true
        }
      }
      assert(saved)
      assert.equal(sim.state.phase, 'complete', service + ' ' + direction + ' automatic driver did not finish')
      assert.deepEqual(sim.state.scores.map(score => score.stationIndex), route.calls.slice(1))
      assert(sim.state.scores.every(score => score.error <= stopTolerance))
      assert(!sim.state.signalPassed)
      verifyCruise(route, trafficCruise, 'default traffic')

      const clearTrain = new TrainSimulation(route, 0, erlVehicle, false)
      const cruiseByLeg = new Map()
      let legIndex = 0, previousEnergy = 0
      for (let tick = 0; tick < 48_000 && clearTrain.state.phase !== 'complete'; tick++) {
        clearTrain.advance(.12, drivePassengerTrain)
        const state = clearTrain.state
        recordCruise(cruiseByLeg, state)
        assert.notEqual(state.phase, 'overrun', 'Passenger driver overran on a clear track')
        if (state.scores.length > legIndex) {
          const legReference = erlTractionReference(route, route.calls[legIndex], erlVehicle)
            - erlTractionReference(route, route.calls[legIndex + 1], erlVehicle)
          assert(Math.abs(state.energyKWh - previousEnergy - legReference) < .06, 'Reproduce the clear-track traction reference')
          previousEnergy = state.energyKWh
          legIndex++
        }
      }
      assert.equal(clearTrain.state.phase, 'complete', 'Clear-track passenger run did not finish')
      assert(clearTrain.state.scores.every(score=>score.error<.1),'ERL passenger door alignment')
      verifyCruise(route, cruiseByLeg, 'clear track')
    }
  }
  for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
    const run = new TrainSimulation(route, 0, erlVehicle)
    run.setRailGripSource(weatherRailGrip({ ...defaultEnvironment, weather: 'storm' }, route))
    for (let tick = 0; tick < 30_000 && run.state.phase !== 'complete'; tick++) {
      run.advance(.12, drivePassengerTrain)
      assert.notEqual(run.state.phase, 'overrun', 'Wet-rail automatic run must stay inside the stop envelope')
    }
    assert.equal(run.state.phase, 'complete', 'Finish every call in heavy rain')
    assert(run.state.scores.every(score => score.error <= stopTolerance))
  }
  console.log('Both services finish every stop in both directions in heavy rain.')
  console.log('Both services and directions cruise at 140 km/h on every interstation leg, with and without default traffic.')
  const settings = { ...defaultEnvironment, startMinute: 23 * 60 + 58, weatherSeed: 3842 }
  const trafficClock = { second: settings.startMinute * 60, weekday: 1 }
  const runInDynamicWeather = (route, rate) => {
    const label = route.serviceId + ' ' + route.direction + ' ' + rate + '×'
    const isMrt = route.serviceId === 'mrt-putrajaya'
    const identity = { id: 'dynamic-weather', service: route.serviceId, direction: route.direction,
      startIndex: 0, diagramId: null, ...(isMrt ? { mrtTraffic: trafficClock } : { erlTraffic: trafficClock }) }
    const schedule = isMrt ? putrajayaOpposingSchedule : erlFreeOpposingSchedule
    let run = new TrainSimulation(route, 0, driveVehicle(route), false, null, schedule(route, trafficClock))
    run.setRailGripSource(weatherRailGrip(settings, route))
    let cues = new AnnouncementCues(route.stations, 0, route.serviceId)
    let activeSettings = settings
    let latestCue = null
    let restoredAtPlatform = false, sawRain = false, sawDrying = false, crossedMidnight = false
    let lastWeatherSecond = -1, lastWetness = 0, minimumGrip = 1
    const step = .1
    const maxJourneySeconds = 2 * 60 * 60
    for (let tick = 0; tick < Math.ceil(maxJourneySeconds / (step * rate)); tick++) {
      run.advance(step, drivePassengerTrain, rate)
      const state = run.state
      assert.notEqual(state.phase, 'overrun', label + ' overran ' + route.stations[state.stationIndex].name)
      assert(!state.signalPassed, 'Dynamic-weather run must obey restrictive signals')
      latestCue = cues.cue(state) ?? latestCue
      const second = Math.floor(run.simulatedSeconds)
      if (second !== lastWeatherSecond) {
        const frame = environmentAt(activeSettings, run.simulatedSeconds)
        sawRain ||= frame.rain > .6
        sawDrying ||= sawRain && frame.rain === 0 && frame.wet > .1 && frame.wet < lastWetness
        crossedMidnight ||= frame.localTime < trafficClock.second
        lastWetness = frame.wet
        lastWeatherSecond = second
        minimumGrip = Math.min(minimumGrip, state.railGrip)
      }
      if (state.phase === 'complete') break
      if (rate === 8 && !restoredAtPlatform && state.phase === 'dwelling') {
        const storage = memorySlot()
        const seconds = run.simulatedSeconds
        const waitingWeather = environmentAt(activeSettings, seconds)
        saveRun(storage, identity, run, cues, latestCue?.id ?? null, null, activeSettings, true, waitingWeather.localTime)
        const slot = loadRun(storage)
        assert.equal(slot.status, 'ready')
        const restored = slot.run
        assert(restored.passenger && restored.sim.state.doors)
        assert.deepEqual(restored.sim.state, state)
        assert.deepEqual(restored.cues.checkpoint(), cues.checkpoint())
        assert.deepEqual(restored.announcement, latestCue)
        assert.deepEqual(environmentAt(restored.environment, restored.sim.simulatedSeconds, restored.environmentClock), waitingWeather)
        run = restored.sim
        cues = restored.cues
        activeSettings = restored.environment
        restoredAtPlatform = true
      }
    }
    const finish = run.state
    assert.equal(finish.phase, 'complete',
      label + ' did not finish after ' + Math.round(run.simulatedSeconds) + ' seconds, next stop: ' + route.stations[finish.stationIndex].name)
    assert.deepEqual(finish.scores.map(score => score.stationIndex), route.calls.slice(1), label)
    assert(finish.scores.every(score => score.error <= (route.stations[score.stationIndex].gateTolerance ?? stopTolerance)), label)
    assert(sawRain && sawDrying && crossedMidnight && minimumGrip < .93, label)
    assert.equal(restoredAtPlatform, rate === 8, label)
    return { position: finish.position, elapsed: finish.elapsed, scores: finish.scores }
  }
  for (const route of Object.keys(driveServices).flatMap(driveRoutesFor)) {
    assert.deepEqual(runInDynamicWeather(route, 8), runInDynamicWeather(route, 1))
  }
  console.log('Seeded dynamic-weather ERL and MRT runs match at 1× and 8× in both directions, with open-door restores, wet adhesion and midnight rollover.')
  const ride = routes.airport
  const start = ride.stations.length - 2
  const tripAt = rate => {
    const instance = new TrainSimulation(ride, start, erlVehicle)
    let frames = 0
    while (instance.state.phase !== 'complete' && frames < 14_000) {
      instance.advance(.05, drivePassengerTrain, rate)
      frames++
    }
    assert.equal(instance.state.phase, 'complete', 'Terminal ride at ' + rate + '×')
    return { frames, position: instance.state.position, scores: instance.state.scores }
  }
  const normal = tripAt(1)
  for (const rate of [1.5, 2, 4, 8]) {
    const faster = tripAt(rate)
    assert.equal(faster.position, normal.position)
    assert.deepEqual(faster.scores, normal.scores)
    assert(Math.abs(faster.frames * rate - normal.frames) <= rate)
  }
  console.log('All four sightseeing time scales preserve the fixed-step arrival and score.')
  for (const service of ['transit', 'express']) {
    const model = new EmuModel(service, true)
    const ai = new EmuModel(service)
    const branding = service === 'express' ? 'KLIA Ekspres' : 'KLIA Transit'
    for (const train of [model, ai]) for (const [index, car] of train.cars.entries()) {
      const marking = car.getObjectByName(branding + ' exterior lettering')
      if (index !== 0 && index !== train.cars.length - 1) {
        assert.equal(marking, undefined)
        continue
      }
      assert.deepEqual(marking.children.map(mesh => Math.sign(mesh.position.x)), [-1, 1])
      assert.deepEqual(marking.children.map(mesh => mesh.rotation.y), [-Math.PI / 2, Math.PI / 2])
      assert(marking.children.every(mesh => mesh.position.y > 2.2))
    }
    assert.deepEqual(model.observation.coaches, [0, 1, 2, 3])
    assert.equal(ai.observation, undefined)
    assert(ai.cars.every(car => !car.getObjectByName('passenger-interior')))
    const displayMaterials = new Set()
    for (const car of model.cars) {
      const displayFaces = car.getObjectsByProperty('name', 'onboard-display-face')
      assert.equal(displayFaces.length, 4)
      assert.deepEqual(displayFaces.map(face => Math.sign(new Vector3(0, 0, 1).applyQuaternion(face.quaternion).z)), [-1, 1, -1, 1])
      for (const face of displayFaces) displayMaterials.add(face.material)
    }
    assert.equal(displayMaterials.size, 1)
    assert(ai.cars.every(car => !car.getObjectByName('onboard-displays')))
    const glazings = model.cars.map(car => car.getObjectByName('clear-glazing'))
    assert(glazings.every(glass => glass.material.transparent && glass.material === glazings[0].material))
    for (const car of model.cars) {
      assert.equal(car.getObjectByName('twenty-seat-saloon').count, 60)
      assert.equal(car.getObjectByName('folded-tables').count, 20)
      assert.equal(car.getObjectByName('headrest-covers').count, 20)
      assert.equal(car.getObjectByName('grab-poles').count, 4)
      const leaves = car.children.filter(child => child.name === 'passenger-door-leaf')
      assert.equal(leaves.length, 8)
      model.animateDoors(0)
      const closed = leaves.map(leaf => leaf.position.z)
      model.animateDoors(1)
      assert.equal(leaves.filter((leaf, index) => leaf.position.z !== closed[index]).length, 4)
      assert(leaves.every((leaf, index) => (leaf.position.x < 0) === (leaf.position.z !== closed[index])))
      model.animateDoors(0)
      assert.deepEqual(leaves.map(leaf => leaf.position.z), closed)
    }
  }
  console.log('Automatic passenger routes, saved rides and all four detailed coaches on both services passed.')
}

{
  const camera = new PhotoCamera({ x: 40, y: 15, z: 20 }, { x: 40, y: 15, z: 10 })
  assert(!camera.move(['forward', 'back'], 10))
  assert(camera.move(['forward', 'right'], 10))
  assert(Math.abs(Math.hypot(camera.position.x - 40, camera.position.z - 20) - 10) < 1e-8)
  camera.rotate(200, -100_000)
  assert.equal(camera.pitch, 1.48)
  camera.move(['forward'], 10_000)
  assert(Math.hypot(camera.position.x - 40, camera.position.z - 20) <= 165.00001)
  camera.move(['rise'], 10_000)
  assert.equal(camera.position.y, 120)
  camera.move(['sink'], 10_000)
  assert.equal(camera.position.y, 7)
  camera.zoom(-80)
  assert.equal(camera.fov, 24)
  camera.zoom(160)
  assert.equal(camera.fov, 84)
  console.log('Free camera movement, rotation and lens bounds passed.')
}
