import assert from 'node:assert/strict'
import { Group, Raycaster, Vector3 } from 'three'

export function checkBandar(routes, model, ground, renderedStructures, makeMappedScenery) {
  for (const route of Object.values(routes)) {
    const frame = s => ground.corridorFrame(route, model, s)
    const structures = renderedStructures(route)
    const height = (s,x,z) => ground.mappedHeight(route, model, structures, frame, s,x,z)
    const center = model.position(route,9010.5)
    const region = model.region(route,center-160,center+160)
    const paths = region.paths.filter(row => [8980.2,8999.9].includes(row[0]) && row[1]==='walk')
    const buildings = region.buildings.filter(row => [24375080,24375110,43191005].includes(row[1]))
    assert.equal(paths.length,2)
    assert.equal(buildings.length,3)
    const scene = new Group()
    makeMappedScenery(scene,{...region,paths,buildings,areas:[]},height,()=>{},
      s=>route.point(model.position(route,s)),undefined,true)
    scene.updateMatrixWorld(true)
    const y = height(9010.5,2683.7,6334.8).rail
    const junction = [2683.7,6334.8], elbow = [2703.4,6315.1], ktm = [2731,6386]
    for (const [[x,z],[tx,tz]] of [[[2686.5,6281.7],elbow],[elbow,junction],[junction,ktm],[junction,[2647,6373]],[ktm,[2750,6407]]]) {
      const direction = new Vector3(tx-x,0,tz-z)
      const distance = direction.length()
      const along = new Raycaster(new Vector3(x,y+11,z),direction.normalize(),.01,distance)
      assert.equal(along.intersectObject(scene,true).length,0,'Blocked doorway at '+[x,z])
      for (let i=0;i<=32;i++) {
        const p = new Vector3(x+(tx-x)*i/32,y+11,z+(tz-z)*i/32)
        for (const sign of [-1,1]) {
          const hit = new Raycaster(p,new Vector3(0,sign,0),0,3.5).intersectObject(scene,true)[0]
          assert(hit, 'Bandar missing walkway deck or roof at '+p.toArray())
          assert(hit.distance >= 1, 'Bandar walkway obstruction at '+p.toArray())
        }
      }
    }
    for (let s=center-70;s<=center+70;s+=1) {
      const p = frame(s)
      const ray = new Raycaster(new Vector3(p.x,p.y+.1,p.z),new Vector3(0,1,0),0,7.5)
      assert.equal(ray.intersectObject(scene,true).length,0,'Bandar track clearance')
    }
  }
}
