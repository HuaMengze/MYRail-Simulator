// Reproducible review captures. Only the isolated dev tab changes pose and weather.
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'

const output = process.argv[2] ?? '../../work/bandar'
await mkdir(output,{recursive:true})
const server = await createServer({ server:{host:'127.0.0.1',port:5195} })
await server.listen()
const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  const page = await browser.newPage({viewport:{width:1280,height:720}})
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()) })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('.scene canvas')
  await page.waitForSelector('.scene-message',{state:'hidden'})
  if(process.argv.includes('--city')){
    await page.click('.drive-label button')
    await page.locator('.run-fields select').nth(2).selectOption('city')
    await page.click('.run-setup .primary')
    await page.waitForSelector('.scene-message',{state:'hidden'})
  }
  if(process.argv.includes('--mrt')){
    await page.click('.drive-label button')
    await page.locator('.run-fields select').nth(1).selectOption('mrt-putrajaya')
    await page.click('.run-setup .primary')
    await page.waitForSelector('.scene-message',{state:'hidden'})
    await page.waitForSelector('.drive-label:has-text("Putrajaya")')
  }
  await page.evaluate(async()=>{
    const {RailwayView}=await import('/src/rendering/railway-view.ts')
    const {environmentAt, defaultEnvironment}=await import('/src/environment/weather.ts')
    const {putrajayaOpposingSchedule}=await import('/src/gameplay/putrajaya-traffic.ts')
    let schedule,arrival
    const original=RailwayView.prototype.draw
    RailwayView.prototype.draw=function(state,weather,work){
      const pose = window.pose
      if (!pose) return original.call(this,state,weather,work)
      const s = this.route.stations.find(v=>v.id===pose.station||v.name===pose.station).position
      if (pose.quality) this.setQuality(pose.quality)
      const frame = environmentAt({...defaultEnvironment,weather:pose.weather},pose.seconds,pose.hour*3600)
      const at = ([a,x,y]) => a>2000 ? this.track(s).set(a,x,y) : this.track(s+pose.offset+a,x,y)
      state = {...state, position:s+pose.offset}
      if(pose.gates){
        const stop=this.route.stations.find(v=>v.position===s)
        if(!schedule){
          schedule=putrajayaOpposingSchedule(this.route,{second:9*3600,weekday:1})
          for(let t=0;t<1200;t++){
            const train=schedule(t).find(v=>v.dwell && Math.abs(v.front-s)<.01 && v.dwell.elapsed>=1 && v.dwell.elapsed<2)
            if(train){arrival=t-train.dwell.elapsed;break}
          }
          if(arrival===undefined)throw Error('No scheduled MRT arrival at '+stop.name)
        }
        const gap=stop.platformLayout.trackSpacing
        pose.eye=[1.9,gap-4.7,2.85]
        pose.target=[3.7,gap,2.15]
        state={...state,traffic:{...state.traffic,trains:schedule(arrival+pose.seconds)}}
      }
      if (pose.eye) {
        this.enterPhoto(state)
        const eye=at(pose.eye), target=at(pose.target)
        this.photo.position=eye
        this.photo.yaw=Math.atan2(eye.x-target.x,eye.z-target.z)
        this.photo.pitch=Math.atan2(target.y-eye.y,Math.hypot(target.z-eye.z,target.x-eye.x))
      } else this.photo=null
      original.call(this,state,frame,work)
      if (pose.capture && !window.image) window.image=this.renderer.domElement.toDataURL()
      pose.frames++
    }
  })
  let station = 'bandar'
  async function capture(name,offset,eye,target,hour=10,weather='clear',quality='high',seconds=0) {
    await page.evaluate(pose=>{window.image=null;window.pose=pose},{station,offset,eye,target,weather,hour,quality,seconds,frames:0,gates:process.argv.includes('--gates')})
    await page.waitForFunction(()=>window.pose.frames>=5)
    await page.waitForLoadState('networkidle')
    await page.evaluate(()=>window.pose.capture=true)
    await page.waitForFunction(()=>!!window.image)
    const data=await page.evaluate(()=>window.image)
    await writeFile(output+'/'+name+'.png',Buffer.from(data.split(',')[1],'base64'))
    console.log(name)
  }
  if(process.argv.includes('--mrt')){
    if(process.argv.includes('--gates')){
      station='Serdang Jaya'
      for(const [label,t] of [['closed',.1],['opening',.97],['open',3]])await capture(label,0,null,null,9,'clear','high',t)
    }else{
    station='Ampang Park'
    await capture('bore',-480)
    for(const [name,stop] of [['terminal','Putrajaya Sentral'],['elevated','Serdang Jaya'],['underground','Ampang Park']]){
      station=stop
      await capture(name+'-cab',-66)
      await capture(name+'-track',0,[-25,2.45,2.68],[10,2,2.65])
      if(name!=='underground')await capture(name+'-outside',0,[-74,35,18],[-5,0,3])
    }
    }
  } else if(process.argv.includes('--portals')){
    station='terminal1'
    await capture('west',-165,[0,7,5],[50,0,3])
    await capture('east',165,[0,-7,5],[-50,0,3])
    station='terminal2'
    const d=process.argv.includes('--city')?-1:1
    for(const n of [1500,1240,1174,1130,265])await capture('t2_'+n,-d*n-145,[145,0,3.2],[145+d*90,0,3.2])
    await capture('end',-145,[145+d*41,0,3.2],[145+d*140,0,3])
  } else if(process.argv.includes('--airport')) {
    for (station of ['terminal1','terminal2']){
      for(const distance of [-195,-98,-42,35,112])await capture(station+'_'+distance,distance)
    }
  } else if(process.argv.includes('--roads')) {
    const eye=[2534,21,6426],target=[2522,18,6443]
    await capture('bandar',0,eye,target,10)
    await capture('bandar-2',0,eye,target,10,'clear','high',2)
    await capture('bandar-night',0,eye,target,21)
    await capture('junction',0,[2592,58,6450],[2522,18,6443])
    station='salak'
    const near=[2676,1,32318],far=[2636,-7,32316]
    await capture('salak',-1970,near,far,16)
    await capture('salak-2',-1970,near,far,16,'clear','high',2)
    await capture('rain',-1970,near,far,16,'storm')
    await capture('salak-night',-1970,near,far,21)
    await capture('flyover',-1970,[2794,41,32307],[2712,-5,32281],16)
  } else if(process.argv.includes('--line')) {
    for (station of ['sentral','bandar','putrajaya','salak','terminal1','terminal2']) {
      await capture(station+'-cab',station==='sentral'?0:-105)
      await capture(station+'-side',0,[63,-4.32,3.07],[27,-2,2.69])
      if (station==='salak' || station==='putrajaya') {
        await capture(station+'-rural',-1850,[62,10,5.7],[12,0,1.1],16)
        await capture(station+'-ground',-1850,undefined,undefined,16)
      }
    }
  } else {
  await capture('homes',0,[2501,22,6411],[2481,22,6421])
  await capture('homes-night',0,[2501,22,6411],[2481,22,6421],21)
  await capture('housing',0,[2511,22,6407],[2481,22,6420])
  await capture('verge',0,[72,-11,1.28],[27,-13,.12])
  await capture('cab',-119)
  await capture('platform',0,[56,-4.2,3.04],[30,-3,3.05])
  await capture('exterior',0,[66,9,4.7],[36,-2,2.6])
  await capture('aerial',0,[155,-95,77],[-57,17,0])
  await capture('approach',-213)
  await capture('rain',0,[56,-4.2,3.04],[30,-3,3.05],13,'storm')
  await capture('evening',0,[56,-4.2,3.04],[30,-3,3.05],19)
  await capture('night',0,[56,-4.2,3.04],[30,-3,3.05],22)
  }
  if (process.argv.includes('--quality')) {
    station='salak'
    for (const quality of ['low','medium','high']) {
      await capture('quality-'+quality,-1850,[62,10,5.7],[12,0,1.1],16,'clear',quality)
    }
  }
  const textures = await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/materials/')).map(e=>e.name))
  if(!process.argv.includes('--airport') && !process.argv.includes('--portals') && new Set(textures).size !== 13) throw new Error('Missing scene textures '+textures.join(','))
  if(errors.length) throw new Error(errors.join('\n'))
} finally {
  await browser.close()
  await server.close()
}
