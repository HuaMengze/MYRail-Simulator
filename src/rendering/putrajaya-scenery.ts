import { fetchLocalAsset } from '../local-assets'
import { Corridor } from './corridor'
import type { MapGeometry, ScenerySource, TerrainAsset } from './corridor'
import { putrajayaRoutes } from '../routes/putrajaya'

export function createPutrajayaScenery(terrain: TerrainAsset, geometry: MapGeometry = { buildings: [], paths: [], areas: [] }): ScenerySource {
  const route = putrajayaRoutes.southbound
  return new Corridor(terrain, geometry, { direction: route.direction, stops: route.stations.map(station => station.position) })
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
