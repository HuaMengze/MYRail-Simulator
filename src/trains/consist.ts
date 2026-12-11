export interface ConsistLayout {
  readonly carLength: number
  readonly carPitch: number
  readonly carCount: number
  readonly bogieSpacing?: number
}

export function consistLength({ carLength, carPitch, carCount }: ConsistLayout) {
  return carLength + carPitch * (carCount - 1)
}

export const visualBogieWheelbase = 1.58

export const erlConsist: ConsistLayout = { carLength: 22, carPitch: 22.8, carCount: 4, bogieSpacing: 15.4 }
