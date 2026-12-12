import { Color } from 'three'
import type { Height } from './bridge-approach'
import type { Path } from './corridor'
import { structureFrame, type StructureBatch } from './structure-frame'

export const bangsarRoof = 24375064
const porcelain = new Color('#e4e6df'), blue = new Color('#294981'), line = new Color('#b82950')
const steel = new Color('#8b9ba2'), soffit = new Color('#606d73'), glazing = new Color('#354e61')

// KJ16 is beside the ERL. Its platforms follow the two mapped LRT viaducts.
// The overline links have a separate datum above the ERL contact wires.
export function bangsarStation(batch: StructureBatch, height: Height,
  label: (name: string, x: number, y: number, z: number, angle: number, width: number) => void) {
  const { point, box, dx, dz } = structureFrame(batch,-812,665,-869,748)
  const platform = height(1113,-840,706).ground + 10.6
  const eave = platform + 5.1
  box(1,94,-12,12,platform-5.1,platform-4.35,porcelain)
  for (const side of [-1,1]) {
    const u = 10.8*side
    box(1,94,Math.min(4*side,u),Math.max(4*side,u),platform-.87,platform,porcelain)
    box(1,94,u-.24,u+.24,platform,platform+1.12,porcelain)
    box(1,94,u-.26,u+.26,platform+.79,platform+.96,line)
    box(1,94,u-.33,u+.33,platform-3.75,platform-.95,glazing)
    for (let s=3; s<=93; s+=9) {
      const [x,,z] = point(s,u,0)
      box(s-.64,s+.64,u-.64,u+.64,height(1068+s,x,z).ground-8,platform-4.6,blue)
      box(s-.3,s+.3,u-.3,u+.3,platform-4.6,eave,porcelain)
      box(s-.18,s+.18,Math.min(0,u),Math.max(0,u),eave-.28,eave,steel)
    }
  }
  for (let j=0;j<16;j++) {
    const a = j*1.5-12, b = a+1.5
    const roof = (u:number) => eave + 2.2*(1-(u/12)**2)
    const A = point(-1,a,roof(a)), B = point(96,a,roof(a))
    const C = point(96,b,roof(b)), D = point(-1,b,roof(b))
    batch.quad(A,B,C,D,j===7||j===8?steel:porcelain)
    for (const s of [-1,96]) batch.quad(point(s,a,eave-.36),point(s,b,eave-.36),
      point(s,b,roof(b)),point(s,a,roof(a)),soffit)
  }
  for (const s of [7,82]) {
    box(s-3,s+3,-13,-8.5,platform-4.5,eave+.35,porcelain)
    for (let i=0;i<5;i++) box(s-2,s+2,-13.1,-13,platform+i*.3,platform+.16+i*.3,blue)
  }
  box(24,70,-11.4,-11.18,platform-3.76,platform-1.14,line)
  const [x,y,z] = point(47,-11.46,platform-2.45)
  label('KJ16   Bangsar',x,y,z,Math.atan2(dz,-dx),16)
}

// The southern pedestrian bridge turns down parallel to the tracks. Its
// imported centreline ends beside the opposing rail and omits the stairs.
export function bangsarLink(row: Path) {
  if (row[1] !== 'walk') return
  const p = row[5]
  if (p[0] === -829.5 && p[1] === 779.3) return 'stairs'
  if (p[0] === -858.3 && p[1] === 760.4) return 'hotel'
}

export function bangsarLanding(batch: StructureBatch, kind: 'stairs' | 'hotel', deck: number, height: Height) {
  if (kind === 'hotel') {
    // Lift at the station and corner pier before the clear span across ERL.
    for (const [x,z,w,s] of [[-858.3,760.4,3.35,1156],[-781.3,659.2,1.08,1032],[-745.1,691.3,1.24,1038]]) {
      const { box } = structureFrame(batch,x,z,x-.57,z+.83)
      const foot = height(s,x,z).ground-8
      box(-w,w,-w,w,foot,deck,porcelain)
      if (w>2) {
        box(-w,w,-w,w,deck,deck+3.2,glazing)
        box(-w,w,-w-.05,-w,deck-5,deck,line)
      }
    }
    return
  }
  const { point, box } = structureFrame(batch,-836,775,-855,804)
  const [x,,z] = point(36,0,0)
  const bottom = height(1192,x,z).ground-.75
  const tread = .36, count = 100
  const level = (i:number) => deck - (deck-bottom)*i/count
  box(-2,0,-2,2,deck-.6,deck,porcelain)
  box(-2,0,-2,2,deck+2.64,deck+2.85,steel)
  box(-2,-1.86,-2,2,deck,deck+2.64,glazing)
  for (let i=0;i<count;i++) {
    box(i*tread,(i+1)*tread,-1.65,1.65,level(i+1)-.38,level(i),porcelain)
  }
  batch.quad(point(0,-1.65,deck-.38),point(0,1.65,deck-.38),
    point(36,1.65,bottom-.38),point(36,-1.65,bottom-.38),soffit)
  for (let i=0;i<count;i+=10) {
    const a=i*tread,b=(i+10)*tread,ya=level(i),yb=level(i+10)
    const [px,,pz]=point(a,0,0)
    if (i%20===0) box(a-.5,a+.5,-.64,.64,height(1157+a,px,pz).ground-8,ya-.25,steel)
    batch.quad(point(a,-1.9,ya+2.85),point(a,1.9,ya+2.85),point(b,1.9,yb+2.85),point(b,-1.9,yb+2.85),porcelain)
    for (const u of [-1.65,1.65]) {
      box(a-.06,a+.06,u-.08,u+.08,ya-.3,ya+2.85,blue)
      batch.quad(point(a,u,ya-.38),point(a,u,ya+1),point(b,u,yb+1),point(b,u,yb-.38),steel)
    }
  }
}
