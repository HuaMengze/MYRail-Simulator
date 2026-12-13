import assert from 'node:assert/strict'
import { BoxGeometry, Group, Matrix4, Vector3 } from 'three'
import { createServer } from 'vite'

const vite=await createServer({configFile:false,optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,watch:null},appType:'custom'})
try{
  const load=name=>vite.ssrLoadModule('/src/'+name+'.ts')
  const {putrajayaRoutes}=await load('routes/putrajaya')
  const {createPutrajayaFleet}=await load('trains/putrajaya-fleet')
  const {buildMrtStation,opposingBoarding}=await load('rendering/mrt-station')
  const {opposingTrackHeight}=await load('routes/platform-layout')
  const {trainFrontOffset}=await load('rendering/train-placement')
  const {RoadTraffic}=await load('rendering/road-traffic')
  const {TrainSimulation}=await load('engine/simulation')
  const {putrajayaVehicle}=await load('trains/putrajaya-stock')
  const {formatDistance}=await load('ui/format')
  const {drivePassengerTrain}=await load('gameplay/passenger')
  const {defaultEnvironment,weatherRailGrip}=await load('environment/weather')
  const {putrajayaOpposingSchedule}=await load('gameplay/putrajaya-traffic')
  const {stoppingText}=await load('locales/messages')
  for(const locale of ['en','ms','zh-CN','zh-TW']){
    const hints=stoppingText(locale,.5)
    for(const key of ['approachHelp','doorsLocked','helpBody']){
      assert(hints[key].includes('0.5'),locale+' '+key)
      assert(stoppingText(locale)[key].includes('12'))
    }
    assert.equal(formatDistance(.501,locale,true),'0.51 m')
    assert.equal(formatDistance(-.49,locale,true),'−0.49 m')
  }
  for(const route of Object.values(putrajayaRoutes)){
    const settings={...defaultEnvironment,startMinute:1438,weatherSeed:3842,weather:'storm'}
    const service=putrajayaOpposingSchedule(route,{second:settings.startMinute*60,weekday:1})
    const wet=new TrainSimulation(route,0,putrajayaVehicle,false,null,service)
    wet.setRailGripSource(weatherRailGrip(settings,route))
    for(let tick=0;tick<9000 && wet.state.phase!=='complete';tick++){
      wet.advance(.1,drivePassengerTrain,8)
      assert.notEqual(wet.state.phase,'overrun',route.stations[wet.state.stationIndex].name+' storm approach')
    }
    assert.equal(wet.state.phase,'complete')
    assert.equal(wet.state.scores.length,35)
    assert(wet.state.scores.every(s=>s.error<.1))
    const fresh=()=>new TrainSimulation(route,0,putrajayaVehicle,false)
    const read=save=>TrainSimulation.fromCheckpoint(route,0,null,save,putrajayaVehicle)
    const stop=route.stations[1].position
    for(const error of [-.501,-.5,0,.5,.501]){
      const sim=read({...fresh().checkpoint(),position:stop+error,started:true,brake:1})
      const ok=Math.abs(error)<=.5
      assert.equal(sim.state.phase==='berth',ok)
      assert.equal(sim.apply('doors'),ok?undefined:'doorsLocked')
      assert.equal(sim.state.doors,ok)
      if(ok){
        const save=sim.checkpoint()
        assert.equal(read(save).state.position,stop+error)
        const legacy={...save,position:stop-5}
        delete legacy.gateTolerance
        const restored=read(legacy)
        assert.equal(restored.state.position,stop)
        assert.equal(restored.state.dwellRemaining,sim.state.dwellRemaining)
        assert.deepEqual(restored.state.scores,sim.state.scores)
      }else{
        sim.advance(.1)
        assert.equal(sim.state.phase,error>0?'overrun':'approach')
      }
    }
  }
  console.log('Gate stop limits, four locales, legacy and current boarding saves passed')
  const {buildOpposingSchedule}=await load('engine/opposing-schedule')
  const fleet=createPutrajayaFleet(), train=fleet.player
  const ai=fleet.opposing.model
  for(const car of ai.cars){
    assert.equal(car.getObjectByName('Metro benches').count,12)
    assert(car.getObjectByName('Metro grab rails').isInstancedMesh)
    assert(!car.getObjectByName('passenger-interior'))
  }
  const sample=buildOpposingSchedule([{id:'gates',service:'mrt-putrajaya',calls:[
    {distance:0,time:24990,dwell:0},{distance:100,time:25040,dwell:20},{distance:200,time:25120,dwell:20},
  ]}],20,200)
  const platform={position:100,gateTolerance:.5,platformLayout:{kind:'island'}}
  const fraction=t=>opposingBoarding(sample(t)[0],[platform])?.amount ?? 0
  assert.equal(fraction(25019),0)
  assert.equal(fraction(25020),0)
  assert(fraction(25021)>0 && fraction(25021)<1)
  assert.equal(fraction(25023),1)
  assert(fraction(25038.6)>0 && fraction(25038.6)<1)
  assert.equal(fraction(25039),0)
  assert.equal(fraction(25040.1),0)
  assert.equal(fraction(25023),1)
  assert.equal(opposingBoarding({...sample(25023)[0],front:101},[platform]),undefined)
  assert.equal(opposingBoarding({...sample(25023)[0],speed:.1},[platform]),undefined)
  assert.equal(opposingBoarding({...sample(25023)[0],dwell:undefined},[platform]),undefined)
  const box=new BoxGeometry()
  const matrix=new Matrix4()
  const at=(mesh,index)=>{
    mesh.getMatrixAt(index,matrix)
    return new Vector3().setFromMatrixPosition(matrix)
  }
  let stations=0,openings=0
  for(const route of Object.values(putrajayaRoutes)){
    for(const station of route.stations){
      const group=new Group(), stop=station.position
      const front=stop+trainFrontOffset(route,train.layout)
      const update=buildMrtStation(group,box,station,train,front,(s,x,y)=>new Vector3(x,y,s-stop),opposingTrackHeight(route,stop))
      assert(update,station.name)
      const leaves=group.getObjectByName('MRT sliding glass')
      assert.equal(leaves.count,32)
      const closed=Array.from({length:32},(_,i)=>at(leaves,i))
      const centers=[]
      for(let car=0;car<4;car++)for(const z of train.doorCenters)
        centers.push(front-stop-train.layout.carLength/2-car*train.layout.carPitch-z)
      centers.sort((a,b)=>a-b)
      update(stop,1)
      for(let i=0;i<32;i++){
        const p=closed[i],q=at(leaves,i)
        const sign=i%2?1:-1
        assert(Math.abs(p.z-sign*.5-centers[i>>1])<.001)
        assert(Math.abs(q.z-p.z-sign*1.02)<.001)
        assert.equal(p.x,q.x)
        assert.equal(p.y,q.y)
        assert(Math.abs(p.x)>1.58)
        assert.equal(p.x>0,station.platformLayout.kind==='island')
      }
      update(stop,0)
      assert(closed.every((p,i)=>at(leaves,i).equals(p)))
      update(stop+3,1)
      assert(closed.every((p,i)=>at(leaves,i).equals(p)))
      const peer=group.getObjectByName('MRT opposite sliding glass')
      assert.equal(peer.count,32)
      const berthed=opposingBoarding({...sample(25023)[0],front:stop},[station])
      assert.equal(berthed.side,station.platformLayout.kind==='island'?'right':'left')
      const doors=ai.cars.flatMap(car=>car.children.filter(p=>p.name==='Metro traffic door'))
      assert.equal(doors.length,64)
      const shut=doors.map(d=>d.position.z)
      ai.animateDoors(berthed.amount,berthed.side)
      doors.forEach((door,i)=>{
        const active=(door.position.x>0)===(berthed.side==='right')
        assert(Math.abs(Math.abs(door.position.z-shut[i])-(active ? .7 : 0))<1e-6)
      })
      ai.animateDoors(0)
      const initial=Array.from({length:peer.count},(_,i)=>at(peer,i))
      update(stop,0,new Map([[station,berthed.amount]]))
      initial.forEach((p,i)=>{
        assert(Math.abs(Math.abs(at(peer,i).z-p.z)-1.02)<.001)
        assert(Math.abs(p.x-station.platformLayout.trackSpacing)>1.58)
        assert(at(leaves,i).equals(closed[i]))
      })
      update(stop,1)
      assert(initial.every((p,i)=>at(peer,i).equals(p)))
      stations++
      openings+=centers.length
    }
  }
  assert.equal(stations,72)
  console.log(stations+' directional platforms, '+openings+' gate pairs per track, scheduled dwell, independent animation and missed berth passed')
  const group=new Group()
  const road=new RoadTraffic()
  const path=[[0,0,0],[0,3,60],[12,6,120]]
  const offset=path.map(()=>[-1,0])
  const height=()=>({rail:0,gap:40,ground:0,covered:false})
  road.add([0,'street',0,7,2,[]],path,offset,120,height,[0,0,0,0,60,60,12,120,120])
  road.attach(group,{value:0})
  const cars=group.getObjectByName('Road traffic')
  assert.equal(cars.count,4)
  const start=at(cars,0)
  road.update(1)
  assert(Math.abs(at(cars,0).distanceTo(start)-7)<.001)
  const nearBend=(Math.hypot(60,3)-2.2)/7
  road.update(nearBend-.001)
  const before=at(cars,0)
  const heading=new Vector3(0,0,1).transformDirection(matrix)
  road.update(nearBend+.001)
  const after=at(cars,0)
  assert(after.distanceTo(before)<.015)
  assert(heading.angleTo(new Vector3(0,0,1).transformDirection(matrix))<.002)
  for(let t=0;t<19;t+=.1){
    road.update(t)
    for(let i=0;i<4;i++){
      const p=at(cars,i)
      assert(Math.abs(p.y-p.z*.05)<.001)
      assert(p.z>2&&p.z<118)
    }
  }
  console.log('Left-hand street traffic, axle pitch, turn continuity and road endpoints passed')
}finally{
  await vite.close()
}
