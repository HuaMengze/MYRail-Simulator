import { checkLighting } from './check-lighting.mjs'
import { checkBandar } from './check-bandar.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { BoxGeometry, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from 'three'
import { createServer } from 'vite'
import { checkMidValley } from './check-mid-valley.mjs'
import { checkAlignment } from './check-alignment.mjs'

const vite = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null }, appType: 'custom' })
let railway, geography, mesh, surface, clearance, salak, tunnel, overview, mrt, mrtScenery, mrtFleet, erlFleet, ground, terrainMesh, placement, platformLayout, interchange, wayfinding, weatherShelter, kliaPlatform, railwayView, putrajayaPlatform
try {
  [railway, geography, mesh, surface, clearance, salak, tunnel, overview, mrt, mrtScenery, mrtFleet, erlFleet, ground, terrainMesh, placement, platformLayout, interchange, wayfinding, weatherShelter, kliaPlatform, railwayView, putrajayaPlatform] = await Promise.all([
    vite.ssrLoadModule('/src/routes/erl.ts'),
    vite.ssrLoadModule('/src/rendering/corridor.ts'),
    vite.ssrLoadModule('/src/rendering/corridor-mesh.ts'),
    vite.ssrLoadModule('/src/rendering/road-surface.ts'),
    vite.ssrLoadModule('/src/rendering/station-clearance.ts'),
    vite.ssrLoadModule('/src/rendering/salak-platform.ts'),
    vite.ssrLoadModule('/src/rendering/tunnel-shell.ts'),
    vite.ssrLoadModule('/src/rendering/overview-camera.ts'),
    vite.ssrLoadModule('/src/routes/putrajaya.ts'),
    vite.ssrLoadModule('/src/rendering/putrajaya-scenery.ts'),
    vite.ssrLoadModule('/src/trains/putrajaya-fleet.ts'),
    vite.ssrLoadModule('/src/trains/erl-fleet.ts'),
    vite.ssrLoadModule('/src/rendering/corridor-ground.ts'),
    vite.ssrLoadModule('/src/rendering/corridor-terrain.ts'),
    vite.ssrLoadModule('/src/rendering/train-placement.ts'),
    vite.ssrLoadModule('/src/routes/platform-layout.ts'),
    vite.ssrLoadModule('/src/rendering/putrajaya-interchange.ts'),
    vite.ssrLoadModule('/src/routes/erl-wayfinding.ts'),
    vite.ssrLoadModule('/src/rendering/weather-shelter.ts'),
    vite.ssrLoadModule('/src/rendering/klia-t1-platform.ts'),
    vite.ssrLoadModule('/src/rendering/railway-view.ts'),
    vite.ssrLoadModule('/src/rendering/putrajaya-platform.ts'),
  ])
  const allRoutes = [...Object.values(railway.serviceRoutes).flatMap(Object.values), ...Object.values(mrt.putrajayaRoutes)]
  checkLighting(await vite.ssrLoadModule('/src/rendering/station-lighting.ts'),allRoutes)
  checkAlignment(allRoutes, await vite.ssrLoadModule('/src/routes/alignment.ts'),
    await vite.ssrLoadModule('/src/rendering/continuous-rail.ts'), platformLayout)
  const { destinationFor, updateTrafficExterior } = await vite.ssrLoadModule('/src/rendering/train-exterior.ts')
  for (const route of Object.values(railway.serviceRoutes).flatMap(Object.values)) {
    const train = erlFleet.createErlFleet(route.serviceId).opposing.model
    const front = train.cars[0].getObjectByName('ERL streamlined cab')
    const rear = train.cars.at(-1).getObjectByName('ERL streamlined cab')
    const working = { direction: -1, id: 'reverse' }
    const bladeAt = end => end.getObjectByName('ERL windscreen wiper').position.clone()
    const parked = bladeAt(front)
    assert.equal(destinationFor(route, 1), route.direction === 'airport' ? 'KLIA T2' : 'KL Sentral')
    const tick = (t, rain) => updateTrafficExterior(train, route, working, t, rain)
    tick(0, 1)
    tick(.52, 1)
    assert.equal(front.userData.destination, route.direction === 'airport' ? 'KL Sentral' : 'KLIA T2')
    assert.equal(rear.userData.destination, front.userData.destination)
    const wet = bladeAt(front)
    assert(wet.distanceTo(parked) > .05)
    assert.deepEqual(bladeAt(rear), parked)
    tick(.52, 1)
    assert.deepEqual(bladeAt(front), wet, 'Paused simulation must freeze the wipers')
    tick(3, 0)
    assert.deepEqual(bladeAt(front), parked, 'Park under cover')
    tick(3.5, 1)
    updateTrafficExterior(train, route, { direction: 1, id: 'new' }, 3.5, 1)
    assert.deepEqual(bladeAt(front), parked)
    assert.equal(front.userData.destination, destinationFor(route, 1))
    const skin = front.getObjectByName('ERL wraparound nose')
    const blades = front.getObjectsByProperty('name', 'ERL wiper blade segment')
    assert.equal(blades.length, 8)
    for (let step = 0; step <= 20; step++) {
      train.updateExterior('KL Sentral', step / 20)
      front.updateWorldMatrix(true, true)
      for (const blade of blades) {
        const eye = blade.getWorldPosition(new Vector3())
        const hit = new Raycaster(eye, new Vector3(0, 0, 1), 0, .09).intersectObject(skin)[0]
        assert(hit && hit.distance > .01, 'Wiper must follow the glass without crossing it')
      }
    }
    railwayView.RailwayView.prototype.disposeMeshes(train.root)
  }
  const { tunnelStationLight } = await vite.ssrLoadModule('/src/rendering/tunnel-profile.ts')
  for (const route of Object.values(railway.routes)) {
    const station = route.stations.find(stop => stop.id === 'sentral')
    const edge = station.position + station.platformLength / 2
    assert.equal(tunnelStationLight(route, station.position), 1)
    assert.equal(tunnelStationLight(route, edge + 22.5), .5)
    assert.equal(tunnelStationLight(route, edge + 45), 0)
  }
  const { RailSurfaces } = await vite.ssrLoadModule('/src/rendering/rail-surfaces.ts')
  const surfaces = new RailSurfaces()
  const tile = surfaces.get('tile')
  assert.equal(tile, surfaces.get('tile'))
  let disposed = 0
  tile.addEventListener('dispose', () => disposed++)
  railwayView.RailwayView.prototype.disposeMeshes(new Mesh(new BoxGeometry(), new MeshBasicMaterial({ map: tile })))
  assert.equal(disposed, 0, 'Shared platform tile survives chunk release')
  surfaces.dispose()
  assert.equal(disposed, 1)
  assert.notEqual(tile, surfaces.get('tile'))
  surfaces.dispose()
} finally {
  await vite.close()
}
const { routes, serviceRoutes } = railway
{
  const prototype = railwayView.RailwayView.prototype
  for (const [train, frontName, rearName] of [
    [erlFleet.createErlFleet('transit').player, 'ERL headlight lens', 'ERL tail light lens'],
    [erlFleet.createErlFleet('express').player, 'ERL headlight lens', 'ERL tail light lens'],
    [mrtFleet.createPutrajayaFleet().player, 'MRT angled lamp', 'MRT angled lamp'],
  ]) {
    const headlights = train.cars[0].getObjectsByProperty('name', frontName)
    const tailLights = train.cars.at(-1).getObjectsByProperty('name', rearName)
    if (frontName === 'ERL headlight lens') {
      for (const [car, end, lamps] of [[train.cars[0], -1, headlights], [train.cars.at(-1), 1, tailLights]]) {
        car.updateWorldMatrix(true, true)
        const skin = car.getObjectByName('ERL wraparound nose')
        const pos = skin.geometry.getAttribute('position')
        const p = new Vector3()
        for (let i = 0; i < pos.count; i++) {
          p.fromBufferAttribute(pos, i).applyMatrix4(skin.matrixWorld)
          assert(Math.abs(p.x) <= 1.401 && p.z * end >= 9.599 && p.z * end <= 11.001)
        }
        for (const lamp of lamps) {
          const origin = lamp.getWorldPosition(new Vector3())
          origin.z = end * 15
          const ray = new Raycaster(origin, new Vector3(0, 0, -end))
          assert.equal(ray.intersectObject(car, true)[0].object, lamp, 'Lamp must be visible from outside the nose')
        }
      }
    }
    assert.equal(headlights.length, 2)
    assert.equal(tailLights.length, 2)
    assert(headlights.every(lens => lens.material.color.g > .7 && lens.material.color.b > .5))
    assert(tailLights.every(lens => lens.material.color.r > .65 && lens.material.color.g < .25 && lens.material.color.b < .25))
    prototype.disposeMeshes(train.root)
  }
}

