import type { Locale } from '../locales/messages'
import { lineText, messages } from '../locales/messages'
import type { Action, Snapshot } from '../engine/simulation'

export const railwayKeys: Record<string, Action> = {
  w: 'powerUp', arrowup: 'powerUp', s: 'powerDown', arrowdown: 'powerDown',
  q: 'brakeUp', e: 'brakeDown', d: 'doors', ' ': 'emergency', r: 'acknowledge',
}

export function stopHeading(phase: Snapshot['phase'], locale: Locale) {
  if (phase === 'complete') return messages[locale].complete
  if (phase === 'berth' || phase === 'dwelling') return lineText[locale].stopped
  return messages[locale].next
}

export function formatDistance(signedMeters: number, locale: Locale, precise = false) {
  const meters = Math.abs(signedMeters)
  const unit = meters >= 1000 ? 'km' : 'm'
  const number = meters >= 1000 ? meters / 1000 : meters
  if(precise && meters < 10) {
    const cm = Math.ceil(meters * 100)
    return (signedMeters < 0 ? '−' : '') + (cm/100).toLocaleString(locale, {minimumFractionDigits:2,maximumFractionDigits:2}) + ' m'
  }
  const formatted = number.toLocaleString(locale, { maximumFractionDigits: meters >= 1000 ? 2 : 0, minimumFractionDigits: meters >= 1000 ? 2 : 0 })
  return (signedMeters < -0.5 ? '−' : '') + formatted + ' ' + unit
}

export function formatClock(seconds: number) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)].map(value => String(value).padStart(2, '0')).join(':')
}
