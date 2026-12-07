import { checkpointNumber, checkpointObject } from '../engine/checkpoint-data'
import { secondsPerDay, timeOfDay } from './clock'
import { climates, WeatherFronts } from './weather-fronts'
import type { Weather } from './weather-fronts'
import { stormLightning } from './storm-lightning'
import type { RailRoute } from '../routes/model'
import { trackRainExposure } from '../routes/rail-cover'

export const weatherModes = ['clear', 'overcast', 'storm', 'fog', 'dynamic'] as const
export const wiperModes = ['auto', 'on', 'off'] as const
export type WeatherMode = typeof weatherModes[number]
export type WiperMode = typeof wiperModes[number]
export type WeatherShelter = 'open' | 'roof' | 'tunnel'
const maxSavedWeatherOffset = 7 * secondsPerDay

export interface EnvironmentSettings {
  readonly weather: WeatherMode
  readonly startMinute: number
  readonly wipers: WiperMode
  readonly weatherSeed?: number
  readonly weatherOffset?: number
}

export const defaultEnvironment: EnvironmentSettings = { weather: 'dynamic', startMinute: 9 * 60, wipers: 'auto' }

export function environmentSettings(value: unknown): EnvironmentSettings {
  if (value === undefined) return { ...defaultEnvironment, weather: 'clear' }
  const save = checkpointObject(value)
  const weather = weatherModes.find(mode => mode === save.weather)
  const wipers = wiperModes.find(mode => mode === save.wipers)
  if (!weather || !wipers) throw new Error('Invalid weather or windshield wiper mode')
  const seed = save.weatherSeed === undefined ? undefined : checkpointNumber(save.weatherSeed, [0, 0xffffffff, true])
  const offset = save.weatherOffset === undefined ? undefined : checkpointNumber(save.weatherOffset, [0, maxSavedWeatherOffset])
  return { weather, wipers, startMinute: checkpointNumber(save.startMinute, [0, 1439, true]),
    ...(seed === undefined ? {} : { weatherSeed: seed }),
    ...(offset === undefined ? {} : { weatherOffset: offset }) }
}

export function continueWeather(settings: EnvironmentSettings, elapsed: number): EnvironmentSettings {
  const continued = { ...settings, weatherOffset: (settings.weatherOffset ?? 0) + elapsed }
  const fronts = frontCache.get(settings)
  if (fronts) frontCache.set(continued, fronts)
  return continued
}

export interface EnvironmentFrame {
  readonly seconds: number
  readonly localTime: number
  readonly condition: Weather
  readonly rain: number
  readonly clouds: number
  readonly fog: number
  readonly wet: number
  readonly windX: number
  readonly windZ: number
  readonly lightning: number
  readonly lightningBearing: number
  readonly thunder: number
  readonly daylight: number
  readonly twilight: number
  readonly sunX: number
  readonly sunY: number
  readonly sunZ: number
  readonly wipers: WiperMode
}

const frontCache = new WeakMap<EnvironmentSettings, WeatherFronts>()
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
  const weatherTime = seconds + (settings.weatherOffset ?? 0)
  const climate = weatherAt(settings, weatherTime)
  const windBearing = (Math.imul(settings.weatherSeed ?? 3842, 277803737) >>> 0) / 0x100000000 * Math.PI * 2
    + Math.sin(weatherTime / 44) * .42
  const wind = (1.4 + climate.rain * 5.4) * (.78 + Math.sin(weatherTime / 8.9) * .22)
  const windX = wind * Math.cos(windBearing), windZ = wind * Math.sin(windBearing)
  const storm = stormLightning(weatherTime, settings.weatherSeed ?? 3842, time => weatherAt(settings, time).rain)
  return { seconds, localTime, ...climate, ...storm, windX, windZ, daylight, twilight, sunX, sunY, sunZ, wipers: settings.wipers }
}

function weatherAt(settings: EnvironmentSettings, seconds: number) {
  if (settings.weather !== 'dynamic') return { condition: settings.weather, ...climates[settings.weather] }
  let fronts = frontCache.get(settings)
  if (!fronts) {
    fronts = new WeatherFronts(settings.weatherSeed ?? 3842)
    frontCache.set(settings, fronts)
  }
  return fronts.at(seconds)
}

export function weatherRailGrip(settings: EnvironmentSettings, route?: RailRoute, localizedModel: 'localized' | 'force-cap' = 'force-cap') {
  const exposure = route ? trackRainExposure(route) : undefined
  let sampledTime = Number.NaN
  let wetness = 0
  const sample = (seconds: number, from = 0, to = from) => {
    if (seconds !== sampledTime) {
      sampledTime = seconds
      wetness = weatherAt(settings, seconds + (settings.weatherOffset ?? 0)).wet
    }
    return wetness > 0 ? 1 - .20 * wetness * (exposure?.(from, to) ?? 1) : 1
  }
  return Object.assign(sample, { model: route ? localizedModel : true as const })
}
