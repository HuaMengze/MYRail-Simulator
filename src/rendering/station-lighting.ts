import * as T from 'three'
import type { EnvironmentFrame } from '../environment/weather'
import type { Quality } from './quality'

// A small, locally generated sky/ground probe. The renderer prefilters it once
// for the roughness levels used by concrete, satin aluminium and coach glazing.
function daylightProbe() {
  const width = 256, height = 128, data = new Uint8Array(width*height*4)
  for (let y=0;y<height;y++) for (let x=0;x<width;x++) {
    const elevation = (y/height-.5)*Math.PI
    const skyline = .045+.046*Math.sin(Math.floor(x/6)*17)+.055*Math.sin(Math.floor(x/3)*23)
    const pixel = new T.Color('#b4b5a4')
    if (elevation>skyline) pixel.set('#fff8e1').lerp(new T.Color('#609aca'),Math.sin(elevation))
    else if (elevation>-.18) pixel.set('#485967')
    const i=4*(y*width+x)
    data[i]=pixel.r*255; data[i+1]=pixel.g*255; data[i+2]=pixel.b*255; data[i+3]=255
  }
  const texture = new T.DataTexture(data,width,height)
  texture.mapping = T.EquirectangularReflectionMapping
  texture.minFilter = texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  return texture
}

export class CorridorLighting {
  private probe = daylightProbe()
  private east = new T.Vector3()
  private north = new T.Vector3()
  private direction = new T.Vector3()
  private up = new T.Vector3(0,1,0)
  constructor(private scene: T.Scene, private renderer: T.WebGLRenderer,
    private sun: T.DirectionalLight) {
    scene.environment = this.probe
    scene.add(sun.target)
    renderer.shadowMap.type = T.PCFShadowMap
    const shadow = sun.shadow
    Object.assign(shadow.camera,{left:-119,right:119,top:119,bottom:-119,near:1,far:390})
    shadow.camera.updateProjectionMatrix()
    shadow.bias = -.00009
    shadow.normalBias = .083
    shadow.radius = 1.45
  }

  update(eye: T.Vector3, weather: EnvironmentFrame, quality: Quality, underground: boolean) {
    const sky = (.085+weather.daylight*.35)*(1-weather.clouds*.45)
    this.scene.environmentIntensity = underground ? .035 : sky
    const shadow = this.sun.shadow
    const enabled = quality!=='low'
    this.sun.castShadow = this.renderer.shadowMap.enabled = enabled
    if (!enabled) {
      this.sun.target.position.set(0,0,0)
      this.sun.position.set(weather.sunX,weather.sunY,weather.sunZ).multiplyScalar(110)
      return
    }
    const size = quality==='medium' ? 1024 : 2048
    if (shadow.mapSize.width!==size) {
      shadow.map?.dispose()
      shadow.map=null
      shadow.mapSize.set(size,size)
    }
    // Follow the view in light space. Whole shadow texels keep rail and roof
    // shadows stationary between consecutive frames for an unchanged sun.
    const direction = this.direction.set(weather.sunX,weather.sunY,weather.sunZ).normalize()
    this.east.crossVectors(this.up,direction)
    if (this.east.lengthSq()<1e-8) this.east.set(1,0,0)
    this.east.normalize()
    this.north.crossVectors(direction,this.east)
    const step = (shadow.camera.right-shadow.camera.left)/size
    const snap = (axis:T.Vector3) => Math.round(eye.dot(axis)/step)*step
    this.sun.target.position.copy(direction).multiplyScalar(eye.dot(direction))
      .addScaledVector(this.east,snap(this.east)).addScaledVector(this.north,snap(this.north))
    this.sun.position.copy(this.sun.target.position).addScaledVector(direction,193)
    shadow.intensity = underground ? 0 : .89*T.MathUtils.smoothstep(weather.sunY,.012,.16)
    // Leave shader variants stable through dusk while skipping dark shadow passes.
    shadow.autoUpdate = shadow.intensity>0 && !underground
    if (!shadow.autoUpdate && !shadow.map) shadow.needsUpdate=true
  }

  dispose() {
    this.scene.remove(this.sun.target)
    this.sun.shadow.dispose()
    this.scene.environment = null
    this.probe.dispose()
  }
}

export function registerSunlight(root: T.Object3D, train=false) {
  root.traverse(object=>{
    if (!(object instanceof T.Mesh) || !(object.material instanceof T.MeshStandardMaterial)) return
    object.receiveShadow=true
    if (object.material.transparent) return
    object.castShadow = train || object.name.startsWith('Station canopy') ||
      object.name.startsWith('Bandar') || object.name==='Station platform deck' ||
      object.name==='Tree crowns' || object.name==='Tree trunks' || object.name==='Palm fronds' ||
      object.name==='Rail viaduct' || object.name==='Station architectural trim' ||
      object.name==='Airport hall roof' || object.name==='Mapped buildings' ||
      object.name==='Mapped infrastructure' || object.castShadow
  })
}
