import { checkpointNumber, checkpointObject } from '../engine/checkpoint-data'
import { secondsPerDay, timeOfDay } from './clock'

export const weatherModes = ['clear', 'overcast', 'storm', 'fog', 'dynamic'] as const
export const wiperModes = ['auto', 'on', 'off'] as const
export type WeatherMode = typeof weatherModes[number]
export type WiperMode = typeof wiperModes[number]
type Weather = Exclude<WeatherMode, 'dynamic'>

export interface EnvironmentSettings {
  readonly weather: WeatherMode
  readonly startMinute: number
  readonly wipers: WiperMode
}

export const defaultEnvironment: EnvironmentSettings = { weather: 'clear', startMinute: 9 * 60, wipers: 'auto' }

export function environmentSettings(value: unknown): EnvironmentSettings {
  if (value === undefined) return { ...defaultEnvironment }
  const save = checkpointObject(value)
  const weather = weatherModes.find(mode => mode === save.weather)
  const wipers = wiperModes.find(mode => mode === save.wipers)
  if (!weather || !wipers) throw new Error('Invalid weather or windshield wiper mode')
  return { weather, wipers, startMinute: checkpointNumber(save.startMinute, [0, 1439, true]) }
}

export interface EnvironmentFrame {
  readonly seconds: number
  readonly localTime: number
  readonly condition: Weather
  readonly rain: number
  readonly clouds: number
  readonly fog: number
  readonly wet: number
  readonly daylight: number
  readonly twilight: number
  readonly sunX: number
  readonly sunY: number
  readonly sunZ: number
  readonly wipers: WiperMode
}

const climates: Record<Weather, { clouds: number; rain: number; fog: number; wet: number }> = {
  clear: { clouds: 0.15, rain: 0, fog: 0, wet: 0 },
  overcast: { clouds: 0.92, rain: 0, fog: 0.12, wet: 0 },
  storm: { clouds: 1, rain: 1, fog: 0.36, wet: 1 },
  fog: { clouds: 0.7, rain: 0, fog: 1, wet: 0.34 },
}

const sequence: readonly [number, Weather][] = [
  [0, 'clear'], [30, 'clear'], [78, 'overcast'], [125, 'storm'], [240, 'storm'],
  [305, 'fog'], [365, 'fog'], [435, 'clear'], [540, 'clear'],
]
const modulo = (value: number, maximum: number) => (value % maximum + maximum) % maximum
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const curve = (t: number) => t * t * (3 - 2 * t)
const smooth = (from: number, to: number, value: number) => curve(Math.max(0, Math.min(1, (value - from) / (to - from))))

export function environmentAt(settings: EnvironmentSettings, seconds: number, clockTime?: number): EnvironmentFrame {
  const localTime = timeOfDay(clockTime ?? settings.startMinute * 60 + seconds)
  // A near-equatorial equinox approximation. Malaysia civil time places
  // local solar noon in the early afternoon.
  const angle = (localTime - 47_400) / secondsPerDay * Math.PI * 2
  const sunX = -Math.sin(angle) * 0.99
  const sunY = Math.cos(angle) * 0.99
  const sunZ = -0.14
  const daylight = smooth(-0.19, 0.28, sunY)
  const twilight = smooth(-0.23, -0.02, sunY) * (1 - smooth(0.075, 0.48, sunY))
  let condition: Weather
  let climate
  if (settings.weather === 'dynamic') {
    const time = modulo(seconds, sequence.at(-1)![0])
    const index = sequence.findIndex(([at]) => at > time)
    const [start, first] = sequence[index - 1]
    const [end, second] = sequence[index]
    const blend = smooth(start, end, time)
    const a = climates[first], b = climates[second]
    climate = { clouds: mix(a.clouds, b.clouds, blend), rain: mix(a.rain, b.rain, blend), fog: mix(a.fog, b.fog, blend), wet: mix(a.wet, b.wet, blend) }
    condition = blend < 0.5 ? first : second
  } else {
    condition = settings.weather
    climate = climates[condition]
  }
  return { seconds, localTime, condition, ...climate, daylight, twilight, sunX, sunY, sunZ, wipers: settings.wipers }
}
