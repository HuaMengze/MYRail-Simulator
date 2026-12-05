export const secondsPerDay = 86_400

export interface ServiceClock {
  readonly second: number
  readonly weekday: number
}

export function serviceWeekday(weekday: number, time: number) {
  const day = weekday + Math.floor((time - 3 * 3600) / secondsPerDay)
  return ((day % 7) + 7) % 7
}

export function timeOfDay(seconds: number) {
  return ((seconds % secondsPerDay) + secondsPerDay) % secondsPerDay
}

export function advanceServiceClock(start: ServiceClock, elapsed: number): ServiceClock {
  const time = start.second + elapsed
  const day = start.weekday + Math.floor(time / secondsPerDay)
  return { second: timeOfDay(time), weekday: ((day % 7) + 7) % 7 }
}

/** The scene clock uses elapsed milliseconds with explicit pause and playback controls. */
export class EnvironmentClock {
  private rate = 1
  private paused = false

  constructor(private epochSeconds: number, private epochMs: number) {}

  read(nowMs: number) {
    const elapsed = this.paused ? 0 : Math.max(0, nowMs - this.epochMs)
    return timeOfDay(this.epochSeconds + elapsed * this.rate / 1000)
  }

  setTime(nowMs: number, seconds: number) {
    this.epochSeconds = timeOfDay(seconds)
    this.epochMs = nowMs
  }

  setRate(nowMs: number, rate: number) {
    if (this.rate === rate) return
    this.setTime(nowMs, this.read(nowMs))
    this.rate = rate
  }

  setPaused(nowMs: number, paused: boolean) {
    if (this.paused === paused) return
    this.setTime(nowMs, this.read(nowMs))
    this.paused = paused
  }
}
