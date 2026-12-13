import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { batch, type Placement } from './scene-batch'

// Driver's eye is the origin. All apertures are clear through both skins.
export function buildCabShell(cab:T.Group, mrt:boolean) {
  const panels:Placement[]=[], trim:Placement[]=[], panes:Placement[]=[], rails:Placement[]=[]
  const skin=0x9faeb2, door=0x87989f, graphite=0x303e48, rubber=0x142029, silver=0xc1c9c7
  const stripe=mrt?0x138485:0x922851
  const box=(color:number,x:number,y:number,z:number,w:number,h:number,d:number,list=panels) =>
    list.push({p:new T.Vector3(x,y,z),s:new T.Vector3(w,h,d),color:new T.Color(color)})
  box(skin,0,1.24,0,3.6,.16,4.6)
  box(graphite,0,-1.55,0,3.6,.12,4.6)
  box(door,0,0,2.2,3.6,3.2,.14)
  box(graphite,0,-1.2,-1.54,3.3,.8,.89)
  for(const side of [-1,1]) {
    function part(color:number,x:number,y:number,z:number,w:number,h:number,d:number,list=panels) {
      box(color,x*side,y,z,w,h,d,list)
    }
    part(skin,1.62,.94,0,.16,.46,4.3)
    part(graphite,1.62,-1,0,.16,1,4.3)
    part(skin,1.62,.105,-1.9,.16,1.21,.48)
    part(skin,1.62,.105,-.265,.16,1.21,.25)
    part(skin,1.62,.105,1.46,.16,1.21,1.4)
    // Recessed sliding door and adjacent fixed quarter light.
    for(const [z,w,moving] of [[-1.025,1.27,false],[.31,.9,true]] as const) {
      const x=moving?1.49:1.53
      const half=w/2
      if(moving){
        part(door,x+.04,.76,z,.08,.31,w)
        part(door,x+.04,-.945,z,.08,1.09,w)
        for(const e of [-1,1]){
          part(door,x+.04,.1,z+e*(half-.055),.08,1.04,.11)
          part(rubber,x-.005,-.29,z+e*half,.025,2.4,.018)
        }
        part(rubber,x,.92,z,.04,.022,w)
        part(stripe,x-.006,-.705,z,.016,.045,w)
        part(graphite,x-.013,-.555,z-.29,.028,.194,.094,trim)
        part(silver,x-.066,-.53,z-.18,.043,.04,.28,trim)
        part(silver,x-.04,-.53,z-.29,.07,.064,.064,trim)
        part(0xe3b946,x-.01,.764,z,.024,.095,.09,trim)
        part(rubber,x-.025,.775,z,.008,.044,.01)
        part(rubber,x-.025,.742,z,.008,.012,.01)
        for(let i=0;i<8;i++)part(graphite,x-.012,-1.03-i*.031,z,.025,.012,.54)
      }
      const a=moving?.34:half, b=moving?.5:.605
      for(const e of [-1,1]){
        for(const [offset,width,color] of [[0,.088,graphite],[-.019,.054,rubber],[-.056,.014,silver]]){
          part(color,x+offset,.105+e*b,z,.075,width,a*2+.069,trim)
          part(color,x+offset,.105,z+e*a,.075,2*b,width,trim)
        }
      }
      part(0x82b9c6,x+.022,.105,z,.005,2*b,2*a,panes)
    }
    part(graphite,1.49,-.547,-1.04,.18,.081,1.34,trim)
    part(graphite,1.51,.975,.31,.12,.094,1.2,trim)
    part(skin,1.52,-.99,-.946,.04,.72,1.03,trim)
    part(graphite,1.52,-.18,.91,.05,1.69,.14,trim)
    for(const y of [-.85,.5]) {
      part(silver,1.45,y,.91,.16,.051,.052,trim)
      part(rubber,1.51,y,.91,.025,.093,.093,trim)
    }
    part(silver,1.39,-.175,.91,.038,1.38,.038,rails)
    part(graphite,1.51,.8,-1.02,.07,.13,1.13,trim)
    for(let i=0;i<28;i++)part(door,1.47,.8,-1.53+i*.038,.02,.096,.009)
    part(door,1.5,-.09,-.26,.08,2.42,.153,trim)
    for(const y of [-.66,-.4,.49,.85])part(silver,1.455,y,-.26,.016,.023,.023,trim)
  }
  const mat=new T.MeshStandardMaterial({roughness:.65})
  batch(cab,new T.BoxGeometry(),mat,panels)
  batch(cab,new RoundedBoxGeometry(1,1,1,2,.085),mat,trim)
  batch(cab,new T.CylinderGeometry(.5,.5,1,18),new T.MeshStandardMaterial({metalness:.38,roughness:.31}),rails)
  batch(cab,new T.BoxGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.075,depthWrite:false}),panes)
}
