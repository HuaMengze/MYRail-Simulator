import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = new URL('../dist/', import.meta.url)
const output = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL('../portable/MYRail-Simulator.html', import.meta.url))
const encoding = 'utf8'
const resourceFiles = async (dir, extension) => (await readdir(new URL(dir + '/', dist)))
  .filter(name => name.endsWith(extension)).sort().map(name => dir + '/' + name)
const makeEmbeddedAsset = async (file, mime) => {
  const bytes = await readFile(new URL(file, dist))
  return `<script type="application/octet-stream" id="myrail-asset:${file}" data-mime="${mime}">${bytes.toString('base64')}</script>`
}

let page = await readFile(new URL('index.html', dist), encoding)
const scriptTag = /<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"[^>]*><\/script>/
const cssLink = /<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)"[^>]*>/
const scriptPath = page.match(scriptTag)?.[1]
const cssPath = page.match(cssLink)?.[1]
if (!scriptPath || !cssPath) throw new Error('Build the production game before creating the portable HTML.')

const [js, css, geometry, announcements, notices] = await Promise.all([
  readFile(new URL(scriptPath, dist), encoding),
  readFile(new URL(cssPath, dist), encoding),
  resourceFiles('geography', '.json'),
  resourceFiles('pa', '.wav'),
  readdir(new URL('notices/', dist)),
])
if (!geometry.includes('geography/corridor.json') || !geometry.includes('geography/terrain.json') || announcements.length === 0) {
  throw new Error('The production build is missing scenery or announcement files.')
}
const assets = await Promise.all([
  ...geometry.map(file => makeEmbeddedAsset(file, 'application/json')),
  ...announcements.map(file => makeEmbeddedAsset(file, 'audio/wav')),
])
const thirdParty = await Promise.all(notices.sort().map(file => readFile(new URL('notices/' + file, dist), encoding)))
const licenseText = thirdParty.join('\n\n').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
page = page.replace(scriptTag, () => '<script type="module">\n' + js.replace(/<\/script/gi, '<\\/script') + '\n</script>')
  .replace(cssLink, () => '<style>\n' + css.replace(/<\/style/gi, '<\\/style') + '\n</style>')
  .replace('</body>', () => '\n' + assets.join('\n') +
    '\n<template id="myrail-notices"><pre>' + licenseText + '</pre></template>\n</body>')

await mkdir(dirname(output), { recursive: true })
await writeFile(output, page, encoding)
console.log(`Created ${output} (${(Buffer.byteLength(page) / 1024 / 1024).toFixed(1)} MiB)`)
