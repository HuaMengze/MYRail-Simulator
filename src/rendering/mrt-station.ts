import type { TrafficTrain } from '../engine/traffic'
import * as T from 'three'
import type { Station } from '../routes/model'
import type { TrainModel } from '../trains/model'
import { boardingHeight, boardingEdge } from '../routes/platform-layout'
import { batch, segment, type Placement } from './scene-batch'
import { stationShellEdges } from './weather-shelter'

type Track = (s:number,x:number,y:number)=>T.Vector3
const graphite=0x293942, metal=0x9ba9ab, cream=0xe2e6df, yellow=0xf3bc32, teal=0x146660

// Relative to the train, an island is on the right in either direction.
export function opposingBoarding(train:TrafficTrain, stations:readonly Station[]){
  if(train.direction!==-1 || train.speed!==0 || !train.dwell)return
  const station=stations.find(stop=>stop.gateTolerance!==undefined &&
    Math.abs(stop.position-train.front)<=stop.gateTolerance)
  if(!station)return
  const {elapsed,remaining}=train.dwell
  // Leave a settling interval after arrival and lock before departure.
  const amount=T.MathUtils.smoothstep(Math.min(elapsed-.55,remaining-1),0,.85)
  return { station, amount, side:station.platformLayout?.kind==='island'?'right' as const:'left' as const }
}

