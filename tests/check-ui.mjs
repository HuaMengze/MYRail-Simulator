import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// Exercise the actual production build in an isolated browser profile.
const server = await preview({ preview: { host: '127.0.0.1', port: 4192, open: false } })
let browser
try {
  browser = await chromium.launch({
    channel: process.env.MYRAIL_BROWSER ?? 'chrome', headless: true,
    args: ['--enable-unsafe-swiftshader'],
  })
  const touchSizes = [[320,568], [360,800], [390,844], [430,932], [568,320], [740,360], [844,390], [915,412],
    [820,1180], [1024,768], [1180,820], [1024,1366], [1366,1024]]
  const desktopSizes = [[1366,768], [1536,864], [1920,1080], [2560,1080], [3440,1440]]
  const errors = []
  for (const touch of [true, false]) {
    const page = await browser.newPage({ hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error' && /GL_INVALID|WebGLProgram|shader error/i.test(message.text())) errors.push(message.text())
    })
    page.setDefaultTimeout(20000)
    const get = selector => page.locator(selector)
    const press = selector => touch ? get(selector).tap() : get(selector).click()
    const ready = async () => {
      await get('.scene canvas').waitFor()
      await get('.scene-message').waitFor({ state: 'hidden' })
    }
    await page.goto(server.resolvedUrls.local[0])
    await ready()
    for (const [width, height] of touch ? touchSizes : desktopSizes) {
      await page.setViewportSize({ width, height })
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
      const issues = await page.evaluate(() => {
        const problems = []
        const check = element => {
          const { x, y, width, height, right, bottom } = element.getBoundingClientRect()
          const hit = document.elementFromPoint(x + width / 2, y + height / 2)
          if (x < -1 || y < -1 || right > innerWidth + 1 || bottom > innerHeight + 1 || !element.contains(hit)) {
            problems.push(element.title || element.getAttribute('aria-label') || element.className)
          }
        }
        for (const element of document.querySelectorAll('.drive-dock :is(button,input,select),.drive-label button')) {
          if (element.getClientRects().length) check(element)
        }
        const ranges = document.querySelectorAll('.touch-controls input')
        if (ranges.length !== 2 || [...ranges].some(item => item.clientWidth < 44)) problems.push('range')
        const rect = document.querySelector('.scene canvas').getBoundingClientRect()
        for (const x of [.34, .5, .66]) {
          const target = document.elementFromPoint(rect.x + rect.width * x, rect.y + rect.height * .78)
          if (target?.tagName !== 'CANVAS') problems.push('desk')
        }
        return problems
      })
      assert.deepEqual(issues, [], width + '×' + height + ' covered controls: ' + issues.join(', '))
      await press('.brake button:last-child')
      assert.equal(await get('.brake input').inputValue(), '2')
      await press('.brake button:first-child')
      await press('.hud-route')
      await press('.locate-stop >> nth=3')
      assert.equal(await get('.stop-pin text').textContent(), 'Salak Tinggi')
      await press('.follow-train')
      assert.equal(await get('.stop-pin text').textContent(), 'Bandar Tasik Selatan')
      await press('.route-dialog .icon-only')
    }
    const wiper = '.quick-drive-actions button[aria-keyshortcuts="F"]'
    await press(wiper)
    await get(wiper + ' .wiper-on').waitFor()
    if (touch) await press(wiper)
    else await page.keyboard.press('f')
    await get(wiper + ' .wiper-off').waitFor()
    await press(wiper)
    await get(wiper + ' .wiper-auto').waitFor()
    await press('.camera-actions button:first-of-type')
    await press('.photo-footer button:first-child >> nth=0')
    await press('.photo-header button:last-child')
    await press('.drive-label button')
    const brand = get('.drive-menu .brand img[alt="MYRS"]')
    await brand.waitFor()
    await brand.evaluate(img => img.decode())
    assert(await brand.evaluate(img => img.naturalWidth > 0))
    await press('.drive-menu-links button:first-child')
    await press('.checkpoint-actions button:first-child')
    await get('.checkpoint-card').waitFor()
    await press('.checkpoint-dialog .icon-only')
    assert.equal(await get('.drive-menu').isVisible(), true)
    await press('.resume')
    if (touch) {
      await page.setViewportSize({ width: 390, height: 844 })
      for (const [service, count] of [['transit',6], ['express',3], ['mrt-putrajaya',36]]) {
        await press('.drive-label button')
        await get('.run-fields select').nth(1).selectOption(service)
        await press('.run-setup .primary')
        await ready()
        for (const language of ['en','ms','zh-CN','zh-TW']) {
          await press('.drive-label button')
          await press('.menu-tabs button:last-child')
          await get('.drive-preferences select').first().selectOption(language)
          await press('.resume')
          assert.equal(await get('html').getAttribute('lang'), language)
          assert.equal(await get('.hud-speed small').textContent(), language === 'ms' ? 'km/j' : 'km/h')
          await press('.hud-route')
          assert.equal(await get('.station-list li').count(), count)
          assert.equal(await get('.route-graphic .map-stop').count(), count)
          assert.equal(await get('.route-graphic svg').getAttribute('data-map-service'), service)
          assert.equal(await get('.route-dialog').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true)
          await press('.route-dialog .icon-only')
        }
      }
    } else {
      const brake = await get('.brake input').boundingBox()
      await page.mouse.move(brake.x + brake.width * .2, brake.y + brake.height / 2)
      await page.mouse.down()
      await page.mouse.move(brake.x + brake.width - 1, brake.y + brake.height / 2, { steps: 5 })
      await page.mouse.up()
      assert.equal(await get('.brake input').inputValue(), '5')
      await page.keyboard.press('e')
      assert.equal(await get('.brake input').inputValue(), '4')
    }
    await page.close()
  }
  assert.deepEqual(errors, [])
  console.log('UI passed: ' + (touchSizes.length + desktopSizes.length) + ' viewports, 3 services × 4 languages, cab, brake, route, photo and save dialogs.')
} finally {
  await browser?.close()
  await server.close()
}
