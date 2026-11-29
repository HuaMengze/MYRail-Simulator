import type { Region, ScenerySource } from './corridor'

// This nominal level datum matches the MRT profile until a corridor-specific
// elevation grid and mapped feature catalogue are available.
const emptyRegion: Region = {
  buildings: [], paths: [], areas: [], masks: [],
  nearbyPaths: [], nearbyBuildings: [], roadBridges: new Map(), roadJunctions: new Set(),
}

export const putrajayaScenery: ScenerySource = {
  position: (_route, position) => position,
  region: () => emptyRegion,
  groundElevation: () => 0,
  railDatum: () => 0,
  cover: () => undefined,
  occupied: () => false,
}
