export type Point = readonly [number, number, number]
export type Offset = readonly [number, number]

// Fill local dips without moving shared junctions or reducing overhead clearance.
// Cap the correction near junctions and keep ordinary roads on their embankment.
export function smoothRoadGrade(deck: Point[], distances: readonly number[]) {
  if (deck.length < 3) return
  const last = deck.length - 1, grade = .11
  const heights = deck.map(p => p[1])
  for (let i = 1; i <= last; i++) {
    heights[i] = Math.max(heights[i], heights[i - 1] - grade * (distances[i] - distances[i - 1]))
  }
  for (let i = last - 1; i > 0; i--) {
    heights[i] = Math.max(heights[i], heights[i + 1] - grade * (distances[i + 1] - distances[i]))
    const [x, y, z] = deck[i]
    const lift = Math.min(.85, grade * distances[i], grade * (distances[last] - distances[i]), heights[i] - y)
    if (lift > 0) deck[i] = [x, y + lift, z]
  }
}

function normal(a: Point, b: Point): Offset {
  const x = b[0] - a[0], z = b[2] - a[2]
  const length = Math.hypot(x, z)
  return length > 0 ? [-z / length, x / length] : [0, 0]
}

// Adjacent road quads share the same cross-section, including through bends.
// Limit the corner extension on hairpins and on short survey segments.
export function roadOffsets(points: readonly Point[], halfWidth: number): Offset[] {
  return points.map((point, i) => {
    const previous = points[i - 1], next = points[i + 1]
    if (!previous) return next ? normal(point, next) : [0, 0]
    if (!next) return normal(previous, point)
    const [ax, az] = normal(previous, point)
    const [bx, bz] = normal(point, next)
    const x = ax + bx, z = az + bz
    const dot = x * bx + z * bz
    if (dot < 0.08) return [bx, bz]
    const bend = Math.hypot(bx - ax, bz - az) / 2
    const length = Math.min(Math.hypot(point[0] - previous[0], point[2] - previous[2]),
      Math.hypot(next[0] - point[0], next[2] - point[2]))
    const tangent = bend / Math.sqrt(dot / 2)
    const blend = Math.min(1, 1.5 / Math.hypot(x / dot, z / dot), length * 0.48 / (halfWidth * tangent || 1))
    return [bx + (x / dot - bx) * blend, bz + (z / dot - bz) * blend]
  })
}

export function roadEndKey(vertices: readonly number[], end: boolean) {
  const index = end ? vertices.length - 3 : 0
  return vertices[index] + ',' + vertices[index + 1]
}

// Use the measured point spacing rather than the number of samples. Each ramp
// has a horizontal tangent where it joins the unmodified road.
export function roadApproachLift(distance: number, roadLength: number, startLift: number, endLift: number) {
  const ramp = (fromEnd: number, lift: number, limit: number) => {
    if (lift <= 0) return 0
    const length = Math.min(limit, Math.max(24, lift * 18))
    const t = Math.max(0, Math.min(1, 1 - fromEnd / length))
    return lift * t * t * (3 - 2 * t)
  }
  const limit = startLift > 0 && endLift > 0 ? roadLength / 2 : roadLength
  return roadLength > 0 ? ramp(distance, startLift, limit) + ramp(roadLength - distance, endLift, limit) : 0
}

export function offsetPoint(point: Point, normal: Offset, sideways: number, above = 0): Point {
  return [point[0] + normal[0] * sideways, point[1] + above, point[2] + normal[1] * sideways]
}
