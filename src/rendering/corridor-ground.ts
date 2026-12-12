import { bandarCut } from '../routes/bandar-crossing'
import { MathUtils } from 'three'
import type { RailRoute, TrackStructure } from '../routes/model'
import type { ScenerySource } from './corridor'
import { stationShoulder } from './station-clearance'
import { interchangeRailLift } from './putrajaya-interchange'
import { splitRadius, splitTerminal, opposingTrackHeight, opposingTrackOffset, parallelTrackSpacing } from '../routes/platform-layout'

type RailFrame = { x: number; y: number; z: number; nx: number; nz: number }

export function corridorFrame(route: RailRoute, corridor: ScenerySource, s: number): RailFrame {
  const { x, z, nx, nz } = route.trackFrame(s)
  return { x, y: route.elevation(s) + corridor.railDatum(route, s) + interchangeRailLift(route, s), z, nx, nz }
}

export function groundOffset(route: RailRoute, corridor: ScenerySource, structures: readonly TrackStructure[],
  center: RailFrame, s: number, x: number, worldX?: number, worldZ?: number, uncut = false) {
  const expansion = opposingTrackOffset(route, s) - parallelTrackSpacing
  const verge = Math.max(-x, x - expansion)
  const outside = Math.min(1, Math.max(0, (verge - 7) / 48))
  const ground = corridor.groundElevation(worldX ?? center.x + center.nx * x, worldZ ?? center.z + center.nz * x)
  const world = Math.max(-38, Math.min(60, ground - center.y))
  const roughness = 0.36 * Math.sin(s * 0.038 + x * 0.041) + 0.21 * Math.cos(x * 0.093 - s * 0.028)
  const span = structures.find(([start, end, kind]) => kind === 'bridge' && s >= start && s <= end)
  // Keep the track bed at the abutment. Ease the cut over a longer run
  // beside the railway so parallel streets do not climb the abutment.
  const approach = 26 + 58 * MathUtils.smoothstep(verge, 6, 18)
  const lower = span ? 6.5 * Math.min(1, Math.min(s - span[0], span[1] - s) / approach) : 0
  const terminal = splitTerminal(route)
  const split = terminal && Math.abs(s-terminal.position)<splitRadius
  const floor = split ? Math.min(0,opposingTrackHeight(route,s)) : 0
  const grade = -.60 + outside * (world + roughness) + (floor - lower) * (1 - outside)
  const cut = !uncut && (route.direction === 'airport' || route.direction === 'city') && bandarCut(worldX ?? center.x + center.nx * x, worldZ ?? center.z + center.nz * x)
  if (cut && (span || verge > 7)) {
    const blend = span ? cut : cut * MathUtils.smoothstep(verge, 7, 13)
    return MathUtils.lerp(grade, -7.4, blend)
  }
  const tunnel = structures.find(([start, end, kind]) => kind === 'tunnel' && s >= start - 30 && s <= end + 30)
  if (tunnel) {
    const [start, end] = tunnel
    const bank = MathUtils.smoothstep(verge, 13, 54)
    const blend = MathUtils.smoothstep(Math.max(start - s, s - end, 0), 0, 30)
    const bottom = Math.min(0, opposingTrackHeight(route, s))
    return MathUtils.lerp(bottom - .65 + bank * (world + roughness - bottom), grade, blend)
  }
  const across = Math.max(0, Math.min(1, (14 - Math.abs(x)) / 4.5))
  return grade > -.55 && across ? MathUtils.lerp(grade, -.55, across * stationShoulder(route, s)) : grade
}

export function mappedHeight(route: RailRoute, corridor: ScenerySource, structures: readonly TrackStructure[],
  frame: (s: number) => RailFrame, reference: number, x: number, z: number) {
  const estimate = corridor.position(route, reference)
  const anchor = frame(estimate)
  const along = (x - anchor.x) * anchor.nz - (z - anchor.z) * anchor.nx
  const s = estimate + MathUtils.clamp(along, -95, 95)
  const center = frame(s)
  const lateral = (x - center.x) * center.nx + (z - center.z) * center.nz
  const gap = Math.hypot(x - center.x, z - center.z)
  const spacing = opposingTrackOffset(route, s)
  const opposing = {
    gap: Math.hypot(x - center.x - spacing * center.nx, z - center.z - spacing * center.nz),
    rail: center.y + opposingTrackHeight(route, s),
  }
  const covered = structures.some(([from, to, kind]) => kind === 'tunnel' && s >= from && s < to)
  const ground = center.y + groundOffset(route, corridor, structures, center, s, lateral, x, z)
  const crossing = (route.direction === 'airport' || route.direction === 'city') ? bandarCut(x, z) : 0
  const approach = crossing ? center.y + groundOffset(route, corridor, structures, center, s, lateral, x, z, true) : ground
  return { ground, approach, crossing, rail: center.y, gap, covered, opposing }
}
