import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { SeatCameras } from './model'

export const observationCar = 1
export const seatCameras: SeatCameras = {
  leftSeat: { eye: [-.78, 1.88, -.91], target: [-1.85, 1.80, -.43] },
  aisleSeat: { eye: [0, 2.12, 7.85], target: [0, 1.88, -3] },
  rightSeat: { eye: [.78, 1.88, -.91], target: [1.85, 1.80, -.43] },
}

export const windowCenters = [-8.7, -7.05, -3.7, -2.05, -.4, 1.25, 2.9, 7.1, 8.75]
export const doorCenters = [-5.6, 5.6]
export interface CoachLayout {
  readonly doors: readonly number[]
  readonly windows: readonly number[]
  readonly longitudinalSeats?: boolean
  readonly seatCameras?: SeatCameras
}
const defaultCoachLayout: CoachLayout = { doors: doorCenters, windows: windowCenters }
const halfWindow = .635
const halfDoor = .71
const windowBottom = 1.55, windowTop = 2.115
const doorBottom = 1.12, doorTop = 2.40

type Size = [x: number, y: number, z: number, width: number, height: number, depth: number]

function boxBatch(parent: T.Group, geometry: T.BufferGeometry, material: T.Material, boxes: Size[], name: string) {
  if (!boxes.length) return
  const batch = new T.InstancedMesh(geometry, material, boxes.length)
  const matrix = new T.Matrix4(), position = new T.Vector3(), scale = new T.Vector3(), orientation = new T.Quaternion()
  for (const [index, [x, y, z, w, h, d]] of boxes.entries()) {
    matrix.compose(position.set(x, y, z), orientation, scale.set(w, h, d))
    batch.setMatrixAt(index, matrix)
  }
  batch.computeBoundingSphere()
  batch.name = name
  parent.add(batch)
}

// Low-detail through view for a stopped train on the adjacent track.
// Keep the door paths and the centre aisle clear on both sides.
export function trafficVestibule(box:T.BufferGeometry,layout:CoachLayout) {
  const interior=new T.Group()
  interior.name='Metro traffic vestibule'
  const seats:Size[]=[],steel:Size[]=[],fixtures:Size[]=[],panes:Size[]=[]
  for(const side of [-1,1]){
    for(const z of layout.windows){
      seats.push([side*1.04,1.43,z,.44,.12,2.35],[side*1.25,1.64,z,.1,.41,2.35])
      steel.push([side*1.08,1.27,z,.28,.26,2.24])
      panes.push([side*1.38,1.86,z,.025,.52,1.28])
    }
    for(const z of layout.doors){
      steel.push([side*.44,1.74,z+.86,.035,1.17,.035])
      for(const d of [-1,1])steel.push([side*1.34,1.74,z+d*.717,.07,1.2,.049])
      fixtures.push([side*1.29,1.164,z,.18,.012,1.34])
    }
    steel.push([side*.44,2.25,0,.036,.036,18.9])
    fixtures.push([side*.72,2.31,0,.18,.026,18.95])
  }
  boxBatch(interior,box,finish('#23756f',.32),seats,'Metro benches')
  boxBatch(interior,box,finish('#b5bebf',.27),steel,'Metro grab rails')
  boxBatch(interior,box,finish('#f9f3da',.64),fixtures,'Metro ceiling and step lights')
  boxBatch(interior,box,finish('#324753'),panes,'Metro inside windows')
  return interior
}

function finish(color: string, glow = .13) {
  return new T.MeshStandardMaterial({ color, roughness: .82, emissive: color, emissiveIntensity: glow })
}