for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
  for (const [i, station] of route.stations.entries()) {
    const board = wayfinding.erlPlatformInfo(route, station)
    assert.equal(board.name, station.name)
    assert.equal(board.service, route.calls.includes(i) ? route.service : 'KLIA Transit')
    assert.equal(board.destination, i === 5 ? null : route.stations[5].name)
    if (station.id === 'salak') assert.equal(wayfinding.erlPlatformInfo(route, station, true).destination, route.stations[0].name)
    if (station.id === 'putrajaya') assert.equal(board.connection, 'MRT Putrajaya Line')
    if (station.id === 'bandar') assert.match(board.connection, /Terminal Bersepadu Selatan.*LRT Sri Petaling/)
    if (station.id === 'terminal1') assert.equal(board.platform, route.serviceId === 'transit' ? 'B' : 'A')
  }
}
assert.equal(wayfinding.erlPlatformInfo(mrt.putrajayaRoutes.southbound, mrt.putrajayaRoutes.southbound.stations[0]), undefined)
console.log('ERL platform service, destination, arrivals and interchange wording passed in both directions.')
const { Corridor } = geography
const { makeMappedScenery } = mesh
const { roadOffsets, roadApproachLift, smoothRoadGrade } = surface
const dip = [[0, 3, 0], [5, 2, 0], [10, 3, 0], [15, 3, 0]]
smoothRoadGrade(dip, [0, 5, 10, 15])
assert.deepEqual(dip.map(p => p[1]), [3, 2.45, 3, 3])
smoothRoadGrade(dip, [0, 5, 10, 15])
assert.deepEqual(dip.map(p => p[1]), [3, 2.45, 3, 3])
const { StationClearance, stationShoulder } = clearance
const { renderedStructures, makeTunnelShell, tunnelCrossSection } = tunnel
const { overviewPlatformAt, platformLens } = overview
const { RailwayWeatherShelter } = weatherShelter
{
  const cars = [{ position: new Vector3(4, 0, -40) }, { position: new Vector3(4, 0, 20) }]
  const train = { id: 'passing', speed: 30, model: { cars } }
  const ear = new Vector3(0, 0, 7)
  assert.deepEqual(placement.passingTrainSound(train, ear, new Vector3(1, 0, 0)),
    { id: 'passing', speed: 30, distance: 4, pan: 1 }, 'Use the closest point on the passing consist, not the front')
  assert.equal(placement.passingTrainSound(train, ear, new Vector3(-1, 0, 0)).pan, -1)
  assert.equal(placement.passingTrainSound(train, new Vector3(0, 0, 190), new Vector3(1, 0, 0)), undefined)
  assert.equal(placement.passingTrainSound({ ...train, speed: 0 }, ear, new Vector3(1, 0, 0)), undefined)
}
{
  const emptyRegion = { buildings: [], paths: [], areas: [] }
  const signalsBuilt = [], disposed = []
  const view = Object.assign(Object.create(railwayView.RailwayView.prototype), {
    quality: 'medium', lastChunk: NaN, chunks: new Map(), scene: new Group(), chunkSurfaces: new WeakMap(), signalHeads: new Map(),
    route: routes.airport, corridor: { region: () => emptyRegion },
    makeTerrain() {}, makeRailway() {}, makeScenery() {}, makeStructures() {}, makeSiding() {},
    applyQuality() {}, resize() {},
    makeSignals(_group, index) { signalsBuilt.push(index) },
    disposeMeshes(group) { disposed.push(group) },
  })
  const work = {}
  assert.equal(view.updateChunks(0, work), 4, 'Initial frames install all required chunks synchronously')
  assert.equal(view.updateChunks(405, work), 0)
  assert.equal(view.preparedChunk, undefined)
  assert.equal(view.updateChunks(410, work), 0)
  const pending = view.preparedChunk
  assert.equal(pending.index, 3)
  assert.equal(pending.group.parent, null)
  assert.equal(pending.mapped, false)
  view.updateChunks(411, work)
  assert.equal(pending.mapped, true)
  assert(!signalsBuilt.includes(3), 'Only visible chunks publish signal heads')
  assert.equal(view.updateChunks(546, work), 1)
  assert.equal(view.chunks.get(3), pending.group)
  assert.equal(pending.group.parent, view.scene)
  assert.equal(signalsBuilt.filter(index => index === 3).length, 1)
  view.updateChunks(1000, work)
  const abandoned = view.preparedChunk.group
  assert.equal(view.updateChunks(546 * 12, work), 4, 'A seek fills its new scene immediately')
  assert(disposed.includes(abandoned))
  assert.equal(view.preparedChunk, undefined)
  assert.equal(view.scene.children.length, 4)

  const restorePosition = 546 * 12 + 410
  view.updateChunks(restorePosition, work)
  const beforeQualityChange = view.preparedChunk.group
  view.setQuality('ultra')
  assert(disposed.includes(beforeQualityChange), 'A quality change disposes its invisible chunk')
  assert.equal(view.preparedChunk, undefined)
  assert.equal(view.updateChunks(restorePosition, work), 1, 'Ultra fills its longer visible range immediately')
  assert.equal(view.scene.children.length, 5)
  view.updateChunks(restorePosition, work)
  const beforeReset = view.preparedChunk.group
  view.clearChunks()
  assert(disposed.includes(beforeReset), 'Resetting scenery also releases its invisible chunk')
  assert.equal(view.scene.children.length, 0)
}
{
  const room = new Group(), box = new BoxGeometry(), matrix = new Matrix4(), point = new Vector3()
  for (const route of Object.values(serviceRoutes).flatMap(Object.values)) {
    const station = route.stations.find(station => station.id === 'terminal1')
    const cover = new RailwayWeatherShelter(route, renderedStructures(route))
    const halls = cover.airportAtStation(station)
    assert(halls.length > 0)
    kliaPlatform.furnishKliaT1Platform(room, box, (s, x, y) => new Vector3(-x, y, s), station.position, platformLayout.boardingHeight, halls)
    const fittings = room.getObjectByName('KLIA T1 waiting platform')
    assert.equal(fittings.children.length, 8)
    for (const mesh of fittings.children) {
      assert(mesh instanceof InstancedMesh && mesh.count > 0)
      for (let instance = 0; instance < mesh.count; instance++) {
        mesh.getMatrixAt(instance, matrix)
        const vertices = mesh.geometry.getAttribute('position')
        for (let vertex = 0; vertex < vertices.count; vertex++) {
          point.fromBufferAttribute(vertices, vertex).applyMatrix4(matrix)
          assert(point.x >= 2.02 && point.x <= 8.13, 'Keep the fitting on the platform and clear of both tracks')
          assert(halls.some(({ from, to }) => point.z >= from - .02 && point.z <= to + .02))
        }
      }
      if (mesh.geometry !== box) mesh.geometry.dispose()
      mesh.material.dispose()
      mesh.dispose()
    }
    room.remove(fittings)
  }
  box.dispose()
}
for (const route of [...Object.values(routes), ...Object.values(mrt.putrajayaRoutes)]) {
  const structures = renderedStructures(route)
  const shelter = new RailwayWeatherShelter(route, structures)
  const frame = s => ground.corridorFrame(route, { railDatum: () => 0 }, s)
  const fromWorld = (s, x, y, near) => {
    const center = frame(s)
    return shelter.fromWorld({ x: center.x + center.nx * x, y: center.y + y, z: center.z + center.nz * x }, near, frame)
  }
  const airportTerminalOne = route.stations.find(station => station.id === 'terminal1')
  const towardsT2 = route.direction === 'city' ? -1 : 1
  const [portal, end] = airportTerminalOne
    ? structures.find(([from, to, kind]) => {
      const bore = airportTerminalOne.position + towardsT2 * 1550
      return kind === 'tunnel' && from < bore && bore < to
    })
    : structures.find(([from, to, kind]) => kind === 'tunnel' && from > 25 && to - from > 100)
  const mouth = towardsT2 === -1 ? end : portal
  const inside = mouth + towardsT2 * 35
  const outside = mouth - towardsT2 * 2
  const { right, ceiling } = tunnelCrossSection(route, inside)
  assert.equal(shelter.at([inside, 0, 3.2]), 'tunnel')
  assert.equal(shelter.at([outside, 0, 3.2]), 'open')
  assert.equal(fromWorld(inside, 0, 3.2, outside), 'tunnel', 'A photo eye can enter the bore while the train is outside')
  assert.equal(fromWorld(outside, 0, 3.2, inside), 'open', 'A photo eye can move out while the train stays underground')
  assert.equal(fromWorld(inside, 0, ceiling + 4, inside), 'open')
  assert.equal(shelter.at([inside, right + 3, 3.2]), 'open')
  assert.equal(shelter.at([end - 2, 0, 3.2]), 'tunnel')
  if (airportTerminalOne) assert.equal(shelter.at([airportTerminalOne.position, 0, 3.2]), 'roof')
  for (const station of route.stations.filter(station => /^terminal[12]$/.test(station.id))) {
    for (const roof of shelter.airportAtStation(station)) {
      const center = (roof.from + roof.to) / 2
      assert.equal(shelter.at([center, 0, 3.2]), 'roof')
      assert.equal(fromWorld(center, 0, 3.2, center - 45), 'roof')
      assert.equal(fromWorld(center, 0, roof.height + 2, center - 45), 'open')
      assert.equal(shelter.at([center, roof.center + roof.width / 2 + 2, 3.2]), 'open')
      assert(!structures.some(([start, end, kind]) => kind === 'tunnel' && start < roof.to && end > roof.from))
    }
  }
  const mrtStation = route.stations.find(station => station.structure === 'elevated' && station.id !== 'mrt-py-35')
  if (mrtStation) {
    assert.equal(shelter.at([mrtStation.position, 0, 3.2]), 'roof')
    assert.equal(shelter.at([mrtStation.position, 0, 8.8]), 'open')
  }
}
console.log('Rain shelter follows camera position above, beside and inside both railway corridors in both directions.')
const terrainCell = 40
const cellKey = (x, z) => x + ',' + z
function terrainProbes(route, frame, structures, from = 0, to = route.length) {
  const probes = new Map()
  for (let s = from; s < to; s += 1.25) {
    const covered = structures.some(([a, b, kind]) => kind === 'tunnel' && a <= s && s < b)
    const platform = route.stations.find(stop => Math.abs(s - stop.position) <= stop.platformLength / 2)
    const { x, z, y, nx, nz } = frame(s)
    const other = platformLayout.opposingTrackOffset(route, s)
    const lift = platformLayout.opposingTrackHeight(route, s)
    const coveredPlatform = platform && route.fullSceneryClearance
    const offsets = covered || coveredPlatform ? [-8, -7, -5, -3, other + 3.1] : []
    offsets.push(-1.5, 0, 1.5, other - 1.5, other, other + 1.5)
    if (covered || coveredPlatform) offsets.push(7, 9, 10)
    if (covered) offsets.push(other + 5.9)
    if (platform?.platformLayout?.kind === 'side') offsets.push(other + 5, other + 8)
    for (const offset of offsets) {
      const px = x + nx * offset, pz = z + nz * offset
      const key = cellKey(Math.floor(px / terrainCell), Math.floor(pz / terrainCell))
      const sample = { x: px, z: pz, y: y + Math.min(0, lift), s, top: covered ? 7.12 + Math.abs(lift) : 8.55 }
      const list = probes.get(key)
      if (list) list.push(sample)
      else probes.set(key, [sample])
    }
  }
  return probes
}

function assertTerrainClear(route, geometry, probes) {
  const positions = geometry.attributes.position.array, faces = geometry.index.array
  for (let i = 0; i < faces.length; i += 3) {
    const a = 3 * faces[i], b = 3 * faces[i + 1], c = 3 * faces[i + 2]
    const x = positions[a], y = positions[a + 1], z = positions[a + 2]
    const ux = positions[b] - x, uz = positions[b + 2] - z
    const vx = positions[c] - x, vz = positions[c + 2] - z
    const det = ux * vz - uz * vx
    if (Math.abs(det) < 1e-7) continue
    const xMin = Math.floor(Math.min(x, positions[b], positions[c]) / terrainCell)
    const xMax = Math.floor(Math.max(x, positions[b], positions[c]) / terrainCell)
    const zMin = Math.floor(Math.min(z, positions[b + 2], positions[c + 2]) / terrainCell)
    const zMax = Math.floor(Math.max(z, positions[b + 2], positions[c + 2]) / terrainCell)
    for (let ix = xMin; ix <= xMax; ix++) for (let iz = zMin; iz <= zMax; iz++) {
      for (const probe of probes.get(cellKey(ix, iz)) ?? []) {
        const dx = probe.x - x, dz = probe.z - z
        const u = (dx * vz - dz * vx) / det, v = (ux * dz - uz * dx) / det
        if (u < 0 || v < 0 || u + v > 1) continue
        const lift = y + u * (positions[b + 1] - y) + v * (positions[c + 1] - y) - probe.y
        assert(lift <= -.335 || lift >= probe.top, `Terrain intersects ${route.direction} clearance at ${probe.s} m (rail offset ${lift} m)`)
      }
    }
  }
}

