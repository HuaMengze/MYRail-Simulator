import { readFileSync, writeFileSync } from 'node:fs'

// Supply one or more OpenStreetMap API map.json extracts.
const { track } = JSON.parse(readFileSync(new URL('../src/routes/putrajaya-track.json', import.meta.url)))[0]
const project = ({ lat, lon }) => [(lon - 101.6866388) * 111_195 * Math.cos(3.1338872 * Math.PI / 180), (3.1338872 - lat) * 111_195]
const line = track.map(([lat, lon]) => project({ lat, lon }))
let metres = 0
const segments = line.slice(1).map(([x, z], i) => {
  const [a, b] = line[i], dx = x - a, dz = z - b
  const length = 111_195 * Math.hypot(track[i + 1][0] - track[i][0],
    (track[i + 1][1] - track[i][1]) * Math.cos((track[i + 1][0] + track[i][0]) * Math.PI / 360))
  const segment = { a, b, dx, dz, length, start: metres }
  metres += length
  return segment
})
const round = value => Math.round(value * 10) / 10
function nearest(x, z) {
  let distance = Infinity, reference = 0
  for (const { a, b, dx, dz, start, length } of segments) {
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
    const distanceSquared = (x - a - dx * t) ** 2 + (z - b - dz * t) ** 2
    if (distanceSquared < distance) { distance = distanceSquared; reference = start + t * length }
  }
  return { reference: round(reference), distance: Math.sqrt(distance) }
}

const nodes = new Map(), ways = new Map()
for (const path of process.argv.slice(2)) {
  for (const element of JSON.parse(readFileSync(path)).elements) {
    if (element.type === 'node') nodes.set(element.id, element)
    if (element.type === 'way') ways.set(element.id, element)
  }
}

const buildings = [], paths = [], areas = []
const roadWidths = { motorway: 13, trunk: 11, primary: 10, secondary: 9, tertiary: 8, residential: 6,
  unclassified: 6, service: 4, living_street: 4, footway: 2, pedestrian: 3, cycleway: 2, steps: 2 }

function importPath(points, style, layer, width, lanes) {
  // A long road way can span multiple scenery chunks. Index shorter pieces so
  // the whole way does not disappear when its centre leaves the loaded region.
  // Keep bridges intact so their approach profiles are built from true ends.
  let start = 0, total = 0
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
    if (i < points.length - 1 && (layer > 0 || total < 220)) continue
    const part = points.slice(start, i + 1)
    const midpoint = nearest((part[0][0] + part.at(-1)[0]) / 2, (part[0][1] + part.at(-1)[1]) / 2)
    const projected = part.map(point => nearest(...point))
    if (midpoint.distance <= 420 || projected.some(point => point.distance <= 300)) {
      const vertices = part.flatMap(([x, z], index) => [round(x), round(z), projected[index].reference])
      paths.push([midpoint.reference, style, layer, width, lanes, vertices])
    }
    start = i
    total = 0
  }
}
for (const { id, nodes: nodeIds, tags = {} } of ways.values()) {
  if (nodeIds.length < 2 || nodeIds.some(id => !nodes.has(id))) continue
  const points = nodeIds.map(id => project(nodes.get(id)))
  const closed = nodeIds[0] === nodeIds.at(-1) && points.length >= 4
  const vertices = closed ? points.slice(0, -1) : points
  const x = vertices.reduce((sum, point) => sum + point[0], 0) / vertices.length
  const z = vertices.reduce((sum, point) => sum + point[1], 0) / vertices.length
  const center = nearest(x, z)
  const label = tags.name ?? ''
  if (closed && tags.building && tags.building !== 'no' && center.distance <= 400) {
    const style = id === 961422433 ? 'mrt-terminal'
      : tags.building === 'roof' ? 'roof'
      : /Park N Ride|Park & Ride/i.test(label) || tags.building === 'parking' ? 'parking'
      : /Terminal [A-D]|Terminal Putrajaya|Penyelia Bas/i.test(label) ? 'bus'
      : tags.building === 'train_station' ? 'metro'
      : /residential|house|apartments|terrace/.test(tags.building) ? 'housing' : 'urban'
    const levels = Number(tags['building:levels'])
    const height = Number.parseFloat(tags.height) || (levels > 0 ? levels * 3.35 : style === 'metro' ? 10 : 5)
    const minimum = Number.parseFloat(tags.min_height) || 0
    if (height > minimum) buildings.push([center.reference, id, style, label, round(height), round(minimum), round(x), round(z),
      vertices.flat().map(round), []])
    continue
  }
  if (closed && center.distance <= 400) {
    const style = tags.natural === 'water' ? 'lake' : tags.natural === 'wood' || tags.landuse === 'forest' ? 'forest'
      : ['grass', 'meadow', 'recreation_ground'].includes(tags.landuse) ? 'field' : tags.amenity === 'parking' ? 'lot' : null
    if (style) areas.push([center.reference, style, round(x), round(z), vertices.flat().map(round)])
  }
  const width = roadWidths[tags.highway]
  if (!width || tags.tunnel === 'yes' || tags.indoor === 'yes' || tags.highway === 'steps') continue
  const layer = Math.min(3, Math.max(0, Number(tags.layer) || (tags.bridge && tags.bridge !== 'no' ? 1 : 0)))
  const style = width <= 3 ? layer > 0 ? 'walk' : 'footway' : width >= 8 ? 'road' : 'street'
  const lanes = Number(tags.lanes) || (style === 'road' ? 2 : 1)
  importPath(points, style, layer, width, lanes)
}

for (const layer of [buildings, paths, areas]) layer.sort((a, b) => a[0] - b[0])
if (!buildings.length || !paths.length) throw new Error('MRT extract contains no corridor geometry')
writeFileSync(new URL('../public/geography/putrajaya-corridor.json', import.meta.url), JSON.stringify({ buildings, paths, areas }) + '\n')
console.log({ buildings: buildings.length, roadsAndWalkways: paths.length, areas: areas.length })
