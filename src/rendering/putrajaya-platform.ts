import { MeshBasicMaterial, MeshStandardMaterial, Vector3 } from 'three'
import type { BufferGeometry, Group } from 'three'
import type { Station } from '../routes/model'
import { boardingEdge, parallelTrackSpacing } from '../routes/platform-layout'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'

export function putrajayaPlatform(station: Station) {
  const from = station.position - station.platformLength / 2
  const to = station.position + station.platformLength / 2
  const canopy = (center: number, width: number, height: number) => ({ from, to, center, width, height, depth: .32 })
  if (station.id === 'putrajaya') {
    return {
      from, to, top: .28, bottom: -.2, width: 6.15,
      centers: [-5.05, parallelTrackSpacing + 5.05],
      stripes: [-2.09, parallelTrackSpacing + 2.09],
      roofs: [canopy(-5.2, 6.6, 4.4), canopy(parallelTrackSpacing + 5.2, 6.6, 4.4)],
      posts: [-7.3, parallelTrackSpacing + 7.3],
      lights: [-3.8, parallelTrackSpacing + 3.8],
    }
  }
  if (station.id !== 'mrt-py-35' || station.platformLayout?.kind !== 'island') return
  const gap = station.platformLayout.trackSpacing
  return {
    from, to, top: 1.48, bottom: -.4, width: gap - 2 * boardingEdge,
    centers: [gap / 2], stripes: [boardingEdge + .18, gap - boardingEdge - .18],
    roofs: [canopy(gap / 2, gap + 6.7, 7.75)],
    posts: [-2.9, gap + 2.9], lights: [gap / 2 - 2.3, gap / 2 + 2.3],
  }
}

export function buildPutrajayaPlatform(group: Group, profile: NonNullable<ReturnType<typeof putrajayaPlatform>>,
  box: BufferGeometry, track: (s: number, lateral: number, lift: number) => Vector3) {
  const decks: Placement[] = [], stripes: Placement[] = [], roofs: Placement[] = [], lamps: Placement[] = [], posts: Placement[] = []
  const { from, to, top, bottom, width } = profile
  const beam = (a: number, b: number, x: number, y: number, w: number, d: number) =>
    segment(track(a, x, y), track(b, x, y), w, d, .045)
  for (let a = from; a < to; a += 5) {
    const b = Math.min(a + 5, to)
    for (const x of profile.centers) decks.push(beam(a, b, x, (top + bottom) / 2, width, top - bottom))
    for (const x of profile.stripes) stripes.push(beam(a, b, x, top + .014, .18, .026))
    for (const roof of profile.roofs) roofs.push(beam(a, b, roof.center, roof.height, roof.width, roof.depth))
    for (const [index, x] of profile.lights.entries()) {
      const roof = profile.roofs[index] ?? profile.roofs[0]
      lamps.push(beam(a, b, x, roof.height - roof.depth / 2 - .045, .14, .09))
    }
  }
  for (let a = from + 4; a < to; a += 14) {
    for (const [index, x] of profile.posts.entries()) {
      const roof = profile.roofs[index] ?? profile.roofs[0]
      const height = roof.height - roof.depth / 2 - bottom
      const point = track(a, x, bottom + height / 2)
      posts.push({ p: point, s: new Vector3(.38, height, .43) })
    }
  }
  batch(group, box, new MeshStandardMaterial({ color: '#989e9b' }), decks).name = 'Putrajaya platform decks'
  batch(group, box, new MeshStandardMaterial({ color: '#e4af46' }), stripes).name = 'Putrajaya platform edges'
  batch(group, box, new MeshStandardMaterial({ color: '#74878d' }), roofs).name = 'Putrajaya platform roofs'
  batch(group, box, new MeshStandardMaterial({ color: '#c8c8b9' }), posts).name = 'Putrajaya platform columns'
  batch(group, box, new MeshBasicMaterial({ color: '#efe3c8' }), lamps).name = 'Putrajaya platform lights'
}
