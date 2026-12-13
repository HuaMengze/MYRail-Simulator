import { BufferAttribute, BufferGeometry } from 'three'
import type { RailRoute } from '../routes/model'
import { opposingTrackHeight, opposingTrackOffset } from '../routes/platform-layout'

type Frame = ReturnType<RailRoute['trackFrame']> & { y: number }

// Offset, height, horizontal normal, vertical normal, steel brightness.
// The crown, web and foot share rings along the track. There are no end faces
// or overlapping boxes at internal joints, even at streaming boundaries.
const section = [
  [-.067, -.010, -.98, .2, .39], [-.067, .003, -.5, .86, .57],
  [-.012, .017, -.92, .39, .53], [-.012, .079, -1, 0, .55],
  [-.0345, .088, -1, 0, .72], [-.0345, .114, -.86, .5, .89],
  [-.028, .120, 0, 1, 1], [.028, .120, 0, 1, 1],
  [.0345, .114, .86, .5, .89], [.0345, .088, 1, 0, .72],
  [.012, .079, 1, 0, .55], [.012, .017, .92, .39, .53],
  [.067, .003, .5, .86, .57], [.067, -.010, .98, .2, .39],
] as const

export function continuousRail(route: RailRoute, frameAt: (s: number) => Frame, from: number, to: number,
  exposure: (from: number, to: number) => number, siding?: (s: number) => number) {
  const count = Math.ceil((to - from) / 1.5)
  const stride = section.length * (siding ? 2 : 4)
  const vertices = (count + 1) * stride
  const position = new Float32Array(vertices * 3), normal = new Float32Array(vertices * 3)
  const color = new Float32Array(vertices * 3), wet = new Float32Array(vertices)
  const Index = vertices > 65535 ? Uint32Array : Uint16Array
  const index = new Index(count * stride * 6)
  let cursor = 0, vertex = 0
  for (let i = 0; i <= count; i++) {
    const s = i === count ? to : from + (to - from) * i / count
    const frame = frameAt(s), rain = exposure(s, s)
    const other = siding ? 0 : opposingTrackOffset(route, s)
    const lift = siding ? 0 : opposingTrackHeight(route, s)
    for (let rail = 0; rail < (siding ? 2 : 4); rail++) {
      const center = siding ? siding(s) : rail < 2 ? 0 : other
      const offset = center + (rail % 2 ? .755 : -.755)
      const base = frame.y + (rail < 2 ? 0 : lift)
      const first = vertex
      for (const [lateral, height, out, up, tint] of section) {
        const x = offset + lateral, k = vertex * 3
        position[k] = frame.x + frame.nx * x
        position[k + 1] = base + height
        position[k + 2] = frame.z + frame.nz * x
        normal[k] = frame.nx * out
        normal[k + 1] = up
        normal[k + 2] = frame.nz * out
        color[k] = color[k + 1] = color[k + 2] = tint
        wet[vertex] = rain
        if (i < count) {
          const next = vertex + 1 === first + section.length ? first : vertex + 1
          index[cursor++] = vertex
          index[cursor++] = next
          index[cursor++] = vertex + stride
          index[cursor++] = next
          index[cursor++] = next + stride
          index[cursor++] = vertex + stride
        }
        vertex++
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(position, 3))
  geometry.setAttribute('normal', new BufferAttribute(normal, 3))
  geometry.setAttribute('color', new BufferAttribute(color, 3))
  geometry.setAttribute('trackRainExposure', new BufferAttribute(wet, 1))
  geometry.setIndex(new BufferAttribute(index, 1))
  return geometry
}

// ERL crib and shoulders. Shared end rings follow the same sampled frames as
// the steel. The ballast falls away outside the sleepers into the subgrade.
const bedProfile = [
  [-1.915,-.64,-.64,.77,.63],[-1.385,-.174,-.51,.86,.92],
  [-1.165,-.116,-.12,.99,1],[-.755,-.116,0,1,.73],[0,-.118,0,1,.85],
  [.755,-.116,0,1,.73],[1.165,-.116,.12,.99,1],
  [1.385,-.174,.51,.86,.92],[1.915,-.64,.64,.77,.63],
] as const

export function continuousBallast(route:RailRoute, frameAt:(s:number)=>Frame, from:number, to:number,
  exposure:(from:number,to:number)=>number) {
  const stride=2*bedProfile.length, rows=Math.ceil((to-from)/1.5)+1
  const vertices=rows*stride
  const xyz=new Float32Array(vertices*3), normals=new Float32Array(vertices*3)
  const tints=new Float32Array(vertices*3), uv=new Float32Array(vertices*2)
  const wet=new Float32Array(vertices), faces:number[]=[]
  let i=0
  for(let row=0;row<rows;row++) {
    const s=row===rows-1 ? to : from+(to-from)*row/(rows-1)
    const f=frameAt(s), sky=exposure(s,s)
    for (const opposite of [false,true]) {
      const center=opposite ? opposingTrackOffset(route,s) : 0
      const level=f.y+(opposite ? opposingTrackHeight(route,s) : 0)
      for(const [x,h,right,up,tone] of bedProfile) {
        const lateral=center+x
        xyz.set([f.x+f.nx*lateral,level+h,f.z+f.nz*lateral],i*3)
        normals.set([f.nx*right,up,f.nz*right],i*3)
        tints.set([tone,tone,tone],i*3)
        uv.set([(x+(opposite ? .4 : 0))/1.82,s/1.82],i*2)
        wet[i]=sky
        if(row && i%bedProfile.length!==0) faces.push(i-stride-1,i-stride,i,i-stride-1,i,i-1)
        i++
      }
    }
  }
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new BufferAttribute(xyz,3))
  geometry.setAttribute('normal',new BufferAttribute(normals,3))
  geometry.setAttribute('color',new BufferAttribute(tints,3))
  geometry.setAttribute('uv',new BufferAttribute(uv,2))
  geometry.setAttribute('trackRainExposure',new BufferAttribute(wet,1))
  geometry.setIndex(faces)
  return geometry
}
