import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { Group, Scene, MeshStandardMaterial, Vector3 } from 'three'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
const vite = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null }, appType: 'custom' })
let TrainSimulation, AnnouncementCues, routes, serviceRoutes, stopTolerance, Corridor, makeMappedScenery, RailTraffic, trainLength, sidingOffsetAt, EmuModel, diagramsFor, timetableCalls, formatServiceClock, readRuns, storeRun, roadOffsets, roadApproachLift, loadRun, saveRun, DrivingLesson, tutorialRoute, tutorialOrigin, lessonSteps, approachCue, defaultEnvironment, environmentAt, Atmosphere, dryWiperAngle, setWetSurface, tagWetSurface, erlVehicle, defineRoute, drivePassengerTrain, PhotoCamera, StationClearance, stationShoulder
try {
  const [physics, announcements, railway, geography, scenery, traffic, trainModel, schedule, records, roadSurface, saves, tutorial, environment, atmosphere, stops, rollingStock, routeModel, consist, passenger, camera] = await Promise.all([
    vite.ssrLoadModule('/src/engine/simulation.ts'),
    vite.ssrLoadModule('/src/audio/announcements.ts'),
    vite.ssrLoadModule('/src/routes/erl.ts'),
    vite.ssrLoadModule('/src/rendering/corridor.ts'),
    vite.ssrLoadModule('/src/rendering/corridor-mesh.ts'),
    vite.ssrLoadModule('/src/engine/traffic.ts'),
    vite.ssrLoadModule('/src/trains/emu-model.ts'),
    vite.ssrLoadModule('/src/gameplay/timetable.ts'),
    vite.ssrLoadModule('/src/gameplay/run-history.ts'),
    vite.ssrLoadModule('/src/rendering/road-surface.ts'),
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
  const oscillators = [], buffers = [], gainLevels = []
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
    createBuffer() { return { getChannelData: () => new Float32Array(4) } }
    createBufferSource() { const node = mockNode(); buffers.push(node); return node }
  }
  try {
    const audio = new TrainAudio()
    audio.horn('cab')
    assert.equal(oscillators.length, 0, 'Sound is off before the player enables it')
    assert.equal(await audio.toggle(), true)
    const [master, tractionGain, , brakeGain] = gainLevels
    audio.update(18, 3, 5, 'outside')
    const outsideBrake = brakeGain.value
    assert(outsideBrake > 0 && tractionGain.value > 0 && master.value > 0)
    audio.update(18, 3, 5, 'passenger')
    assert(brakeGain.value < outsideBrake, 'Coach acoustics attenuate the brake')
    audio.update(0, 0, 5, 'cab')
    assert.equal(brakeGain.value, 0)
    audio.horn('cab')
    audio.horn('cab')
    assert.equal(oscillators.length, 3, 'Rapid repeated horn input creates a single two-tone burst')
    assert(oscillators.slice(1).every(node => node.started && node.stopped))
    audio.doors(true, 'cab')
    assert.equal(buffers.length, 2)
    assert(buffers[1].started)
    assert.equal(await audio.toggle(), false)
    audio.doors(false, 'outside')
    assert.equal(buffers.length, 2, 'Muted doors add no audio sources')
    audio.dispose()
    const pending = new TrainAudio()
    const activation = pending.setEnabled(true)
    await pending.setEnabled(false)
    assert.equal(await activation, false, 'Muting during browser activation keeps sound off')
    pending.dispose()
  } finally {
    if (nativeAudio === undefined) delete globalThis.AudioContext
    else globalThis.AudioContext = nativeAudio
  }
  console.log('Horn, door sound, brake intensity and mute behavior passed.')
  const { qualityPresets, parseQuality, renderRatio } = await vite.ssrLoadModule('/src/rendering/quality.ts')
  assert.equal(parseQuality(null), 'high')
  assert.equal(parseQuality('constructor'), 'high')
  assert.deepEqual(Object.keys(qualityPresets).map(level => parseQuality(level)), ['low', 'medium', 'high', 'ultra'])
  assert.deepEqual(Object.keys(qualityPresets).map(level => renderRatio(level, 1)), [.65, .85, 1, 1.15])
  assert.deepEqual(Object.keys(qualityPresets).map(level => renderRatio(level, 3)), [1, 1.25, 1.6, 2])
  AnnouncementCues = announcements.AnnouncementCues
  routes = railway.routes
  serviceRoutes = railway.serviceRoutes
  const { integrateMotion } = await vite.ssrLoadModule('/src/physics/motion.ts')
  assert.equal(rollingStock.erlVehicle.maximumSpeedKmh, 140)
  let sampleMotion = { speed: 130 / 3.6, acceleration: 0, throttle: 4, brake: 0, emergency: false, intervention: false, grade: -.025 }
  for (let tick = 0; tick < 2400; tick++) {
    const motion = integrateMotion(rollingStock.erlVehicle, sampleMotion, 1 / 120)
    sampleMotion = { ...sampleMotion, speed: motion.nextSpeed, acceleration: motion.acceleration }
    assert(sampleMotion.speed * 3.6 <= 140.01, 'The governor respects 140 km/h on a descent')
  }
  assert(sampleMotion.speed * 3.6 >= 139.9)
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
  const { GeographicMap } = await vite.ssrLoadModule('/src/ui/geographic-map.tsx')
  for (const route of [routes.airport, routes.city, serviceRoutes.express.airport, serviceRoutes.express.city]) {
    const mini = position => renderToStaticMarkup(createElement(GeographicMap, { route, position, locale: 'en', next: route.calls[1] }))
    const markerX = markup => Number(markup.match(/cx="([\d.]+)"[^>]*data-testid="map-train"/)[1])
    assert(markerX(mini(0)) < markerX(mini(route.length)), route.id + ' mini-map must advance left to right')
    assert.equal(markerX(mini(route.length + 50)), markerX(mini(route.length)))
    const map = mini(route.stations[1].position)
    assert.equal((map.match(/class="map-stop/g) ?? []).length, route.stations.length)
    assert.equal((map.match(/pass-stop/g) ?? []).length, route.stations.length - route.calls.length)
    assert.equal((map.match(/next-stop/g) ?? []).length, 1)
  }
  console.log('HUD map position, station markers and orientation passed for both services and directions.')
  stopTolerance = stops.stopTolerance
  erlVehicle = rollingStock.erlVehicle
  defineRoute = routeModel.defineRoute
  drivePassengerTrain = passenger.drivePassengerTrain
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
  ;({ StationClearance, stationShoulder } = await vite.ssrLoadModule('/src/rendering/station-clearance.ts'))
  Corridor = geography.Corridor
  makeMappedScenery = scenery.makeMappedScenery
  ;({ RailTraffic, sidingOffsetAt } = traffic)
  trainLength = consist.consistLength(erlVehicle.consist)
  EmuModel = trainModel.EmuModel
  ;({ diagramsFor, timetableCalls, formatServiceClock } = schedule)
  ;({ readRuns, storeRun } = records)
  ;({ roadOffsets, roadApproachLift } = roadSurface)
  ;({ loadRun, saveRun } = saves)
  ;({ DrivingLesson, tutorialRoute, tutorialOrigin, lessonSteps, approachCue } = tutorial)
  ;({ defaultEnvironment, environmentAt } = environment)
  ;({ Atmosphere, dryWiperAngle, setWetSurface, tagWetSurface } = atmosphere)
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
  const diagram = scheduled ? diagramsFor(service, direction)[0] : null
  let sim = new TrainSimulation(route, startIndex, erlVehicle, true, diagram)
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
      assert(statSync(new URL('../public/pa/' + cue.id + '.wav', import.meta.url)).size > 10000)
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
  console.log(service, direction, { scheduled, startIndex, minutes: +(s.elapsed / 60).toFixed(2), km: +(route.length / 1000).toFixed(2),
    dwellChecks, scores: s.scores.map(score => score.total), errors: s.scores.map(score => +score.error.toFixed(2)), announcements: ids.length })
}
run('airport')
run('city')
run('airport', 4)
run('airport', 0, 'express')
run('city', 0, 'express')
for (const service of ['transit', 'express']) for (const direction of ['airport', 'city']) run(direction, 0, service, true)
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
assert.throws(() => timetableCalls(routes.airport, diagramsFor('express', 'airport')[0]), RangeError)
const properties = new Map()
const store = { getItem: key => properties.get(key) ?? null, setItem: (key, value) => properties.set(key, value) }
const record = { id: 'test', endMs: 0, service: 'express', direction: 'city', origin: 'KLIA T2', diagram: 'ke-c-0455',
  departure: '04:55', outcome: 'complete', score: 81, punctuality: 78, energyKWh: 245.1 }
storeRun(store, record)
storeRun(store, record)
assert.deepEqual(readRuns(store), [record])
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
  const diagram = diagramsFor('express', 'city')[1]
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
  const settings = { weather: 'dynamic', startMinute: 23 * 60 + 58, wipers: 'off' }
  const modes = [0, 78, 125, 305, 435].map(seconds => environmentAt(settings, seconds))
  assert.deepEqual(modes.map(frame => frame.condition), ['clear', 'overcast', 'storm', 'fog', 'clear'])
  assert.equal(modes[2].localTime, 5)
  assert.equal(modes[2].daylight, 0)
  assert.equal(modes[2].rain, 1)
  const transition = environmentAt(settings, 104)
  assert(transition.rain > 0 && transition.rain < 1)
  assert.equal(environmentAt(settings, 540).rain, 0)
  assert(environmentAt(settings, 125, 13 * 3600).daylight > .98)
  assert.equal(environmentAt(settings, 125, 0).localTime, 0)
  const route = serviceRoutes.express.city
  const diagram = diagramsFor('express', 'city')[0]
  const sim = new TrainSimulation(route, 0, erlVehicle, true, diagram)
  const cues = new AnnouncementCues(route.stations, 0, 'express')
  const storage = memorySlot()
  for (let tick = 0; tick < 1100; tick++) sim.advance(.12)
  const identity = { id: 'weather-test', service: 'express', direction: 'city', startIndex: 0, diagramId: diagram.id }
  saveRun(storage, identity, sim, cues, null, null, settings)
  const resumed = loadRun(storage).run
  assert.deepEqual(resumed.environment, settings)
  assert.deepEqual(environmentAt(resumed.environment, resumed.sim.simulatedSeconds, resumed.sim.state.timetable.time),
    environmentAt(settings, sim.simulatedSeconds, sim.state.timetable.time))
  const raw = JSON.parse(storage.encoded)
  delete raw.environment
  assert.deepEqual(loadRun({ getItem: () => JSON.stringify(raw) }).run.environment, defaultEnvironment)
  raw.environment = { ...settings, startMinute: 1440 }
  assert.equal(loadRun({ getItem: () => JSON.stringify(raw) }).status, 'invalid')

  const scene = new Scene(), rig = new Group(), cab = new Group()
  const sky = new Atmosphere(scene, rig, cab)
  const rain = environmentAt({ ...defaultEnvironment, weather: 'storm' }, 2.3)
  assert.notEqual(sky.update(rain, 0, false, true), dryWiperAngle)
  assert(rig.children[0].visible && cab.children[0].visible)
  assert.equal(sky.update(rain, 0, true, true), dryWiperAngle)
  assert(!rig.children[0].visible && !cab.children[0].visible)
  const rainGeometry = rig.children[0].geometry
  sky.setRenderRange(770, .38)
  sky.update(rain, 10, false, true)
  assert(sky.sky.scale.x < 1)
  assert.equal(rainGeometry.drawRange.count % 2, 0)
  assert(rainGeometry.drawRange.count < rainGeometry.getAttribute('position').count)
  const shortFog = scene.fog.density
  sky.setRenderRange(1550, 1)
  sky.update(rain, 10, false, true)
  assert.equal(sky.sky.scale.x, 1)
  assert.equal(rainGeometry.drawRange.count, rainGeometry.getAttribute('position').count)
  assert(scene.fog.density < shortFog)
  const dryVisibility = scene.fog.density
  const fog = environmentAt({ ...defaultEnvironment, weather: 'fog' }, 2.3)
  sky.update(fog, 10, false, false)
  assert(scene.fog.density > dryVisibility)
  sky.update(environmentAt(defaultEnvironment, 2.3, 0), 0, false, true)
  assert(sky.headlight.intensity > 400)
  assert.equal(sky.update({ ...rain, wipers: 'off' }, 0, false, true), dryWiperAngle)
  const pavement = tagWetSurface(new MeshStandardMaterial({ color: '#606060', roughness: .85 }), .25, .28)
  const dryColor = pavement.color.clone()
  setWetSurface(pavement, 1)
  assert(pavement.color.r < dryColor.r)
  assert.equal(pavement.roughness, .25)
  setWetSurface(pavement, 0)
  assert(pavement.color.equals(dryColor))
  assert.equal(pavement.roughness, .85)
  pavement.dispose()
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
  console.log('Independent route and injected vehicle integration passed.')
}

{
  function recordCruise(cruiseByLeg, { speed, limit, permitted, stationIndex }) {
    const kmh = speed * 3.6
    assert(kmh <= 140.001, 'Passenger driver exceeded the vehicle speed cap')
    const cruise = cruiseByLeg.get(stationIndex) ?? { peak: 0, streak: 0, longest: 0 }
    cruise.peak = Math.max(cruise.peak, kmh)
    cruise.streak = limit === 145 && permitted >= 140 && Math.round(kmh) === 140 ? cruise.streak + .12 : 0
    cruise.longest = Math.max(cruise.longest, cruise.streak)
    cruiseByLeg.set(stationIndex, cruise)
  }
  function verifyCruise(route, cruiseByLeg, traffic) {
    for (const stop of route.calls.slice(1)) {
      const { peak, longest } = cruiseByLeg.get(stop)
      assert(longest >= 1, `${route.service} ${route.direction} to ${route.stations[stop].name} (${traffic}): peak ${peak.toFixed(2)} km/h, cruise ${longest.toFixed(2)} s`)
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
      for (let tick = 0; tick < 48_000 && clearTrain.state.phase !== 'complete'; tick++) {
        clearTrain.advance(.12, drivePassengerTrain)
        recordCruise(cruiseByLeg, clearTrain.state)
        assert.notEqual(clearTrain.state.phase, 'overrun', 'Passenger driver overran on a clear track')
      }
      assert.equal(clearTrain.state.phase, 'complete', 'Clear-track passenger run did not finish')
      verifyCruise(route, cruiseByLeg, 'clear track')
    }
  }
  console.log('Both services and directions cruise at 140 km/h on every interstation leg, with and without default traffic.')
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
  const model = new EmuModel('transit', true)
  const car = model.cars[model.observation.car]
  assert.equal(car.getObjectByName('twenty-seat-saloon').count, 60)
  assert(car.getObjectByName('clear-glazing').material.transparent)
  const leaves = car.children.filter(child => child.name === 'passenger-door-leaf')
  const closed = leaves.map(leaf => leaf.position.z)
  model.animateDoors(1)
  assert.equal(leaves.filter((leaf, index) => leaf.position.z !== closed[index]).length, 4)
  assert(leaves.every((leaf, index) => (leaf.position.x < 0) === (leaf.position.z !== closed[index])))
  console.log('Four automatic passenger routes, station doors, saved ride and detailed observation coach passed.')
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

const asset = file => JSON.parse(readFileSync(new URL('../public/geography/' + file + '.json', import.meta.url), 'utf8'))
const maps = asset('corridor')
const model = new Corridor(asset('terrain'), maps)
const styles = ['sentral', 'tbs', 'metro', 'depot', 't1', 't2', 'gateway', 'platform', 'pier', 'hotel', 'tower', 'towerGlass']
for (const style of styles) assert(maps.buildings.some(entry => entry[2] === style))
for (const kind of ['road', 'rail', 'metro', 'walk', 'taxi', 'runway', 'river']) assert(maps.paths.some(entry => entry[1] === kind))
const mappedBuildings = new Map(maps.buildings.map(row => [row[1], row]))
const landmarks = [
  [154451439, 'KTM Mid Valley'], [922804567, 'Mid Valley Megamall'],
  [1164909158, 'Terminal A'], [1164909152, 'Terminal B'], [1164909156, 'Terminal C'], [1164909170, 'Terminal D'],
  [24668258, 'Sama-Sama Hotel'], [4504617, 'KLIA T1 · Satellite Building'],
  [1033454803, 'Pier J'], [1033454802, 'Pier K / L'],
]
for (const [id, label] of landmarks) assert.equal(mappedBuildings.get(id)?.[3], label)
const towerComponents = [866700358, 866700345, 866700346, 866700347, 866700348, 866700349, 866700350, 866700351, 866700357]
for (let i = 1; i < towerComponents.length; i++) {
  const previous = mappedBuildings.get(towerComponents[i - 1])
  const part = mappedBuildings.get(towerComponents[i])
  assert.deepEqual([part[0], part[6], part[7]], [previous[0], previous[6], previous[7]])
  assert(Math.abs(part[5] - previous[4]) <= 0.051, 'Control tower section must meet the preceding mapped section')
}
assert.deepEqual(roadOffsets([[0, 0, 0], [30, 0, 0], [30, 0, 30]], 4).map(pair => pair.map(value => value + 0)),
  [[0, 1], [-1, 1], [-1, 0]])
assert(roadOffsets([[0, 0, 0], [1, 0, 0], [0, 0, 0]], 4).flat().every(Number.isFinite))
assert.equal(roadApproachLift(0, 100, 4, 6), 4)
assert.equal(roadApproachLift(50, 100, 4, 6), 0)
assert.equal(roadApproachLift(100, 100, 4, 6), 6)

const groundApproach = [502, 'road', 0, 8, 2, [440, 0, 440, 545, 0, 545]]
const crossingBridge = [585, 'road', 1, 8, 2, [545, 0, 545, 630, 0, 630]]
const isolated = new Corridor(asset('terrain'), { buildings: [], areas: [], paths: [groundApproach, crossingBridge] })
const deckEndY = group => {
  const positions = group.children[0].geometry.getAttribute('position')
  const edge = []
  for (let i = 0; i < positions.count; i++) {
    if (positions.getX(i) === 545 && Math.abs(positions.getZ(i)) > 3.9) edge.push(positions.getY(i))
  }
  assert(edge.length)
  return edge
}
const joinSamples = []
for (const start of [0, 546]) {
  const group = new Group()
  makeMappedScenery(group, isolated.region(routes.airport, start, start + 546),
    (_reference, x) => ({ ground: 0, rail: 1, gap: Math.abs(x - 590), covered: false }),
    () => {}, () => ({ x: 0, z: 0 }))
  const endHeights = deckEndY(group)
  assert(endHeights.some(y => Math.abs(y - 8.9) < 0.001), 'Raised ramp and overpass surfaces must join across chunks')
  joinSamples.push(Math.max(...endHeights))
  group.children[0].geometry.dispose()
  group.children[0].material.dispose()
}
assert.equal(joinSamples[0], joinSamples[1], 'Guardrails must join across the chunk boundary')

{
  const route = routes.airport
  const envelope = new StationClearance(route, s => new Vector3(0, 0, s))
  const clip = envelope.forFootprint([-15, -15, 15, -15, 15, 15, -15, 15])
  assert(clip)
  assert.equal(clip([[0, 2, -3], [1, 2, -3], [1, 6, 3]]).length, 0, 'No building walls in the boarding space')
  const roof = [[-15, 10, -3], [15, 10, -3], [15, 10, 3]]
  assert.deepEqual(clip(roof), [roof], 'Overhead roof remains visible')
  const cross = clip([[-15, 2, -3], [15, 2, -3], [15, 2, 3]])
  assert(cross.flat().some(([x]) => x === -15) && cross.flat().some(([x]) => x === 15), 'Clipping keeps the outside of a crossing roof')
  assert(cross.flat().every(point => !envelope.contains(point, -.02)))
  assert(envelope.contains([0, 3, 210]), 'Running clearance continues beyond the end of the platform')
  assert(envelope.contains([-3.9, 3, 210]), 'The opposite track also stays clear')
  assert(!envelope.contains([6, 3, 210]), 'Approach clearance preserves buildings beyond the tracks')
  for (const station of route.stations) {
    assert.equal(stationShoulder(route, station.position + station.platformLength / 2), 1)
    assert.equal(stationShoulder(route, station.position + station.platformLength / 2 + 21), 0)
  }
}

let rendered = 0, clearedStations = 0, clippedVertices = 0
for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
  const envelope = new StationClearance(route, s => {
    const { x, z } = route.point(s)
    return new Vector3(x, route.elevation(s) + model.railDatum(route, s), z)
  })
  for (const station of route.stations) {
    const p = route.point(station.position)
    assert(envelope.contains([p.x, route.elevation(station.position) + model.railDatum(route, station.position) + 2, p.z]), station.name + ' was not covered by the clearance')
    clearedStations++
  }
  for (const station of route.stations) {
    assert(model.inspection(route, station.position), station.name)
  }
  for (let start = -546; start < route.length + 546; start += 546) {
    const region = model.region(route, start, start + 546)
    const group = new Group()
    makeMappedScenery(group, region, (reference, x, z) => {
      const position = model.position(route, reference)
      const rail = route.elevation(position) + model.railDatum(route, position)
      const track = route.point(position)
      const gap = Math.hypot(track.x - x, track.z - z)
      const covered = route.structures.some(([a, b, kind]) => kind === 'tunnel' && position >= a && position < b)
      return { ground: model.groundElevation(x, z), rail, gap, covered }
    }, () => {}, reference => route.point(model.position(route, reference)), envelope)
    const buildingMesh = group.getObjectByName('Mapped buildings')
    if (buildingMesh && region.buildings.some(building => envelope.forFootprint(building[8]))) {
      const stations = route.stations.filter(station => station.position >= start - 500 && station.position <= start + 1046)
      const centers = stations.map(station => route.point(station.position))
      const attribute = buildingMesh.geometry.getAttribute('position')
      for (let i = 0; i < attribute.count; i++) {
        const point = [attribute.getX(i), attribute.getY(i), attribute.getZ(i)]
        if (!centers.some(({ x, z }) => Math.hypot(x - point[0], z - point[2]) < 280)) continue
        assert(!envelope.contains(point, -.025), 'Building vertex crosses the platform clearance for ' + route.service + ' ' + route.direction)
        clippedVertices++
      }
    }
    for (const mesh of group.children) {
      const positions = mesh.geometry.getAttribute('position').array
      assert(positions.every(Number.isFinite), 'Nonfinite scenery vertex near kilometre ' + (start / 1000))
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    rendered += group.children.length
  }
}
assert.equal(clearedStations, 24)
assert(clippedVertices > 100)
console.log('Station clearance verified across 24 route/station combinations:', { checkedBuildingVertices: clippedVertices })
console.log('Mapped scenery verified in both directions:', { buildings: maps.buildings.length, paths: maps.paths.length, terrainMeshes: rendered })



