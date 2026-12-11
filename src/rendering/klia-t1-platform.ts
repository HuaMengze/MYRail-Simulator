import * as T from 'three'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'

export const kliaT1WaitingCeiling = 4.24

type Track = (position: number, lateral: number, height: number) => T.Vector3

export function furnishKliaT1Platform(group: T.Group, box: T.BoxGeometry, track: Track,
  stop: number, platformTop: number, halls: readonly { from: number; to: number }[]) {
  if (!halls.length) return
  const room = new T.Group()
  room.name = 'KLIA T1 waiting platform'
  group.add(room)
  const tiles: Placement[] = [], tactile: Placement[] = [], slats: Placement[] = []
  const columns: Placement[] = [], lamps: Placement[] = [], furniture: Placement[] = [], cushions: Placement[] = []
  const cladding: Placement[] = []
  const tileColors = ['#b2b2ab', '#8a8d88', '#656c6d'].map(hex => new T.Color(hex))
  const floor = platformTop
  const ceiling = kliaT1WaitingCeiling
  const strip = (into: Placement[], from: number, to: number, x: number, y: number, w: number, h: number) => {
    into.push(segment(track(from, x, y), track(to, x, y), w, h, 0))
  }
  for (const { from, to } of halls) {
    for (let s = from, row = 0; to - s > .03; s += 1.17, row++) {
      for (let column = 0; column < 5; column++) {
        const start = s + .013, end = Math.min(to, s + 1.157)
        strip(tiles, start, end, -7.48 + column * 1.12, floor + .004, 1.103, .012)
        const lane = (row + (column % 2) * 2) % 6
        tiles.at(-1)!.color = tileColors[lane === 0 ? 2 : lane < 3 ? 1 : 0]
      }
    }
    for (let s = from + .16; s < to - .15; s += .36) {
      strip(tactile, s - .10, s + .10, -2.09, floor + .029, .125, .012)
    }
    for (let s = from; s < to; s += 9) {
      for (let slat = 0; slat < 16; slat++) {
        strip(slats, s, Math.min(s + 9, to), -7.95 + slat * .35, ceiling, .328, .06)
      }
    }
    for (let s = from; to - s > .04; s += 1.8) {
      const start = s + .012, end = Math.min(s + 1.788, to)
      for (let row = 0; row < 3; row++) {
        const height = (ceiling - floor) / 3
        strip(cladding, start, end, -8.03, floor + (row + .5) * height, .12, height - .018)
      }
    }
    for (let s = from + 3; s < to - 2; s += 4) {
      for (const x of [-3.24, -6.32]) {
        lamps.push({ p: track(s, x, ceiling - .035), s: new T.Vector3(.14, .065, .14) })
      }
    }
    for (let offset = -72; offset <= 72; offset += 18) {
      const s = stop + offset
      if (s < from + 2 || s > to - 2) continue
      const height = ceiling - floor
      columns.push({ p: track(s, -6.92, floor + height / 2), s: new T.Vector3(.27, height, .27) })
    }
    for (const offset of [-59, -33, 13, 39, 64]) {
      const s = stop + offset
      if (s < from + 2 || s > to - 2) continue
      for (const x of [-4.76, -6.03]) {
        strip(furniture, s - 1.29, s + 1.29, x, floor + .41, .54, .08)
        for (const leg of [s - .94, s + .94]) strip(furniture, leg - .045, leg + .045, x, floor + .20, .45, .40)
        for (const seat of [-.93, -.31, .31, .93]) {
          strip(cushions, s + seat - .295, s + seat + .295, x, floor + .48, .49, .075)
        }
      }
    }
  }
  const round = new T.CylinderGeometry(1, 1, 1, 12)
  batch(room, box, new T.MeshStandardMaterial({ color: '#ffffff', roughness: .39, emissive: '#2b302d', emissiveIntensity: .18 }), tiles)
  batch(room, box, new T.MeshStandardMaterial({ color: '#f1c353', roughness: .80 }), tactile)
  batch(room, box, new T.MeshStandardMaterial({ color: '#b9bfbd', metalness: .15, roughness: .60, emissive: '#414b48', emissiveIntensity: .29 }), slats).name = 'KLIA T1 waiting ceiling slats'
  batch(room, round, new T.MeshStandardMaterial({ color: '#dce0d9', roughness: .51 }), columns)
  batch(room, round, new T.MeshBasicMaterial({ color: '#fff3db' }), lamps)
  batch(room, box, new T.MeshStandardMaterial({ color: '#5d6264', metalness: .25, roughness: .45 }), furniture)
  batch(room, box, new T.MeshStandardMaterial({ color: '#753f62', roughness: .69 }), cushions)
  batch(room, box, new T.MeshStandardMaterial({ color: '#c1c4be', roughness: .56, emissive: '#605f57', emissiveIntensity: .25 }), cladding)
}
