import { Color } from 'three'
import type { Height } from './bridge-approach'
import type { Path } from './corridor'
import { structureFrame, type StructureBatch } from './structure-frame'

const silver = new Color('#ccd4d4'), glass = new Color('#497185'), beam = new Color('#687981')
const red = new Color('#b44336'), tile = new Color('#e6e2d7'), band = new Color('#852d4a')
const junction = [2683.7,6334.8] as const
const elbow = [2703.4,6315.1] as const
const ktm = [2731,6386] as const
const erl = [2647,6373] as const
const lrt = [2750,6407] as const
type Node = readonly [number, number]

// A single overline datum keeps all three entrances level across terrain and tile boundaries.
const floor = (height: Height) => height(9010.5,...junction).rail + 9.8

export function bandarLink(batch: StructureBatch, path: Path, height: Height) {
  if (path[1] !== 'walk') return false
  const [x,z] = path[5]
  const terminal = x === 2686.5 && z === 6281.7
  if (!terminal && (x !== elbow[0] || z !== elbow[1])) return false
  const y = floor(height)
  function span(a: Node,b: Node, insetA: number, insetB: number) {
    const {box,length} = structureFrame(batch,...a,...b)
    box(-.15,length+.15,-2.21,2.21,y-.62,y,beam)
    box(-.35,length+.35,-2.46,2.46,y+3.3,y+3.57,silver)
    const from = insetA, to = length-insetB
    const bays = Math.ceil((to-from)/3.6)
    for (const side of [-1,1]) {
      const u = side*2.02
      box(from,to,u-.1,u+.1,y,y+.81,tile)
      box(from,to,u-.04,u+.04,y+.81,y+2.61,glass)
      box(from,to,u-.13,u+.13,y+2.6,y+2.75,beam)
      box(from,to,u-.12,u+.12,y+3.06,y+3.32,silver)
      for (let i=0;i<=bays;i++) {
        const s = from+(to-from)*i/bays
        box(s-.09,s+.09,u-.14,u+.14,y,y+3.32,silver)
      }
    }
  }
  function landing(node: Node) {
    const {box} = structureFrame(batch,...node,node[0]+1,node[1])
    const ground = height(9010.5,...node).ground
    box(-1.4,1.4,-1.4,1.4,ground-5,y-.5,tile)
    box(-2.8,2.8,-2.8,2.8,y-.72,y+.04,silver)
    box(-2.9,2.9,-2.9,2.9,y+3.29,y+3.73,beam)
    // The diagonal spans enter through the corners. Keep supports at the side midpoints.
    for (const s of [-2.6,2.6]) box(s-.13,s+.13,-.13,.13,y,y+3.32,silver)
  }
  if (terminal) {
    span([2684.8,6278.3],elbow,3,2.2)
    landing(elbow)
  } else {
    span(elbow,junction,2.2,2.2)
    landing(junction)
    span(junction,ktm,2.2,9.3)
    span(junction,erl,2.2,8.6)
    span(ktm,lrt,9.3,6.3)
  }
  return true
}

export function bandarHall(batch: StructureBatch, id: number, height: Height,
  label: (name: string,x: number,y: number,z: number,angle: number,width: number) => void) {
  const commuter = id === 24375080, metro = id === 24375110
  if (!commuter && !metro && id !== 43191005) return false
  const [x,z] = commuter ? ktm : metro ? lrt : erl
  const {point,box,dx,dz} = structureFrame(batch,x,z,x-97,z+101)
  const y = floor(height), half = metro ? 7 : 10
  const start = commuter ? -46 : metro ? -27 : -20
  const end = commuter ? 98 : metro ? 73 : 82
  const base = height(9034,x,z).ground
  const accent = commuter ? red : metro ? beam : band
  // Open rail bays under the mezzanine, with paired pitched shelters along the platforms.
  box(-9,9,-half,half,y-.78,y,tile)
  box(-10,10,-half-1,half+1,y+3.58,y+4.12,silver)
  for (const side of [-1,1]) {
    const endPanels = !commuter && !metro && side < 0 ? [[-half,-2.6],[2.6,half]] : [[-half,half]]
    for (const [a,b] of endPanels) box(side*8.8-.12,side*8.8+.12,a,b,y,y+3.6,glass)
    const u = side*(half-.62)
    // The outside lift shafts carry the hall clear of the central tracks.
    const shaft = side*(half-.48)
    box(-8.7,-4.2,shaft-1.24,shaft+1.24,base-7,y-.64,tile)
    box(-8.24,-4.66,shaft-1.26,shaft+1.26,base+.28,y-.86,glass)
    for (let h=base+1;h<y-1;h+=1.6)
      box(-8.4,-4.5,shaft-1.32,shaft+1.32,h,h+.13,silver)
    box(7.42,8.58,u-.56,u+.56,base-7,y+.02,tile)
    const entrance = commuter || (metro && side > 0)
    const panels = entrance ? [[-9,-3],[3,9]] : [[-9,9]]
    for (const [a,b] of panels) {
      box(a,b,u-.15,u+.15,y,y+3.6,glass)
      box(a,b,u-.23,u+.23,y+2.07,y+3.52,accent)
      for (let s=a;s<=b;s+=3) box(s-.09,s+.09,u-.25,u+.25,y,y+3.58,silver)
    }
    const center = side*half*.56, radius = half*.55
    const eave = y-3.9
    for (const edge of [center-radius,center+radius]) {
      // Leave openings through the shelter where the stair/lift cores meet the upper hall.
      for (const [a,b] of [[start,-9],[9,end]]) {
        batch.quad(point(a,edge,eave),point(b,edge,eave),point(b,center,eave+1.73),point(a,center,eave+1.73),commuter ? red : silver)
        for (const s of [a,b]) {
          const ridge = point(s,center,eave+1.73)
          batch.quad(point(s,edge,eave),point(s,center,eave),ridge,ridge,tile)
        }
      }
      for (const [a,b] of [[start,-9],[9,end]]) box(a,b,edge-.07,edge+.07,eave-.23,eave+.05,tile)
    }
    for (let s=start+3;s<end;s+=10) {
      if (Math.abs(s)<9) continue
      box(s-.15,s+.15,u-.15,u+.15,base-7,eave+.66,beam)
      box(s-.13,s+.13,center-radius,center+radius,eave-.23,eave,beam)
    }
  }
  const [lx,ly,lz] = point(0,half-.33,y+2.82)
  if (commuter || metro) {
    const [sx,sy,sz] = point(9.01,0,y+2.78)
    box(8.91,8.99,-6,6,y+2.04,y+3.52,accent)
    label(commuter ? 'KTM Komuter' : 'LRT Bandar Tasik Selatan',sx,sy,sz,Math.atan2(dx,dz),11)
  } else label('ERL Bandar Tasik Selatan',lx,ly,lz,Math.atan2(-dz,dx),11)
  return true
}
