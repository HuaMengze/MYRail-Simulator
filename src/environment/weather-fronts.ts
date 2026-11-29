export const climates = {
  clear: { clouds: .15, rain: 0, fog: 0, wet: 0 },
  overcast: { clouds: .92, rain: 0, fog: .12, wet: 0 },
  storm: { clouds: 1, rain: 1, fog: .36, wet: 1 },
  fog: { clouds: .7, rain: 0, fog: 1, wet: .34 },
}

export type Weather = keyof typeof climates

interface Front {
  readonly condition: Weather
  readonly start: number
  readonly end: number
  readonly blendSeconds: number
  readonly rain: number
  readonly startingWetness: number
}

const mix = (a: number, b: number, weight: number) => a + (b - a) * weight
const duration = {
  clear: [32, 110],
  overcast: [46, 100],
  storm: [92, 215],
  fog: [57, 145],
} as const

function surfaceWetness(front: Front, elapsed: number) {
  const target = front.condition === 'storm' ? front.rain : front.condition === 'fog' ? .14 : 0
  const response = target > front.startingWetness ? 39 : front.condition === 'clear' ? 145 : 240
  return mix(target, front.startingWetness, Math.exp(-elapsed / response))
}

export class WeatherFronts {
  private fronts: Front[] = []
  private randomState: number

  constructor(seed: number) {
    this.randomState = seed
    this.append()
  }

  private random() {
    this.randomState = (Math.imul(this.randomState, 1664525) + 1013904223) >>> 0
    return this.randomState / 0x100000000
  }

  private append() {
    const previous = this.fronts.at(-1)
    const after = this.fronts.at(-2)
    let condition: Weather
    if (!previous) condition = 'clear'
    else if (previous.condition === 'clear' || previous.condition === 'storm') condition = 'overcast'
    else if (previous.condition === 'fog') condition = 'clear'
    else if (after?.condition === 'storm') condition = this.random() < .43 ? 'fog' : 'clear'
    else condition = this.fronts.length === 2 || this.random() < .72 ? 'storm' : 'clear'
    const rain = condition === 'storm' ? mix(.62, 1, this.random()) : 0
    const start = previous?.end ?? 0
    const [short, long] = duration[condition]
    const seconds = mix(short, long, this.random())
    const blendSeconds = mix(19, 39, this.random())
    const startingWetness = previous ? surfaceWetness(previous, start - previous.start) : 0
    this.fronts.push({ condition, start, end: start + seconds, blendSeconds, rain, startingWetness })
  }

  at(seconds: number) {
    const time = Math.max(0, seconds)
    while (this.fronts.at(-1)!.end < time) this.append()
    const index = this.fronts.findLastIndex(front => front.start <= time)
    const next = this.fronts[index], previous = this.fronts[index - 1] ?? next
    const age = time - next.start
    const t = Math.min(1, age / next.blendSeconds)
    const blend = t * t * (3 - 2 * t)
    const a = climates[previous.condition], b = climates[next.condition]
    return {
      condition: blend >= .5 ? next.condition : previous.condition,
      clouds: mix(a.clouds, b.clouds, blend),
      rain: mix(previous.rain, next.rain, blend),
      fog: mix(a.fog, b.fog, blend),
      wet: surfaceWetness(next, age),
    }
  }
}
