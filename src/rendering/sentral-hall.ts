import { boardingHeight, erlCanopyHeight } from '../routes/platform-layout'
import * as T from 'three'
import { batch, segment } from './scene-batch'
import type { Placement } from './scene-batch'

// Original illuminated city artwork. No fetched textures or external fonts.
function lightbox() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 384
  const c = canvas.getContext('2d')!
  const sky = c.createLinearGradient(0, 0, 0, 384)
  sky.addColorStop(0, '#143757')
  sky.addColorStop(.55, '#217d93')
  sky.addColorStop(1, '#ebae80')
  c.fillStyle = sky
  c.fillRect(0, 0, 1024, 384)
  c.fillStyle = '#ffda99'
  c.beginPath()
  c.arc(810, 188, 89, 0, Math.PI * 2)
  c.fill()
  for (let i = 0; i < 42; i++) {
    const h = 37 + i * 37 % 79
    c.fillStyle = '#30536b'
    c.fillRect(i * 25, 384 - h, 24, h)
  }
  c.fillStyle = '#112941'
  for (const x of [675, 755]) {
    for (let j = 0; j < 6; j++) c.fillRect(x - 32 + 4 * j, 151 - 15 * j, 64 - 8 * j, 234 + 15 * j)
    c.fillRect(x - 2, 39, 4, 55)
  }
  c.fillRect(700, 213, 35, 10)
  c.fillRect(896, 142, 13, 242)
  c.fillRect(878, 129, 49, 26)
  c.fillRect(900, 68, 5, 68)
  c.fillStyle = '#f7f5e9'
  c.font = 'bold 96px Arial'
  c.fillText('KL Sentral', 49, 168)
  c.font = 'bold 32px Arial'
  c.fillText('K U A L A   L U M P U R', 55, 229)
  const map = new T.CanvasTexture(canvas)
  map.anisotropy = 8
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({ map, side: T.FrontSide, toneMapped: false })
}

export function sentralHall(group: T.Group, box: T.BufferGeometry,
  track: (s: number, x: number, y: number) => T.Vector3, center: number, length: number, inside: (s: number) => boolean) {
  const steel = new T.Color('#526278'), ink = new T.Color('#21364a'), accent = new T.Color('#772d51')
  const warm = new T.Color('#c2915f'), trim = new T.Color('#c4cdd3')
  const parts: Placement[] = [], lit: Placement[] = []
  const spots: Placement[] = []
  const ceiling = erlCanopyHeight-.145
  const art = typeof document === 'undefined' ? undefined : lightbox()
  const plane = art && new T.PlaneGeometry(4.02, 1.51)
  for (let d = -length / 2, i = 0; d + 5 <= length / 2; d += 5, i++) {
    const s = center + d
    if (!inside(s) || !inside(s + 5)) continue
    const rail = (x: number, y: number, w: number, h: number, color: T.Color, inset = 0) => {
      const item = segment(track(s + inset, x, y), track(s + 5 - inset, x, y), w, h)
      item.color = color
      parts.push(item)
    }
    const light = (x: number, y: number) =>
      lit.push(segment(track(s + .13, x, y), track(s + 4.87, x, y), .105, .06))
    // Warm downlights in a dark slatted soffit, clear of the edge beams.
    for (const x of [-3.21,-6.22,-7.46]) {
      for (const along of [1.25,3.75]) {
        spots.push({p:track(s+along,x,ceiling-.145),s:new T.Vector3(.18,.035,.18)})
      }
    }
    rail(-8.16, 2.54, .17, 4.62, steel)
    rail(-8.02, boardingHeight+.38, .17, .76, ink)
    rail(-8.04, 2.92, .12, 1.95, trim, .03)
    rail(-8.01, 4.05, .17, .45, accent)
    rail(-7.98, 4.36, .22, .18, ink)
    light(-7.88, 4.27)
    rail(-7.99, boardingHeight+.66, .15, .105, warm)
    for (let j = 0; j < 4; j++) {
      const at = s + .14 + j * 1.23
      parts.push({ ...segment(track(at, -7.96, boardingHeight), track(at, -7.96, 3.85), .08, .08), color: steel })
    }
    // The opposite wall piers are in the middle of each bay.
    for (const x of [6.02, 6.42]) rail(x, -.07, .18, .32, steel)
    rail(6.22, .08, .22, .05, trim)
    if (d <= -length / 2 + 2.5 || !inside(s - 2.5)) continue
    for (const x of [-7.87, 9.91]) {
      const side = Math.sign(x), y = side < 0 ? 2.98 : 3.43
      const a = track(s - 2.09, x, y), b = track(s + 2.09, x, y)
      const panel = segment(a, b, .18, 1.68)
      panel.color = ink
      parts.push(panel)
      if (i % 3 === 0 && art && plane) {
        const poster = new T.Mesh(plane, art)
        poster.name = 'Sentral city lightbox'
        poster.position.copy(panel.p)
        const normal = new T.Vector3(a.z - b.z, 0, b.x - a.x).normalize().multiplyScalar(-side)
        poster.position.addScaledVector(normal, .096)
        poster.rotation.y = Math.atan2(normal.x, normal.z)
        group.add(poster)
      } else {
        for (let j = 0; j < 12; j++) {
          const at = s - 1.88 + j * .34
          const u = x - side * .106
          parts.push({ ...segment(track(at, u, y - .8), track(at, u, y + .8), .065, .16), color: j % 4 ? steel : warm })
        }
      }
    }
  }
  if (spots.length) batch(group,new T.CylinderGeometry(.5,.5,1,12),
    new T.MeshBasicMaterial({color:'#ffe1ae',toneMapped:false}),spots).name='Sentral downlights'
  if (parts.length) batch(group, box, new T.MeshStandardMaterial({ roughness: .64 }), parts).name = 'Sentral wall panels'
  if (lit.length) batch(group, box, new T.MeshBasicMaterial({ color: '#ffefca' }), lit).name = 'Sentral wall lighting'
}
