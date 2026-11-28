export const qualityPresets = {
  low: { scale: .65, maxRatio: 1, range: 770, ahead: 1, rainDensity: .38 },
  medium: { scale: .85, maxRatio: 1.25, range: 1200, ahead: 2, rainDensity: .65 },
  high: { scale: 1, maxRatio: 1.6, range: 1550, ahead: 2, rainDensity: 1 },
  ultra: { scale: 1.15, maxRatio: 2, range: 1850, ahead: 3, rainDensity: 1 },
} as const

export type Quality = keyof typeof qualityPresets
export const defaultQuality: Quality = 'high'

export function renderRatio(quality: Quality, deviceScale: number) {
  const { scale, maxRatio } = qualityPresets[quality]
  return Math.min(deviceScale * scale, maxRatio)
}

export function parseQuality(value: string | null): Quality {
  return value && Object.hasOwn(qualityPresets, value) ? value as Quality : defaultQuality
}
