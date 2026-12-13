import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { StationClearance } from './station-clearance'
import type { Height } from './bridge-approach'
import type { Path } from './corridor'
import { offsetPoint, type Offset, type Point } from './road-surface'

function hatchback(){
  const parts:T.BufferGeometry[]=[]
  function part(g:T.BufferGeometry,x:number,y:number,z:number,color:number,light=0){
    g.translate(x,y,z)
    const count=g.attributes.position.count
    const rgb=new T.Color(color)
    const colors=new Float32Array(count*3)
    for(let i=0;i<count;i++)rgb.toArray(colors,i*3)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    g.setAttribute('lamp',new T.BufferAttribute(new Float32Array(count).fill(light),1))
    parts.push(g)
  }
  part(new RoundedBoxGeometry(1.78,.76,4.2,1,.18),0,.65,0,0xffffff)
  const glass=new RoundedBoxGeometry(1.64,.7,2.85,1,.12)
  const p=glass.attributes.position
  for(let i=0;i<p.count;i++){
    const t=(p.getY(i)+.35)/.7
    p.setXYZ(i,p.getX(i)*(1-.14*t),p.getY(i),p.getZ(i)*(1-.32*t)-t*.18)
  }
  glass.computeVertexNormals()
  part(glass,0,1.18,-.16,0x21303d)
  part(new RoundedBoxGeometry(1.45,.09,2.04,1,.04),0,1.5,-.34,0xffffff)
  for(const side of [-1,1]){
    part(new T.BoxGeometry(.08,.54,.09).toNonIndexed().rotateZ(side*.17),side*.762,1.23,-.34,0x15191a)
    for(const end of [-1,1]){
      const tire=new T.CylinderGeometry(.31,.31,.22,12).rotateZ(Math.PI/2).toNonIndexed()
      part(tire,side*.81,.32,end*1.33,0x131819)
      part(new T.CylinderGeometry(.19,.19,.03,10).rotateZ(Math.PI/2).toNonIndexed(),side*.92,.32,end*1.33,0xafbbc1)
      part(new T.BoxGeometry(.4,.15,.06).toNonIndexed(),side*.58,.76,end*2.086,end>0?0xfff4d1:0xe22219,1)
    }
  }
  return mergeGeometries(parts)
}

type Lane={path:T.Vector3[], distances:number[], length:number, count:number, speed:number, seed:number}
function sampleLane(lane:Lane,s:number,out:T.Vector3){
  const {distances,path}=lane
  let lo=0,hi=distances.length-1
  while(hi-lo>1){
    const mid=(lo+hi)>>1
    if(distances[mid]<=s)lo=mid
    else hi=mid
  }
  return out.lerpVectors(path[lo],path[hi],(s-distances[lo])/(distances[hi]-distances[lo]))
}
const colors=[0xb31e18,0x376698,0xbabdc2,0xefeee6,0x434849,0xe4e0d9,0x778790]
export class RoadTraffic {
  private lanes:Lane[]=[]
  private mesh?:T.InstancedMesh
  private dummy=new T.Object3D()
  private rear=new T.Vector3()
  private ahead=new T.Vector3()
  constructor(private clearance?:StationClearance){}
  add(row:Path,deck:Point[],offsets:Offset[],length:number,height:Height,points:number[]){
    const [ref,style,layer,width,lanes]=row
    const local=style==='street'
    if((!local && style!=='road')||layer<0||lanes<2||width/lanes<2.6||length<(local?85:108)||this.lanes.length>=24)return
    for(const index of [0,lanes-1]){
      // Positive transverse offsets are on the right. Two-lane roads keep left.
      const reverse=lanes===2 && index===1
      const lateral=width*((index+.5)/lanes-.5)
      const path:T.Vector3[]=[],distances=[0]
      for(let j=0;j<deck.length;j++){
        const i=reverse?deck.length-1-j:j
        const [x,y,z]=offsetPoint(deck[i],offsets[i],lateral)
        const h=height(points[3*i+2],x,z)
        if(this.clearance?.intersectsScenery(x,z,y,y+1.8,2.6) || [h,h.opposing].some(r=>r && r.gap<6 && y<r.rail+5.8 && y>r.rail-2.4))break
        const next=new T.Vector3(x,y,z)
        if(j){
          const d=next.distanceTo(path[j-1])
          if(d<.01)break
          if(Math.abs(next.y-path[j-1].y)>d*.15)break
          distances.push(distances[j-1]+d)
        }
        path.push(next)
      }
      if(path.length!==deck.length)continue
      const span=distances.at(-1)!
      this.lanes.push({path,distances,length:span,count:Math.ceil(span/86),speed:local?7:lanes===2?11:17+index*2,seed:Math.abs(Math.round(ref*10)+index*41)})
    }
  }
  attach(group:T.Group,night:{value:number}){
    const count=this.lanes.reduce((n,l)=>n+l.count,0)
    if(!count)return
    const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.15})
    mat.onBeforeCompile=shader=>{
      shader.uniforms.night=night
      shader.vertexShader='attribute float lamp; varying vec3 lights;\n'+shader.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
        lights=lamp*color.rgb;
        if(color.r<.99 || lamp>0.)vColor.rgb=color.rgb;`)
      shader.fragmentShader='uniform float night; varying vec3 lights;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=lights*(.2+night*2.);')
    }
    const mesh=this.mesh=new T.InstancedMesh(hatchback(),mat,count)
    mesh.name='Road traffic'
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    const bounds=new T.Box3()
    let n=0
    for(const lane of this.lanes){
      for(const p of lane.path)bounds.expandByPoint(p)
      for(let i=0;i<lane.count;i++)mesh.setColorAt(n++,new T.Color(colors[(lane.seed+i*3)%colors.length]))
    }
    mesh.boundingSphere=bounds.expandByScalar(3).getBoundingSphere(new T.Sphere())
    mesh.castShadow=true
    this.update(0)
    group.add(mesh)
    return this
  }
  update(seconds:number){
    if(!this.mesh)return
    let n=0
    for(const lane of this.lanes){
      const {length,speed,seed,count}=lane
      for(let i=0;i<count;i++){
        // Keep both bumpers within the surveyed path and steer by the actual axle span.
        const span=length-4.4
        const s=2.2+(seconds*speed+seed+i*span/count)%span
        sampleLane(lane,s-1.33,this.rear)
        sampleLane(lane,s+1.33,this.ahead)
        this.dummy.position.lerpVectors(this.rear,this.ahead,.5)
        this.ahead.sub(this.rear).normalize()
        this.dummy.rotation.set(-Math.asin(this.ahead.y),Math.atan2(this.ahead.x,this.ahead.z),0,'YXZ')
        this.dummy.updateMatrix()
        this.mesh.setMatrixAt(n++,this.dummy.matrix)
      }
    }
    this.mesh.instanceMatrix.needsUpdate=true
  }
}
