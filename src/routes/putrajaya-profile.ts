import type { TrackStructure } from './model'

// These offsets are a game estimate relative to a nominal ground datum.
// OpenStreetMap provides structure locations, but not surveyed rail heights.
const structureHeight = { bridge: 9, tunnel: -14 }
const transitionLength = 460
const joinGap = 110

export function putrajayaElevation(structures: readonly TrackStructure[]) {
  const spans: TrackStructure[] = []
  for (const [start, end, kind] of structures) {
    const previous = spans.at(-1)
    if (previous?.[2] === kind && start - previous[1] <= joinGap) {
      spans[spans.length - 1] = [previous[0], Math.max(previous[1], end), kind]
    } else spans.push([start, end, kind])
  }

  return (position: number) => {
    let height = 0
    for (const [start, end, kind] of spans) {
      if (position < start - transitionLength) break
      const distance = Math.max(start - position, position - end, 0)
      if (distance >= transitionLength) continue
      const t = 1 - distance / transitionLength
      height += structureHeight[kind] * t * t * (3 - 2 * t)
    }
    return height
  }
}
