import { boardingHeight } from '../routes/platform-layout'
import * as T from 'three'
import { batch, segment, type Placement } from './scene-batch'

type Roof = { from: number; to: number; center: number; width: number; height: number; depth: number }

// Keep the flat soffit as the datum for existing signs, lighting and rain cover.
export function bandarVault(group: T.Group, box: T.BufferGeometry,
  track: (s: number, x: number, y: number) => T.Vector3, roof: Roof) {
  const { from, to, center, width } = roof
  const spring = roof.height + roof.depth / 2 - .04
  const sheet = new T.Color('#c2cdd0'), rib = new T.Color('#7e909b'), trim = new T.Color('#e3e7e7')
  const parts: Placement[] = [], posts: Placement[] = []
  const panes: Placement[] = [], shade: Placement[] = []
  const rail = new T.Color('#75838a'), dark = new T.Color('#354451'), stripe = new T.Color('#933352')
  const arc = (s: number, i: number) => {
    const t = i / 6 - 1
    return track(s, center + t * width / 2, spring + 1.67 * (1 - t*t))
  }
  const vertices: number[] = []
  const tri = (a: T.Vector3, b: T.Vector3, c: T.Vector3) => vertices.push(...a.toArray(), ...b.toArray(), ...c.toArray())
  for (let s = from; s <= to; s += 5) {
    const end = s === from || s === to
    for (let i = 0; i < 12; i++) {
      const a = arc(s,i), b = arc(s,i+1)
      if (s < to) {
        const c = arc(Math.min(to,s+5),i+1), d = arc(Math.min(to,s+5),i)
        tri(a,b,c)
        tri(c,d,a)
      }
      if (end) tri(a,b,track(s,center,spring-.06))
      parts.push({ ...segment(a,b,end ? .23 : .08,end ? .2 : .09,.035), color: end ? trim : rib })
    }
    if (s>=to) continue
    const bay = Math.round((s-from)/5)
    const edge = -8.23, floor = boardingHeight
    const run = (a:number,b:number,x:number,y:number,w:number,h:number,color:T.Color) =>
      parts.push({...segment(track(a,x,y),track(b,x,y),w,h),color})
    const drain = (a:number) => {
      const base = track(a,edge,floor), cap = track(a,edge,spring)
      parts.push({...segment(base,cap,.13,.15),color:rail})
      for (const y of [floor+.34,floor+1.85,spring-.53]) run(a-.1,a+.1,edge,y,.19,.056,dark)
    }
    run(s,s+5,edge,spring-.07,.35,.25,rail)
    run(s,s+5,edge+.12,spring-.22,.095,.08,dark)
    if (bay%3===0) drain(s+2.5)

    // Breaks in the safety screen for the central access bays.
    if (Math.abs(s+2.5-(from+to)/2)>5) {
      run(s,s+5,edge,floor+.107,.26,.214,trim)
      run(s,s+5,edge,floor+1.29,.099,.068,rail)
      run(s,s+5,edge,floor+.27,.102,.052,dark)
      run(s,s+5,edge+.028,floor+.98,.013,.043,stripe)
      for (let k=0;k<4;k++) {
        const a=s+k*1.25, b=a+1.25
        parts.push({...segment(track(a,edge,floor+.17),track(a,edge,floor+1.30),.075,.075),color:rail})
        const mid=floor+.78
        panes.push(segment(track(a+.026,edge,mid),track(b-.026,edge,mid),.026,.998))
      }
      if (s+5===to || Math.abs(s+5-(from+to)/2+5)<.01)
        parts.push({...segment(track(s+5,edge,floor+.17),track(s+5,edge,floor+1.30),.075,.075),color:rail})
    }
    if ((s-from)%15) continue
    const at = Math.min(s+2.5,to)
    const foot = track(at,-5.27,1.42), head = track(at,-5.27,roof.height-.06)
    shade.push(segment(track(at-1.34,-5.27,floor+.007),track(at+1.34,-5.27,floor+.007),2.68,1))
    for (const h of [.57,1.26,1.61]) run(at-.214,at+.214,-5.27,floor+h,.428,.04,rail)
    posts.push({ p: foot.clone().lerp(head,.5), s: new T.Vector3(.18, head.y-foot.y, .18) })
    for (const side of [-1,1]) {
      parts.push({ ...segment(track(at,-5.27,roof.height-1.29),track(at,-5.27+side*1.85,roof.height-.08),.17,.14), color: trim })
    }
  }
  const glass = new T.MeshStandardMaterial({color:'#67a1ac',metalness:.32,roughness:.115,
    transparent:true,opacity:.32,depthWrite:false,envMapIntensity:2.2})
  batch(group,box,glass,panes).name = 'Bandar glazed rail'
  const contact = new T.MeshBasicMaterial({color:'#161e25',transparent:true,opacity:.63,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
  const disc = new T.CircleGeometry(.5,24).rotateX(-Math.PI/2)
  const tint = new Float32Array(disc.getAttribute('position').count*4)
  for (let i=0;i<tint.length;i+=4) tint.set([1,1,1,i===0 ? 1 : 0],i)
  disc.setAttribute('color',new T.BufferAttribute(tint,4))
  contact.vertexColors=true
  batch(group,disc,contact,shade).name = 'Bandar column contact'
  const skin = new T.BufferGeometry()
  skin.setAttribute('position', new T.Float32BufferAttribute(vertices,3))
  skin.computeVertexNormals()
  const shell = new T.Mesh(skin,new T.MeshStandardMaterial({ color: sheet, side: T.DoubleSide, roughness: .55 }))
  shell.name = 'Bandar vaulted roof'
  group.add(shell)
  batch(group,box,new T.MeshStandardMaterial(),parts).name = 'Bandar roof ribs'
  batch(group,new T.CylinderGeometry(1,1,1,12),new T.MeshStandardMaterial({ color: trim }),posts).name = 'Station canopy column'
}