{
  const train = mrtFleet.createPutrajayaFleet().player
  assert.equal(train.root.getObjectsByProperty('name', 'pantograph arm').length, 0)
  assert.equal(train.root.getObjectsByProperty('name', 'Putrajaya streamlined cab end').length, 2)
  for (const car of train.cars) {
    const leaves = car.getObjectsByProperty('name', 'passenger-door-leaf')
    assert.equal(leaves.length, 16)
    assert.equal(leaves.filter(leaf => leaf.position.x < 0).length, 8)
    assert(car.getObjectByName('longitudinal-seats'))
  }
  const leaves = train.cars[0].getObjectsByProperty('name', 'passenger-door-leaf')
  const closed = leaves.map(leaf => leaf.position.z)
  train.animateDoors(1)
  leaves.forEach((leaf, index) => assert.equal(Math.abs(leaf.position.z - closed[index]) > .6, leaf.position.x < 0))
  train.animateDoors(0)
  assert.deepEqual(leaves.map(leaf => leaf.position.z), closed)
  train.animateDoors(1, 'right')
  leaves.forEach((leaf, index) => assert.equal(Math.abs(leaf.position.z - closed[index]) > .6, leaf.position.x > 0))
  train.animateDoors(0, 'right')
  assert.equal(erlFleet.createErlFleet('transit').player.root.getObjectsByProperty('name', 'pantograph arm').length, 2)
  const terrain = JSON.parse(readFileSync(new URL('../public/geography/putrajaya-terrain.json', import.meta.url)))
  const geometry = JSON.parse(readFileSync(new URL('../public/geography/putrajaya-corridor.json', import.meta.url)))
  assert(geometry.paths.some(row => row[1] === 'footway' && row[2] === 0))
  assert(geometry.paths.filter(row => row[0] > 5000).every(row => row[5].some((value, index) => index % 3 === 2 && value > 0)),
    'Each mapped road and walkway needs per-vertex route chainage for elevation')
  assert.equal(Buffer.from(terrain.heights, 'base64').length, 2 * terrain.width * terrain.height)
  const scenery = mrtScenery.createPutrajayaScenery(terrain, geometry)
  const referenceRoute = mrt.putrajayaRoutes.southbound
  const reference = referenceRoute.stations.at(-1).position
  const trainPlacement = new placement.TrainPlacement()
  let mappedTriangles = 0
  for (const route of Object.values(mrt.putrajayaRoutes)) {
    const frontOffset = placement.trainFrontOffset(route, train.layout)
    for (const station of route.stations) {
      for (const direction of [1, -1]) for (const error of [-12, 0, 12]) {
        const front = station.position + error + direction * frontOffset
        trainPlacement.place(train, front, direction, s => new Vector3(0, 0, s - station.position))
        for (const car of train.cars) {
          for (const door of car.getObjectsByProperty('name', 'passenger-door-leaf')) {
            const along = door.getWorldPosition(new Vector3()).z
            assert(Math.abs(along) + door.scale.z / 2 < station.platformLength / 2,
              `${station.name} door extends beyond the platform at error ${error} m`)
          }
        }
      }
    }
    const terminal = route.stations.find(station => station.name === 'Putrajaya Sentral')
    assert.equal(scenery.position(route, reference), terminal.position)
    const region = scenery.region(route, terminal.position - 430, terminal.position + 430)
    const terminalBuilding = region.buildings.find(building => building[3] === 'PY41 Putrajaya Sentral')
    assert.equal(terminalBuilding?.[2], 'mrt-terminal')
    const sierra = route.stations.find(station => station.name === '16 Sierra')
    const sierraRegion = scenery.region(route, sierra.position - 160, sierra.position + 160)
    assert(sierraRegion.nearbyBuildings.some(row => row[3] === 'PY38 16 Sierra'), 'Keep the real footprint for scenery placement')
    assert(!sierraRegion.buildings.some(row => row[3] === 'PY38 16 Sierra'), 'Do not render a second station shell')
    assert(region.buildings.some(building => building[3] === 'Park N Ride Presint 7'))
    assert(region.paths.length > 20)
    const rendered = new Group()
    const structures = renderedStructures(route)
    const heightAt = s => route.elevation(s) + scenery.railDatum(route, s)
    const envelope = new StationClearance(route, s => {
      const { x, z } = route.point(s)
      return new Vector3(x, heightAt(s), z)
    }, structures)
    const reverse = Object.values(mrt.putrajayaRoutes).find(other => other !== route)
    const modelled = platformLayout.laidOutStations(route)
    assert.equal(modelled.filter(station => station.structure === 'elevated' && station.platformLayout.kind === 'island').length, 21)
    assert.deepEqual(modelled.filter(station => station.structure === 'underground' && station.platformLayout.kind === 'island').map(station => station.name).sort(),
      ['Chan Sow Lin', 'Conlay', 'Hospital Kuala Lumpur', 'Raja Uda', 'Sentul Barat', 'Titiwangsa'])
    assert.deepEqual(modelled.filter(station => station.structure === 'trench').map(station => station.name), ['Jalan Ipoh'])
    assert.deepEqual(modelled.filter(station => station.platformLayout.kind === 'side').map(station => station.name).sort(),
      ['Kampung Selamat', 'Kentonmen', 'Sri Damansara Sentral', 'Sungai Besi'])
    assert.equal(modelled.length,36)
    assert.deepEqual(modelled.filter(station => station.platformLayout.kind === 'split').map(s=>s.name), ['Kwasa Damansara'])
    const stacked = modelled.filter(station => station.platformLayout.kind === 'stacked')
    assert.deepEqual(stacked.map(station => station.name).sort(), ['Ampang Park', 'Persiaran KLCC', 'Tun Razak Exchange'])
    for (const station of modelled) {
      const { platformLength, position: stop, platformLayout: { trackSpacing: gap, kind } } = station
      const reverseStop = reverse.stations.find(peer => peer.id === station.id)
      const peer = reverse.point(reverseStop.position)
      const { x, y, z, nx, nz } = ground.corridorFrame(route, scenery, stop)
      const right = x + nx * gap, forward = z + nz * gap
      const lift = platformLayout.opposingTrackHeight(route, stop)
      assert(Math.hypot(right - peer.x, forward - peer.z) < 5.2, station.name + ' adjacent rail follows the mapped station position')
      assert(envelope.contains([right, y + 2 + lift, forward]), station.name + ' adjacent rail has clearance')
      if (kind === 'side') {
        assert.equal(platformLayout.sidePlatformShoulder(route, stop), 1)
        assert(envelope.contains([x + nx * (gap + 8), y + 2, z + nz * (gap + 8)]), station.name + ' far platform has clearance')
      }
      const covering = station.structure === 'elevated' ? 'bridge' : 'tunnel'
      assert(structures.some(([from, to, kind]) => kind === covering && from < stop - platformLength / 2 && to > stop + platformLength / 2))
      if (covering === 'tunnel') {
        const hall = new Group()
        makeTunnelShell(hall, route, (s, lateral, height) => new Vector3(lateral, height, s), stop - 8, stop + 8, false, false)
        const wall = hall.children[0].geometry.getAttribute('position')
        const rightmost = Math.max(...Array.from({ length: wall.count }, (_, i) => wall.getX(i)))
        assert(rightmost > gap + 5.9, station.name + ' tunnel wall must sit beyond the opposite track')
        const floor = Math.min(0, lift) - .28
        assert(Math.abs(wall.getY(6) - floor) < 1e-5 && Math.abs(wall.getY(7) - floor) < 1e-5,
          station.name + ' floor seals the space below both tracks')
        assert(envelope.contains([x + nx * (gap + 5.9), y + 2, z + nz * (gap + 5.9)]))
        if (kind === 'stacked') {
          assert.equal(lift, route.direction === 'northbound' ? 9 : -9)
          assert.equal(station.platformLayout.level, route.direction === 'northbound' ? 'lower' : 'upper')
          const slab = hall.getObjectByName('Stacked platform slab').geometry.getAttribute('position')
          const upper = Math.max(0, lift)
          assert(Math.abs(slab.getY(0) - (upper - .28)) < 1e-5)
          assert(Math.abs(slab.getY(6) - (upper - .58)) < 1e-5)
        }
        for (const mesh of hall.children) { mesh.geometry.dispose(); mesh.material.dispose() }
      }
      if (kind === 'split') {
        assert.equal(lift, route.direction === 'northbound' ? -9 : 9)
        for (let i=-520;i<=520;i++) {
          const dx = platformLayout.opposingTrackOffset(route,stop+i)
          const dy = platformLayout.opposingTrackHeight(route,stop+i)
          assert(Math.abs(dx)>=3.75 || Math.abs(dy)>6.3, 'PY01 track envelopes intersect at '+i)
        }
      } else if (kind !== 'stacked') for (const orientation of [-1, 1]) {
        const edge = stop + orientation * platformLength / 2
        assert.equal(platformLayout.opposingTrackOffset(route, edge), gap)
        assert(platformLayout.opposingTrackOffset(route, edge + orientation * 80) < gap)
        assert.equal(platformLayout.opposingTrackOffset(route, edge + orientation * 161), platformLayout.parallelTrackSpacing)
      }
    }
    assert.equal(route.stations.filter(station => station.structure === 'underground').length, 9)
    assert.deepEqual(route.stations.filter(station => station.structure === 'trench').map(station => station.name), ['Jalan Ipoh'])
    assert.equal(route.stations.filter(station => station.structure === 'elevated').length, 26)
    for (let s = 0; s < route.length; s += 80) {
      const { x, z } = route.point(s)
      assert(envelope.contains([x, heightAt(s) + 2, z]), `${route.direction} running clearance at ${s} m`)
    }
    const labels = []
    makeMappedScenery(rendered, { ...region, buildings: [terminalBuilding], paths: [], areas: [] }, (reference, x, z) => {
      const s = scenery.position(route, reference), p = route.point(s)
      return { ground: scenery.groundElevation(x, z), rail: heightAt(s), gap: Math.hypot(x - p.x, z - p.z) }
    }, name => labels.push(name), s => route.point(scenery.position(route, s)), envelope)
    assert.deepEqual(labels, ['MRT Putrajaya Sentral · PY41'], route.direction)
    const walls = rendered.getObjectByName('Mapped buildings')
    const towardMrt = new Vector3(1, 0, 0)
    const acrossEntrance = (x, y, z) => new Raycaster(new Vector3(x, y, z), towardMrt, 0, 9)
      .intersectObject(walls).length
    assert(!acrossEntrance(-1705, 31.2, 22525.4), 'The transfer doorway stays open through the mapped MRT wall')
    assert(acrossEntrance(-1705, 31.2, 22518.4), 'The wall beside the transfer doorway stays enclosed')
    const vertices = rendered.getObjectByName('Mapped buildings').geometry.getAttribute('position')
    for (let i = 0; i < vertices.count; i++) {
      assert(!envelope.contains([vertices.getX(i), vertices.getY(i), vertices.getZ(i)], -.025),
        route.direction + ' Putrajaya terminal geometry intrudes into the running envelope')
    }
    const stationHeights = route.stations.map(({ position, name }) => {
      const { x, z } = route.point(position)
      assert(x > terrain.x0 + 1000 && x < terrain.x0 + terrain.step * (terrain.width - 1) - 1000)
      assert(z > terrain.z0 + 1000 && z < terrain.z0 + terrain.step * (terrain.height - 1) - 1000)
      const stationRegion = scenery.region(route, position - 460, position + 460)
      assert(stationRegion.nearbyBuildings.some(row => Math.hypot(row[6] - x, row[7] - z) < 425),
        route.direction + ' ' + name + ' needs a mapped building nearby')
      assert(stationRegion.paths.some(row => row[5].some((east, i, points) =>
        i % 3 === 0 && Math.hypot(east - x, points[i + 1] - z) < 425)),
        route.direction + ' ' + name + ' needs a mapped road or walkway nearby')
      return scenery.groundElevation(x, z)
    })
    assert(Math.max(...stationHeights) - Math.min(...stationHeights) > 25, 'MRT ground relief must reach every station')
    for (let s = 80; s <= route.length; s += 80) {
      const previous = scenery.railDatum(route, s - 80)
      const current = scenery.railDatum(route, s)
      assert(Math.abs(previous - current) <= 2.41, 'MRT rail datum must filter steep terrain changes')
    }
    const frame = s => ground.corridorFrame(route, scenery, s)
    const probes = terrainProbes(route, frame, structures)
    for (let start = -546; start < route.length + 546; start += 546) {
      const group = new Group()
      const region = scenery.region(route, start, start + 546)
      const terrainGeometry = terrainMesh.corridorTerrainGeometry(route, scenery, structures, frame, start, start + 546, region, envelope)
      assertTerrainClear(route, terrainGeometry, probes)
      terrainGeometry.dispose()
      makeMappedScenery(group, region,
        (ref, x, z) => ground.mappedHeight(route, scenery, structures, frame, ref, x, z),
        () => {}, ref => route.point(scenery.position(route, ref)), envelope)
      for (const mesh of group.children) {
        const contains = mesh.name === 'Mapped buildings' ? envelope.contains.bind(envelope) : envelope.containsSurface.bind(envelope)
        const coordinates = mesh.geometry.getAttribute('position').array
        for (let i = 0; i < coordinates.length; i += 9) {
          const a = [coordinates[i], coordinates[i + 1], coordinates[i + 2]]
          const b = [coordinates[i + 3], coordinates[i + 4], coordinates[i + 5]]
          const c = [coordinates[i + 6], coordinates[i + 7], coordinates[i + 8]]
          const center = a.map((value, axis) => (value + b[axis] + c[axis]) / 3)
          for (const point of [a, b, c, center]) {
            assert(point.every(Number.isFinite))
            assert(!contains(point, -.04), `${route.direction} at km ${start / 1000}: ${mesh.name || 'mapped surface'} at ${point}`)
          }
          mappedTriangles++
        }
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    }
  }
  assert(mappedTriangles > 10_000)
  console.log('MRT terrain clearance verified at 1.25 m intervals on both tracks and through station and tunnel shoulders.')
  console.log('MRT mapped geometry clearance verified in both directions:', { mappedTriangles })
}
{
  const route = mrt.putrajayaRoutes.southbound
  const envelope = new StationClearance(route, s => new Vector3(0, 0, s), [], {
    track: s => new Vector3(45, 6, s), stop: 600,
  })
  assert(envelope.intersectsScenery(5, 600, -2, 12, 3), 'The tree trunk can be outside the right-of-way while the crown intrudes')
  assert(!envelope.intersectsScenery(12, 600, -2, 12, 3), 'Preserve neighboring trees clear of both tracks')
  assert(!envelope.intersectsScenery(45, 600, -5, 4, 2), 'Preserve a low tree under the interchange approach')
  assert(envelope.intersectsScenery(45, 600, -2, 9, 2), 'Keep the adjacent elevated track clear of tall vegetation')
  const clip = envelope.forMappedSurface([10, 592, 10, 608], 10)
  const roadCorner = [[2, 4, 599], [2.2, 4, 601], [2.2, 4, 603]]
  assert.deepEqual(clip(roadCorner), [], 'A mitred road corner can reach the railway even if its straight sides cannot')
}
assert(platformLens(180, 45) < platformLens(90, 45), 'The fixed camera zoom compensates for distance')
assert.equal(platformLens(10, 35), 35, 'The lens stops at the wide field of view')

{
  const station = new Group(), signs = []
  salak.makeSalakPlatforms(station, (position, lateral, height) => new Vector3(-lateral, height, position),
    0, 0, 170, (...point) => signs.push(point))
  const roofs = station.getObjectsByProperty('name', 'Salak Tinggi wave canopy')
  assert.equal(roofs.length, 2)
  assert.equal(signs.length, 4)
  for (const roof of roofs) {
    assert(roof.material.userData.wetSurface, 'The canopy material responds to accumulated rain')
    const p = roof.geometry.getAttribute('position')
    const maxHeight = (min, max) => {
      let highest = 0
      for (let i = 0; i < p.count; i++) if (Math.abs(p.getZ(i)) >= min && Math.abs(p.getZ(i)) <= max) highest = Math.max(highest, p.getY(i))
      return highest
    }
    assert(maxHeight(2, 7) > 9)
    assert(maxHeight(29, 39) < 5.8)
    assert(maxHeight(59, 64) > maxHeight(29, 39) + 1.3)
    for (let i = 0; i < p.count; i++) {
      assert(Math.abs(p.getZ(i)) > 2.4, 'Keep the crossing clear of the canopy')
      const lateral = -p.getX(i)
      assert(lateral <= -2 || lateral >= 5.9, 'Keep the two track envelopes clear')
    }
  }
}

const asset = file => JSON.parse(readFileSync(new URL('../public/geography/' + file + '.json', import.meta.url), 'utf8'))
const maps = asset('corridor')
const model = new Corridor(asset('terrain'), maps)
let doorChecks=0, maxStep=0, maxGap=0, minGap=Infinity
for (const route of [...Object.values(serviceRoutes.transit), ...Object.values(serviceRoutes.express), ...Object.values(mrt.putrajayaRoutes)]) {
  const isMrt = route.serviceId === 'mrt-putrajaya'
  const train = isMrt ? mrtFleet.createPutrajayaFleet().player : erlFleet.createErlFleet(route.serviceId).player
  const corridor = isMrt ? mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain')) : model
  const structures = renderedStructures(route)
  const half = (train.layout.carLength + train.layout.carPitch * (train.cars.length - 1)) / 2
  const view = Object.assign(Object.create(railwayView.RailwayView.prototype), {
    route, corridor, structures, playerTrain: train, playerFrontOffset: placement.trainFrontOffset(route, train.layout),
    shelter: new weatherShelter.RailwayWeatherShelter(route, structures),
    makeErlWayfinding() {}, sign(group) { group.add(new Group()) },
  })
  for (const index of route.calls) {
    const station = route.stations[index], scene = new Group()
    const doc = globalThis.document
    if (station.id === 'terminal1') globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, fillText() {} }) }) }
    try { view.makeStation(scene, station) } finally {
      if (doc === undefined) delete globalThis.document
      else globalThis.document = doc
    }
    scene.updateMatrixWorld(true)
    if (station.platformLayout?.kind === 'split') {
      const start = station.position - 520, end = station.position + 520
      view.makeStructures(scene,start,end)
      scene.updateMatrixWorld(true)
      const down = new Vector3(0,-1,0)
      for (let d=-60; d<=500; d+=3) {
        const s = station.position + d*(route.direction==='southbound'?1:-1)
        for (const [x,y] of [[0,0],[platformLayout.opposingTrackOffset(route,s),platformLayout.opposingTrackHeight(route,s)]]) {
          for (const u of [-1.45,0,1.45]) {
            const origin = view.track(s,x+u,y+4.25)
            const point = new Raycaster(origin,down,0,5.55).intersectObject(scene,true)[0]
            assert(point && point.distance>4.35, route.direction+' Kwasa deck gap or obstruction at '+[d,x,u,point?.distance])
          }
        }
      }
    }
    const marker = scene.getObjectByName('Platform stop marker')
    assert(marker.getObjectByName('Stop board backplate'))
    const paint = scene.getObjectByName('Boarding queue markings')
    assert.equal(paint.count,train.layout.carCount*train.doorCenters.length*7)
    const mat = new Matrix4()
    const point = new Vector3()
    for(let i=0;i<paint.count;i+=7) {
      paint.getMatrixAt(i+4,mat)
      point.setFromMatrixPosition(mat)
      const door = i/7
      const s = station.position + half - train.layout.carLength/2 - Math.floor(door/train.doorCenters.length)*train.layout.carPitch
        - train.doorCenters[door%train.doorCenters.length]
      const lateral = station.platformLayout?.kind === 'island' ? 1 : -1
      assert(point.distanceTo(view.track(s,lateral*(platformLayout.boardingEdge+1.1),platformLayout.boardingHeight+.026))<.015)
    }
    const side = station.platformLayout?.kind === 'island' ? 1 : -1
    const top = platformLayout.boardingHeight
    const deck = scene.children.filter(o=>['Station platform deck','Putrajaya platform decks'].includes(o.name))
    const at = station.position
    const name = route.direction + ' ' + station.name
    const placementTest = new placement.TrainPlacement()
    for (const error of [-12,0,12]) {
      placementTest.place(train,at+half+error,1,s=>view.track(s,0,.13))
      train.root.updateMatrixWorld(true)
      for (const car of train.cars) {
        const outward = new Vector3(side,0,0).applyQuaternion(car.quaternion)
        const leaves = car.getObjectsByProperty('name','passenger-door-leaf').filter(o=>side*o.position.x>0)
        assert(leaves.length>0)
        for(const leaf of leaves) {
          const sill = car.localToWorld(new Vector3(side*1.43,1.125,leaf.position.z))
          const probe = sill.clone().addScaledVector(outward,.6)
          probe.y+=.45
          const tile = new Raycaster(probe,new Vector3(0,-1,0),0,.95).intersectObjects(deck)[0]
          const edge = new Raycaster(sill.clone().add(new Vector3(0,-.25,0)),outward,0,.85).intersectObjects(deck)[0]
          assert(tile && Math.abs(tile.distance-.45)<.04, name+' vertical gap at '+[error,leaf.position.z,tile?.distance])
          assert(edge && edge.distance>.06 && edge.distance<.22, name+' side gap at '+[error,leaf.position.z,edge?.distance])
          maxStep = Math.max(maxStep,Math.abs(tile.distance-.45))
          maxGap = Math.max(maxGap,edge.distance)
          minGap = Math.min(minGap,edge.distance)
          doorChecks++
        }
      }
    }
    const nose = view.track(at + half)
    const across = view.track(at + half,1).sub(nose).normalize()
    const delta = marker.position.clone().sub(nose)
    delta.y = 0
    assert(delta.addScaledVector(across,-delta.dot(across)).length() < .01, name + ' marker is not at the nose')
    for (const end of [-1,1]) for (const error of [-12,0,12]) {
      const origin = view.track(at + end*half + error,side*2.5,top+.25)
      const hit = new Raycaster(origin, new Vector3(0,-1,0),0,.5).intersectObjects(deck)[0]
      assert(hit && Math.abs(hit.distance-.25)<.08, name + ' missing boarding deck under train end ' + end + ' at ' + error)
    }
    view.disposeMeshes(scene)
  }
}
console.log('Boarding checks at model door leaves, metres:',{doorChecks,maxStep,minGap,maxGap})
console.log('All 90 service stops: actual boarding decks and front markers verified in both directions.')
for (const [service, directions] of Object.entries(serviceRoutes)) {
  const train = erlFleet.createErlFleet(service).player
  const place = new placement.TrainPlacement()
  const half = (train.layout.carLength + train.layout.carPitch * (train.cars.length - 1)) / 2
  for (const route of Object.values(directions)) {
    const offset = placement.trainFrontOffset(route, train.layout)
    for (const station of route.stations) {
      for (const direction of [-1,1]) for (const error of [-12,0,12]) {
        place.place(train, station.position + error + direction * offset, direction,
          s => new Vector3(0, 0, s - station.position))
        train.root.updateMatrixWorld(true)
        const nose = train.cars[0].localToWorld(new Vector3(0,0,-train.layout.carLength / 2)).z
        const tail = train.cars.at(-1).localToWorld(new Vector3(0,0,train.layout.carLength / 2)).z
        assert(Math.abs(nose - error - direction * half) < .001 && Math.abs(tail - error + direction * half) < .001,
          station.name + ' must centre the full ERL consist at its stop marker')
        assert(Math.max(Math.abs(nose),Math.abs(tail)) < station.platformLength / 2, station.name + ' overhang')
        const doors = train.root.getObjectsByProperty('name','passenger-door-leaf')
        assert(doors.length && doors.every(door => Math.abs(door.getWorldPosition(new Vector3()).z) + .36 < station.platformLength / 2))
      }
    }
  }
}
console.log('ERL head, tail and door margins passed on both services in both directions, including ±12 m.')
checkMidValley(routes, model, ground, renderedStructures, makeMappedScenery)
checkBandar(routes, model, ground, renderedStructures, makeMappedScenery)
for (const route of Object.values(routes)) {
  const structures = renderedStructures(route)
  const frame = s => ground.corridorFrame(route,model,s)
  const height = (s,x,z) => ground.mappedHeight(route,model,structures,frame,s,x,z)
  const center = model.position(route,1100)
  const region = model.region(route,center-200,center+200)
  const scene = new Group()
  const paths = region.paths.filter(p=>p[0]===1075.1||p[0]===1155.8)
  makeMappedScenery(scene,{...region,paths,areas:[],buildings:[]},height,()=>{},
    s=>route.point(model.position(route,s)),undefined,true)
  scene.updateMatrixWorld(true)
  const top = (x,z) => new Raycaster(new Vector3(x,60,z),new Vector3(0,-1,0)).intersectObject(scene,true)[0]?.point.y
  assert(top(-754,683) > height(1035,-754,683).rail+9, 'Bangsar hotel bridge clearance')
  assert(Number.isFinite(top(-739,696.7)), 'The hotel link must reach the building')
  const levels = Array.from({length:35},(_,i)=>top(-836-19*i/35,775+29*i/35))
  assert(levels.every((y,i)=>Number.isFinite(y)&&(!i||Math.abs(y-levels[i-1])<.85)), 'Bangsar covered stair continuity')
  assert(levels[0]-levels.at(-1)>12,'The southern bridge must descend to the walkway')
}
for (const route of Object.values(routes)) {
  const structures = renderedStructures(route)
  const frame = s => ground.corridorFrame(route, model, s)
  for (const [x,z,s] of [[3043.5,5364.3,7744.4],[3047.3,5362.1,7746.2]]) {
    const h = ground.mappedHeight(route, model, structures, frame, s, x, z)
    assert(h.crossing > .9 && h.rail - h.ground >= 7, 'Keep the Bandar crossing beneath both ERL tracks')
  }
}
for (const [style, layer] of [['road', 1], ['walk', 1], ['footway', 0], ['rail', 0]]) {
  const region = { masks: [], nearbyPaths: [[0, style, layer, 4, 1, [0, 0, 0, 0, 20, 20]]] }
  assert(model.occupied(region, 5, 10, 4), 'Canopies must avoid ' + style)
  assert(!model.occupied(region, 7, 10, 4))
}
{
  const trains = [erlFleet.createErlFleet('transit').opposing.model, mrtFleet.createPutrajayaFleet().player]
  const mrtTerrain = mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  const wheelPlacement = new placement.TrainPlacement()
  const point = new Vector3()
  for (const route of [...Object.values(routes), ...Object.values(mrt.putrajayaRoutes)]) {
    const isMrt = route.electrification === 'third-rail'
    const scenery = isMrt ? mrtTerrain : model
    const train = trains[Number(isMrt)]
    const { carLength, carPitch, bogieSpacing } = train.layout
    const stop = route.stations.find(station => station.id === (isMrt ? 'mrt-py-23' : 'terminal1'))
    assert(stop, 'The wheel test must sample a real station approach')
    for (const direction of [1, -1]) {
      const datum = s => {
        const frame = ground.corridorFrame(route, scenery, s)
        const lateral = direction === -1 ? platformLayout.opposingTrackOffset(route, s) : 0
        const lift = direction === -1 ? platformLayout.opposingTrackHeight(route, s) : 0
        return new Vector3(frame.x + frame.nx * lateral, frame.y + lift + .13, frame.z + frame.nz * lateral)
      }
      for (let s = stop.position - 150; s <= stop.position + 150; s += 6) {
        wheelPlacement.place(train, s, direction, datum)
        train.root.updateMatrixWorld(true)
        for (const [car, bogies] of train.bogies.entries()) for (const [bogie, part] of bogies.entries()) {
          const center = s - direction * (carLength / 2 + car * carPitch + (bogie === 0 ? -bogieSpacing : bogieSpacing) / 2)
          const wheels = part.getObjectsByProperty('name', 'Wheel')
          assert.equal(wheels.length, 4)
          for (const wheel of wheels) {
            const rail = datum(center - direction * wheel.position.z).y - .01
            const vertices = wheel.geometry.getAttribute('position')
            let tread = Infinity
            for (let i = 0; i < vertices.count; i++) {
              tread = Math.min(tread, point.fromBufferAttribute(vertices, i).applyMatrix4(wheel.matrixWorld).y)
            }
            assert(Math.abs(tread - rail) < .012,
              `${route.direction}: wheel tread must touch the rail on the station approach`)
          }
        }
      }
    }
  }
  for (const train of trains) railwayView.RailwayView.prototype.disposeMeshes(train.root)
}
{
  const prototype = railwayView.RailwayView.prototype
  const train = erlFleet.createErlFleet('transit').player
  const place = new placement.TrainPlacement()
  for (const route of Object.values(routes)) {
    const structures = renderedStructures(route)
    const playerFrontOffset = placement.trainFrontOffset(route, train.layout)
    const view = Object.assign(Object.create(prototype), {
      route, corridor: model, structures, playerFrontOffset, playerTrain: train,
      shelter: new weatherShelter.RailwayWeatherShelter(route, structures),
      cab: {}, resize() {}, makeErlWayfinding() {}, makeStopSign() {},
    })
    const sentral = route.stations.find(stop => stop.id === 'sentral')
    const scene = new Group()
    view.makeStation(scene, sentral)
    const bore = structures.find(([from, to, kind]) => kind === 'tunnel' && from <= sentral.position && to >= sentral.position)
    assert(bore, route.direction + ': cover the KL Sentral tunnel')
    tunnel.makeTunnelShell(scene, route, (s, x, y) => view.track(s, x, y),
      Math.max(bore[0], sentral.position - 130), Math.min(bore[1], sentral.position + 130), false, false)
    scene.updateMatrixWorld(true)
    const position = sentral.position
    place.place(train, position + playerFrontOffset, 1, s => view.track(s, 0, .13))
    train.root.updateMatrixWorld(true)
    view.enterPhoto({ position, doors: false })
    const { position: origin, yaw, pitch } = view.photo
    const aim = new Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch))
    const ray = new Raycaster(new Vector3(origin.x, origin.y, origin.z), aim, 0, 40)
    const carHit = ray.intersectObject(train.cars[0])[0]
    assert(carHit, route.direction + ': photo must frame the leading car from the nose side')
    assert(carHit.distance > 8, route.direction + ': photo must start clear of the nose')
    assert(!ray.intersectObject(scene).some(hit => hit.distance < carHit.distance),
      route.direction + ': KL Sentral platform and tunnel should leave the leading car visible')
    prototype.disposeMeshes(scene)
  }
  prototype.disposeMeshes(train.root)
  console.log('KL Sentral photo starts clear of the train and frames the leading car in both directions.')
}
{
  const mrtTerrain = mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  const prototype = railwayView.RailwayView.prototype
  const matrix = new Matrix4()
  const insideInstance = (mesh, index, point) => {
    mesh.getMatrixAt(index, matrix)
    const local = point.clone().applyMatrix4(matrix.invert())
    return Math.max(Math.abs(local.x), Math.abs(local.y), Math.abs(local.z)) < .501
  }
  for (const route of [...Object.values(routes), ...Object.values(mrt.putrajayaRoutes)]) {
    const isMrt = route.electrification === 'third-rail'
    const stations = isMrt ? [route.stations.find(stop => stop.platformLayout?.kind === 'stacked')]
      : route.stations.filter(stop => stop.id === 'sentral' || stop.id === 'terminal2')
    const source = isMrt ? mrtTerrain : model
    const structures = renderedStructures(route).filter(([, , kind]) => kind === 'tunnel')
    const view = Object.assign(Object.create(prototype), { route, corridor: source, structures })
    for (const station of stations) {
      const [from, to] = structures.find(([a, b]) => a <= station.position && station.position <= b)
      const start = Math.max(from, station.position - 50), end = Math.min(to, station.position + 50)
      const scene = new Group()
      view.makeStructures(scene, start, end)
      scene.updateMatrixWorld(true)
      const lining = scene.getObjectByName('tunnel lining')
      const walkway = scene.getObjectByName('Tunnel maintenance walkways')
      const lamps = scene.getObjectByName('Tunnel lamps')
      const brackets = scene.getObjectByName('Tunnel lamp brackets')
      assert(brackets.count > 0 && brackets.count === lamps.count)
      function wallAt(position, wall, height) {
        const origin = view.track(position, wall * .83, height)
        const direction = view.track(position, wall * 1.2, height).sub(origin).normalize()
        const hit = new Raycaster(origin, direction, 0, 5).intersectObject(lining)[0]
        assert(hit, station.name + ' tunnel wall must exist')
        return hit.point
      }
      let i = 0
      for (let position = Math.ceil(start / 26) * 26; position < end; position += 26) {
        const { left, right, other } = tunnelCrossSection(route, position)
        for (const [wall, x, lift] of [[left, -5.8, 0], [right, right - 1.885, other]]) {
          assert(insideInstance(brackets, i, wallAt(position, wall, 6.975 + lift)),
            route.direction + ' ' + station.name + ' lamp bracket must reach the rendered wall')
          const joint = view.track(position, x, 6.925 + lift)
          assert(insideInstance(brackets, i, joint) && insideInstance(lamps, i, joint),
            route.direction + ' ' + station.name + ' lamp must attach to its bracket')
          i++
        }
      }
      for (let position = start + 2.5; position < end - 2.5; position += 5) {
        const { right, other } = tunnelCrossSection(route, position)
        for (const localHeight of [-.29, .02]) {
          const joint = wallAt(position, right, other + localHeight)
          assert(Array.from({ length: walkway.count }, (_, index) => index).some(index => insideInstance(walkway, index, joint)),
            route.direction + ' ' + station.name + ' maintenance walkway must meet the rendered wall at tread and slab level')
        }
      }
      prototype.disposeMeshes(scene)
    }
  }
  console.log('Tunnel lamp mounts and walkways meet rendered lining at KL Sentral, KLIA T2 and stacked MRT platforms.')
}
{
  const prototype = railwayView.RailwayView.prototype
  const corridor = mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  const up = new Vector3(0, 1, 0)
  const matrix = new Matrix4()
  for (const route of Object.values(mrt.putrajayaRoutes)) {
    const structures = renderedStructures(route)
    const view = Object.assign(Object.create(prototype), {
      route, corridor, structures, playerFrontOffset: 0,
      shelter: new weatherShelter.RailwayWeatherShelter(route, structures),
      makeStopSign() {}, sign(group) { group.add(new Group()) },
    })
    for (const name of ['Conlay', 'Ampang Park', 'Sungai Besi', 'Putrajaya Sentral']) {
      const station = route.stations.find(stop => stop.name === name)
      const scene = new Group()
      const half = station.platformLength / 2
      view.makeStation(scene, station)
      const bore = structures.find(([a, b, kind]) => kind === 'tunnel' && a <= station.position && b >= station.position)
      if (bore) makeTunnelShell(scene, route, (s, x, y) => view.track(s, x, y),
        Math.max(bore[0], station.position - half - 6), Math.min(bore[1], station.position + half + 6), false, false)
      scene.updateMatrixWorld(true)
      const overhead = scene.children.filter(object => object.isMesh &&
        (bore ? object.name === 'tunnel lining' || object.name === 'Stacked platform slab'
          : ['Putrajaya platform roofs', ''].includes(object.name)))
      const touchesRoof = (point, radius) => {
        const start = point.clone().addScaledVector(up, -.25)
        const hits = new Raycaster(start, up, 0, .25 + radius).intersectObjects(overhead, false)
        return hits.some(hit => Math.abs(hit.point.y - point.y) <= radius)
      }
      const links = scene.getObjectsByProperty('name', 'Station name board support')
      assert(links.length >= 4, name + ': station name boards require two supports per board')
      for (const support of links) {
        const top = support.localToWorld(new Vector3(0, .5, 0))
        assert(touchesRoof(top, .13), route.direction + ' ' + name + ': station sign must connect to the rendered overhead structure')
      }
      const hangers = scene.getObjectByName('Putrajaya platform light hangers')
      if (hangers) for (let i = 0; i < hangers.count; i++) {
        hangers.getMatrixAt(i, matrix)
        const top = new Vector3(0, .5, 0).applyMatrix4(matrix)
        assert(touchesRoof(top, .11), route.direction + ' ' + name + ': instanced light hanger must meet the canopy')
      } else {
        const rods = scene.getObjectsByProperty('name', 'Station light hanger')
        assert(rods.length > 0, name + ': platform lights require supports')
        for (const rod of rods) {
          const top = rod.localToWorld(new Vector3(0, .5, 0))
          assert(touchesRoof(top, .13), route.direction + ' ' + name + ': lamp hanger must meet the rendered ceiling')
        }
      }
      prototype.disposeMeshes(scene)
    }
  }
  console.log('MRT platform light and sign supports attach to rendered roofs in four stations and both directions.')
}
{
  const prototype = railwayView.RailwayView.prototype
  const playerTrain = erlFleet.createErlFleet('transit').player
  const up = new Vector3(0, 1, 0)
  const originalDocument = globalThis.document
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, fillText() {} }) }) }
  try {
    for (const route of Object.values(routes)) {
      const structures = renderedStructures(route)
      const view = Object.assign(Object.create(prototype), {
        route, corridor: model, structures, playerFrontOffset: placement.trainFrontOffset(route, playerTrain.layout), playerTrain,
        shelter: new weatherShelter.RailwayWeatherShelter(route, structures),
        makeStopSign() {},
      })
      for (const id of ['bandar', 'terminal1', 'terminal2']) {
        const station = route.stations.find(stop => stop.id === id)
        const scene = new Group()
        view.makeStation(scene, station)
        scene.updateMatrixWorld(true)
        function assertJoint(mesh, supportingMeshes, height, direction, label) {
          const end = mesh.localToWorld(new Vector3(0, height, 0))
          const origin = end.clone().addScaledVector(direction, -.2)
          const hits = new Raycaster(origin, direction, 0, .24).intersectObjects(supportingMeshes, false)
          assert(hits.length > 0, route.direction + ' ' + station.name + ': ' + label)
        }
        if (id === 'bandar') {
          const vault = scene.getObjectByName('Bandar vaulted roof')
          assert(vault)
          const edge = scene.getObjectByName('Bandar glazed rail')
          const shade = scene.getObjectByName('Bandar column contact')
          const columns = scene.getObjectByName('Station canopy column')
          assert(edge.isInstancedMesh && edge.material.transparent && edge.count>100)
          assert.equal(shade.count,columns.count)
          const placementMatrix = new Matrix4()
          for (let i=0;i<edge.count;i++) {
            edge.getMatrixAt(i,placementMatrix)
            const p = new Vector3().setFromMatrixPosition(placementMatrix)
            const down = new Raycaster(p,new Vector3(0,-1,0),0,.9)
            assert(down.intersectObjects(scene.getObjectsByProperty('name','Station platform deck')).length,
              'Glazed screen must stand inside the boarding deck')
          }
          const crown = (s,x) => {
            const origin = view.track(s,x,10)
            const hit = new Raycaster(origin, new Vector3(0,-1,0)).intersectObject(vault)[0]
            assert(hit, 'Bandar roof gap')
            return hit.point.y
          }
          for (const offset of [-93,0,93]) {
            const s = station.position + offset
            assert(crown(s,-5.2) > crown(s,-2.05)+1.25)
          }
        }
        const canopies = scene.getObjectsByProperty('name', 'Station canopy')
        if (id !== 'terminal1') {
          const boards = scene.getObjectsByProperty('name', 'ERL suspended wayfinding')
          assert(boards.length >= 2)
          for (const board of boards) for (const rod of board.getObjectsByProperty('name', 'ERL wayfinding support')) {
            assertJoint(rod, canopies, rod.geometry.parameters.height / 2, up, 'suspended station sign must meet roof')
          }
        }
        const lamps = scene.getObjectsByProperty('name', 'Station canopy lamp')
        assert(lamps.length > 0)
        for (const lamp of lamps) assertJoint(lamp, canopies, .5, up, 'lamp must overlap the canopy')
        const deck = scene.getObjectsByProperty('name', 'Station platform deck')
        const hallRoofs = scene.getObjectsByProperty('name', 'Airport hall roof')
        if (id === 'terminal1') assert(hallRoofs.length > 0)
        if (hallRoofs.length) {
          const columns = scene.getObjectsByProperty('name', 'Airport hall column')
          assert(columns.length > 0, route.direction + ' ' + station.name + ' hall roof requires columns')
          for (const column of columns) {
            assertJoint(column, hallRoofs, .5, up, 'hall column must reach the roof')
            assertJoint(column, deck, -.5, up.clone().negate(), 'hall column must be founded in the platform')
          }
          for (const name of ['Airport hall side wall', 'Airport hall light strip']) {
            const fixtures = scene.getObjectsByProperty('name', name)
            assert(fixtures.length > 0)
            for (const fixture of fixtures) assertJoint(fixture, hallRoofs, .5, up, name + ' must meet the roof')
          }
        }
        if (id === 'terminal1') {
          const ceiling = scene.getObjectByName('KLIA T1 waiting ceiling slats')
          const boards = scene.getObjectsByProperty('name', 'KLIA T1 suspended wayfinding')
          assert(boards.length > 0)
          for (const board of boards) {
            const mounts = board.getObjectsByProperty('name', 'ERL wayfinding ceiling plate')
            assert.equal(mounts.length, 2)
            for (const mount of mounts) {
              const intersects = [-.12, 0, .12].some(x => {
                const contact = mount.localToWorld(new Vector3(x, .025, 0))
                const origin = contact.clone().addScaledVector(up, -.14)
                return new Raycaster(origin, up, 0, .17).intersectObject(ceiling).length > 0
              })
              assert(intersects, route.direction + ' suspended sign plate must reach a waiting-area slat')
            }
          }
        }
        prototype.disposeMeshes(scene)
      }
    }
  } finally {
    if (originalDocument === undefined) delete globalThis.document
    else globalThis.document = originalDocument
    prototype.disposeMeshes(playerTrain.root)
  }
  console.log('ERL platform and airport hall fixtures connect to their rendered floors and roofs in both directions.')
}
{
  const mrtTerrain = mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  const mrtTrain = mrtFleet.createPutrajayaFleet().player
  const prototype = railwayView.RailwayView.prototype
  for (const route of [...Object.values(routes), ...Object.values(mrt.putrajayaRoutes)]) {
    const isMrt = route.electrification === 'third-rail'
    const source = isMrt ? mrtTerrain : model
    const structures = renderedStructures(route)
    const playerTrain = isMrt ? mrtTrain : erlFleet.createErlFleet('transit').player
    const playerFrontOffset = placement.trainFrontOffset(route, playerTrain.layout)
    const view = Object.assign(Object.create(prototype), { route, corridor: source, structures, playerTrain, playerFrontOffset })
    const station = route.stations.find(stop => stop.id === (isMrt ? 'mrt-py-35' : 'terminal1'))
    const scene = new Group()
    if (isMrt) {
      putrajayaPlatform.buildPutrajayaPlatform(scene, putrajayaPlatform.putrajayaPlatform(station), new BoxGeometry(),
        (s, x, y) => view.track(s, x, y))
    } else {
      const envelope = new StationClearance(route, s => view.track(s), structures)
      for (let start = Math.floor((station.position - 300) / 546) * 546; start < station.position + 300; start += 546) {
        makeMappedScenery(scene, source.region(route, start, start + 546),
          (s, x, z) => ground.mappedHeight(route, source, structures, position => view.frame(position), s, x, z),
          () => {}, s => route.point(source.position(route, s)), envelope, true)
      }
    }
    scene.updateMatrixWorld(true)
    const half = station.platformLength / 2
    for (let s = Math.max(0, station.position - half - 50); s <= Math.min(route.length, station.position + half + 50); s += 2) {
      const platform = overviewPlatformAt(route.stations, s)
      const chase = view.chaseEye(s)
      for (const [eye, target] of [
        [view.overviewEye(s, platform), view.track(s + playerFrontOffset, 0, 1.8)],
        [chase, view.track(chase[0] + 21, 0, 2.26)],
      ]) {
        const origin = view.track(...eye)
        const line = target.clone().sub(origin)
        const ray = new Raycaster(origin, line.clone().normalize(), 0, Math.max(0, line.length() - .3))
        assert(!ray.intersectObject(scene).length, `${route.direction}: exterior view blocked near ${station.name} at ${s}`)
      }
    }
    prototype.disposeMeshes(scene)
  }
  prototype.disposeMeshes(mrtTrain.root)
}
{
  const prototype = railwayView.RailwayView.prototype
  const view = Object.assign(Object.create(prototype), {
    playerFrontOffset: 0, track: (s, x, y) => new Vector3(x, y, s), signHeading: () => 0,
    sign: (group, _label, x, _y, _z, width) => {
      assert(group.position.x + x + width / 2 < -1.7, 'The ERL stopping board must clear the car body')
    },
  })
  view.makeStopSign(new Group(), 9140)
}
for (const route of Object.values(routes)) {
  const structures = renderedStructures(route)
  const frame = s => ground.corridorFrame(route, model, s)
  const envelope = new StationClearance(route, s => {
    const { x, y, z } = frame(s)
    return new Vector3(x, y, z)
  }, structures)
  const downtown = [model.position(route, -546), model.position(route, 2730)].sort((a, b) => a - b)
  const terminals = [model.position(route, 55500), model.position(route, 59450)].sort((a, b) => a - b)
  const land = []
  const groundMaterial = new MeshBasicMaterial({ side: DoubleSide })
  for (const [from, to] of [downtown, terminals]) for (let start = Math.floor(from / 546) * 546; start <= to; start += 546) {
    const region = model.region(route, start, start + 546)
    const geometry = terrainMesh.corridorTerrainGeometry(route, model, structures, frame, start, start + 546, region)
    land.push(new Mesh(geometry, groundMaterial))
  }
  const down = new Vector3(0, -1, 0)
  const view = Object.assign(Object.create(railwayView.RailwayView.prototype), {
    route, corridor: model, structures, playerFrontOffset: 0,
    sign: (group, _label, _x, _y, _z, width) => { group.userData.width = width },
  })
  const signs = new Group()
  view.makeSpeedSigns(signs, downtown[0], downtown[1])
  assert(signs.children.length >= 3, 'Cover the known city speed boards')
  for (const sign of signs.children) {
    const zone = route.speedZones.find(({ from }) => view.track(from).distanceTo(sign.position) < 3)
    assert(zone, 'Each board must remain at its speed zone')
    const { x, z, nx, nz } = frame(zone.from)
    for (const edge of [-1, 1]) {
      const point = sign.localToWorld(new Vector3(edge * sign.userData.width / 2, 2.1, 0))
      const lateral = (point.x - x) * nx + (point.z - z) * nz
      assert(lateral < -1.7, `${route.direction}: speed board clears both tracks on the platform side`)
    }
  }
  const viaduct = new Group()
  view.makeStructures(viaduct, downtown[0], downtown[1])
  let piers = 0
  for (const batch of viaduct.children) {
    if (!batch.isInstancedMesh) continue
    for (let i = 0; i < batch.count; i++) {
      const matrix = new Matrix4()
      batch.getMatrixAt(i, matrix)
      const width = new Vector3().setFromMatrixColumn(matrix, 0).length()
      if (Math.abs(width - 2.46) > .01) continue
      piers++
      for (const x of [-.48, .48]) for (const z of [-.48, .48]) {
        const base = new Vector3(x, -.5, z).applyMatrix4(matrix)
        const grade = new Raycaster(base.clone().setY(350), down, 0, 500).intersectObjects(land)[0]?.point.y
        assert(Number.isFinite(grade) && base.y <= grade + .02,
          `${route.direction}: each city bridge pier must reach the rendered terrain across its footing`)
      }
    }
  }
  assert(piers > 0, 'Cover actual city viaduct supports')
  const roads = new Group()
  const cityRegion = model.region(route, downtown[0], downtown[1])
  makeMappedScenery(roads, {
    ...cityRegion, buildings: [], areas: [], paths: cityRegion.paths.filter(row => row[1] === 'road' || row[1] === 'street'),
  }, (s, x, z) => ground.mappedHeight(route, model, structures, frame, s, x, z), () => {},
  s => route.point(model.position(route, s)), envelope, true)
  for (const [x, z] of [[-1082.85, 843.145], [-1069.72, 2099.215]]) {
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const face = new Vector3(x + dx * .9, 350, z + dz * .775)
      const grade = new Raycaster(face, down, 0, 500).intersectObjects(land)[0]?.point.y
      assert(Number.isFinite(grade), 'The road pier fixture must sit over the rendered ground')
      face.y = grade + .14
      const inward = new Vector3(-dx, 0, -dz)
      const hit = new Raycaster(face.addScaledVector(inward, -.22), inward, 0, .44).intersectObject(roads)[0]
      assert(hit && Math.abs(hit.distance - .22) < .02,
        `${route.direction}: road pier at ${x}, ${z} has a closed face at ground level`)
    }
  }
  railwayView.RailwayView.prototype.disposeMeshes(roads)
  const wallFixtures = [
    [1131917606, 3, .02], [261874705, 10, .02], [638688527, 6, .5],
    [6848621, 191, .5], [24668258, 11, .02], [1033454787, 4, .5], [1033454803, 1, .5],
  ]
  for (const [id, edge, fraction] of wallFixtures) {
    const building = maps.buildings.find(row => row[1] === id)
    const [reference, , , , , , , , outline] = building
    const i = edge * 2, j = (i + 2) % outline.length
    const a = new Vector3(outline[i], 0, outline[i + 1]), b = new Vector3(outline[j], 0, outline[j + 1])
    const point = a.clone().lerp(b, fraction)
    const grade = new Raycaster(point.clone().setY(350), down, 0, 500).intersectObjects(land)[0]?.point.y
    assert(Number.isFinite(grade), 'The fixture must sit over the rendered terrain mesh')
    const s = model.position(route, reference)
    const flat = model.region(route, s - 100, s + 100)
    const group = new Group()
    makeMappedScenery(group, { ...flat, buildings: [building], areas: [], paths: [] },
      (s, x, z) => ground.mappedHeight(route, model, structures, frame, s, x, z), () => {},
      s => route.point(model.position(route, s)), envelope, true)
    const wall = group.getObjectByName('Mapped buildings')
    const normal = new Vector3(a.z - b.z, 0, b.x - a.x).normalize()
    point.y = grade + .05
    const ray = new Raycaster(point.clone().addScaledVector(normal, .18), normal.negate(), 0, .36)
    assert(ray.intersectObject(wall).length, `${route.direction}: building ${id} meets rendered ground`)
    const vertices = wall.geometry.getAttribute('position')
    for (let vertex = 0; vertex < vertices.count; vertex++) {
      const point = [vertices.getX(vertex), vertices.getY(vertex), vertices.getZ(vertex)]
      assert(!envelope.contains(point, -.025), 'Foundations must stay out of the two railway tracks')
    }
    wall.geometry.dispose()
    wall.material.dispose()
  }
  const duplicateGroup = new Group()
  const region = model.region(route, downtown[0], downtown[1])
  makeMappedScenery(duplicateGroup, {
    ...region, buildings: maps.buildings.filter(row => row[1] === 1324054859), areas: [], paths: [],
  }, (s, x, z) => ground.mappedHeight(route, model, structures, frame, s, x, z), () => {},
  s => route.point(model.position(route, s)), envelope, true)
  assert(!duplicateGroup.getObjectByName('Mapped buildings'), 'Skip the housing polygon already represented by the parking volume')
  for (const terrain of land) terrain.geometry.dispose()
  groundMaterial.dispose()
}
console.log('KL Sentral and KLIA terminal walls reach the rendered ground and clear both tracks in both directions.')
for (const route of Object.values(routes)) {
  const structures = renderedStructures(route)
  const frame = s => ground.corridorFrame(route, model, s)
  const between = (a, b) => [a, b].map(id => route.stations.find(station => station.id === id).position).sort((x, y) => x - y)
  const putrajaya = route.stations.find(station => station.id === 'putrajaya').position
  for (const [from, to] of [between('sentral', 'bandar'), [putrajaya - 650, putrajaya + 650], between('terminal1', 'terminal2')]) {
    const probes = terrainProbes(route, frame, structures, from, to)
    for (let start = Math.floor((from - 546) / 546) * 546; start < to + 546; start += 546) {
      const region = model.region(route, start, start + 546)
      const terrain = terrainMesh.corridorTerrainGeometry(route, model, structures, frame, start, start + 546, region)
      assertTerrainClear(route, terrain, probes)
      terrain.dispose()
    }
  }
}
console.log('ERL terrain clearance verified in both directions at KL Sentral, Putrajaya and the airport tunnel.')
for (const [route, starts] of [[routes.airport, [1092, 4914, 20748]], [routes.city, [7644, 8190, 13650]]]) {
  const structures = renderedStructures(route)
  const envelope = new StationClearance(route, s => {
    const { x, y, z } = ground.corridorFrame(route, model, s)
    return new Vector3(x, y, z)
  }, structures)
  const view = Object.assign(Object.create(railwayView.RailwayView.prototype), {
    route, corridor: model, structures, stationClearance: envelope,
    makeStation() {}, makeSpeedSigns() {},
  })
  const matrix = new Matrix4(), point = new Vector3()
  for (const start of starts) {
    const group = new Group()
    const end = start + 546
    const region = model.region(route, start, end)
    const terrain = terrainMesh.corridorTerrainGeometry(route, model, structures, s => ground.corridorFrame(route, model, s), start, end, region, envelope)
    const land = new Mesh(terrain, new MeshBasicMaterial({ side: DoubleSide }))
    view.makeScenery(group, start, end, region, terrain)
    let instances = 0
    group.updateMatrixWorld(true)
    for (const mesh of group.getObjectsByProperty('isInstancedMesh',true)) {
      const positions = mesh.geometry.getAttribute('position')
      for (let i = 0; i < mesh.count; i++) {
        instances++
        mesh.getMatrixAt(i, matrix)
        matrix.premultiply(mesh.matrixWorld)
        if (mesh.name==='Verge grass') {
          const root = new Vector3().setFromMatrixPosition(matrix)
          const hit = new Raycaster(root.clone().add(new Vector3(0,.1,0)),new Vector3(0,-1,0),0,.13).intersectObject(land)
          assert(hit.length && Math.abs(hit[0].point.y-root.y)<.025,'Grass root is outside the sampled triangle')
          assert(!model.occupied(region,root.x,root.z,.54),'Grass on a road, building or rail')
        }
        if (mesh.geometry.type === 'CylinderGeometry') {
          const base = new Vector3(0, -.5, 0).applyMatrix4(matrix)
          base.y += 1
          assert(new Raycaster(base, new Vector3(0, -1, 0), 0, 1.01).intersectObject(land).length,
            'Tree trunk must reach the rendered ground')
        }
        for (let n = 0; n < positions.count; n++) {
          point.fromBufferAttribute(positions, n).applyMatrix4(matrix)
          assert(!envelope.contains(point.toArray(), -.65),
            `${route.direction} at km ${start / 1000}: vegetation intrudes into the two-track corridor`)
        }
      }
    }
    terrain.dispose()
    land.material.dispose()
    assert(instances > 50, 'Keep the vegetation beyond the corridor')
    view.disposeMeshes(group)
  }
}
{
  const mrtTerrain = mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  const groundMaterial = new MeshBasicMaterial({ side: DoubleSide })
  const down = new Vector3(0, -1, 0)
  for (const route of [...Object.values(routes), ...Object.values(mrt.putrajayaRoutes)]) {
    const isMrt = route.electrification === 'third-rail'
    const modelForRoute = isMrt ? mrtTerrain : model
    const peer = isMrt ? routes.airport : mrt.putrajayaRoutes.northbound
    const station = route.stations.find(stop => stop.id === (isMrt ? 'mrt-py-35' : 'putrajaya'))
    const otherStop = peer.stations.find(stop => stop.id === (isMrt ? 'putrajaya' : 'mrt-py-35')).position
    const view = new interchange.PutrajayaInterchangeView({ route: peer, otherStop, playerStop: station.position }, modelForRoute, route)
    view.root.updateMatrixWorld(true)
    const transfer = view.root.getObjectByName('Putrajaya shared transfer concourse')
    const span = renderedStructures(route)
    const frame = s => ground.corridorFrame(route, modelForRoute, s)
    const land = []
    for (let s = Math.floor((station.position - 600) / 546) * 546; s < station.position + 600; s += 546) {
      const region = modelForRoute.region(route, s, s + 546)
      land.push(new Mesh(terrainMesh.corridorTerrainGeometry(route, modelForRoute, span, frame, s, s + 546, region), groundMaterial))
    }
    const matrix = new Matrix4()
    let columns = 0
    for (const [name, widths] of [['Transfer supports and railings', [.85, .55]], ['Transfer bus terminal frontage', [.56]]]) {
      const batch = transfer.getObjectByName(name)
      for (let i = 0; i < batch.count; i++) {
        batch.getMatrixAt(i, matrix)
        const width = new Vector3().setFromMatrixColumn(matrix, 0).length()
        if (!widths.some(size => Math.abs(width - size) < .005)) continue
        columns++
        const base = new Vector3(0, -.5, 0).applyMatrix4(matrix)
        const grade = new Raycaster(base.clone().setY(100), down).intersectObjects(land)[0]?.point.y
        assert(Number.isFinite(grade) && base.y < grade,
          `${route.direction}: column at ${base.x}, ${base.z} has foot ${base.y} and rendered grade ${grade}`)
      }
    }
    assert(columns > 20)
    const deck = transfer.getObjectByName('Transfer walking decks')
    const threshold = new Raycaster(new Vector3(-1756.5, 24, 22524.35), down)
    const erl = isMrt ? peer : route
    const erlStop = erl.stations.find(stop => stop.id === 'putrajaya')
    const platform = new Group()
    putrajayaPlatform.buildPutrajayaPlatform(platform, putrajayaPlatform.putrajayaPlatform(erlStop), new BoxGeometry(),
      (s, x, y) => interchange.interchangeTrack(erl, modelForRoute, s, x, y))
    const platformHeight = threshold.intersectObject(platform.getObjectByName('Putrajaya platform decks'))[0]?.point.y
    assert(Math.abs(threshold.intersectObject(deck)[0]?.point.y - platformHeight) < .035,
      `${route.direction}: the lift landing is level with the ERL platform`)
    for (const mesh of land) mesh.geometry.dispose()
    railwayView.RailwayView.prototype.disposeMeshes(view.root)
    railwayView.RailwayView.prototype.disposeMeshes(platform)
  }
  groundMaterial.dispose()
}
{
  const route = routes.airport
  const square = (min, max) => [min, min, max, min, max, max, min, max]
  const source = new Corridor(asset('terrain'), {
    buildings: [[0, 1, 'urban', '', 12, 0, 0, 0, square(-10, 10), []]],
    paths: [],
    areas: [[0, 'forest', 0, 0, square(-260, 260)], [0, 'field', 0, 0, square(-220, 220)],
      [0, 'lake', 0, 0, square(-150, 150)], [0, 'apron', 0, 0, square(-160, 160)]],
  })
  const region = source.region(route, -10, 10)
  for (const coordinate of [-128.01, -128, -127.99, 127.99, 128, 128.01]) {
    assert.equal(source.cover(region, coordinate, coordinate), 'lake')
  }
  assert.equal(source.cover(region, 2, 2), 'solid')
  assert.equal(source.cover(region, -158, -158), 'apron')
  assert.equal(source.cover(region, -200, -200), 'forest')
  assert.equal(source.cover(region, 280, 280), undefined)
}
for (const route of Object.values(routes)) {
  const center = model.position(route, salak.salakRoofReference)
  const cover = new RailwayWeatherShelter(route, renderedStructures(route), center)
  for (const platform of [-5.1, 9.05]) {
    assert.equal(cover.at([center + 14, platform, 2.85]), 'roof')
    assert.equal(cover.at([center + 14, platform, 12]), 'open')
    assert.equal(cover.at([center, platform, 2.85]), 'open', 'Leave the break in the canopy unsheltered by the canopy')
  }
  assert.equal(cover.at([center + 14, 0, 3]), 'open', 'The train track lies between the two canopies')
  const point = ground.corridorFrame(route, model, center + 14)
  const eye = { x: point.x - 5.1 * point.nx, y: point.y + 2.85, z: point.z - 5.1 * point.nz }
  assert.equal(cover.fromWorld(eye, center, s => ground.corridorFrame(route, model, s)), 'roof')
}
for (const [route, stationId, deckInstances, batches, platforms] of [
  [routes.airport, 'putrajaya', 232, 8, 2],
  [mrt.putrajayaRoutes.northbound, 'mrt-py-35', 160, 6, 1],
]) {
  const station = route.stations.find(station => station.id === stationId)
  const otherStop = station.position
  const terrain = { railDatum: () => 0, groundElevation: () => 18 }
  const trains = []
  const data = {
    route, otherStop, playerStop: 2000,
    trainsAt: time => time === 1 ? [
      { id: 'inbound', direction: -1, front: otherStop - 30, speed: 12 },
      { id: 'outbound', direction: 1, front: otherStop + 30, speed: 0 },
    ] : time === 3 ? [{ id: 'express', direction: -1, service: 'express', front: otherStop - 20, speed: 36 }] : [],
    makeTrain: service => {
      const train = { root: new Group(), cars: [], layout: { carLength: 22, carPitch: 23 } }
      train.root.name = service ?? 'scheduled test train'
      trains.push(train)
      return train
    },
  }
  const primary = stationId === 'putrajaya' ? mrt.putrajayaRoutes.northbound : routes.airport
  const view = new interchange.PutrajayaInterchangeView(data, terrain, primary)
  const decks = view.root.children.filter(mesh => mesh instanceof InstancedMesh)
  const rails = view.root.children.filter(mesh => mesh instanceof Mesh && !(mesh instanceof InstancedMesh))
  assert.equal(decks.length + rails.length, batches)
  assert.equal(decks.length, rails.length)
  assert(decks.every(mesh => mesh.boundingSphere.radius < 90))
  assert.equal(decks.reduce((sum, mesh) => sum + mesh.count, 0), deckInstances)
  // Running rails are now continuous indexed sweeps instead of five-metre boxes.
  for (const { geometry } of rails) {
    geometry.computeBoundingSphere()
    assert(geometry.boundingSphere.radius < 90)
    assert(geometry.index && geometry.index.count > 0)
  }
  const railStart = Math.max(otherStop - 290, -110)
  const railEnd = Math.min(route.length + 110, otherStop + 290)
  for (let at = railStart + .51; at < railEnd; at += 3.7) {
    for (const center of [0, platformLayout.opposingTrackOffset(route, at)]) for (const side of [-1, 1]) {
      const eye = interchange.interchangeTrack(route, terrain, at, center + side * .755, .5)
      const hit = new Raycaster(eye, new Vector3(0, -1, 0), 0, .45).intersectObjects(rails, false)[0]
      assert(hit && Math.abs(hit.distance - .38) < .01, stationId + ' continuous rail head at ' + at)
    }
  }
  const slabs = view.root.getObjectByName('Putrajaya platform decks')
  const edges = view.root.getObjectByName('Putrajaya platform edges')
  const roofs = view.root.getObjectByName('Putrajaya platform roofs')
  assert.equal(slabs.count, Math.ceil(station.platformLength / 5) * platforms)
  assert.equal(edges.count, Math.ceil(station.platformLength / 5) * 2)
  assert.equal(roofs.count, slabs.count)
  const transfer = view.root.getObjectByName('Putrajaya shared transfer concourse')
  const transferDecks = transfer.getObjectByName('Transfer walking decks')
  const transferRoofs = transfer.getObjectByName('Transfer roofs')
  transfer.updateWorldMatrix(true, true)
  const down = new Vector3(0, -1, 0)
  for (const [x, z] of [[-1840, 22498], [-1781.7, 22513.3], [-1745, 22516.6], [-1701.8, 22525.2]]) {
    const origin = new Vector3(x, 42, z)
    assert(new Raycaster(origin, down).intersectObject(transferDecks).length, 'The shared concourse deck connects both station landings')
    assert(new Raycaster(origin, down).intersectObject(transferRoofs).length, 'The transfer route is covered between both station landings')
  }
  const linkFloor = (x, z) => new Raycaster(new Vector3(x, 40, z), down).intersectObject(transferDecks)[0]?.point.y
  assert(Math.abs(linkFloor(-1823.2, 22465.6) - 25.8) < .03, 'The north canopy continues into the mapped parking frontage')
  assert(Math.abs(linkFloor(-1700, 22525.5) - 29.63) < .03, 'The MRT threshold is flush with the lower landing')
  const rampA = linkFloor(-1710.9, 22529.1), rampB = linkFloor(-1707, 22529.9)
  assert(rampA - rampB > .25 && rampA - rampB < .4, 'The ramp connects the upper concourse to the MRT landing')
  assert(!new Raycaster(new Vector3(-1813, 42, 22508.1), down).intersectObject(transferDecks).length,
    'The upper deck leaves the bus stairwell open')
  const railTerrain = stationId === 'putrajaya' ? model : mrtScenery.createPutrajayaScenery(asset('putrajaya-terrain'))
  for (let s = otherStop - 90; s <= otherStop + 90; s += 2) {
    for (const offset of [0, platformLayout.opposingTrackOffset(route, s)]) {
      for (const height of [.5, 2.4, 4.4]) {
        const a = interchange.interchangeTrack(route, railTerrain, s, offset - 1.55, height)
        const b = interchange.interchangeTrack(route, railTerrain, s, offset + 1.55, height)
        assert(!new Raycaster(a, b.clone().sub(a).normalize(), 0, a.distanceTo(b)).intersectObject(transfer, true).length,
          route.service + ' has train clearance through the transfer concourse')
      }
    }
  }
  if (stationId === 'mrt-py-35') {
    view.root.updateMatrixWorld(true)
    const rail = (s, x, y) => interchange.interchangeTrack(route, terrain, s, x, y)
    const gap = station.platformLayout.trackSpacing
    const portals = view.root.getObjectByName('MRT terminal rail portals')
    const glazing = view.root.getObjectByName('MRT terminal glazing')
    const between = (a, b, mesh) => new Raycaster(a, b.clone().sub(a).normalize(), 0, a.distanceTo(b)).intersectObject(mesh).length
    const half = station.platformLength / 2
    for (const side of [-1, 1]) {
      const outside = otherStop + side * (half + 2)
      const inside = otherStop + side * (half - 2)
      for (const x of [0, gap]) {
        for (const height of [.18, 2.6, 4.5]) {
          assert(!between(rail(outside, x, height), rail(inside, x, height), portals), 'Both MRT tracks remain open at each end')
        }
        assert(between(rail(outside, x, 6.6), rail(inside, x, 6.6), portals), 'The end transom closes above the train opening')
      }
      for (const s of [otherStop - half + 1, otherStop, otherStop + half - 1]) {
        const outer = side < 0 ? -5.2 : gap + 5.2
        const inner = side < 0 ? -3 : gap + 3
        assert(between(rail(s, outer, 4.3), rail(s, inner, 4.3), glazing), 'Side glazing covers the full length at both ends')
      }
    }
  }
  const shelter = new RailwayWeatherShelter(route, renderedStructures(route))
  const platformCenters = platforms === 2 ? [-5.05, 8.95] : [station.platformLayout.trackSpacing / 2]
  for (const x of platformCenters) for (const edge of [-1, 1]) {
    assert.equal(shelter.at([station.position + edge * (station.platformLength / 2 - .5), x, 3]), 'roof')
  }
  if (platforms === 2) {
    const clearance = new StationClearance(route, s => new Vector3(0, 0, s))
    for (const side of [-1, 1]) assert(clearance.contains([-12.05, 2, otherStop + side * 98]),
      'The opposite ERL platform and both ends need mapped-building clearance')
  }
  const start = otherStop + Math.max(-290, -otherStop - 110)
  const transform = new Matrix4()
  view.root.children[0].getMatrixAt(0, transform)
  const actual = new Vector3().setFromMatrixPosition(transform)
  const expected = interchange.interchangeTrack(route, terrain, start, 0, -.36)
    .lerp(interchange.interchangeTrack(route, terrain, start + 5, 0, -.36), .5)
  assert(actual.distanceTo(expected) < .002)
  view.draw(2000, 0)
  assert.equal(trains.length, 0)
  assert.equal(view.prepareTrain(1), true, 'Preload only one nearby train per frame')
  assert.equal(trains.length, 1)
  assert.equal(trains[0].root.visible, false, 'Preloaded trains stay invisible until placed by the timetable')
  view.draw(2000, 1)
  assert.equal(trains.length, 2)
  assert(trains.every(train => train.root.visible))
  assert.deepEqual(view.movingTrains.map(train => [train.id, train.speed]), [['adjacent:inbound', 12]])
  view.draw(2000, 1)
  assert.equal(trains.length, 2)
  view.draw(2000, 2)
  assert(trains.every(train => !train.root.visible))
  view.draw(2000, 3)
  assert.equal(trains.length, 3, 'A different service on the same track uses its own rolling stock')
  assert.equal(trains[2].root.name, 'express')
  assert(trains[2].root.visible && !trains[0].root.visible)
  view.draw(2000, 1)
  assert.equal(trains.length, 3)
  view.draw(2421, 1)
  assert.equal(view.root.visible, false)
  assert.equal(view.movingTrains.length, 0)
  const retired = []
  const streamer = Object.assign(Object.create(railwayView.RailwayView.prototype), {
    route: primary, interchange: data, corridor: terrain, scene: new Group(), disposeMeshes: group => retired.push(group),
  })
  const work = {}
  streamer.updateInterchange(1450, 1, true, work)
  assert(!streamer.interchangeView, 'Track chunk work takes precedence before the visibility boundary')
  streamer.updateInterchange(1450, 1, false, work)
  const detached = streamer.interchangeView.root
  assert.equal(detached.parent, null)
  assert.equal(trains.length, 3, 'Static geometry and trains prepare in separate frames')
  streamer.updateInterchange(1451, 1, false, work)
  assert.equal(trains.length, 4)
  streamer.updateInterchange(1580, 1, false, work)
  assert.equal(detached.parent, null, 'The neighbouring scene stays detached up to the original visibility boundary')
  streamer.updateInterchange(1581, 1, true, work)
  assert.equal(detached.parent, streamer.scene)
  assert.equal(work.interchangeActivated, true)
  streamer.updateInterchange(2601, 1, false, work)
  assert.deepEqual(retired, [detached])
  assert.equal(detached.parent, null)
  streamer.updateInterchange(1450, 1, false, work)
  const abandoned = streamer.interchangeView.root
  streamer.updateInterchange(1399, 1, false, work)
  assert.deepEqual(retired, [detached, abandoned], 'Discard prepared scenery when an approach is abandoned')
  streamer.updateInterchange(2000, 1, true, work)
  const direct = streamer.interchangeView.root
  assert.equal(direct.parent, streamer.scene, 'Starting inside the station range attaches even while track chunks build')
  assert.equal(work.interchangeActivated, true)
  streamer.releaseInterchange()
  assert.deepEqual(retired, [detached, abandoned, direct])
}
console.log('Putrajaya adjacent tracks preserve instance placement and load neighbouring trains on demand.')
const styles = ['sentral', 'tbs', 'metro', 'depot', 't1', 't2', 'gateway', 'platform', 'pier', 'hotel', 'tower', 'towerGlass']
for (const style of styles) assert(maps.buildings.some(entry => entry[2] === style))
for (const kind of ['road', 'rail', 'metro', 'walk', 'taxi', 'runway', 'river']) assert(maps.paths.some(entry => entry[1] === kind))
const mappedBuildings = new Map(maps.buildings.map(row => [row[1], row]))
// Shared mall and office edges near Mid Valley were drawing two facades
// in the same depth range. Probe both the arc and the shorter office wing.
for (const route of Object.values(routes)) {
  const frame = s => ground.corridorFrame(route, model, s)
  const structures = renderedStructures(route)
  const region = model.region(route, model.position(route, 2126.7) - 190, model.position(route, 2126.7) + 190)
  const group = new Group()
  const night = { value: 0 }
  makeMappedScenery(group, { ...region, paths: [], areas: [] },
    (s, x, z) => ground.mappedHeight(route, model, structures, frame, s, x, z), () => {},
    s => route.point(model.position(route, s)), undefined, true, night)
  const block = group.getObjectByName('Mapped buildings')
  const rooms = block.geometry.getAttribute('cityRoom')
  assert.equal(rooms.count, block.geometry.getAttribute('position').count)
  let highest = 0
  for (let i = 0; i < rooms.count; i++) {
    if (rooms.getZ(i)) highest = Math.max(highest, rooms.getY(i))
  }
  assert(highest > 13, 'High-rise glazing reaches the upper floors')
  const shader = { uniforms: {}, vertexShader: '', fragmentShader: '' }
  block.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.cityNight, night, 'New blocks share the view daylight control')
  for (const [x, y, z] of [[-936.98, 40.56, 1637.99], [-922.59, 37.91, 1665]]) {
    const ray = new Raycaster(new Vector3(x, y, z - .35), new Vector3(0,0,1), 0, .7)
    const hits = ray.intersectObject(block)
    assert.equal(hits.length, 1, 'Mid Valley street facade should have one opaque surface at ' + x)
  }
  block.material.dispose()
  block.geometry.dispose()
}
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
    (_reference, x) => ({ ground: 0, rail: 1, gap: Math.abs(x - 590), covered: true }),
    () => {}, () => ({ x: 0, z: 0 }))
  const endHeights = deckEndY(group)
  assert(endHeights.some(y => Math.abs(y - 8.9) < 0.001), 'Raised ramp and overpass surfaces must join across chunks')
  joinSamples.push(Math.max(...endHeights))
  group.children[0].geometry.dispose()
  group.children[0].material.dispose()
}
{
  const path = [18, 'road', 1, 4, 1, [-18, 16, 16, 18, 16, 16]]
  const source = new Corridor(asset('terrain'), { buildings: [], areas: [], paths: [path] })
  const group = new Group()
  makeMappedScenery(group, source.region(routes.airport, 0, 546),
    (_s, x, z) => ({ ground: 0, rail: 0, gap: Math.abs(z), covered: false,
      opposing: { rail: 9, gap: Math.hypot(x, z - 16) } }),
    () => {}, () => ({ x: 0, z: 0 }))
  const deck = group.children[0].geometry.getAttribute('position')
  assert(deck.count > 0)
  for (let i = 0; i < deck.count; i++) {
    const y = deck.getY(i)
    if (Math.abs(deck.getX(i)) < 9) assert(y >= 16.28,
      'The mapped overpass must clear the higher opposing rail and leave its track free of piers')
    assert(y <= 17.54)
  }
  group.children[0].geometry.dispose()
  group.children[0].material.dispose()
}
assert.equal(joinSamples[0], joinSamples[1], 'Guardrails must join across the chunk boundary')

