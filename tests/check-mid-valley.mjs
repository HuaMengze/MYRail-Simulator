import assert from 'node:assert/strict'
import { Group, Raycaster, Vector3 } from 'three'

export function checkMidValley(routes, model, ground, renderedStructures, makeMappedScenery) {
  for (const route of Object.values(routes)) {
    const structures = renderedStructures(route)
    const frame = s => ground.corridorFrame(route, model, s)
    const height = (s,x,z) => ground.mappedHeight(route, model, structures, frame, s,x,z)
    const center = model.position(route,2060)
    const region = model.region(route,center-150,center+150)
    function surface(paths, buildings = []) {
      const group = new Group()
      makeMappedScenery(group,{...region,paths,buildings,areas:[]},height,()=>{},
        s=>route.point(model.position(route,s)),undefined,true)
      group.updateMatrixWorld(true)
      return (x,z) => {
        const ray = new Raycaster(new Vector3(x,60,z),new Vector3(0,-1,0),0,90)
        const y = ray.intersectObject(group,true)[0]?.point.y
        assert(Number.isFinite(y), 'Mid Valley gap at ' + [x,z])
        return y
      }
    }
    const station = region.buildings.find(b=>b[1]===154451439)
    const top = surface([], [station])
    const roof = u => top(-859.8 + (75-5*u)/Math.sqrt(26),1616 + (375+u)/Math.sqrt(26))
    assert(roof(3.85)>roof(.4)+.8 && roof(12.3)>roof(16.5)+.8, 'Both vaulted roofs')
    const link = surface(region.paths.filter(p=>p[0]===2037.4))
    assert(Math.abs(top(-876,1645.3)-link(-887,1647)) < .3,'Concourse and link roof alignment')
    let prev
    for (const ref of [2120.6,2036.5]) {
      const row = region.paths.find(p=>p[0]===ref)
      const road = surface([row])
      const points = row[5]
      for (let j=0;j+5<points.length;j+=3) {
        const [a,b,,c,d] = points.slice(j)
        const n = Math.ceil(Math.hypot(c-a,d-b)/3)
        for (let i=0;i<n;i++) {
          const t = (i+.5)/n
          const x = a+(c-a)*t, z = b+(d-b)*t, y = road(x,z)
          if (prev) {
            const grade = Math.abs(y-prev.y)/Math.hypot(x-prev.x,z-prev.z)
            assert(grade<.14,'Mid Valley approach grade '+grade+' at '+[x,z])
          }
          prev = {x,y,z}
        }
      }
    }
    assert(prev.y > height(2008,prev.x,prev.z).rail+7.75,'Mid Valley rail clearance')
  }
}
