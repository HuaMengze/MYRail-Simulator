export interface ConsistLayout {
  readonly carLength: number
  readonly carPitch: number
  readonly carCount: number
}

export function consistLength({ carLength, carPitch, carCount }: ConsistLayout) {
  return carLength + carPitch * (carCount - 1)
}

export const erlConsist: ConsistLayout = { carLength: 22, carPitch: 22.8, carCount: 4 }