{
  const route = routes.airport
  const piece = (from, to, portalStart, portalEnd) => {
    const group = new Group()
    makeTunnelShell(group, route, (s, x, y) => new Vector3(-x + s * s / 400, y + s / 12, s), from, to, portalStart, portalEnd)
    return group
  }
  const first = piece(25, 50, true, false), second = piece(50, 76, false, true)
  const p = first.children[0].geometry.getAttribute('position').array
  const q = second.children[0].geometry.getAttribute('position').array
  assert.deepEqual(p.slice(-18), q.slice(0, 18), 'Curved tunnel lining seals exactly across chunks')
  const rim = first.children[1].geometry.getAttribute('position')
  assert.equal(rim.count, 18, 'Portal is two sideposts and a top beam')
  assert(Array.from({ length: rim.count }, (_, i) => rim.getX(i) < -7 || rim.getX(i) > 7
    || rim.getY(i) - 25 / 12 >= 7.11).every(Boolean), 'Portal stays open over both tracks')
}

for (const route of Object.values(routes)) {
  const structures = renderedStructures(route)
  const joins = route.structures.filter(([from, to, type]) => type === 'bridge' && structures.some(([a, b, kind]) => kind === 'tunnel' && a < from && to < b))
  assert(joins.length, 'Airport bore should enclose the overlapping short bridge')
  for (const join of joins) assert(!structures.includes(join))
  const envelope = new StationClearance(route, s => new Vector3(0, 0, s), structures)
  const points = [
    ...joins.map(([from, to]) => (from + to) / 2),
    route.stations.find(station => station.id === 'putrajaya').position + 400,
    (route.stations.find(station => station.id === 'putrajaya').position + route.stations.find(station => station.id === 'salak').position) / 2,
    (route.stations.find(station => station.id === 'sentral').position + route.stations.find(station => station.id === 'bandar').position) / 2,
  ]
  for (const s of points) {
    const clip = envelope.forMappedSurface([-15, s - 1, 15, s + 1])
    const crossing = y => [[-1, y, s - 1], [1, y, s - 1], [0, y, s + 1]]
    assert.equal(clip(crossing(4.6)).length, 0, 'Remove low mapped crossings in the running envelope')
    for (const y of [-.6, 7.4]) assert.deepEqual(clip(crossing(y)), [crossing(y)], 'Preserve foundations and overhead decks')
  }
}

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
  const structures = renderedStructures(route)
  const envelope = new StationClearance(route, s => {
    const { x, z } = route.point(s)
    return new Vector3(x, route.elevation(s) + model.railDatum(route, s), z)
  }, structures)
  for (const station of route.stations) {
    const p = route.point(station.position)
    assert(envelope.contains([p.x, route.elevation(station.position) + model.railDatum(route, station.position) + 2, p.z]), station.name + ' was not covered by the clearance')
    clearedStations++
  }
  for (const station of route.stations) {
    const focus = overviewPlatformAt(route.stations, station.position)
    assert.equal(focus, station)
    for (const side of [-1, 1]) {
      const platformEnd = station.position + side * station.platformLength / 2
      assert.equal(overviewPlatformAt(route.stations, platformEnd - side * .25), focus, 'Keep one fixed frame along the entire platform')
      assert.equal(overviewPlatformAt(route.stations, platformEnd + side * .25), undefined, 'Overview follows the train just beyond the platform')
    }
  }
  assert.equal(overviewPlatformAt(route.stations, model.position(route, 45968.7)), undefined, 'No fixed frame at the ERL depot outside Salak Tinggi')
  assert.equal(overviewPlatformAt(route.stations, model.position(route, 2075.5)), undefined, 'No fixed frame at KTM Mid Valley outside the ERL platforms')
  for (let start = -546; start < route.length + 546; start += 546) {
    const region = model.region(route, start, start + 546)
    const group = new Group()
    makeMappedScenery(group, region, (reference, x, z) => {
      const position = model.position(route, reference)
      const rail = route.elevation(position) + model.railDatum(route, position)
      const track = route.point(position)
      const gap = Math.hypot(track.x - x, track.z - z)
      const covered = structures.some(([a, b, kind]) => kind === 'tunnel' && position >= a && position < b)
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
