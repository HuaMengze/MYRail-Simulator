import { BufferGeometry, Float32BufferAttribute } from 'three'

// Normalized to the sleeper instance so wetness, pitch and track spacing
// share exactly the same transform on both running lines.
export function sleeperClips() {
  const positions: number[] = [], faces: number[] = []
  for (const rail of [-.755, .755]) for (const side of [-1, 1]) {
    const start = positions.length / 3
    for (const z of [-.052, .052]) for (const [x, y] of [
      [.052, .0], [.052, .022], [.098, .045], [.15, .034], [.16, 0],
    ]) positions.push((rail + side * x) / 2.16, .48 + y / .15, z / .25)
    for (let j = 0; j < 4; j++) {
      const k = start + j
      faces.push(k, k + 1, k + 5, k + 1, k + 6, k + 5)
    }
    for (const k of [start, start + 5]) faces.push(k, k + 1, k + 2, k, k + 2, k + 3, k, k + 3, k + 4)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return geometry
}
