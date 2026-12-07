import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Vector3 } from 'three'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const readAsset = name => JSON.parse(readFileSync(new URL(`../public/geography/${name}.json`, import.meta.url), 'utf8'))
const vite = await createServer({
  root, configFile: false, appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, watch: null },
})
try {
  const [
    { Corridor }, { routes }, { putrajayaRoutes }, { createPutrajayaScenery },
    { corridorTerrainGeometry }, { corridorFrame }, { StationClearance }, { renderedStructures },
  ] = await Promise.all([
    '/src/rendering/corridor.ts', '/src/routes/erl.ts', '/src/routes/putrajaya.ts', '/src/rendering/putrajaya-scenery.ts',
    '/src/rendering/corridor-terrain.ts', '/src/rendering/corridor-ground.ts', '/src/rendering/station-clearance.ts',
    '/src/rendering/tunnel-shell.ts',
  ].map(path => vite.ssrLoadModule(path)))
  const mrt = createPutrajayaScenery(readAsset('putrajaya-terrain'), readAsset('putrajaya-corridor'))
  const erl = new Corridor(readAsset('terrain'), readAsset('corridor'))
  const cases = [
    [putrajayaRoutes.southbound, mrt, [55692, 56238, 56784, 57330, 21840, 26754]],
    [putrajayaRoutes.northbound, mrt, [14742, 33306, 34944, 35490]],
    [routes.airport, erl, [31122, 57330, 58422]],
  ]
  const result = []
  for (const [route, scenery, starts] of cases) {
    const structures = renderedStructures(route)
    const frame = position => corridorFrame(route, scenery, position)
    const clearance = route.fullSceneryClearance ? new StationClearance(route, position => {
      const point = frame(position)
      return new Vector3(point.x, point.y, point.z)
    }, structures) : undefined
    for (const start of starts) {
      const end = start + 546
      const region = scenery.region(route, start, end)
      const makeGeometry = () => corridorTerrainGeometry(route, scenery, structures, frame, start, end, region, clearance)
      const geometry = makeGeometry()
      const hash = createHash('sha256')
      for (const { array } of [...Object.values(geometry.attributes), geometry.index]) {
        hash.update(new Uint8Array(array.buffer, array.byteOffset, array.byteLength))
      }
      geometry.dispose()
      for (let i = 0; i < 15; i++) makeGeometry().dispose()
      const times = []
      for (let i = 0; i < 35; i++) {
        const begin = performance.now()
        makeGeometry().dispose()
        times.push(performance.now() - begin)
      }
      times.sort((a, b) => a - b)
      result.push({
        service: route.service, direction: route.direction, startMetres: start,
        sha256: hash.digest('hex'), medianMs: Number(times[17].toFixed(2)), p90Ms: Number(times[31].toFixed(2)),
      })
    }
  }
  console.log(JSON.stringify(result, null, 2))
} finally {
  await vite.close()
}
