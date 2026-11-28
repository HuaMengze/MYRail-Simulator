import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { Group } from 'three'
import { createServer } from 'vite'
const vite = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null }, appType: 'custom' })
let TrainSimulation, AnnouncementCues, routes, serviceRoutes, stopTolerance, Corridor, makeMappedScenery, RailTraffic, trainLength, sidingOffsetAt, EmuModel
try {
  const [physics, announcements, railway, geography, scenery, traffic, trainModel] = await Promise.all([
    vite.ssrLoadModule('/src/physics.ts'),
    vite.ssrLoadModule('/src/announcements.ts'),
    vite.ssrLoadModule('/src/route.ts'),
    vite.ssrLoadModule('/src/corridor.ts'),
    vite.ssrLoadModule('/src/corridor-mesh.ts'),
    vite.ssrLoadModule('/src/traffic.ts'),
    vite.ssrLoadModule('/src/emu-model.ts'),
  ])
  TrainSimulation = physics.TrainSimulation
  AnnouncementCues = announcements.AnnouncementCues
  routes = railway.routes
  serviceRoutes = railway.serviceRoutes
  stopTolerance = railway.stopTolerance
  Corridor = geography.Corridor
  makeMappedScenery = scenery.makeMappedScenery
  ;({ RailTraffic, trainLength, sidingOffsetAt } = traffic)
  EmuModel = trainModel.EmuModel
} finally {
  await vite.close()
}
const step = 1 / 30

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
function run(direction, startIndex = 0, service = 'transit') {
  const route = serviceRoutes[service][direction], sim = new TrainSimulation(route, startIndex)
  const cues = new AnnouncementCues(route.stations, startIndex, service)
  const calls = route.calls.slice(route.calls.indexOf(startIndex) + 1)
  const variant = service === 'express' ? 'express-' : ''
  const bypassed = new Set()
  const ids = []
  let dwellChecks = 0
  assert.equal(sim.state.phase, 'ready')
  assert.equal(sim.state.position, route.stations[startIndex].position)
  assert.equal(sim.apply('doors'), 'doorsLocked')
  for (let iteration = 0; iteration < 180000; iteration++) {
    const state = sim.state
    const cue = cues.cue(state)
    if (cue) {
      ids.push(cue.id)
      assert(cue.ms && cue.en)
      assert(statSync(new URL('../public/pa/' + cue.id + '.wav', import.meta.url)).size > 10000)
    }
    const { position, speed, remaining, limit, nextLimit, limitDistance } = state
    const targetSpeed = Math.min(limit, state.permitted)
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
    } else {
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
  console.log(service, direction, { startIndex, minutes: +(s.elapsed / 60).toFixed(2), km: +(route.length / 1000).toFixed(2),
    dwellChecks, scores: s.scores.map(score => score.total), errors: s.scores.map(score => +score.error.toFixed(2)), announcements: ids.length })
}
run('airport')
run('city')
run('airport', 4)
run('airport', 0, 'express')
run('city', 0, 'express')
const missed = new TrainSimulation(routes.airport, 4)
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

const drive = new TrainSimulation(routes.airport)
const duplicate = new TrainSimulation(routes.airport)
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
assert.throws(() => new TrainSimulation(serviceRoutes.express.airport, 1), RangeError)
console.log('Fixed timestep, service braking slew and express starting station checks passed.')

const signalRun = new TrainSimulation(routes.airport, 0, undefined, false)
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
signalRun.signalling.setBlockOccupied(departure.id, false)
assert.equal(signalRun.state.signals.aspect, 'clear')
assert.equal(signalRun.apply('acknowledge'), 'protectionReset')
assert.equal(signalRun.state.protection, 'normal')

const redPass = new TrainSimulation(routes.airport, 0, undefined, false)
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

const caution = new TrainSimulation(routes.airport, 0, undefined, false)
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
    const flow = new RailTraffic(route, station)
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




const asset = file => JSON.parse(readFileSync(new URL('../public/geography/' + file + '.json', import.meta.url), 'utf8'))
const maps = asset('corridor')
const model = new Corridor(asset('terrain'), maps)
const styles = ['sentral', 'tbs', 'metro', 'depot', 't1', 't2', 'gateway']
for (const style of styles) assert(maps.buildings.some(entry => entry[2] === style))
for (const kind of ['road', 'rail', 'metro', 'walk', 'taxi', 'runway', 'river']) assert(maps.paths.some(entry => entry[1] === kind))
let rendered = 0
for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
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
    }, () => {}, reference => route.point(model.position(route, reference)))
    for (const mesh of group.children) {
      const positions = mesh.geometry.getAttribute('position').array
      assert(positions.every(Number.isFinite), 'Nonfinite scenery vertex near kilometre ' + (start / 1000))
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    rendered += group.children.length
  }
}
console.log('Mapped scenery verified in both directions:', { buildings: maps.buildings.length, paths: maps.paths.length, terrainMeshes: rendered })



