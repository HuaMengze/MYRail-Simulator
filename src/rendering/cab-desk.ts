import * as T from 'three'
import type { Snapshot } from '../engine/simulation'
import { brakeNotches, powerNotches } from '../physics/controls'

function surface(color: string, roughness = .74, metalness = .05) {
  return new T.MeshStandardMaterial({ color, roughness, metalness })
}

function speedDial(unit: string, limit: number, dialMaximum: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const pen = canvas.getContext('2d')!
  pen.fillStyle = '#152124'
  pen.fillRect(0, 0, 512, 512)
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  for (let speed = 0; speed <= dialMaximum; speed += 10) {
    const angle = (speed / dialMaximum * 260 + 140) * Math.PI / 180
    const x = Math.cos(angle), y = Math.sin(angle)
    const major = speed % 20 === 0
    pen.beginPath()
    pen.moveTo(256 + x * (major ? 181 : 195), 256 + y * (major ? 181 : 195))
    pen.lineTo(256 + x * 216, 256 + y * 216)
    pen.strokeStyle = speed > limit ? '#e8a273' : '#d8dfcf'
    pen.lineWidth = major ? 7 : 3
    pen.stroke()
    if (major) {
      pen.font = '600 32px sans-serif'
      pen.fillStyle = '#e5eddf'
      pen.fillText(String(speed), 256 + x * 151, 256 + y * 151)
    }
  }
  pen.font = '600 28px sans-serif'
  pen.fillStyle = '#bacdca'
  pen.fillText(unit, 256, 366)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({ map: texture, toneMapped: false })
}

export class CabDesk {
  readonly root = new T.Group()
  private box = new T.BoxGeometry()
  private round = new T.CylinderGeometry(1, 1, 1, 24)
  private shell = surface('#46535a')
  private inset = surface('#232e34')
  private grip = surface('#20262a')
  private steel = surface('#a3acab', .44, .28)
  private power: T.Group
  private brake: T.Group
  private needle = new T.Group()
  private dial: T.MeshBasicMaterial
  private readonly dialMaximum: number
  private doorLamp = new T.MeshBasicMaterial({ color: '#40514d' })
  private brakeLamp = new T.MeshBasicMaterial({ color: '#593f35' })

  constructor(private readonly limit: number, private unit = 'km/h') {
    this.dialMaximum = Math.ceil((limit + 10) / 20) * 20
    this.dial = speedDial(unit, limit, this.dialMaximum)
    this.root.position.set(0, -.62, -1.49)
    this.root.rotation.x = .16

    const plan = new T.Shape()
    plan.moveTo(-1.31, -.45)
    plan.lineTo(1.31, -.45)
    plan.quadraticCurveTo(1.46, -.45, 1.46, -.29)
    plan.lineTo(1.46, .42)
    plan.quadraticCurveTo(1.46, .57, 1.28, .59)
    plan.lineTo(-1.28, .59)
    plan.quadraticCurveTo(-1.46, .57, -1.46, .42)
    plan.lineTo(-1.46, -.29)
    plan.quadraticCurveTo(-1.46, -.45, -1.31, -.45)
    const deck = new T.ExtrudeGeometry(plan, { depth: .095, bevelEnabled: true, bevelThickness: .018, bevelSize: .017, bevelSegments: 2 })
    deck.rotateX(Math.PI / 2)
    this.root.add(new T.Mesh(deck, this.shell))
    this.block(this.root, this.inset, 0, .035, -.36, 2.52, .08, .11)
    this.makeGauge()
    this.power = this.makeLever(-.38, .02, '#303942')
    this.brake = this.makeLever(.38, .02, '#6b5142')
    this.makeSwitches()
  }

  private block(group: T.Object3D, material: T.Material, x: number, y: number, z: number, width: number, height: number, depth: number) {
    const mesh = new T.Mesh(this.box, material)
    mesh.position.set(x, y, z)
    mesh.scale.set(width, height, depth)
    group.add(mesh)
    return mesh
  }

  private cylinder(group: T.Object3D, material: T.Material, x: number, y: number, z: number, radius: number, height: number) {
    const mesh = new T.Mesh(this.round, material)
    mesh.position.set(x, y, z)
    mesh.scale.set(radius, height, radius)
    group.add(mesh)
    return mesh
  }

