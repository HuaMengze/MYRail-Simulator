import * as T from 'three'
import { services } from '../routes/services'
import type { ServiceId } from '../routes/services'
import { erlConsist, visualBogieWheelbase } from './consist'
import type { ConsistLayout } from './consist'
import type { PassengerDisplayState, TrainModel } from './model'
import { buildPassengerCoach, trafficVestibule, doorCenters, observationCar, observationDoor, seatCameras, windowCenters } from './passenger-coach'
import type { CoachLayout } from './passenger-coach'
import { cabLiveryAccents, erlLivery, erlSideMarking } from './erl-livery'
import { runningGear } from './erl-running-gear'
import { erlCabEnd } from './erl-cab-end'
import { OnboardDisplay } from './onboard-display'

function bodyShell(front: boolean, rear: boolean, openSides: boolean, customEnd: boolean, apertures?: readonly number[]) {
  const sections = [
    [-11, front ? 1.02 : 1.4, front ? 2.32 : 2.72],
    [-9.6, 1.4, 2.72],
    [9.6, 1.4, 2.72],
    [11, rear ? 1.02 : 1.4, rear ? 2.32 : 2.72],
  ]
  const vertices: number[] = [], indices: number[] = []
  for (const [z, wide, roof] of sections) {
    vertices.push(-wide * 0.91, 0.86, z, wide * 0.91, 0.86, z, wide, 1.16, z,
      wide, roof - 0.32, z, wide * 0.72, roof, z, -wide * 0.72, roof, z,
      -wide, roof - 0.32, z, -wide, 1.16, z)
  }
  for (let section = 0; section < sections.length - 1; section++) {
    if (customEnd && ((front && section === 0) || (rear && section === 2))) continue
    const root = section * 8
    for (let i = 0; i < 8; i++) {
      if (openSides && section === 1 && (i === 2 || i === 6)) continue
      const next = (i + 1) % 8
      indices.push(root + i, root + next, root + next + 8, root + i, root + next + 8, root + i + 8)
    }
  }
  // For distant metro trains, keep real door openings without loading the
  // passenger interior. The sill, jambs and lintel stay in the shell batch.
  if (apertures) {
    for (const side of [-1,1]) {
      const wall=(a:number,b:number,bottom:number,top:number)=>{
        const k=vertices.length/3, x=side*1.4
        vertices.push(x,bottom,a, x,bottom,b, x,top,b, x,top,a)
        indices.push(k,k+1,k+2,k,k+2,k+3)
      }
      let from=-9.6
      for(const z of apertures){
        wall(from,z-.68,1.16,2.4)
        wall(z-.68,z+.68,2.34,2.4)
        from=z+.68
      }
      wall(from,9.6,1.16,2.4)
    }
  }
  const far = (sections.length - 1) * 8
  for (let i = 1; i < 7; i++) {
    if (!customEnd || !front) indices.push(0, i + 1, i)
    if (!customEnd || !rear) indices.push(far, far + i, far + i + 1)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export interface EmuAppearance {
  layout: ConsistLayout
  serviceName: string
  bandColor: string
  doorColor?: string
  sillColor?: string
  coach?: CoachLayout
  makeCabEnd?: (end: -1 | 1) => T.Group
}

export class EmuModel implements TrainModel {
  readonly layout: ConsistLayout
  readonly doorCenters: readonly number[]
  readonly observation?: TrainModel['observation']
  readonly root = new T.Group()
  readonly cars: T.Group[] = []
  readonly connections: T.Mesh[] = []
  readonly bogies: [T.Group, T.Group][] = []
  private readonly ends: ReturnType<typeof erlCabEnd>[] = []
  private readonly display?: OnboardDisplay
  private readonly doors: { mesh: T.Object3D; center: number; sign: number; side: number }[] = []

  constructor(service: ServiceId | EmuAppearance, withInterior = false) {
    const erl = typeof service === 'string' ? service : undefined
    const appearance: EmuAppearance = typeof service === 'string'
      ? { layout: erlConsist, serviceName: services[service].name, bandColor: erlLivery[service] }
      : service
    if (erl) this.updateExterior = (destination, sweep) => {
      for (const end of this.ends) end.update(destination, sweep)
    }
    this.layout = appearance.layout
    this.doorCenters = appearance.coach?.doors ?? doorCenters
    const { carCount } = this.layout
    if (withInterior) this.observation = { car: observationCar, seats: appearance.coach?.seatCameras ?? seatCameras,
      coaches: Array.from({ length: carCount }, (_, index) => index) }
    const box = new T.BoxGeometry()
    const gear = erl ? runningGear() : undefined
    const wheelRadius = .38
    const wheel = new T.CylinderGeometry(wheelRadius, wheelRadius, .145, 16)
    wheel.rotateZ(Math.PI / 2)
    const paint = new T.MeshStandardMaterial({ color: '#eeeae8', roughness: 0.49, metalness: 0.12, side: T.DoubleSide })
    const band = new T.MeshStandardMaterial({ color: appearance.bandColor, roughness: 0.56 })
    const doorPaint = appearance.doorColor ? paint.clone() : paint
    if (appearance.doorColor) doorPaint.color.set(appearance.doorColor)
    const sill = appearance.sillColor ? new T.MeshStandardMaterial({ color: appearance.sillColor, roughness: .62 }) : null
    const marking = erl ? erlSideMarking(erl) : undefined
    const interior = withInterior ? buildPassengerCoach(box, band, service === 'express', appearance.coach) : null
    const vestibule = !withInterior && appearance.coach?.longitudinalSeats ? trafficVestibule(box,appearance.coach) : null
    if (interior) {
      this.display = new OnboardDisplay(box, appearance.serviceName, appearance.bandColor)
      interior.add(this.display.root)
    }
    const trim = new T.MeshStandardMaterial({ color: '#212630', roughness: 0.66 })
    const tread = gear ? new T.MeshStandardMaterial({ color: '#687683', metalness: .35, roughness: .38 }) : trim
    const glass = new T.MeshStandardMaterial({ color: '#243846', roughness: 0.31, metalness: 0.19 })
    const roof = new T.MeshStandardMaterial({ color: '#69767a', roughness: 0.78 })
    const doorGlass = withInterior ? new T.MeshStandardMaterial({ color: '#9acdd8', transparent: true, opacity: .19, depthWrite: false }) : glass
    const add = (group: T.Group, material: T.Material, x: number, y: number, z: number, w: number, h: number, l: number) => {
      const mesh = new T.Mesh(box, material)
      mesh.position.set(x, y, z)
      mesh.scale.set(w, h, l)
      group.add(mesh)
      return mesh
    }

    for (let index = 0; index < carCount; index++) {
      const car = new T.Group()
      const front = index === 0, rear = index === carCount - 1
      car.scale.y = 1.18
      this.cars.push(car)
      this.root.add(car)
      const detailed = withInterior
      const apertures=!detailed && appearance.coach?.longitudinalSeats ? this.doorCenters : undefined
      car.add(new T.Mesh(bodyShell(front, rear, detailed || !!apertures, Boolean(erl || appearance.makeCabEnd), apertures), paint))
      if(vestibule){
        car.add(index===0 ? vestibule : vestibule.clone())
        add(car,roof,0,1.115,0,2.8,.09,19.2).name='Metro vestibule floor'
        add(car,trim,0,2.365,0,2.8,.08,19.2)
        for(const end of [-1,1])add(car,trim,0,1.75,end*9.55,2.76,1.22,.08)
      }
      if ((front || rear) && marking && erl) car.add(front ? marking : marking.clone(), cabLiveryAccents(erl, front ? -1 : 1))
      if (interior) car.add(index === 0 ? interior : interior.clone())
      if (gear) car.add(gear.equipment.clone())
      add(car, trim, 0, 0.82, 0, 2.47, 0.29, 19.4)
      add(car, roof, 0, 2.82, 0.3, 1.56, 0.27, 8.4)
      for (const side of [-1, 1]) {
        if (sill) {
          add(car, band, side * 1.405, 2.48, 0, .022, .15, 19.2)
          add(car, sill, side * 1.35, 1.025, 0, .022, .18, 19.2)
        } else if (!detailed) {
          add(car, band, side * 1.407, 1.414, 0, .014, .086, 19.1)
          add(car, trim, side * 1.406, 1.824, 0, .014, .642, 19.1)
        }
        if (!detailed) for (const z of appearance.coach?.windows ?? windowCenters) {
          if ((front && z < -7.5) || (rear && z > 7.5)) continue
          add(car, glass, side * 1.416, 1.833, z, .016, .565, 1.27)
        }
        for (const z of this.doorCenters) for (const sign of [-1, 1]) {
          const center = z + sign * 0.35
          if (detailed) {
            const leaf = new T.Group()
            leaf.name = 'passenger-door-leaf'
            leaf.position.set(side * 1.417, 0, center)
            observationDoor(leaf, box, doorPaint, band, doorGlass, side, !appearance.doorColor)
            car.add(leaf)
            this.doors.push({ mesh: leaf, center, sign, side })
            continue
          }
          const panel = add(car, doorPaint, side * (apertures?1.455:1.426), 1.63, center, 0.034, 1.46, 0.69)
          if(apertures)panel.name='Metro traffic door'
          const window = add(car, glass, side * (apertures?1.477:1.446), 1.94, center, 0.038, 0.59, 0.39)
          this.doors.push({ mesh: panel, center, sign, side }, { mesh: window, center, sign, side })
          if (!appearance.doorColor) {
            const stripe = add(car, band, side * 1.448, 1.414, center, .010, .086, .69)
            this.doors.push({ mesh: stripe, center, sign, side })
          }
        }
      }
      const bogies: [T.Group, T.Group] = [new T.Group(), new T.Group()]
      this.bogies.push(bogies)
      for (const bogie of bogies) {
        bogie.name = 'Bogie'
        this.root.add(bogie)
        if (gear) bogie.add(gear.bogie.clone())
        else add(bogie, trim, 0, .65, 0, 2.19, .51, 2.55)
        for (const axle of [-visualBogieWheelbase / 2, visualBogieWheelbase / 2]) for (const side of [-1, 1]) {
          const disk = new T.Mesh(wheel, tread)
          disk.name = 'Wheel'
          disk.position.set(side * .79, wheelRadius, axle)
          bogie.add(disk)
        }
      }
      if (front || rear) {
        const edge = front ? -1 : 1
        if (appearance.makeCabEnd) car.add(appearance.makeCabEnd(edge))
        else if (erl) {
          const end = erlCabEnd(edge, appearance.serviceName, paint.color, band.color)
          this.ends.push(end)
          car.add(end.cab)
        }
      }
      if (!rear) this.connections.push(add(this.root, trim, 0, 0, 0, 1.74, 1.6 * car.scale.y, 1))
      if (erl && (index === 1 || index === 2)) {
        const arm = add(car, roof, 0, 3.85, 1.55, 0.11, 1.87, 0.11)
        arm.name = 'pantograph arm'
        arm.rotation.x = index === 1 ? 0.59 : -0.59
        add(car, trim, 0, 4.63, 1.55 + (index === 1 ? 0.57 : -0.57), 0.97, 0.11, 0.17)
      }
    }
  }

  animateDoors(amount: number, side: 'left' | 'right' = 'left') {
    const opening = side === 'left' ? -1 : 1
    for (const door of this.doors) door.mesh.position.z = door.center + door.sign * amount * (door.side === opening ? .70 : 0)
  }

  readonly updateExterior?: TrainModel['updateExterior']

  updatePassengerDisplay(display: PassengerDisplayState) { this.display?.update(display) }
}
