import { MeshBasicMaterial, MeshStandardMaterial, Vector3 } from 'three'
import type { BufferGeometry, Group } from 'three'
import type { Station } from '../routes/model'
import { boardingEdge, parallelTrackSpacing } from '../routes/platform-layout'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'

export function putrajayaPlatform(station: Station) {
  const from = station.position - station.platformLength / 2
  const to = station.position + station.platformLength / 2
  const canopy = (center: number, width: number, height: number, depth = .32) => ({ from, to, center, width, height, depth })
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
    roofs: [canopy(gap / 2, gap + 9, 7.86, .38)],
    posts: [], lights: [boardingEdge + .42, gap - boardingEdge - .42],
    enclosure: { gap, edge: 3.85 },
  }
}

export function buildPutrajayaPlatform(group: Group, profile: NonNullable<ReturnType<typeof putrajayaPlatform>>,
  box: BufferGeometry, track: (s: number, lateral: number, lift: number) => Vector3) {
  const decks: Placement[] = [], stripes: Placement[] = [], roofs: Placement[] = [], lamps: Placement[] = [], posts: Placement[] = [], hangers: Placement[] = []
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
      const lampHeight = profile.enclosure ? 6.95 : roof.height - roof.depth / 2 - .045
      lamps.push(beam(a, b, x, lampHeight, .14, .09))
    }
  }
  for (let a = from + 4; a < to; a += 14) {
    if (profile.enclosure) for (const x of profile.lights) {
      const roof = profile.roofs[0]
      const ceiling = roof.height - roof.depth / 2
      const lampHeight = 6.95
      hangers.push({ p: track(a, x, (ceiling + lampHeight) / 2), s: new Vector3(.095, ceiling - lampHeight + .10, .095) })
    }
    for (const [index, x] of profile.posts.entries()) {
      const roof = profile.roofs[index] ?? profile.roofs[0]
      const height = roof.height - roof.depth / 2 - bottom
      const point = track(a, x, bottom + height / 2)
      posts.push({ p: point, s: new Vector3(.38, height, .43) })
    }
  }
  batch(group, box, new MeshStandardMaterial({ color: '#989e9b' }), decks).name = 'Putrajaya platform decks'
  batch(group, box, new MeshStandardMaterial({ color: '#e4af46' }), stripes).name = 'Putrajaya platform edges'
  const roofMaterial = profile.enclosure
    ? new MeshStandardMaterial({ color: '#b9c4c8', emissive: '#adb5b6', emissiveIntensity: .24 })
    : new MeshStandardMaterial({ color: '#74878d' })
  batch(group, box, roofMaterial, roofs).name = 'Putrajaya platform roofs'
  const supportMaterial = new MeshStandardMaterial({ color: '#c8c8b9' })
  if (posts.length) batch(group, box, supportMaterial, posts).name = 'Putrajaya platform columns'
  if (hangers.length) batch(group, box, supportMaterial, hangers).name = 'Putrajaya platform light hangers'
  batch(group, box, new MeshBasicMaterial({ color: '#efe3c8' }), lamps).name = 'Putrajaya platform lights'
  if (profile.enclosure) buildMrtEnclosure(group, box, track, from, to, top, profile.enclosure.gap, profile.enclosure.edge)
}

function buildMrtEnclosure(group: Group, box: BufferGeometry,
  track: (s: number, lateral: number, lift: number) => Vector3, from: number, to: number, platformTop: number, gap: number, edge: number) {
  const walls: Placement[] = [], glazing: Placement[] = [], frame: Placement[] = [], louvers: Placement[] = []
  const portals: Placement[] = [], floorTiles: Placement[] = []
  const sides = [-edge, gap + edge]
  const longitudinal = (a: number, b: number, x: number, y: number, width: number, height: number) =>
    segment(track(a, x, y), track(b, x, y), width, height, .045)
  const cross = (at: number, left: number, right: number, y: number, width: number, height: number) =>
    segment(track(at, left, y), track(at, right, y), width, height)

  for (let a = from; a < to; a += 5) {
    const b = Math.min(a + 5, to)
    const floor = longitudinal(a + .025, b - .025, gap / 2, platformTop + .012, gap - 2 * (boardingEdge + 1.65), .024)
    floor.s.z -= .045
    floorTiles.push(floor)
    for (const x of sides) {
      walls.push(longitudinal(a, b, x, .26, .24, 1.52))
      glazing.push(longitudinal(a, b, x, 4.03, .075, 6.03))
      for (const y of [1.02, 3.01, 5.02, 7.04, 7.56]) {
        frame.push(longitudinal(a, b, x, y, .18, y === 7.56 ? .34 : .09))
      }
    }
  }

  // Use equal facade bays so the timber screens and steel mullions meet the end frames.
  const bays = Math.ceil((to - from) / 4.6)
  const bayWidth = (to - from) / bays
  for (let i = 0; i <= bays; i++) {
    const at = from + i * bayWidth
    for (const [index, x] of sides.entries()) {
      frame.push(longitudinal(at - .09, at + .09, x, 3.8, .29, 7.7))
      if (i === bays || i % 4 === 3) continue
      const outward = index === 0 ? -.17 : .17
      for (let inset = .38; inset < bayWidth - .63; inset += .34) {
        louvers.push(longitudinal(at + inset, at + inset + .09, x + outward, 4.05, .14, 5.94))
      }
    }
    frame.push(cross(at, sides[0], sides[1], 7.39, .24, .37))
  }

  // The apron and header connect the two facades without blocking either train opening.
  for (const at of [from, to]) {
    const opening = 2.6
    portals.push(cross(at, sides[0], sides[1], 6.68, .38, 1.91))
    portals.push(cross(at, sides[0], sides[1], -.73, .54, .46))
    for (const [left, right] of [[sides[0], -opening], [opening, gap - opening], [gap + opening, sides[1]]]) {
      portals.push(cross(at, left, right, 2.72, .37, 6.04))
    }
  }

  const steel = new MeshStandardMaterial({ color: '#344650', roughness: .74 })
  batch(group, box, new MeshStandardMaterial({ color: '#929d9f' }), walls).name = 'MRT terminal side walls'
  batch(group, box, new MeshStandardMaterial({ color: '#65838f', opacity: .39, transparent: true, depthWrite: false }), glazing).name = 'MRT terminal glazing'
  batch(group, box, steel, frame).name = 'MRT terminal steel frame'
  batch(group, box, new MeshStandardMaterial({ color: '#866849', roughness: .89 }), louvers).name = 'MRT terminal timber louvers'
  batch(group, box, steel, portals).name = 'MRT terminal rail portals'
  batch(group, box, new MeshStandardMaterial({ color: '#5d6164', roughness: .86 }), floorTiles).name = 'MRT terminal platform floor tiles'
}
