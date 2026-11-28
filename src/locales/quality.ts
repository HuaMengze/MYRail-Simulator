import type { Locale } from './messages'
import type { Quality } from '../rendering/quality'

export const qualityText: Record<Locale, Record<Quality | 'label', string>> = {
  en: { label: 'Graphics quality', low: 'Low', medium: 'Medium', high: 'High', ultra: 'Ultra' },
  'zh-CN': { label: '画质', low: '低', medium: '中', high: '高', ultra: '极高' },
  'zh-TW': { label: '畫質', low: '低', medium: '中', high: '高', ultra: '極高' },
  ms: { label: 'Kualiti grafik', low: 'Rendah', medium: 'Sederhana', high: 'Tinggi', ultra: 'Sangat tinggi' },
}
