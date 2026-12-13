import { Color, ShapeUtils, Vector2 } from 'three'
import { insideRing } from './corridor'
import type { Point } from './road-surface'
import { structureFrame, type StructureBatch } from './structure-frame'

const white = new Color('#e6e1d4'), trim = new Color('#9ca3a0'), shade = new Color('#4b5961')
const duct = new Color('#bec8c6'), grille = new Color('#465455')
const awnings = ['#725347','#395c61','#55636f','#8b4a38'].map(c=>new Color(c))

// These are street-scale approximations, registered against the same window
// grid as the facade shader. All parts go into the clipped building batch.
export function residentialDetails(batch: StructureBatch, id: number, outline: number[],
  ax: number, az: number, bx: number, bz: number, base: number, top: number) {
  const {box,length,dx,dz} = structureFrame(batch,ax,az,bx,bz)
  if (length<4.4 || top-base<2.8) return
  const side = insideRing((ax+bx)/2-dz*.1,(az+bz)/2+dx*.1,outline) ? -1 : 1
  const part = (a:number,b:number,u:number,v:number,lo:number,hi:number,color:Color) =>
    box(a,b,side>0?u:-v,side>0?v:-u,lo,hi,color)
  const key = 1+Math.abs(id%977), tint = awnings[key%4]
  const floors = Math.max(1,Math.round((top-base)/3.2)), pitch = (top-base)/floors
  const bays = Math.max(1,Math.round(length/3.55)), bay = length/bays
  const family = (key*.618034)%1
  const half = (.24+.102*family)*bay
  part(0,length,-.02,.32,top-.18,top+.045,white)
  part(0,length,.26,.34,top-.24,top-.135,tint)
  part(.17,.28,.02,.145,base-.34,top-.15,duct)
  for (let f=0;f<floors;f++) {
    const floor = base+f*pitch
    part(.145,.305,-.02,.16,floor+.35,floor+.42,shade)
    if (f>0) part(0,length,-.015,.12,floor+.045,floor+.16,white)
    if (f>=5) continue
    for (let i=0;i<bays;i++) {
      const center = bay*(i+.5), door = !f && i%5===0
      const sill = floor+pitch*(.547-.24-.043*family)
      const head = floor+pitch*(door ? .762 : .787+.043*family)
      const w = door ? bay*.24 : half+.08
      if (!door) part(center-w,center+w,-.02,.16,sill-.07,sill+.016,white)
      if (door || (key+i)%3!==0) {
        const reach = door ? .82 : .43
        part(center-w-.09,center+w+.09,-.026,reach,head+.025,head+.11,door?tint:white)
        part(center-w-.09,center+w+.09,reach-.06,reach+.01,head-.046,head+.033,tint)
        for (const s of [center-w+.14,center+w-.14]) part(s-.035,s+.035,-.01,reach*.74,head-.09,head+.04,shade)
      }
      if (f===0 || (key+i+f*3)%4!==1 || sill-floor<.74) continue
      const x = center+.32, y = sill-.42
      part(x-.43,x+.43,.035,.39,y-.28,y+.28,white)
      for (const a of [x-.32,x+.32]) part(a-.04,a+.04,-.03,.42,y-.34,y-.28,shade)
      part(x-.37,x+.18,.39,.405,y-.227,y+.226,grille)
      for (let k=-3;k<=3;k++) part(x-.37,x+.18,.404,.417,y+.058*k,y+.058*k+.016,trim)
    }
  }
}

const finishes = ['#954635','#7d5345','#526972','#a45446','#504946','#86999d','#663f32','#855849'].map(c=>new Color(c))

// Split the triangulated footprint at the ridge. A concave house keeps its
// courtyard and inset corners; no rectangular cap extending over a neighbour.
export function pitchedRoof(batch:StructureBatch & { triangle(a:Point,b:Point,c:Point,color:Color):void },
  outline:number[],top:number,id:number) {
  const ring:Vector2[]=[]
  for (let i=0;i<outline.length;i+=2) ring.push(new Vector2(outline[i],outline[i+1]))
  let longest=0, nx=0, nz=0
  for(let i=0;i<ring.length;i++){
    const a=ring[i], b=ring[(i+1)%ring.length], length=a.distanceTo(b)
    if(length<=longest) continue
    longest=length
    nx=(a.y-b.y)/length
    nz=(b.x-a.x)/length
  }
  const across=(p:Vector2)=>p.x*nx+p.y*nz
  const projections=ring.map(across)
  const low=Math.min(...projections), high=Math.max(...projections)
  if(high-low<2 || high-low>27) return
  const crest=(high+low)/2, rise=Math.min(2.36,(high-low)*.17)
  const point=(p:Vector2):Point=>[p.x,top+.06+rise*(1-2*Math.abs(across(p)-crest)/(high-low)),p.y]
  const foot=(p:Vector2):Point=>[p.x,top,p.y]
  const ridge=(a:Vector2,b:Vector2)=>a.clone().lerp(b,(crest-across(a))/(across(b)-across(a)))
  const paint=finishes[id%finishes.length]
  for(const triangle of ShapeUtils.triangulateShape(ring,[])) {
    for(const side of [-1,1]) {
      const polygon:Point[]=[]
      for(let i=0;i<3;i++){
        const a=ring[triangle[i]], b=ring[triangle[(i+1)%3]]
        const da=side*(across(a)-crest), db=side*(across(b)-crest)
        if(da>=0) polygon.push(point(a))
        if(da*db<0) polygon.push(point(ridge(a,b)))
      }
      for(let i=2;i<polygon.length;i++) batch.triangle(polygon[0],polygon[i-1],polygon[i],paint)
    }
  }
  for(let i=0;i<ring.length;i++){
    const a=ring[i], b=ring[(i+1)%ring.length]
    const edge=(p:Vector2,q:Vector2)=>batch.quad(foot(p),foot(q),point(q),point(p),trim)
    if((across(a)-crest)*(across(b)-crest)<0) {
      const mid=ridge(a,b)
      edge(a,mid)
      edge(mid,b)
    } else edge(a,b)
  }
}
