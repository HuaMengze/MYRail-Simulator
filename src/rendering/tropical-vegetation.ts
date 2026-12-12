import * as T from 'three'

export function barkTrunk() {
  const trunk = new T.CylinderGeometry(.19, .31, 1, 8, 16)
  const positions = trunk.getAttribute('position'), colors = []
  for (let i = 0; i < positions.count; i++) {
    const h = positions.getY(i) + .5, row = Math.round(h * 16)
    const x = positions.getX(i), z = positions.getZ(i)
    const radius = 1 + .72 * (1 - h) ** 14 + .06 * (row % 2)
    positions.setXYZ(i, x * radius, h - .5, z * radius)
    const shade = (.66 + .3 * (row % 2) + .13 * Math.sin(x * 23 + z * 19)) * (.5 + .5 * Math.sin(h * Math.PI))
    colors.push(shade, shade, shade * .94)
  }
  trunk.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  trunk.computeVertexNormals()
  return trunk
}

// Displace by direction, not vertex number, so duplicate vertices along
// triangle edges still meet. Keep all lobes inside the clearance radius.
export function broadleafCrown() {
  const geometry = new T.IcosahedronGeometry(1, 2)
  const points = geometry.getAttribute('position')
  const colors = []
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), y = points.getY(i), z = points.getZ(i)
    const noise = Math.sin(15 * x + 13 * z) * Math.cos(12 * y - 5 * z)
    const lobes = .865 + .13 * noise
    points.setXYZ(i, x * lobes, y * lobes, z * lobes)
    const sun = .83 + y * .42 + noise * .26
    colors.push(sun * (1 + .17 * y), sun, sun * .84)
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}

export function palmFrond() {
  const shape = new T.BufferGeometry()
  const vertices: number[] = [], colors: number[] = [], index: number[] = []
  const height = (t: number) => 3.4 * t - 4.17 * t * t
  const add = (t: number, z: number, droop: number, tint: number) => {
    vertices.push(2.88 * t, height(t) - droop, z)
    colors.push(tint * (1 + .24 * t), tint, tint * .7)
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12, b = (i + 1) / 12
    const width = .49 * Math.sin((a + .08) * Math.PI) ** .65
    for (const sign of [-1, 1]) {
      const base = vertices.length / 3
      add(a, 0, 0, .79)
      add(b, 0, 0, .96)
      add(Math.min(1, a + .14), sign * width, width * .54, 1.26)
      add(Math.min(1, a + .205), sign * width * .91, width * .6, 1.05)
      index.push(base, base + 1, base + 2, base + 1, base + 3, base + 2)
    }
  }
  shape.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  shape.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  shape.setIndex(index)
  shape.computeVertexNormals()
  return shape
}

// Project the roots onto the same indexed triangles that the player sees.
// A local grid keeps the search bounded, including cut faces beside viaducts.
export function rootHeightSampler(terrain: T.BufferGeometry) {
  const coords = terrain.getAttribute('position'), faces = terrain.getIndex()!
  const cells = new Map<string, number[]>()
  const cell = (x: number) => Math.floor(x / 12)
  for (let i = 0; i < faces.count; i += 3) {
    const a = faces.getX(i), b = faces.getX(i + 1), c = faces.getX(i + 2)
    const ax = coords.getX(a), bx = coords.getX(b), cx = coords.getX(c)
    const az = coords.getZ(a), bz = coords.getZ(b), cz = coords.getZ(c)
    // Only the inner corridor supports vegetation. Ignore distant folded skirts.
    if (Math.max(ax,bx,cx) - Math.min(ax,bx,cx) > 32 || Math.max(az,bz,cz) - Math.min(az,bz,cz) > 32) continue
    for (let x = cell(Math.min(ax,bx,cx)); x <= cell(Math.max(ax,bx,cx)); x++) {
      for (let z = cell(Math.min(az,bz,cz)); z <= cell(Math.max(az,bz,cz)); z++) {
        const key = x + ':' + z
        const bucket = cells.get(key) ?? []
        bucket.push(i)
        cells.set(key, bucket)
      }
    }
  }
  return (point: T.Vector3) => {
    let best = Infinity, y = point.y
    for (const i of cells.get(cell(point.x) + ':' + cell(point.z)) ?? []) {
      const a = faces.getX(i), b = faces.getX(i + 1), c = faces.getX(i + 2)
      const ax = coords.getX(a), az = coords.getZ(a)
      const dx = point.x - ax, dz = point.z - az
      const ux = coords.getX(b) - ax, uz = coords.getZ(b) - az
      const vx = coords.getX(c) - ax, vz = coords.getZ(c) - az
      const det = ux * vz - uz * vx
      if (Math.abs(det) < 1e-7) continue
      const u = (dx * vz - dz * vx) / det, v = (dz * ux - dx * uz) / det
      if (u < -.00001 || v < -.00001 || u + v > 1.00001) continue
      const h = (1 - u - v) * coords.getY(a) + u * coords.getY(b) + v * coords.getY(c)
      if (Math.abs(h - point.y) < best) {
        best = Math.abs(h - point.y)
        y = h
      }
    }
    return best === Infinity ? undefined : y
  }
}
