const tau = Math.PI * 2
export const dryWiperAngle = -1.35

export const strokeRange = 1.08 - dryWiperAngle
export function wiperStroke(angle: number) { return (angle - dryWiperAngle) / strokeRange }

export class RainMotion {
  private lastTime?: number
  private phase = 0
  private lateral = 0
  private forward = 0
  private lastX = 0
  private lastZ = 0
  private water = 0

  get active() { return this.water > .025 || this.phase > 0 }

  reset() {
    this.lastTime = undefined
    this.phase = this.lateral = this.forward = this.water = 0
  }

  update(time: number, rain: number, windX: number, windZ: number, mode: 'auto' | 'on' | 'off') {
    const previous = this.lastTime
    if (previous === undefined || time < previous) {
      this.reset()
      this.water = rain
    }
    const delta = Math.max(0, time - (previous ?? time))
    this.lastTime = time
    this.lateral = (this.lateral + delta * (windX + this.lastX) / 34) % 1
    this.forward = (this.forward + delta * (windZ + this.lastZ) / 56) % 1
    this.lastX = windX
    this.lastZ = windZ

    const demand = mode === 'on' || (mode === 'auto' && rain >= .12)
    const rate = mode === 'on' ? .83 : demand ? .39 + rain * .51 : .53
    const wipingFor = demand ? delta : this.phase > 0 ? Math.min(delta, (1 - this.phase) / rate) : 0
    const startPhase = this.phase
    if (demand) this.phase = (this.phase + delta * rate) % 1
    else if (this.phase > 0) {
      this.phase += delta * rate
      if (this.phase >= 1) this.phase = 0
    }
    const wiping = demand || this.phase > 0
    const decay = rain > this.water ? delta / 2.6 : wipingFor / 3.8 + (delta - wipingFor) / 11
    this.water = rain + (this.water - rain) * Math.exp(-decay)
    return {
      lateral: this.lateral, forward: this.forward,
      sweep: { reset: previous === undefined || time < previous, startPhase, rate, wipingFor, delta, rain },
      water: this.water, wiping,
      blade: dryWiperAngle + strokeRange * (.5 - .5 * Math.cos(this.phase * tau)),
    }
  }
}
