import * as T from 'three'

export type Placement = { p: T.Vector3; s: T.Vector3; yaw?: number; q?: T.Quaternion; color?: T.Color }

const matrix = new T.Matrix4()
const rotation = new T.Quaternion()
const up = new T.Vector3(0, 1, 0)
const zAxis = new T.Vector3(0, 0, 1)

export function segment(a: T.Vector3, b: T.Vector3, width: number, height: number, overlap = .015): Placement {
  const delta = new T.Vector3().subVectors(b, a)
  const length = delta.length()
  if (delta.z < 0) delta.negate()
  return {
    p: a.clone().lerp(b, .5), s: new T.Vector3(width, height, length + overlap),
    q: new T.Quaternion().setFromUnitVectors(zAxis, delta.normalize()),
  }
}

export function batch(scene: T.Object3D, geometry: T.BufferGeometry, mat: T.Material, placements: readonly Placement[]) {
  const mesh = new T.InstancedMesh(geometry, mat, placements.length)
  for (let index = 0; index < placements.length; index++) {
    const item = placements[index]
    const quaternion = item.q ?? rotation.setFromAxisAngle(up, item.yaw ?? 0)
    mesh.setMatrixAt(index, matrix.compose(item.p, quaternion, item.s))
    if (item.color) mesh.setColorAt(index, item.color)
  }
  mesh.computeBoundingSphere()
  scene.add(mesh)
  return mesh
}