  private makeLever(x: number, z: number, handleColor: string) {
    const gate = new T.Group()
    gate.position.set(x, 0, z)
    this.root.add(gate)
    this.block(gate, this.inset, 0, .018, 0, .23, .037, .28)
    this.block(gate, this.steel, 0, .039, 0, .145, .009, .193)
    this.block(gate, this.grip, 0, .045, 0, .048, .017, .176)
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) this.cylinder(gate, this.steel, side * .093, .04, end * .111, .011, .007)
    }

    const lever = new T.Group()
    lever.position.y = .044
    gate.add(lever)
    this.cylinder(lever, this.steel, 0, .073, 0, .019, .146)
    this.cylinder(lever, surface(handleColor, .58), 0, .151, 0, .031, .131).rotation.z = Math.PI / 2
    for (const offset of [-.038, 0, .038]) {
      this.cylinder(lever, this.grip, offset, .151, 0, .032, .005).rotation.z = Math.PI / 2
    }
    return lever
  }

  private makeGauge() {
    const holder = new T.Group()
    holder.position.set(0, .09, -.215)
    holder.rotation.x = -.54
    this.root.add(holder)
    this.block(holder, this.inset, 0, .024, -.009, .314, .272, .093)
    this.cylinder(holder, this.steel, 0, .025, .044, .126, .022).rotation.x = Math.PI / 2
    this.cylinder(holder, this.grip, 0, .025, .057, .118, .016).rotation.x = Math.PI / 2

    const face = new T.Mesh(new T.CircleGeometry(.109, 40), this.dial)
    face.position.set(0, .025, .066)
    holder.add(face)
    this.needle.position.copy(face.position)
    holder.add(this.needle)
    const pointer = new T.MeshBasicMaterial({ color: '#efb475' })
    this.block(this.needle, pointer, .037, 0, .003, .104, .006, .004)
    this.cylinder(holder, this.steel, 0, .025, .073, .012, .012).rotation.x = Math.PI / 2
  }

  private makeSwitches() {
    this.block(this.root, this.inset, 0, .024, .084, .31, .053, .177)
    for (const [x, tint, lamp] of [
      [-.099, '#bbc8bd', this.doorLamp],
      [0, '#a38042', this.brakeLamp],
      [.099, '#4d7874', undefined],
    ] as const) {
      this.cylinder(this.root, this.steel, x, .058, .09, .033, .018)
      this.cylinder(this.root, surface(tint, .54), x, .074, .09, .023, .021)
      if (lamp) this.cylinder(this.root, lamp, x, .056, .032, .013, .01)
    }
    for (const x of [-.67, .67]) this.block(this.root, this.inset, x, .022, -.087, .22, .048, .269)
    for (let slot = -3; slot <= 3; slot++) {
      this.block(this.root, this.grip, -.67 + slot * .024, .051, -.087, .01, .012, .21)
      this.block(this.root, this.grip, .67 + slot * .024, .051, -.087, .01, .012, .21)
    }
    this.cylinder(this.root, this.inset, .64, .018, .164, .053, .033)
    this.cylinder(this.root, surface('#a54f47', .58), .64, .056, .164, .045, .050)
  }

  setUnit(unit: string) {
    if (unit === this.unit) return
    const next = speedDial(unit, this.limit, this.dialMaximum)
    this.dial.map?.dispose()
    this.dial.map = next.map
    next.dispose()
    this.unit = unit
  }

  update(state: Snapshot) {
    const forcedBrake = state.emergency || state.protection === 'intervening'
    this.power.rotation.x = -.54 * state.throttle / powerNotches
    this.brake.rotation.x = .54 * (forcedBrake ? 1 : state.brake / brakeNotches)
    this.needle.rotation.z = T.MathUtils.degToRad(-140 - T.MathUtils.clamp(state.speed * 3.6 / this.dialMaximum, 0, 1) * 260)
    this.doorLamp.color.set(state.doors ? '#83dccd' : '#40514d')
    this.brakeLamp.color.set(forcedBrake ? '#ff9380' : '#593f35')
  }
}
