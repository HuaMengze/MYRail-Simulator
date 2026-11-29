import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'

const output = new URL('../', import.meta.url)
const track = JSON.parse(readFileSync(new URL('src/routes/putrajaya-track.json', output)))
const origin = { latitude: 3.1338872, longitude: 101.6866388 }
const northScale = 111_195
const eastScale = northScale * Math.cos(origin.latitude * Math.PI / 180)
const step = 90
const padding = 1600
const project = ([latitude, longitude]) => [
  (longitude - origin.longitude) * eastScale, (origin.latitude - latitude) * northScale,
]

const tiles = new Map(process.argv.slice(2).map(path => {
  const tag = path.match(/N0[23]E101/i)?.[0].toUpperCase()
  const data = gunzipSync(readFileSync(path))
  const side = Math.sqrt(data.length / 2)
  if (!tag || !Number.isInteger(side)) throw new Error('Invalid HGT tile ' + path)
  return [Number(tag.slice(1, 3)), { data, side }]
}))

function height(latitude, longitude) {
  const south = Math.floor(latitude)
  const tile = tiles.get(south)
  if (!tile || Math.floor(longitude) !== 101) throw new Error('Missing terrain tile')
  const { side, data } = tile
  const x = Math.min(side - 1.0001, (longitude - 101) * (side - 1))
  const y = Math.min(side - 1.0001, (south + 1 - latitude) * (side - 1))
  const i = Math.floor(x), j = Math.floor(y)
  const read = (column, row) => {
    const value = data.readInt16BE(2 * (row * side + column))
    if (value === -32768) throw new Error('Unfilled terrain sample')
    return value
  }
  const mix = (a, b, t) => a + (b - a) * t
  return mix(mix(read(i, j), read(i + 1, j), x - i),
    mix(read(i, j + 1), read(i + 1, j + 1), x - i), y - j)
}

const extent = track.flatMap(route => route.track.map(project))
const bounds = index => {
  const values = extent.map(point => point[index])
  const start = Math.floor((Math.min(...values) - padding) / step) * step
  return [start, Math.ceil((Math.max(...values) + padding - start) / step) + 1]
}
const [x0, width] = bounds(0)
const [z0, rows] = bounds(1)
const heights = Buffer.alloc(2 * width * rows)
for (let row = 0; row < rows; row++) for (let column = 0; column < width; column++) {
  const latitude = origin.latitude - (z0 + row * step) / northScale
  const longitude = origin.longitude + (x0 + column * step) / eastScale
  heights.writeInt16LE(Math.round(height(latitude, longitude) * 10), 2 * (row * width + column))
}
writeFileSync(new URL('public/geography/putrajaya-terrain.json', output),
  JSON.stringify({ x0, z0, width, height: rows, step, heights: heights.toString('base64') }) + '\n')
