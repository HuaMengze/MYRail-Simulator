import { Color, MeshBasicMaterial, MeshStandardMaterial } from 'three'
import type { BufferGeometry, Group, Vector3 } from 'three'
import type { Station } from '../routes/model'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'

type Track = (s: number, x: number, y: number) => Vector3
type Section = { top: number; center: number; width: number; roof?: number }
type Hall = { from: number; to: number; depth: number; height: number }

// Local coordinates are metres relative to the rail. Each run of trim follows
// the same five-metre chords as its parent deck, including stacked platforms.
export function finishStation(group: Group, box: BufferGeometry, track: Track, station: Station,
  sections: readonly Section[], halls: readonly Hall[], tunnelAt: (s: number) => boolean) {
  const { position, platformLength, id } = station
  const from = position - platformLength / 2, to = position + platformLength / 2
  const mrt = !!station.platformLayout, sentral = id === 'sentral'
  const airport = id === 'terminal1' || id === 'terminal2'
  const steel = new Color('#46596b'), frame = new Color('#abb7bd'), ceramic = new Color('#dfdcd1')
  const shadow = new Color('#283943'), glass = new Color('#407082')
  const slat = new Color('#746556')
  const band = new Color(sentral ? '#722b52' : mrt ? '#ecb430' : airport ? '#953574' : id === 'bandar' ? '#913353' : '#237c86')
  const parts: Placement[] = [], lamps: Placement[] = []
  const bar = (a: Vector3, b: Vector3, w: number, h: number, color: Color) => {
    const item = segment(a, b, w, h, .008)
    item.color = color
    parts.push(item)
  }
  const cross = (s: number, left: number, right: number, y: number, w: number, h: number, color: Color) =>
    bar(track(s, left, y), track(s, right, y), w, h, color)
  const post = (s: number, x: number, base: number, cap: number, w: number, color: Color) =>
    bar(track(s, x, base), track(s, x, cap), w, w, color)

  for (let a = from, bay = 0; a < to; a += 5, bay++) {
    const b = Math.min(to, a + 5), mid = (a + b) / 2
    const run = (x: number, y: number, w: number, h: number, color: Color) =>
      bar(track(a, x, y), track(b, x, y), w, h, color)
    const lamp = (x: number, y: number, width: number) =>
      lamps.push(segment(track(a + .12, x, y), track(b - .12, x, y), width, .055, 0))

    for (const { center, width, top, roof } of sections) {
      const left = center - width / 2, right = center + width / 2
      const edges = station.platformLayout?.kind === 'island' ? [left, right] : [center < 0 ? right : left]
      for (const edge of edges) {
        const sign = Math.sign(center - edge)
        run(edge + sign * .06, top - .13, .17, .18, shadow)
        run(edge + sign * .04, top - .025, .11, .065, ceramic)
        run(edge + sign * .44, top + .006, .065, .014, steel)
      }
      if (mrt) {
        if (roof === undefined || id === 'mrt-py-35') continue
        cross(mid, left, right, roof - .12, .2, .26, steel)
        for (const x of [left + .76, right - .76]) {
          run(x, roof - .28, .22, .14, frame)
          lamp(x, roof - .37, .16)
        }
        continue
      }
      if (!roof) continue
      const edge = center < 0 ? right : left
      const towards = Math.sign(center - edge)
      const soffit = roof - .025
      const trim = edge + towards * .035
      run(trim, soffit, .15, .49, frame)
      run(trim - towards * .085, soffit - .075, .035, .19, band)
      run(trim - towards * .091, soffit + .102, .05, .086, steel)
      // Perforated ceiling bays, light coves, staggered edge beams and brackets.
      cross(mid, left, right, soffit - .088, .135, .18, steel)
      for (const offset of [.53, 3.86]) {
        const x = edge + towards * offset
        run(x, soffit - .15, .31, .13, frame)
        lamp(x, soffit - .238, .22)
      }
      if (id !== 'terminal1') {
        if (sentral) {
          for (let i = 0; i < 36; i++) {
            const u = .16 + i*.18
            if (Math.abs(u-.53)<.24 || Math.abs(u-3.86)<.24) continue
            run(edge+towards*u,soffit-.05,.134,.117,slat)
          }
        } else for (let i = 0; i < 8; i++) run(edge + towards * (1.86 + i * .23), soffit, .18, .064, frame)
        const support = id === 'putrajaya' ? (center < 0 ? -7.3 : 11.2) : -5.27
        if (bay % 3 === 0 && id !== 'putrajaya') {
          post(mid, support, top - .025, top + .58, .48, steel)
          post(mid, support, top + 1.28, top + 1.6, .396, band)
          if (id !== 'bandar') bar(track(mid, support, soffit - .95), track(mid, edge + towards * .84, soffit - .145), .105, .15, frame)
        }
        // Stainless benches on the rear half, leaving clearance around boards and doors.
        if (bay % 6 === 1 && id !== 'putrajaya') {
          const x = edge + towards * 4.74
          for (const offset of [-1.2, 1.2]) {
            post(mid + offset, x, top - .015, top + .45, .095, steel)
            cross(mid + offset, x - .31, x + .31, top + .065, .135, .09, steel)
            cross(mid + offset, x - .28, x + .28, top + .415, .075, .08, steel)
          }
          bar(track(mid - 1.52, x, top + .4), track(mid + 1.52, x, top + .4), .12, .12, steel)
          for (let seat = -2; seat <= 2; seat++) {
            const start = mid + seat * .61 - .286, end = start + .57
            const back = x + towards * .22
            bar(track(start, x, top + .48), track(end, x, top + .48), .54, .085, glass)
            bar(track(start, back, top + .73), track(end, back, top + .73), .085, .51, glass)
          }
        }
      }
    }

    // The backs of the halls face the driver. Anchor the services and the
    // transverse portal beams to the existing hall or bore, never to the train.
    const hall = halls.find(part => a >= part.from && b <= part.to)
    const bore = tunnelAt(a) && tunnelAt(b)
    if (!((sentral || airport) && (bore || hall))) continue
    const ceiling = hall ? hall.height - hall.depth / 2 : 7.12
    const wall = hall ? 7.945 : 10.185
    run(wall - .08, 1.02, .19, 1.65, steel)
    run(wall - .092, 2.08, .21, .33, band)
    run(wall - .034, 3.48, .11, 2.36, ceramic)
    run(wall - .12, 4.78, .26, .22, shadow)
    run(wall - .21, 4.98, .42, .19, frame)
    lamp(wall - .32, 4.866, .16)
    for (const height of [5.34, 5.54, 5.85]) run(wall - .09, height, .2, .11, steel)
    post(mid, wall - .12, .1, ceiling, .32, frame)
    // Narrow overhead lattice clears the 6.58 m catenary gantry and both tracks.
    if (bay % 2 === 1) {
      cross(mid, -8.28, wall, ceiling - .09, .29, .21, steel)
      cross(mid, -8.28, wall, ceiling - .226, .41, .07, frame)
    }
    for (const x of [-1.46, 5.58]) {
      run(x, ceiling - .19, .30, .18, shadow)
      lamp(x, ceiling - .30, .19)
    }
  }
  if (parts.length) batch(group, box, new MeshStandardMaterial({ roughness: .62, metalness: .08 }), parts).name = 'Station architectural trim'
  if (lamps.length) batch(group, box, new MeshBasicMaterial({ color: '#fff4d8', toneMapped: false }), lamps).name = 'Station recessed lighting'
}
