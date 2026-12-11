import { Group, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import type { Path, ScenerySource } from './corridor'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'
import { mrtTransferDoor } from './putrajaya-terminal'

// The interchange roof outline and path endpoints match the local OSM and aerial references.
// Deck level, cladding and stair placement are visual estimates.
export const transferHallBuildingId = 1164909160
const west = new Vector3(-1848.2, 30.35, 22496.1)
const east = new Vector3(-1703.05, 30.35, 22524.95)
const junction = new Vector3(-1781.7, 30.35, 22513.3)
const busLanding = new Vector3(-1830, 25.8, 22504.9)
const busNorth = new Vector3(-1823.8, 25.8, 22469.3)
const entry = new Vector3(-1698.8, mrtTransferDoor.floor, 22525.78)
const parkAndRide = new Vector3(-1822.45, 25.8, 22462.1)
const busAccess = new Vector3(-1818.4, busLanding.y, 22507)
const busUpper = new Vector3(-1808.2, west.y, 22509.05)
const hallWidth = 25.8
export const erlTransferLanding = { x: -1756.45, z: 22524.35 }

export function isPutrajayaTransferPath(path: Path) {
  if (path[1] !== 'walk' || (path[2] !== 1 && path[2] !== 2)) return false
  const points = path[5]
  const at = (i: number, x: number, z: number) => Math.hypot(points[i] - x, points[i + 1] - z) < 1.5
  return (at(0, junction.x, junction.z) || at(points.length - 3, junction.x, junction.z))
    && (at(0, -1706.6, 22527.8) || at(points.length - 3, -1706.6, 22527.8)
      || at(0, busNorth.x, busNorth.z) || at(points.length - 3, busNorth.x, busNorth.z))
}

export function buildPutrajayaTransfer(box: BufferGeometry, terrain: Pick<ScenerySource, 'groundElevation'>, erlDeckHeight: number) {
  const group = new Group()
  group.name = 'Putrajaya shared transfer concourse'
  const decks: Placement[] = [], roofs: Placement[] = [], lowerWalls: Placement[] = []
  const structure: Placement[] = [], glass: Placement[] = [], lamps: Placement[] = [], busHall: Placement[] = []
  const roofRibs: Placement[] = [], busStairs: Placement[] = [], entranceStairs: Placement[] = []
  const tactile: Placement[] = [], soffit: Placement[] = []
  const offset = (p: Vector3, normal: Vector3, lateral: number, height: number) =>
    p.clone().addScaledVector(normal, lateral).setY(p.y + height)
  const widthAxis = (a: Vector3, b: Vector3) => new Vector3(a.z - b.z, 0, b.x - a.x).normalize()
  const support = (batch: Placement[], head: Vector3, width: number, depth = width) => {
    const grade = terrain.groundElevation(head.x, head.z)
    if (head.y <= grade) return
    // The visible ground is depressed beside the railway and triangulated on both approaches.
    const foot = grade - 3.8
    batch.push({ p: head.clone().setY((head.y + foot) / 2), s: new Vector3(width, head.y - foot, depth) })
  }
  const buildLink = (a: Vector3, b: Vector3, width: number, height: number, stairOpening = false, openSides = false) => {
    const normal = widthAxis(a, b)
    const beam = (x: number, y: number, w: number, h: number) =>
      segment(offset(a, normal, x, y), offset(b, normal, x, y), w, h)
    if (stairOpening) {
      const axis = b.clone().sub(a).normalize()
      const cutStart = busAccess.clone().sub(a).dot(axis)
      const cutEnd = busUpper.clone().sub(a).dot(axis)
      const center = busUpper.clone().sub(a).dot(normal)
      const lipA = a.clone().addScaledVector(axis, cutStart)
      const lipB = a.clone().addScaledVector(axis, cutEnd)
      decks.push(segment(offset(a, normal, 0, -.26), offset(lipA, normal, 0, -.26), width, .52),
        segment(offset(lipB, normal, 0, -.26), offset(b, normal, 0, -.26), width, .52))
      for (const [left, right] of [[-width / 2, center - 1.94], [center + 1.94, width / 2]]) {
        decks.push(segment(offset(lipA, normal, (left + right) / 2, -.26), offset(lipB, normal, (left + right) / 2, -.26),
          right - left, .52))
      }
    } else decks.push(beam(0, -.26, width, .52))
    roofs.push(beam(0, height, width + .65, .35))
    for (const side of [-1, 1]) {
      const x = side * (width / 2 - .1)
      if (openSides) {
        structure.push(beam(x, 1.02, .07, .09), beam(x, .55, .05, .055))
        lowerWalls.push(beam(x, .11, .23, .22))
      } else {
        lowerWalls.push(beam(x, .48, .23, .96))
        glass.push(beam(x, 2.05, .08, 2.19))
      }
      structure.push(beam(x, 3.27, .21, .32), beam(x, height - .17, .33, .37))
      lamps.push(beam(side * (width / 2 - .7), height - .3, .12, .08))
    }
    const bays = Math.max(1, Math.ceil(a.distanceTo(b) / 4))
    for (let i = 0; i <= bays; i++) {
      const p = a.clone().lerp(b, i / bays)
      roofRibs.push(segment(offset(p, normal, -width / 2, height + .19),
        offset(p, normal, width / 2, height + .19), .065, .055))
      for (const side of [-1, 1]) {
        structure.push({ p: offset(p, normal, side * (width / 2 - .1), height / 2),
          s: new Vector3(.26, height, .27) })
      }
    }
  }

  const hallAxis = east.clone().sub(west).normalize()
  const hallNormal = widthAxis(west, east)
  const approach = east.clone().addScaledVector(hallAxis, -9)
  buildLink(west, approach, hallWidth, 4.45, true)

  // The roof continues to the MRT wall, while the floor drops to the entrance.
  // The photo shows a wide stair flanked by accessible ramps.
  roofs.push(segment(offset(approach, hallNormal, 0, 4.45), offset(east, hallNormal, 0, 4.45), hallWidth + .65, .35))
  const stepTop = approach.clone().addScaledVector(hallAxis, 1.8)
  const stepFoot = approach.clone().addScaledVector(hallAxis, 5.4).setY(entry.y)
  decks.push(segment(offset(approach, hallNormal, 0, -.18), offset(stepTop, hallNormal, 0, -.18), 14, .36),
    segment(offset(stepFoot, hallNormal, 0, -.18), offset(east, hallNormal, 0, entry.y - east.y - .18), 14, .36),
    segment(offset(east, hallNormal, 0, entry.y - east.y - .18), offset(entry, hallNormal, 0, -.18), 8.2, .36))
  roofs.push(segment(offset(east, hallNormal, 0, entry.y - east.y + 3.24), offset(entry, hallNormal, 0, 3.24), 8.75, .24))
  for (let i = 0; i < 4; i++) {
    const a = stepTop.clone().lerp(stepFoot, i / 4)
    const b = stepTop.clone().lerp(stepFoot, (i + 1) / 4).setY(a.y)
    entranceStairs.push(segment(a.clone().setY(a.y - .15), b.setY(a.y - .15), 8.6, .30, .02))
  }
  for (const side of [-1, 1]) {
    const rampA = offset(approach, hallNormal, side * 5.63, 0)
    const rampB = offset(east, hallNormal, side * 5.63, entry.y - east.y)
    decks.push(segment(rampA.clone().setY(rampA.y - .16), rampB.clone().setY(rampB.y - .16), 2.55, .32))
    for (const lateral of [4.36, 6.87]) {
      const a = offset(approach, hallNormal, side * lateral, 1)
      const b = offset(east, hallNormal, side * lateral, entry.y - east.y + 1)
      structure.push(segment(a, b, .07, .085))
      for (let i = 0; i <= 4; i++) {
        structure.push({ p: a.clone().lerp(b, i / 4).add(new Vector3(0, -.5, 0)), s: new Vector3(.065, 1, .065) })
      }
    }
  }
  for (const p of [stepTop, stepFoot]) {
    tactile.push(segment(offset(p, hallNormal, -4.27, .019), offset(p, hallNormal, 4.27, .019), .31, .035))
  }
  for (let x = -6.6; x <= 6.6; x += .55) {
    soffit.push(segment(offset(approach, hallNormal, x, 4.08), offset(east, hallNormal, x, 4.08), .09, .12))
  }
  // Parking is reached from the shorter, open-sided canopy on the north arm.
  buildLink(busLanding, busNorth, 6.1, 3.65)
  buildLink(busNorth, parkAndRide, 5.1, 3.45, false, true)

  // The bus hall uses the lower landing, below the wide public concourse.
  buildLink(busLanding, busAccess, 6.1, 3.65)
  const normal = widthAxis(busAccess, busUpper)
  const steps = Math.ceil((busUpper.y - busAccess.y) / .17)
  for (let i = 0; i < steps; i++) {
    const step = (start: number, end: number) => {
      const p = busAccess.clone().lerp(busUpper, start / steps)
      const q = busAccess.clone().lerp(busUpper, end / steps)
      return segment(p.setY(q.y - .12), q.setY(q.y - .12), 3.6, .24, .035)
    }
    busStairs.push(step(i, i + 1))
  }
  for (const side of [-1, 1]) {
    structure.push(segment(offset(busAccess, normal, side * 1.8, .95), offset(busUpper, normal, side * 1.8, .95), .095, .11))
    structure.push(segment(offset(busAccess, normal, side * 1.8, west.y - busAccess.y + .95),
      offset(busUpper, normal, side * 1.8, .95), .095, .11))
  }

  // Retain a continuous clear span over ERL. Columns are on the open forecourt and between the two rail corridors.
  for (const [fraction, lateral] of [[.04, -10.3], [.04, 10.3], [.20, -10.3], [.20, 10.3], [.39, -10.3], [.39, 10.3],
    [.88, -10.3], [.88, 10.3]]) {
    const p = offset(west.clone().lerp(east, fraction), hallNormal, lateral, -.44)
    support(structure, p, .85)
  }
  for (const p of [busLanding, busLanding.clone().lerp(busNorth, .48), busNorth]) {
    support(structure, p.clone().setY(p.y - .4), .55)
  }

  // The western end is a station building, with the road-facing bays left open below its upper floor.
  const busHallEnd = west.clone().lerp(east, .42)
  const busHallWidth = 22.8
  const hallBase = west.y - 6.3
  for (const side of [-1, 1]) {
    const x = side * busHallWidth / 2
    const a = offset(west, hallNormal, x, -3.55)
    const b = offset(busHallEnd, hallNormal, x, -3.55)
    busHall.push(segment(a, b, .55, 1.04))
    glass.push(segment(a.clone().setY(hallBase + 1.54), b.clone().setY(hallBase + 1.54), .09, 2.9))
    for (let i = 0; i <= 12; i++) {
      const p = a.clone().lerp(b, i / 12)
      support(busHall, p.clone().setY(hallBase), .56, .58)
      structure.push({ p: p.setY(hallBase + 1.7), s: new Vector3(.16, 3.3, .16) })
    }
  }

  // Platform access is outside the western ERL canopy, where a landing can meet the platform without entering either track.
  const liftBottom = new Vector3(-1760.65, erlDeckHeight, 22523.6)
  const liftTop = liftBottom.clone().setY(west.y)
  const liftHeight = liftTop.y - liftBottom.y
  const platformLanding = new Vector3(erlTransferLanding.x, erlDeckHeight, erlTransferLanding.z)
  decks.push(segment(liftBottom.clone().setY(liftBottom.y - .12), platformLanding.clone().setY(platformLanding.y - .12), 2.9, .24))
  for (const [dx, dz] of [[-1.35, -1.2], [-1.35, 1.2], [1.35, -1.2], [1.35, 1.2]]) {
    structure.push({ p: liftBottom.clone().add(new Vector3(dx, liftHeight / 2, dz)), s: new Vector3(.19, liftHeight, .19) })
  }
  glass.push({ p: liftBottom.clone().add(new Vector3(-1.35, liftHeight / 2, 0)), s: new Vector3(.085, liftHeight, 2.4) })
  for (const z of [-1.2, 1.2]) glass.push({
    p: liftBottom.clone().add(new Vector3(0, liftHeight / 2, z)), s: new Vector3(2.7, liftHeight, .085),
  })

  const concrete = new MeshStandardMaterial({ color: '#a6a6a0', roughness: .84 })
  const steel = new MeshStandardMaterial({ color: '#4f5a5e', roughness: .71 })
  batch(group, box, concrete, decks).name = 'Transfer walking decks'
  batch(group, box, concrete, lowerWalls).name = 'Transfer lower cladding'
  batch(group, box, steel, structure).name = 'Transfer supports and railings'
  batch(group, box, new MeshStandardMaterial({ color: '#c1c3b9', emissive: '#a8a9a1', emissiveIntensity: .18 }), roofs).name = 'Transfer roofs'
  batch(group, box, new MeshStandardMaterial({ color: '#a4aca9' }), roofRibs).name = 'Transfer roof seams'
  batch(group, box, new MeshStandardMaterial({ color: '#78949c', transparent: true, opacity: .37, depthWrite: false }), glass).name = 'Transfer glazing'
  batch(group, box, new MeshBasicMaterial({ color: '#eee4d0' }), lamps).name = 'Transfer lighting'
  batch(group, box, concrete, busStairs).name = 'Transfer bus stairs'
  batch(group, box, concrete, entranceStairs).name = 'Transfer MRT entrance stairs'
  batch(group, box, new MeshStandardMaterial({ color: '#c09748' }), tactile).name = 'Transfer entrance tactile strips'
  batch(group, box, new MeshStandardMaterial({ color: '#8e7358' }), soffit).name = 'Transfer entrance timber soffit'
  batch(group, box, concrete, busHall).name = 'Transfer bus terminal frontage'
  return group
}
