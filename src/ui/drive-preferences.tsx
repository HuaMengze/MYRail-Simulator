import { Clock3, Cloud, CloudFog, CloudRain, Globe, Moon, Sun, Monitor, CloudRainWind, Volume2, VolumeX } from 'lucide-react'
import { weatherModes, wiperModes } from '../environment/weather'
import type { EnvironmentFrame, EnvironmentSettings, WeatherMode, WiperMode } from '../environment/weather'
import { formatServiceClock } from '../gameplay/timetable'
import { environmentText } from '../locales/environment'
import { locales, messages } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { qualityText } from '../locales/quality'
import { interfaceText } from '../locales/interface'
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
  const t = messages[locale], climate = environmentText[locale], graphics = qualityText[locale], copy = interfaceText[locale]
  const WeatherIcon = weatherIcon(weatherStatus)
  return <div className="drive-preferences" role="group" aria-label={climate.panel}>
      <label><span><Globe size={16} />{t.language}</span><select aria-label={t.language} value={locale} onChange={event => setLocale(event.target.value as Locale)}>{Object.entries(locales).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <div className="sound-preference">
        <span><Volume2 size={16} />{copy.sound}</span>
        <button className="header-button" onClick={toggleAudio} aria-label={audio ? t.audioOn : t.audioOff} title={audio ? t.audioOn : t.audioOff}>
          {audio ? <Volume2 size={17} /> : <VolumeX size={17} />}{audio ? climate.on : climate.off}<i className={audio ? 'switch checked' : 'switch'} />
        </button>
      </div>
      <label><span><WeatherIcon size={16} />{climate.weather}</span><select aria-label={climate.weather} value={environment.weather} onChange={event => changeEnvironment({ ...environment, weather: event.target.value as WeatherMode })}>
        {weatherModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
      </select></label>
      {!scheduled && <label><span><Clock3 size={16} />{climate.start}</span><input type="time" aria-label={climate.start} value={formatServiceClock(environment.startMinute * 60)} onInput={event => {
        const value = event.currentTarget.value
        if (!/^\d{2}:\d{2}$/.test(value)) return
        const [hours, minutes] = value.split(':').map(Number)
        changeEnvironment({ ...environment, startMinute: hours * 60 + minutes })
      }} /></label>}
      <label><span><Monitor size={16} />{graphics.label}</span><select value={quality} onChange={event => changeQuality(parseQuality(event.target.value))}>
        {(Object.keys(qualityPresets) as Quality[]).map(level => <option key={level} value={level}>{graphics[level]}</option>)}
      </select></label>
      <label><span><CloudRainWind size={16} />{climate.wipers}</span><select aria-label={climate.wipers} value={environment.wipers} onChange={event => changeEnvironment({ ...environment, wipers: event.target.value as WiperMode })}>
        {wiperModes.map(mode => <option key={mode} value={mode}>{climate[mode]}</option>)}
      </select></label>
    </div>
}
