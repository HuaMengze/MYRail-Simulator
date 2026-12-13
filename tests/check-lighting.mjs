import assert from 'node:assert/strict'
import { Scene, DirectionalLight, Vector3 } from 'three'

export function checkLighting({ CorridorLighting }, routes) {
  const scene = new Scene(), renderer = {shadowMap:{}}
  const sun = new DirectionalLight()
  const lighting = new CorridorLighting(scene,renderer,sun)
  const weather = {daylight:1,clouds:.19,sunX:.61,sunY:.77,sunZ:-.2}
  const dir = new Vector3(weather.sunX,weather.sunY,weather.sunZ).normalize()
  const east = new Vector3(dir.z,0,-dir.x).normalize()
  const north = new Vector3().crossVectors(dir,east)
  const pixel = 238/2048
  for (const route of routes) {
    for (const station of route.stations) {
      let previous
      for(let tick=-48;tick<=48;tick++) {
        const s=station.position+tick*140/3.6/60
        const frame=route.trackFrame(s)
        const eye=new Vector3(frame.x,route.elevation(s)+3.18,frame.z)
        lighting.update(eye,weather,'high',false)
        const center=sun.target.position
        assert(center.distanceTo(eye)<=pixel*.71,'Shadow map detached from eye')
        for(const axis of [east,north]) {
          const uv=center.dot(axis)/pixel
          assert(Math.abs(uv-Math.round(uv))<1e-7,'Subpixel drift')
        }
        assert(sun.position.clone().sub(center).normalize().distanceTo(dir)<1e-10)
        if(previous) assert(previous.distanceTo(center)<1,'Moving light discontinuity')
        previous=center.clone()
      }
    }
  }
  const eye=new Vector3(200,12,30711)
  lighting.update(eye,weather,'low',false)
  assert(!renderer.shadowMap.enabled && !sun.castShadow)
  lighting.update(eye,weather,'medium',true)
  assert.equal(sun.shadow.intensity,0)
  assert.equal(sun.shadow.mapSize.x,1024)
  lighting.update(eye,weather,'high',false)
  assert(sun.shadow.intensity>.8 && sun.shadow.autoUpdate)
  lighting.update(eye,{...weather,sunY:-.1,daylight:0},'high',false)
  assert(!sun.shadow.autoUpdate && sun.shadow.intensity===0)
  let released=0
  scene.environment.addEventListener('dispose',()=>released++)
  lighting.dispose()
  assert.equal(released,1)
  assert.equal(scene.environment,null)
  assert(!scene.children.includes(sun.target))
  console.log('Shadow stability at 140 km/h, quality changes, tunnel, dusk and release passed.')
}
