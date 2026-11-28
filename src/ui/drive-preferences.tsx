import { Clock3, Cloud, CloudFog, CloudRain, Globe, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { weatherModes, wiperModes } from '../environment/weather'
import type { EnvironmentFrame, EnvironmentSettings, WeatherMode, WiperMode } from '../environment/weather'
import { formatServiceClock } from '../gameplay/timetable'
import { environmentText } from '../locales/environment'
import { locales, messages } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { qualityText } from '../locales/quality'
import { sessionText } from '../locales/session'
import { parseQuality, qualityPresets } from '../rendering/quality'
import type { Quality } from '../rendering/quality'

export function weatherIcon({ condition, daylight }: EnvironmentFrame) {
  if (condition === 'storm') return CloudRain
  if (condition === 'fog') return CloudFog
  if (condition === 'overcast') return Cloud
  return daylight < .3 ? Moon : Sun
}

export function DrivePreferences({ locale, setLocale, audio, toggleAudio, environment, changeEnvironment, quality, changeQuality, scheduled, weatherStatus }: {
  locale: Locale; setLocale(value: Locale): void; audio: boolean; toggleAudio(): void
  environment: EnvironmentSettings; changeEnvironment(value: EnvironmentSettings): void
  quality: Quality; changeQuality(value: Quality): void; scheduled: boolean; weatherStatus: EnvironmentFrame
}) {
  const t = messages[locale], climate = environmentText[locale], graphics = qualityText[locale], session = sessionText[locale]
  const WeatherIcon = weatherIcon(weatherStatus)
  return <details className="drive-options"><summary>{session.panels}</summary>
    <div className="drive-preferences">
      <label className="language"><Globe size={16} /><select aria-label={t.language} value={locale} onChange={event => setLocale(event.target.value as Locale)}>{Object.entries(locales).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <button type="button" className="header-button icon-only" onClick={toggleAudio} aria-label={audio ? t.audioOn : t.audioOff} title={audio ? t.audioOn : t.audioOff}>{audio ? <Volume2 size={17} /> : <VolumeX size={17} />}</button>
    </div>
    <div className="cab-environment" role="group" aria-label={climate.panel}>
      <label><WeatherIcon size={16} aria-hidden="true" /><span>{climate.weather}</span><select aria-label={climate.weather} value={environment.weather} onChange={event => changeEnvironment({ ...environment, weather: event.target.value as WeatherMode })}>
        {weatherModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
      </select></label>
      {!scheduled && <label><Clock3 size={15} aria-hidden="true" /><span>{climate.start}</span><input type="time" aria-label={climate.start} value={formatServiceClock(environment.startMinute * 60)} onInput={event => {
        const value = event.currentTarget.value
        if (!/^\d{2}:\d{2}$/.test(value)) return
        const [hours, minutes] = value.split(':').map(Number)
        changeEnvironment({ ...environment, startMinute: hours * 60 + minutes })
      }} /></label>}
      <label><span>{graphics.label}</span><select value={quality} onChange={event => changeQuality(parseQuality(event.target.value))}>
        {(Object.keys(qualityPresets) as Quality[]).map(level => <option key={level} value={level}>{graphics[level]}</option>)}
      </select></label>
      <label><span>{climate.wipers}</span><select aria-label={climate.wipers} value={environment.wipers} onChange={event => changeEnvironment({ ...environment, wipers: event.target.value as WiperMode })}>
        {wiperModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
      </select><kbd>F</kbd></label>
      {!scheduled && <div className="environment-clock"><span>{climate.local}</span> <strong data-testid="environment-clock">{formatServiceClock(weatherStatus.localTime)}</strong></div>}
    </div>
  </details>
}