export function buildPassengerCoach(box: T.BoxGeometry, legacyPaint: T.MeshStandardMaterial, express: boolean, layout = defaultCoachLayout) {
  const cabin = new T.Group()
  cabin.name = 'passenger-interior'
  const soft = new RoundedBoxGeometry(1, 1, 1, 1, .12)
  const lining = finish('#e0e5e6', .24)
  const gasket = finish('#444e52', .1)
  const windowBand = finish('#1a2128', .06)
  const floor = finish('#424d5c', .14)
  const seats = finish(express ? '#682e55' : '#176964', .36)
  const backing = finish('#364450', .2)
  const lamp = new T.MeshBasicMaterial({ color: '#fff1d9' })
  const pane = new T.MeshStandardMaterial({ color: '#91c4ca', transparent: true, opacity: .115, roughness: .28, depthWrite: false })
  const cuts = [
    ...layout.windows.map(z => ({ z, half: halfWindow, low: windowBottom, high: windowTop, window: true })),
    ...layout.doors.map(z => ({ z, half: halfDoor, low: doorBottom, high: doorTop, window: false })),
  ].sort((a, b) => a.z - b.z)
  const walls: Size[] = [], strip: Size[] = [], darkPanels: Size[] = [], frames: Size[] = [], panes: Size[] = [], chassis: Size[] = []
  const furniture: Size[] = [], cushions: Size[] = [], pools: Size[] = []
  const shells: Size[] = [], trays: Size[] = [], caps: Size[] = [], inlays: Size[] = []
  const poles: Size[] = [], rails: Size[] = [], grooves: Size[] = [], warning: Size[] = []
  const metal = finish('#a6b3bb', .2)
  metal.metalness = .38
  metal.roughness = .35
  const rackRails: Size[] = [], doorTreads: Size[] = [], tableTops: Size[] = []
  for (const side of [-1, 1]) {
    const section = (from: number, to: number, bottom: number, top: number) => {
      if (to <= from || top <= bottom) return
      walls.push([side*1.371, (bottom+top)/2, (from+to)/2, .073, top-bottom, to-from])
      const stripeBottom = Math.max(bottom, 1.371), stripeTop = Math.min(top, 1.457)
      if (!layout.longitudinalSeats && stripeBottom < stripeTop) strip.push([side*1.407, (stripeBottom+stripeTop)/2, (from+to)/2, .016, stripeTop-stripeBottom, to-from])
      const beltBottom = Math.max(bottom, 1.503), beltTop = Math.min(top, 2.145)
      if (!layout.longitudinalSeats && beltBottom < beltTop) darkPanels.push([side*1.407, (beltBottom+beltTop)/2, (from+to)/2, .014, beltTop-beltBottom, to-from])
    }
    let cursor = -9.6
    for (const cut of cuts) {
      const from = cut.z - cut.half, to = cut.z + cut.half
      section(cursor, from, 1.16, 2.4)
      section(from, to, 1.16, cut.low)
      section(from, to, cut.high, 2.4)
      for (const y of [cut.low, cut.high]) frames.push([side*1.35,y,cut.z,.11,.054,cut.half*2])
      for (const z of [from,to]) frames.push([side*1.35,(cut.low+cut.high)/2,z,.11,cut.high-cut.low,.044])
      if (cut.window) panes.push([side*1.391,(windowTop+windowBottom)/2,cut.z,.028,windowTop-windowBottom,cut.half*2])
      cursor = to
    }
    section(cursor, 9.6, 1.16, 2.4)
    for (const z of layout.doors) {
      poles.push([side*.44, 1.83, z+.86, .034, 1.41, .034])
      for (const y of [1.15, 2.51]) rails.push([side*.44, y, z+.86, .085, .052, .085])
      warning.push([side*1.125, 1.13, z, .053, .008, 1.37])
      for (const sign of [-1,1]) {
        rails.push([side*1.294, 1.785, z+sign*.734, .038, 1.294, .056])
        warning.push([side*1.271, 1.78, z+sign*.734, .01, .31, .036])
      }
    }
    for (const z of layout.windows) {
      rails.push([side*1.291, 1.531, z, .087, .035, 1.312])
    }
    // Separate, recessed ceiling lights and a slotted air return.
    rails.push([side*.685,2.525,0,.169,.025,18.8], [side*.378,2.53,0,.024,.017,19.0])
    for (let i = -4; i <= 4; i++) {
      pools.push([side*.685,2.505,i*2.08,.105,.018,2.025])
      for (let j = 0; j < 4; j++) grooves.push([side*(.475+j*.027),2.53,i*2.08,.014,.017,2.025])
    }
    for (let i = -4; i <= 4; i++) grooves.push([side*.19,2.53,i*2.08+.98,.37,.015,.009])
    inlays.push([side*.309,1.127,0,.014,.003,18.9])
    rails.push([side*1.32,2.431,0,.026,.063,19.05])
    if (layout.longitudinalSeats) {
      for (const z of layout.windows) {
        furniture.push([side*1.08, 1.28, z, .45, .21, 2.45])
        for (const offset of [-.88, -.29, .29, .88]) {
          cushions.push([side*1.045, 1.43, z+offset, .44, .12, .55],
            [side*1.24, 1.63, z+offset, .11, .44, .55])
        }
      }
      continue
    }
    furniture.push([side*.99, 2.25, 0, .49, .047, 8.65])
    rackRails.push([side*.755, 2.30, 0, .032, .072, 8.65])
    for (const z of [-3.85, -1.95, 0, 1.95, 3.85]) {
      rackRails.push([side*.99, 2.28, z, .49, .045, .06])
    }
    for (const z of layout.doors) {
      doorTreads.push([side*1.255, 1.13, z, .18, .016, 1.34])
    }
    for (const z of [-7.65, 7.65]) {
      for (const y of [1.22, 1.61, 2]) furniture.push([side*.99, y, z, .62, .05, 1.09])
      for (const end of [-.53, .53]) frames.push([side*.70, 1.61, z + end, .043, .83, .043])
    }
    for (const z of [-3.70, -2.05, -.4, 1.25, 2.9]) {
      for (const x of [.56, 1.01]) {
        furniture.push([side*x, 1.28, z, .13, .305, .19])
        shells.push([side*x, 1.671, z+.36, .432, .674, .087])
        trays.push([side*x, 1.703, z+.411, .355, .207, .022])
        caps.push([side*x, 1.97, z+.38, .317, .116, .069])
        inlays.push([side*x, 1.899, z+.404, .32, .017, .01])
        grooves.push([side*x, 1.533, z+.402, .325, .064, .02])
        rails.push([side*x, 1.818, z+.425, .062, .026, .014],
          [side*x, 1.562, z+.415, .326, .012, .009])
        cushions.push([side*x, 1.43, z-.03, .43,.14,.63], [side*x,1.67,z+.29,.39,.59,.1], [side*x,1.99,z+.31,.30,.14,.15])
      }
      for (const x of [.34, .785, 1.237]) {
        rails.push([side*x,1.491,z+.083,.033,.175,.045])
        shells.push([side*x,1.575,z+.062,.05,.041,.411])
      }
    }
    for (const z of [-2.91, .39]) {
      furniture.push([side*1.25, 1.54, z, .14, .29, .12])
      tableTops.push([side*1.125, 1.69, z, .36, .036, .42])
    }
  }
  chassis.push([0,1.08,0,2.69,.09,19.5], [0,2.60,0,2.01,.13,19.20])
  for (const z of [-9.55, 9.55]) {
    chassis.push([0,1.79,z,2.64,1.27,.10], [0,2.53,z,2.01,.23,.10])
  }
  for (const z of [-9.51,9.51]) {
    frames.push([0,1.88,z,.84,1.38,.044])
    panes.push([0,2.02,z,.55,.49,.050])
  }
  boxBatch(cabin, box, lining, walls, 'window-and-door-surrounds')
  boxBatch(cabin, box, legacyPaint, strip, 'body-livery')
  boxBatch(cabin, box, windowBand, darkPanels, 'dark window belt')
  boxBatch(cabin, box, floor, [chassis[0]], 'floor')
  boxBatch(cabin, box, lining, chassis.slice(1), 'ceiling-and-bulkheads')
  boxBatch(cabin, box, gasket, frames, 'frames')
  boxBatch(cabin, box, backing, furniture, 'seat-frames-and-racks')
  boxBatch(cabin, soft, backing, shells, 'saloon-seat-shells')
  boxBatch(cabin, soft, metal, trays, 'folded-tables')
  boxBatch(cabin, soft, lining, caps, 'headrest-covers')
  boxBatch(cabin, box, seats, inlays, 'aisle-and-seat-trim')
  boxBatch(cabin, box, windowBand, grooves, 'vents-and-storage')
  boxBatch(cabin, box, metal, rails, 'saloon-metal-trim')
  boxBatch(cabin, box, finish('#ffb634', .33), warning, 'door-safety-markings')
  boxBatch(cabin, new T.CylinderGeometry(.5,.5,1,12), metal, poles, 'grab-poles')
  boxBatch(cabin, soft, seats, cushions, layout.longitudinalSeats ? 'longitudinal-seats' : 'twenty-seat-saloon')
  boxBatch(cabin, box, pane, panes, 'clear-glazing')
  boxBatch(cabin, box, lamp, pools, 'ceiling-lights')
  if (!layout.longitudinalSeats) {
    boxBatch(cabin, box, backing, rackRails, 'luggage-rack-rails')
    boxBatch(cabin, box, gasket, doorTreads, 'door-treads')
    boxBatch(cabin, box, lining, tableTops, 'window-tables')
  }
  return cabin
}

export function observationDoor(leaf: T.Group, box: T.BoxGeometry, paint: T.Material, stripe: T.Material, glass: T.Material, side: number, showStripe = true) {
  const add = (material: T.Material, y: number, z: number, h: number, length: number) => {
    const panel = new T.Mesh(box, material)
    panel.position.set(0,y,z)
    panel.scale.set(.064,h,length)
    leaf.add(panel)
  }
  add(paint, 1.39, 0, .54, .70)
  add(paint, 2.28, 0, .25, .70)
  for (const z of [-.29,.29]) add(paint,1.91,z,.52,.12)
  add(glass, 1.91, 0, .52, .46)
  if (showStripe) {
    const accent = new T.Mesh(box, stripe)
    accent.position.set(side * .034, 1.414, 0)
    accent.scale.set(.009, .086, .70)
    leaf.add(accent)
  }
}
