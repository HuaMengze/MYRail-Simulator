import * as T from 'three'
import type { Action, Snapshot } from '../engine/simulation'
import { brakeNotches } from '../physics/controls'
import type { SignalAspect } from '../signalling/blocks'

const signalColors: Record<SignalAspect, string> = {
  clear: '#7ee6aa', caution: '#ffd381', danger: '#ff8587',
}

function face(parent: T.Object3D, material: T.Material, x: number, y: number, z: number, width: number, height: number) {
  const mesh = new T.Mesh(new T.PlaneGeometry(width, height), material)
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

function canvasSurface(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')!
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  const material = new T.MeshBasicMaterial({ map: texture, toneMapped: false })
  return { context, texture, material }
}

function write(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color: string) {
  ctx.fillStyle = color
  ctx.font = '700 ' + size + 'px monospace'
  ctx.fillText(value, x, y)
}

export class CabConsole {
  readonly root = new T.Group()
  private screen = canvasSurface(480, 272)
  private controls: T.Mesh[] = []
  private actions = new Map<T.Object3D, Action>()
  private pointer = new T.Vector2()
  private ray = new T.Raycaster()
  private doorLamp: T.MeshBasicMaterial
  private emergencyLamp: T.MeshBasicMaterial
  private previous = ''

  constructor() {
    const housing = new T.Mesh(new T.BoxGeometry(.98, .296, .09), new T.MeshStandardMaterial({ color: '#283338', roughness: .62 }))
    this.root.add(housing)
    this.root.position.set(0, -.438, -1.63)
    face(this.root, new T.MeshBasicMaterial({ color: '#121c22' }), 0, 0, .049, .954, .269)
    face(this.root, this.screen.material, -.242, 0, .051, .438, .248)
    this.button('powerDown', 'P−', .074, .072)
    this.button('powerUp', 'P+', .219, .072)
    this.button('brakeDown', 'B−', .074, -.073)
    this.button('brakeUp', 'B+', .219, -.073)
    this.doorLamp = this.button('doors', '↔', .375, .072)
    this.emergencyLamp = this.button('emergency', '!', .375, -.073, true)
  }

  private button(action: Action, label: string, x: number, y: number, critical = false) {
    const group = new T.Group()
    group.position.set(x, y, .054)
    this.root.add(group)
    face(group, new T.MeshBasicMaterial({ color: critical ? '#a45959' : '#52636a' }), 0, 0, 0, .133, .113)
    const insert = canvasSurface(128, 96)
    insert.context.fillStyle = critical ? '#51282e' : '#26353d'
    insert.context.fillRect(0, 0, 128, 96)
    insert.context.textAlign = 'center'
    write(insert.context, label, 64, 62, 48, critical ? '#ffd5ce' : '#e6eef0')
    insert.texture.needsUpdate = true
    const key = face(group, insert.material, 0, 0, .003, .121, .101)
    const lamp = new T.MeshBasicMaterial({ color: '#47616a', toneMapped: false })
    face(group, lamp, 0, .041, .004, .042, .006)
    this.controls.push(key)
    this.actions.set(key, action)
    return lamp
  }

  pick(camera: T.Camera, x: number, y: number) {
    this.pointer.set(x, y)
    this.root.updateWorldMatrix(true, true)
    camera.updateWorldMatrix(true, false)
    this.ray.setFromCamera(this.pointer, camera)
    const hit = this.ray.intersectObjects(this.controls, false)[0]
    return hit ? this.actions.get(hit.object) : undefined
  }

  update(state: Snapshot) {
    const speed = Math.round(state.speed * 3.6)
    const permitted = Math.floor(state.permitted)
    const forced = state.emergency || state.protection === 'intervening'
    const brake = forced ? brakeNotches : state.brake
    const aspect = state.signals.aspect
    const key = [speed, state.limit, permitted, state.throttle, brake, state.doors, state.emergency, state.protection, aspect].join('/')
    if (key === this.previous) return
    this.previous = key
    const { context: ctx, texture } = this.screen
    ctx.fillStyle = '#0b1b25'
    ctx.fillRect(0, 0, 480, 272)
    ctx.fillStyle = '#254554'
    ctx.fillRect(271, 22, 2, 169)
    ctx.fillRect(22, 196, 436, 2)
    write(ctx, String(speed).padStart(2, '0'), 22, 132, 110, state.protection === 'normal' ? '#ebf9ff' : '#ffb184')
    write(ctx, 'km/h', 30, 175, 32, '#a3beca')
    write(ctx, 'MAX', 302, 48, 25, '#9fb8c4')
    write(ctx, String(state.limit), 300, 95, 46, '#ffd381')
    write(ctx, 'ATP', 302, 132, 25, '#9fb8c4')
    write(ctx, String(permitted), 300, 179, 46, forced ? '#ff8587' : '#e2f1f7')
    const powerText = 'P' + state.throttle + '  B' + brake
    write(ctx, powerText, 24, 248, 37, forced ? '#ff8587' : '#c5dce5')
    if (state.doors) write(ctx, '↔', 354, 248, 38, '#9ce6ff')
    ctx.fillStyle = aspect ? signalColors[aspect] : '#526874'
    ctx.beginPath()
    ctx.arc(432, 235, 12, 0, Math.PI * 2)
    ctx.fill()
    this.doorLamp.color.set(state.doors ? '#7fddff' : '#47616a')
    this.emergencyLamp.color.set(state.emergency ? '#ff706b' : '#73484a')
    texture.needsUpdate = true
  }
}
