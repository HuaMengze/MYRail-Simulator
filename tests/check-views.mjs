import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
const server=await preview({preview:{host:'127.0.0.1',port:4195,open:false}})
let browser
try{
  browser=await chromium.launch({channel:process.env.MYRAIL_BROWSER??'chrome',args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(/GL_INVALID|WebGLProgram|shader error/i.test(m.text())) errors.push(m.text())})
  page.setDefaultTimeout(15000)
  await page.goto(server.resolvedUrls.local[0])
  const ready=async mode=>{
    await page.waitForSelector('.hud-limit')
    await page.waitForSelector('[data-camera="'+mode+'"] canvas')
    await page.locator('.scene-message').waitFor({state:'hidden'})
    assert.equal(await page.locator('.view-tag,.landmark-label,.permitted').count(),0)
  }
  const shot=async name=>{
    await page.waitForTimeout(400)
    if(process.argv[2])await page.screenshot({path:process.argv[2]+'/'+name+'.png'})
  }
  const drag=async(x,end)=>{
    await page.mouse.move(x,295)
    await page.mouse.down()
    await page.mouse.move(end,295,{steps:4})
    await page.mouse.up()
  }
  for(const mode of ['cab','chase','passenger']){
    await ready(mode)
    await shot(mode)
    await drag(280,820)
    await shot(mode+'-right')
    if(mode==='cab'){
      await drag(1180,110)
      await shot('left')
    }
    await page.click('.brake button:last-child')
    assert.equal(await page.inputValue('.brake input'),'2')
    await page.click('.brake button:first-child')
    await page.mouse.dblclick(600,290)
    await shot(mode+'-reset')
    await page.keyboard.press('v')
  }
  await ready('cab')
  await page.click('.drive-label button')
  await page.selectOption('.run-setup select:has(option[value="passenger"])','passenger')
  await page.click('.run-setup .primary')
  await page.waitForSelector('.ride-speed')
  await ready('cab')
  await shot('automatic')
  assert.deepEqual(errors,[])
  console.log('Three cameras, brake in every view, auto cab and clean console passed')
}finally{
  await browser?.close()
  await server.close()
}
