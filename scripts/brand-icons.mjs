import { chromium } from 'playwright-core'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const svg = await readFile(new URL('../src/ui/myrs.svg', import.meta.url), 'utf8')
const browser = await chromium.launch({ channel: process.env.MYRAIL_BROWSER ?? 'chrome' })
try {
  const page = await browser.newPage()
  for (const size of [180,192,512]) {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent('<style>body{margin:0;background:#091827}svg{display:block;width:100%;height:100%}</style>' + svg)
    await page.screenshot({path: fileURLToPath(new URL('../public/myrs-' + size + '.png', import.meta.url))})
  }
} finally { await browser.close() }
