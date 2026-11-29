const interval = 28

function random(seed: number, index: number, salt: number) {
  let value = seed ^ Math.imul(index + 1, 0x9e3779b1) ^ salt
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d)
  return ((value ^ (value >>> 15)) >>> 0) / 0x100000000
}

export function stormLightning(seconds: number, seed: number, rainAt: (time: number) => number) {
  const slot = Math.floor(seconds / interval)
  const strike = slot * interval + 6 + 9 * random(seed, slot, 0x246a)
  const after = seconds - strike
  const delay = .9 + 4.5 * random(seed, slot, 0xa82c)
  const thunderAge = after - delay
  const flashOn = after >= 0 && after < .44
  const thunderOn = thunderAge >= 0 && thunderAge < 5.2
  if (!flashOn && !thunderOn) return { lightning: 0, lightningBearing: 0, thunder: 0 }
  const rain = rainAt(strike)
  if (rain < .5) return { lightning: 0, lightningBearing: 0, thunder: 0 }
  const strength = rain * (1 - delay / 10)
  const pulse = flashOn ? Math.min(1, after / .065) * (1 - after / .44) ** 2 : 0
  const rumble = thunderOn ? Math.min(1, thunderAge / .35) * (1 - thunderAge / 5.2) ** 2
    * (.8 + .2 * Math.sin(thunderAge * 6)) : 0
  return {
    lightning: pulse * strength,
    lightningBearing: random(seed, slot, 0xc713) * Math.PI * 2,
    thunder: rumble * strength,
  }
}