// PY spans follow the alignment, including platform curvature and stacked levels.
export function buildMrtStation(group:T.Group,box:T.BufferGeometry,station:Station,train:TrainModel,
  front:number,track:Track,oppositeHeight:number) {
  const layout=station.platformLayout
  const tolerance=station.gateTolerance
  if(!layout || !train.doorCenters?.length || tolerance===undefined)return
  const from=station.position-station.platformLength/2, to=from+station.platformLength
  const fixed:Placement[]=[], glass:Placement[]=[], lights:Placement[]=[]
  const moving:Placement[]=[], panes:Placement[]=[]
  const oppositeFrames:Placement[]=[],oppositePanes:Placement[]=[]
  const slide=new Map<Placement,T.Vector3>()
  const underground=station.structure==='underground'
  const height=underground?2.34:1.52
  const {carCount,carLength,carPitch}=train.layout
  const stops:number[]=[]
  for(let i=0;i<carCount;i++)for(const offset of train.doorCenters)
    stops.push(front-carLength/2-i*carPitch-offset)
  stops.sort((a,b)=>a-b)
  const side=layout.kind==='island'?1:-1
  for(const other of [false,true]){
    const inward=other?-side:side
    const x=(other?layout.trackSpacing:0)+inward*(boardingEdge+.14)
    const base=boardingHeight+(other?oppositeHeight:0)
    function beam(a:number,b:number,y:number,h:number,w:number,color:number,list=fixed,depth=0,direction=0) {
      const lateral=x+depth*inward
      const shape={...segment(track(a,lateral,base+y),track(b,lateral,base+y),w,h,.002),color:new T.Color(color)}
      list.push(shape)
      if(direction)slide.set(shape,track(b,lateral,base+y).sub(track(a,lateral,base+y)).normalize().multiplyScalar(direction*1.02))
    }
    function fence(a:number,b:number){
      const pieces=Math.ceil((b-a)/1.82)
      for(let i=0;i<pieces;i++){
        const l=a+(b-a)*i/pieces, r=a+(b-a)*(i+1)/pieces
        beam(l,r,.18,.36,.15,metal)
        beam(l,r,(height+.31)/2,height-.35,.035,0x699194,glass)
        beam(l,r,height-.04,.08,.145,graphite)
        beam(l,r,1.09,.062,.046,teal)
        beam(l,l+.065,height/2,height,.14,graphite)
      }
    }
    let last=from
    for(const center of stops){
      fence(last,center-1)
      last=center+1
      for(const d of [-1,1]){
        const post=center+d*1.06
        beam(post-.076,post+.076,height/2,height,.21,graphite)
        beam(post-.06,post+.06,height-.2,.055,.225,yellow,lights)
        const a=center+(d<0?-1:0), b=a+1
        const sliding=d
        const rails=other?oppositeFrames:moving
        beam(a,b,height/2,height-.12,.026,0x658da0,other?oppositePanes:panes,.14,sliding)
        beam(a,b,.09,.18,.07,metal,rails,.14,sliding)
        beam(a,b,height-.045,.09,.07,graphite,rails,.14,sliding)
        beam(a,b,1.09,.048,.034,yellow,rails,.14,sliding)
        beam(center+d*.024-.021,center+d*.024+.021,height/2,height,.072,graphite,rails,.14,sliding)
      }
    }
    fence(last,to)
    if(underground)for(let a=from;a<to;a+=4){
      const header=4.94-boardingHeight
      const b=Math.min(a+4,to)
      beam(a,b,2.6,.52,.37,graphite)
      beam(a,b,2.72,.085,.39,yellow)
      beam(a,b,2.375,.054,.398,0xe9f6ee,lights)
      beam(a,b,3.09,.46,.1,0x769295,glass)
      beam(a,a+.09,3.09,.49,.17,metal)
      beam(a,b,3.38,.14,.28,metal)
      beam(a,b,header+.04,.18,.3,graphite)
    }
  }
  if(station.structure==='elevated' && layout.kind!=='split'){
    const [left,right]=stationShellEdges(station)
    const terminal=station.id==='mrt-py-35'
    const outer=terminal?[-3.85,layout.trackSpacing+3.85]:[left,right]
    for(let a=from;a<to;a+=5){
      const b=Math.min(to,a+5)
      for(const edge of outer){
        const sign=edge<0?-1:1
        const rail=(offset:number,y:number,w:number,h:number,color:number)=>{
          const x=edge+sign*offset
          fixed.push({...segment(track(a,x,y),track(b,x,y),w,h),color:new T.Color(color)})
        }
        rail(.18,7.63,.38,.68,cream)
        rail(.19,7.27,.39,.096,teal)
        if(!terminal){
          for(let k=0;k<5;k++)rail(.16,5.83+k*.214,.42,.075,metal)
          rail(0,2.31,.34,.13,graphite)
          for(const s of [a,(a+b)/2])fixed.push({p:track(s,edge,4.55),s:new T.Vector3(.19,4.63,.105),color:new T.Color(graphite)})
        }
      }
      if(!terminal){
        fixed.push({...segment(track(a,left,7.39),track(a,right,7.39),.21,.43),color:new T.Color(graphite)})
      }
      for(let x=outer[0]+.5;x<outer[1];x+=1.28){
        const y=terminal?8.06:7.93
        fixed.push({...segment(track(a,x,y),track(b,x,y),.066,.07),color:new T.Color(metal)})
      }
    }
  }
  const metalMat=new T.MeshStandardMaterial({roughness:.54,metalness:.16})
  const glazing=new T.MeshStandardMaterial({transparent:true,opacity:.36,depthWrite:false,roughness:.21})
  batch(group,box,metalMat,fixed).name='MRT station framework'
  batch(group,box,glazing,glass).name='MRT platform glazing'
  batch(group,box,new T.MeshBasicMaterial(),lights).name='MRT platform header lights'
  function leaves(frames:Placement[],windows:Placement[],prefix:string){
    const sets=[frames,windows].map((items,i)=>{
      const mesh=batch(group,box,i?glazing:metalMat,items)
      mesh.name=prefix+(i?' glass':' frames')
      mesh.boundingSphere!.radius+=1.1
      return {mesh,items}
    })
    const p=new T.Vector3(),m=new T.Matrix4()
    let lastAmount=0
    return (amount:number)=>{
      if(amount===lastAmount)return
      lastAmount=amount
      for(const {mesh,items} of sets){
        items.forEach((part,i)=>{
          p.copy(part.p).addScaledVector(slide.get(part)!,amount)
          mesh.setMatrixAt(i,m.compose(p,part.q!,part.s))
        })
        mesh.instanceMatrix.needsUpdate=true
      }
    }
  }
  const own=leaves(moving,panes,'MRT sliding')
  const peer=leaves(oppositeFrames,oppositePanes,'MRT opposite sliding')
  return (position:number,amount:number,opposing?:ReadonlyMap<Station,number>)=>{
    own(Math.abs(position-station.position)<=tolerance ? amount : 0)
    peer(opposing?.get(station) ?? 0)
  }
}
