import * as T from 'three'
import type { RailRoute } from '../routes/model'
import { opposingTrackHeight, opposingTrackOffset } from '../routes/platform-layout'
import { batch, segment, type Placement } from './scene-batch'

type Track=(s:number,x:number,y:number)=>T.Vector3
// Secondary concrete liner inside the structural shell. A common arch avoids
// placing a partition through the train as the two alignments split vertically.
export function buildMrtBore(group:T.Group,route:RailRoute,track:Track,from:number,to:number){
  const positions:number[]=[],colors:number[]=[],indices:number[]=[]
  const conduit:Placement[]=[],lamps:Placement[]=[]
  const lining=new T.Color(0x40464a), light=new T.Color(0x979387)
  const steps=20
  let previous:number|undefined
  let last:T.Vector3[]=[]
  const section=(s:number)=>{
    const spacing=opposingTrackOffset(route,s), other=opposingTrackHeight(route,s)
    const left=Math.min(0,spacing)-2.88,right=Math.max(0,spacing)+2.88
    const crown=5.72+Math.max(0,other), foot=Math.min(0,other)-.38
    const points=[track(s,left,foot),track(s,left,1.15)]
    for(let j=0;j<=steps;j++){
      const a=Math.PI*j/steps
      points.push(track(s,(left+right)/2-Math.cos(a)*(right-left)/2,crown-2.05+2.05*Math.sin(a)))
    }
    points.push(track(s,right,1.15+other),track(s,right,foot))
    return points
  }
  for(let s=from;;s=Math.min(s+2,to)){
    const inHall=route.stations.some(stop=>Math.abs(stop.position-s)<stop.platformLength/2+12)
    if(inHall){previous=undefined}
    else{
      const row=section(s)
      const first=positions.length/3
      const lampDistance=Math.abs(s-18*Math.round(s/18))
      const spill=Math.exp(-lampDistance*lampDistance/11)
      for(const [i,p] of row.entries()){
        positions.push(p.x,p.y,p.z)
        const side=Math.min(i,row.length-1-i)
        const shade=lining.clone().lerp(light,spill*(side<=2 ? .36 : .1))
        shade.multiplyScalar(side===0 ? .22 : side<4 ? .7 : .43)
        colors.push(shade.r,shade.g,shade.b)
        if(previous!==undefined && i){
          const b=first+i,a=b-row.length
          indices.push(a-1,b-1,b,a-1,b,a)
          if(side!==0 && i%4===0)conduit.push(segment(last[i],p,.056,.056))
        }
      }
      if(previous!==undefined){
        for(const sign of [-1,1]){
          const wall=(t:number,h:number)=>{
            const x=opposingTrackOffset(route,t)
            return track(t,sign<0?Math.min(0,x)-2.79:Math.max(0,x)+2.79,h+(sign>0?opposingTrackHeight(route,t):0))
          }
          for(const y of [.72,.96,1.08])conduit.push(segment(wall(previous,y),wall(s,y),.13,.072))
          if(Math.floor(previous/18)!==Math.floor(s/18))lamps.push(segment(wall(s-.86,2.8),wall(s,2.8),.18,.074))
        }
      }
      previous=s
      last=row
    }
    if(s>=to)break
  }
  if(!indices.length)return
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 concretePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nconcretePos=position;')
    shader.fragmentShader='varying vec3 concretePos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 cell=floor(concretePos*26.);
      float grain=fract(sin(dot(mod(cell,113.),vec3(.713,5.12,2.38)))*153.37);
      diffuseColor.rgb*=1.+(grain-.5)*.22*(1.-smoothstep(6.,29.,distance(cameraPosition,concretePos))); `)
  }
  const shell=new T.Mesh(geo,mat)
  shell.name='MRT arched running tunnel'
  group.add(shell)
  batch(group,new T.BoxGeometry(),new T.MeshBasicMaterial({color:0x22282c}),conduit).name='MRT cable trays'
  if(lamps.length)batch(group,new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xe7dfc7}),lamps).name='MRT service lights'
}
