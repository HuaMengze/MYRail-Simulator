import * as T from 'three'
import { batch, segment, type Placement } from './scene-batch'

type Track=(s:number,x:number,y:number)=>T.Vector3
// Keep the terminal hardware outside both tracks, with clearance for overhead wires.
export function airportPortal(group:T.Group,box:T.BufferGeometry,track:Track,mouth:number,outward:number,hall:boolean){
  const parts:Placement[]=[],lights:Placement[]=[]
  const concrete=0x9da4a4,frame=0x46515a,edge=0xdadbd7,band=0x862757
  const at=(s:number,x:number,y:number)=>track(mouth+s*outward,x,y)
  const bar=(a:T.Vector3,b:T.Vector3,w:number,h:number,c:number,list=parts)=>
    list.push({...segment(a,b,w,h),color:new T.Color(c)})
  const left=hall?-2.41:-7.18,right=hall?6.34:10.18
  const top=hall?7.58:7.12
  const cross=(s:number,y:number,w:number,h:number,color:number)=>
    bar(at(s,left-.36,y),at(s,right+.36,y),w,h,color)
  cross(0,top+.22,1.24,.65,concrete)
  cross(.67,top+.19,.16,.22,hall?band:frame)
  cross(.7,top+.51,.35,.13,edge)
  for(const x of [left,right]){
    const sign=x===left?-1:1
    const pier=x+sign*.13
    bar(at(0,pier,-1),at(0,pier,top+.45),.64,.75,concrete)
    bar(at(.45,pier,0),at(.45,pier,top),.73,.19,frame)
    for(let i=0;i<5;i++){
      const a=i*4,b=a+4,y=hall?top:top-(top-.52)*i/5
      const lateral=pier+sign*.12
      bar(at(a,lateral,(y-1)/2),at(b,lateral,(y-1)/2),.42,y+1,concrete)
      bar(at(a,lateral,y),at(b,lateral,y),.59,.14,edge)
      bar(at(a,lateral,-.52),at(a,lateral,y),.54,.22,frame)
      bar(at(a,lateral,.49),at(b,lateral,.49),.52,.16,frame)
      if(hall){
        bar(at(a,pier,top-.42),at(b,pier,top-.42),.44,.27,band)
        bar(at(a+.18,pier-sign*.16,top-.59),at(b-.18,pier-sign*.16,top-.59),.15,.065,0xfff1ce,lights)
      }
    }
  }
  if(hall){
    for(let i=0;i<5;i++){
      const a=i*4
      bar(at(a,(left+right)/2,top+.24),at(a+4,(left+right)/2,top+.24),right-left+.98,.5,concrete)
      cross(a+4,top-.09,.38,.32,frame)
    }
    cross(20.21,top+.15,.18,.63,edge)
    cross(20.32,top+.09,.1,.18,band)
  }
  batch(group,box,new T.MeshStandardMaterial({roughness:.81}),parts).name=hall?'KLIA T1 approach':'KLIA T2 retaining walls'
  if(lights.length)batch(group,box,new T.MeshBasicMaterial(),lights).name='Airport entrance strips'
}
