import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const publicFiles = new URL('../public/', import.meta.url)
const output = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL('../portable/MYRail-Simulator.html', import.meta.url))
const encoding = 'utf8'
const resourceFiles = async (dir, extension) => (await readdir(new URL(dir + '/', publicFiles)))
  .filter(name => name.endsWith(extension)).sort().map(name => dir + '/' + name)
const makeEmbeddedAsset = async (file, mime) => {
  const bytes = await readFile(new URL(file, publicFiles))
  return `<script type="application/octet-stream" id="myrail-asset:${file}" data-mime="${mime}">${bytes.toString('base64')}</script>`
}

const result = await build({ root, mode: 'portable', build: { write: false, copyPublicDir: false } })
const files = (Array.isArray(result) ? result : [result]).flatMap(bundle => bundle.output)
const scripts = files.filter(file => file.type === 'chunk')
const html = files.find(file => file.fileName === 'index.html')
if (scripts.length !== 1 || html?.type !== 'asset') {
  throw new Error('The portable build must contain one JavaScript chunk and an HTML entry.')
}
// The standalone page has no install scope. Keep both icons available offline.
const touchIcon = await readFile(new URL('myrs-180.png', publicFiles))
let page = String(html.source)
  .replace(/<link rel="manifest"[^>]*>/, '')
  .replace(/<link rel="apple-touch-icon"[^>]*>/, '<link rel="apple-touch-icon" href="data:image/png;base64,' + touchIcon.toString('base64') + '">')
const scriptTag = /<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"[^>]*><\/script>/
const cssLink = /<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)"[^>]*>/
const scriptPath = page.match(scriptTag)?.[1]
const cssPath = page.match(cssLink)?.[1]
const style = cssPath && files.find(file => file.fileName === cssPath.slice(2))
if (scripts[0].fileName !== scriptPath?.slice(2) || !style || style.type !== 'asset') {
  throw new Error('The portable HTML must reference its bundled script and stylesheet.')
}
const js = scripts[0].code
const css = String(style.source)

const [geometry, announcements, notices, projectLicense] = await Promise.all([
  resourceFiles('geography', '.json'),
  resourceFiles('pa', '.mp3'),
  readdir(new URL('notices/', publicFiles)),
  readFile(new URL('../LICENSE', import.meta.url), encoding),
])
if (!geometry.includes('geography/corridor.json') || !geometry.includes('geography/terrain.json') || announcements.length === 0) {
  throw new Error('The production build is missing scenery or announcement files.')
}
const assets = await Promise.all([
  ...(await Promise.all(['asphalt_04','concrete_floor_02','leafy_grass','grass_ground','plastered_wall_02','palm_bark','bark_brown_01']
    .map(id=>resourceFiles('materials/'+id,'.jpg')))).flat().map(file=>makeEmbeddedAsset(file,'image/jpeg')),
  ...geometry.map(file => makeEmbeddedAsset(file, 'application/json')),
  ...announcements.map(file => makeEmbeddedAsset(file, 'audio/mpeg')),
])
const thirdParty = await Promise.all(notices.sort().map(file => readFile(new URL('notices/' + file, publicFiles), encoding)))
const licenseText = [projectLicense, ...thirdParty].join('\n\n')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
page = page.replace(scriptTag, () => '<script type="module">\n' + js.replace(/<\/script/gi, '<\\/script') + '\n</script>')
  .replace(cssLink, () => '<style>\n' + css.replace(/<\/style/gi, '<\\/style') + '\n</style>')
  .replace('</body>', () => '\n' + assets.join('\n') +
    '\n<template id="myrail-notices"><pre>' + licenseText + '</pre></template>\n</body>')

await mkdir(dirname(output), { recursive: true })
await writeFile(output, page, encoding)
console.log(`Created ${output} (${(Buffer.byteLength(page) / 1024 / 1024).toFixed(1)} MiB)`)
