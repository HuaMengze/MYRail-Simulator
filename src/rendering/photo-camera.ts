export type PhotoDirection = 'forward' | 'back' | 'left' | 'right' | 'rise' | 'sink'
type Point = { x: number; y: number; z: number }

export const photoKeys: Record<string, PhotoDirection> = {
  w: 'forward', arrowup: 'forward', s: 'back', arrowdown: 'back',
  a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right', e: 'rise', q: 'sink',
}

const limit = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const radius = 165

export class PhotoCamera {
  position: Point
  yaw: number
  pitch: number
  fov = 54

  constructor(private readonly origin: Point, target: Point) {
    this.position = { ...origin }
    const dx = target.x - origin.x, dz = target.z - origin.z
    this.yaw = Math.atan2(-dx, -dz)
    this.pitch = Math.atan2(target.y - origin.y, Math.hypot(dx, dz))
  }

  move(directions: Iterable<PhotoDirection>, metres: number) {
    let x = 0, y = 0, z = 0
    for (const direction of directions) {
      if (direction === 'left') x--
      if (direction === 'right') x++
      if (direction === 'rise') y++
      if (direction === 'sink') y--
      if (direction === 'forward') z--
      if (direction === 'back') z++
    }
    const length = Math.hypot(x, y, z)
    if (!length || !metres) return false
    const step = metres / length
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw)
    const dx = this.position.x - this.origin.x + (x * c + z * s) * step
    const dz = this.position.z - this.origin.z + (z * c - x * s) * step
    const fit = Math.min(1, radius / Math.hypot(dx, dz))
    this.position = {
      x: this.origin.x + dx * fit,
      y: limit(this.position.y + y * step, this.origin.y - 8, this.origin.y + 105),
      z: this.origin.z + dz * fit,
    }
    return true
  }

  rotate(dx: number, dy: number) {
    this.yaw -= dx * .0034
    this.pitch = limit(this.pitch - dy * .0034, -1.48, 1.48)
  }

  zoom(degrees: number) { this.fov = limit(this.fov + degrees, 24, 84) }
}
