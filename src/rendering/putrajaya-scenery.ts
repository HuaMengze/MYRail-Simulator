import { fetchLocalAsset } from '../local-assets'
import { Corridor } from './corridor'
import type { MapGeometry, ScenerySource, TerrainAsset } from './corridor'
import { putrajayaRoutes } from '../routes/putrajaya'

export function createPutrajayaScenery(terrain: TerrainAsset, geometry: MapGeometry = { buildings: [], paths: [], areas: [] }): ScenerySource {
  const route = putrajayaRoutes.southbound
  const elevated = new Set(route.stations.filter(station => station.structure === 'elevated').map(station => station.name))
  return new Corridor(terrain, geometry, { direction: route.direction, stops: route.stations.map(station => station.position) },
    row => {
      // An ordinary elevated station already has a generated envelope. Keep its mapped footprint for ground and vegetation masks.
      const name = row[2] === 'metro' ? row[3].match(/^PY\d{2}\s+(.+)$/)?.[1] : undefined
      return !name || !elevated.has(name)
    })
}

let loading: Promise<ScenerySource> | undefined

export function loadPutrajayaScenery() {
  const read = async (name: string) => {
    const response = await fetchLocalAsset('geography/putrajaya-' + name + '.json')
    if (!response.ok) throw new Error('MRT ' + name + ' data: HTTP ' + response.status)
    return response.json()
  }
  loading ??= Promise.all([read('terrain'), read('corridor')]).then(([terrain, geometry]) => createPutrajayaScenery(terrain, geometry))
    .catch(error => { loading = undefined; throw error })
  return loading
}
