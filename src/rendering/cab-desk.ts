import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Snapshot } from '../engine/simulation'
import { brakeNotches, powerNotches } from '../physics/controls'

export type CabControl = 'power' | 'brake' | 'doors' | 'acknowledge' | 'horn' | 'emergency'

function surface(color: string, roughness = .74, metalness = .05) {
  return new T.MeshStandardMaterial({ color, roughness, metalness })
}

function speedDial(unit: string, limit: number, dialMaximum: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const pen = canvas.getContext('2d')!
  pen.fillStyle = '#0c1720'
  pen.fillRect(0, 0, 512, 512)
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  pen.lineWidth = 9
  pen.beginPath()
  pen.arc(256,256,230,140*Math.PI/180,(140 + 260*limit/dialMaximum)*Math.PI/180)
  pen.strokeStyle = '#436072'
  pen.stroke()
  pen.beginPath()
  pen.arc(256,256,230,(140 + 260*limit/dialMaximum)*Math.PI/180,400*Math.PI/180)
  pen.strokeStyle = '#e78150'
  pen.stroke()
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
      pen.font = '600 35px sans-serif'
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
  private readonly controls = new Map<T.Object3D, CabControl>()
  private box = new T.BoxGeometry()
  private round = new T.CylinderGeometry(1, 1, 1, 40)
  private bezel = new RoundedBoxGeometry(1, 1, 1, 2, .085)
  private shell = surface('#475563', .76)
  private inset = surface('#283744')
  private grip = surface('#20262a')
  private steel = surface('#98a6ab', .39, .46)
  private power: T.Group
  private brake: T.Group
  private needle = new T.Group()
  private dial: T.MeshBasicMaterial
  private readonly dialMaximum: number
  private readonly repeaterFace = document.createElement('canvas')
  private readonly repeaterTexture = new T.CanvasTexture(this.repeaterFace)
  private repeaterKey = ''
  private doorLamp = new T.MeshBasicMaterial({ color: '#40514d' })
  private brakeLamp = new T.MeshBasicMaterial({ color: '#593f35' })

  constructor(private readonly limit: number, private unit = 'km/h', grain?: T.Texture) {
    if (grain) { this.shell.map = grain; this.grip.map = grain }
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
    this.block(this.root, this.grip, 0, .016, .092, 1.128, .01, .422).geometry = this.bezel
    this.block(this.root, this.inset, 0, .021, .09, 1.115, .006, .403).geometry = this.bezel
    this.makeGauge()
    this.makeRepeater()
    this.power = this.makeLever(-.38, .02, '#303942', 'power')
    this.brake = this.makeLever(.38, .02, '#6b5142', 'brake')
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

  private makeLever(x: number, z: number, handleColor: string, control: CabControl) {
    const gate = new T.Group()
    gate.position.set(x, 0, z)
    this.root.add(gate)
    this.block(gate, this.grip, 0, .021, 0, .23, .032, .28).geometry = this.bezel
    this.block(gate, this.steel, 0, .039, 0, .145, .009, .193)
    this.block(gate, this.grip, 0, .045, 0, .048, .017, .176)
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) this.cylinder(gate, this.steel, side * .093, .04, end * .111, .011, .007)
    }

    const marks = control === 'power' ? powerNotches : brakeNotches
    const color = new T.MeshBasicMaterial({ color: control === 'power' ? '#ffbd60' : '#75bcf5' })
    for (let stop = 0; stop <= marks; stop++) {
      const along = (.5 - stop / marks) * .156 * (control === 'power' ? 1 : -1)
      this.block(gate, color, Math.sign(x) * .091, .038, along, stop === 0 ? .028 : .018, .003, .005)
    }
    const lever = new T.Group()
    lever.position.y = .044
    gate.add(lever)
    this.cylinder(lever, this.steel, 0, .073, 0, .019, .146)
    this.cylinder(lever, surface(handleColor, .58), 0, .151, 0, .031, .131).rotation.z = Math.PI / 2
    for (const end of [-1,1]) {
      this.cylinder(lever, this.steel, end*.065, .151, 0, .027, .006).rotation.z = Math.PI / 2
      this.cylinder(lever, this.grip, end*.069, .151, 0, .022, .005).rotation.z = Math.PI / 2
    }
    for (const offset of [-.044,-.033, 0, .033,.044]) {
      this.cylinder(lever, this.grip, offset, .151, 0, .032, .005).rotation.z = Math.PI / 2
    }
    for (const part of lever.children) this.controls.set(part, control)
    return lever
  }

  controlAt(ray: T.Raycaster) {
    this.root.updateWorldMatrix(true, true)
    const hit = ray.intersectObjects(Array.from(this.controls.keys()), false)[0]
    return hit ? this.controls.get(hit.object) : undefined
  }

  private makeGauge() {
    const holder = new T.Group()
    holder.position.set(0, .09, -.215)
    holder.rotation.x = -.54
    this.root.add(holder)
    this.block(holder, this.inset, 0, .024, -.009, .314, .272, .093).geometry = this.bezel
    for (const side of [-1, 1]) for (const y of [-.081,.13]) {
      this.cylinder(holder, this.steel, side*.131, y, .039, .0065, .006).rotation.x = Math.PI / 2
    }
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

  private makeRepeater() {
    const housing = new T.Group()
    housing.position.set(.59, .118, -.225)
    housing.rotation.x = -.57
    this.root.add(housing)
    this.block(housing, this.inset, 0, 0, -.006, .28, .18, .083).geometry = this.bezel
    this.block(housing, this.grip, 0, 0, .037, .247, .151, .014)
    this.repeaterFace.width = 384
    this.repeaterFace.height = 224
    this.repeaterTexture.colorSpace = T.SRGBColorSpace
    this.repeaterTexture.minFilter = T.LinearFilter
    this.repeaterTexture.generateMipmaps = false
    const screen = new T.Mesh(new T.PlaneGeometry(.219, .128),
      new T.MeshBasicMaterial({ map: this.repeaterTexture, toneMapped: false }))
    screen.position.z = .046
    screen.name = 'cab train protection repeater'
    housing.add(screen)
  }

  private updateRepeater(state: Snapshot) {
    const permitted = Math.floor(state.permitted)
    const key = [state.signals.aspect, state.protection, state.emergency, state.limit, permitted, this.unit].join('/')
    if (key === this.repeaterKey) return
    const pen = this.repeaterFace.getContext('2d')!
    const colors = { danger: '#fe7772', caution: '#ffc773', clear: '#71e6a5' }
    const restricted = state.emergency || state.protection === 'intervening'
    pen.fillStyle = '#0c1c1b'
    pen.fillRect(0, 0, 384, 224)
    pen.fillStyle = '#243e3b'
    pen.fillRect(16, 46, 352, 3)
    pen.fillRect(191, 66, 2, 108)
    pen.fillStyle = state.signals.aspect ? colors[state.signals.aspect] : '#59716d'
    pen.beginPath()
    pen.arc(34, 26, 10, 0, 2 * Math.PI)
    pen.fill()
    pen.font = 'bold 19px monospace'
    pen.fillStyle = '#c4d5ce'
    pen.fillText('LIMIT', 60, 88)
    pen.fillText('PERMITTED', 240, 88)
    pen.fillText(this.unit, 154, 200)
    if (restricted) {
      pen.fillStyle = colors.danger
      pen.fillText('BRAKE', 257, 33)
    }
    pen.font = 'bold 63px monospace'
    pen.textAlign = 'center'
    pen.fillStyle = '#d6f1e3'
    pen.fillText(String(state.limit), 91, 154)
    pen.fillStyle = restricted || state.protection === 'warning' ? colors.caution : '#d6f1e3'
    pen.fillText(String(permitted), 291, 154)
    pen.textAlign = 'start'
    this.repeaterTexture.needsUpdate = true
    this.repeaterKey = key
  }

  private makeSwitches() {
    this.block(this.root, this.grip, 0, .024, .084, .31, .053, .177).geometry = this.bezel
    for (const [x, tint, lamp, control] of [
      [-.099, '#bbc8bd', this.doorLamp, 'doors'],
      [0, '#a38042', this.brakeLamp, 'acknowledge'],
      [.099, '#4d7874', undefined, 'horn'],
    ] as const) {
      this.cylinder(this.root, this.steel, x, .058, .09, .033, .018)
      const cap = this.cylinder(this.root, surface(tint, .54), x, .074, .09, .023, .021)
      this.controls.set(cap, control)
      if (lamp) this.cylinder(this.root, lamp, x, .056, .032, .013, .01)
    }
    const legend = document.createElement('canvas')
    legend.width = 384
    legend.height = 36
    const pen = legend.getContext('2d')!
    pen.font = 'bold 24px sans-serif'
    pen.textAlign = 'center'
    pen.fillStyle = '#f3ecdc'
    for (const [i, label] of ['DOORS', 'ACK', 'HORN'].entries()) pen.fillText(label, 64 + 128 * i, 26)
    const ink = new T.CanvasTexture(legend)
    ink.colorSpace = T.SRGBColorSpace
    const labels = new T.Mesh(new T.PlaneGeometry(.294, .028),
      new T.MeshBasicMaterial({ map: ink, transparent: true, depthWrite: false }))
    labels.rotation.x = -Math.PI / 2
    labels.position.set(0, .052, .138)
    this.root.add(labels)
    for (const x of [-.67, .67]) this.block(this.root, this.inset, x, .022, -.087, .22, .048, .269)
    for (let slot = -3; slot <= 3; slot++) {
      this.block(this.root, this.grip, -.67 + slot * .024, .051, -.087, .01, .012, .21)
      this.block(this.root, this.grip, .67 + slot * .024, .051, -.087, .01, .012, .21)
    }
    this.cylinder(this.root, surface('#f3bb48'), .209, .031, .225, .065, .012)
    this.cylinder(this.root, this.inset, .209, .045, .225, .04, .023)
    const emergency = this.cylinder(this.root, surface('#c52b2e', .36), .209, .07, .225, .048, .031)
    this.controls.set(emergency, 'emergency')
    const cap = this.cylinder(this.root, surface('#ed4942', .33), .209, .086, .225, .041, .005)
    this.controls.set(cap, 'emergency')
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
    this.updateRepeater(state)
  }
}
