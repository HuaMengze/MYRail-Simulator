import { Color } from 'three'
import type { Building, Path } from './corridor'
import type { Height } from './bridge-approach'
import type { Point } from './road-surface'

export const midValleyStation = 154451439
const roof = new Color('#367298'), ridge = new Color('#729db6'), fascia = new Color('#204760')
const steel = new Color('#c4cfd2'), glass = new Color('#395767'), concrete = new Color('#899595')
const safety = new Color('#e5b754'), dark = new Color('#34424a'), red = new Color('#973b43')

interface Batch {
  quad(a: Point, b: Point, c: Point, d: Point, color: Color): void
}

// The mall link terminates over the broad northern end of the station.
// Use a single concourse datum instead of tracing the steep ground below.
export function mallLink(path: Path) {
  const p = path[5]
  return path[1] === 'walk' && path[2] === 2 && p[0] === -938.7 && p[1] === 1654.7
}

export function concourseHeight(height: Height) {
  return height(2039.2, -878.8, 1645.7).ground + 9.44
}

// The long eastern footprint edge fixes the local axes in both directions.
// Canopy sections and heights are visual estimates. Keep the two mapped
// Komuter tracks clear between the side platforms.
export function midValley(batch: Batch, building: Building, height: Height,
  label: (name: string, x: number, y: number, z: number, angle: number, width: number) => void) {
  const [, , , name, , , , , outline] = building
  const [,,x,z,bx,bz] = outline
  const length = Math.hypot(bx-x,bz-z), dx = (bx-x)/length, dz = (bz-z)/length
  const point = (s: number, u: number, y: number): Point => [x+dx*s-dz*u, y, z+dz*s+dx*u]
  const grade = (s: number, u: number) => {
    const [px,,pz] = point(s,u,0)
    return height(2010+s,px,pz).ground
  }
  const box = (a: number,b: number,l: number,r: number,lo: number,hi: number,c: Color) => {
    const A = point(a,l,lo), B = point(b,l,lo), C = point(b,r,lo), D = point(a,r,lo)
    const E = point(a,l,hi), F = point(b,l,hi), G = point(b,r,hi), H = point(a,r,hi)
    batch.quad(A,B,C,D,c)
    batch.quad(E,F,G,H,c)
    batch.quad(A,B,F,E,c)
    batch.quad(D,C,G,H,c)
    batch.quad(A,D,H,E,c)
    batch.quad(B,C,G,F,c)
  }
  const hall = concourseHeight(height)
  const eave = hall - 3.35
  for (const [l,r,column,edge] of [[.18,3.39,1.24,3.12],[11.65,16.45,14.7,11.93]]) {
    for (let i = 0; i < 15; i++) {
      const a = length*i/15, b = length*(i+1)/15
      const floor = (s: number) => grade(s,edge)+1.23
      const ya = floor(a), yb = floor(b)
      batch.quad(point(a,l,ya),point(b,l,yb),point(b,r,yb),point(a,r,ya),concrete)
      for (const u of [l,r]) batch.quad(point(a,u,ya),point(b,u,yb),point(b,u,yb-2.5),point(a,u,ya-2.5),dark)
      batch.quad(point(a,edge,ya+.015),point(b,edge,yb+.015),point(b,edge+.13,yb+.015),point(a,edge+.13,ya+.015),safety)
      const s = (a+b)/2
      box(s-.15,s+.15,column-.16,column+.16,floor(s)-.28,eave,steel)
      box(s-.2,s+.2,l,r,eave-.3,eave,fascia)
    }
  }
  // Two shallow vaults with narrow standing seams and end fascias.
  for (const [l,r] of [[0,7.7],[7.7,16.85]]) {
    const profile = (t: number) => eave + 1.23 * (1-(2*t-1)**2)
    for (let j = 0; j < 12; j++) {
      const a = l+(r-l)*j/12, b = l+(r-l)*(j+1)/12
      const ya = profile(j/12), yb = profile((j+1)/12)
      batch.quad(point(0,a,ya),point(length,a,ya),point(length,b,yb),point(0,b,yb),j===5 || j===6 ? ridge : roof)
      for (const s of [0,length]) batch.quad(point(s,a,ya),point(s,b,yb),point(s,b,eave-.26),point(s,a,eave-.26),fascia)
      for (let i = 1; i < 30; i++) {
        const s = length*i/30
        batch.quad(point(s-.045,a,ya+.018),point(s+.045,a,ya+.018),point(s+.045,b,yb+.018),point(s-.045,b,yb+.018),ridge)
      }
    }
    box(0,length,l,l+.14,eave-.39,eave+.04,fascia)
    box(0,length,r-.13,r,eave-.39,eave+.04,fascia)
  }
  // The transfer hall spans the roofs. Supports meet the platforms rather
  // than the running lines. Leave the west wall open to the glazed link.
  for (const s of [17,34]) for (const u of [1.24,14.7,26]) {
    box(s-.45,s+.45,u-.45,u+.45,grade(s,u)-2,hall,concrete)
  }
  box(16,35,.3,27,hall-.6,hall,concrete)
  box(15.5,35.5,0,27.5,hall+2.74,hall+3.04,roof)
  for (const s of [16,35]) {
    const face = s === 16 ? -1 : 1
    box(s-.1,s+.1,.3,27,hall,hall+2.74,glass)
    box(s-.14,s+.14,.3,27,hall,hall+.54,red)
    box(s-.13,s+.13,.3,27,hall+2.39,hall+2.47,steel)
    for (let i = 0; i <= 14; i++) {
      const u = .35 + 1.9*i
      box(s-.16,s+.16,u-.065,u+.065,hall+.54,hall+2.74,steel)
    }
    const [px,py,pz] = point(s+face*.21,7,hall+1.49)
    label(name,px,py,pz,Math.atan2(face*dx,face*dz),9.5)
  }
  box(16,35,.3,.47,hall,hall+2.74,glass)
  for (const [a,b] of [[16,23],[27.8,35]]) box(a,b,26.84,27,hall,hall+2.74,glass)
  for (let s = 16; s <= 35; s += 1.9) box(s-.065,s+.065,.22,.48,hall,hall+2.74,steel)
  box(16,35,.1,.45,hall,hall+.54,red)
  const [px,py,pz] = point(25.5,.04,hall+1.57)
  label(name,px,py,pz,Math.atan2(dz,-dx),10.5)
}
