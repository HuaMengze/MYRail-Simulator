import { fetchLocalAsset } from '../local-assets'
import { Corridor } from './corridor'
import type { Region, ScenerySource, TerrainAsset } from './corridor'

const emptyRegion: Region = {
  buildings: [], paths: [], areas: [], masks: [],
  nearbyPaths: [], nearbyBuildings: [], roadBridges: new Map(), roadJunctions: new Set(),
}

export function createPutrajayaScenery(terrain: TerrainAsset): ScenerySource {
  const geography = new Corridor(terrain, emptyRegion)
  return {
    position: (_route, position) => position,
    region: () => emptyRegion,
    groundElevation: (x, z) => geography.groundElevation(x, z),
    railDatum: (route, position) => geography.railDatum(route, position),
    cover: () => undefined,
    occupied: () => false,
  }
}

let loading: Promise<ScenerySource> | undefined

export function loadPutrajayaScenery() {
  loading ??= fetchLocalAsset('geography/putrajaya-terrain.json').then(async response => {
    if (!response.ok) throw new Error('MRT terrain data: HTTP ' + response.status)
    return createPutrajayaScenery(await response.json())
  }).catch(error => { loading = undefined; throw error })
  return loading
}
