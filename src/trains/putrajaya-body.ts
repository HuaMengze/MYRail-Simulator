import * as T from 'three'

export const putrajayaSkirt = '#4b5359'
export const putrajayaRed = '#ae2138'
export const putrajayaGold = '#e4af47'

type ProfilePoint = readonly [number, number]
const outer: readonly ProfilePoint[] = [
  [-1.24, .86], [1.24, .86], [1.4, 1.16], [1.4, 2.4],
  [1.008, 2.72], [-1.008, 2.72], [-1.4, 2.4], [-1.4, 1.16],
]
const face: readonly ProfilePoint[] = [
  [-1.0, .91], [1, .91], [1.15, 1.16], [1.08, 2.3],
  [.82, 2.59], [-.82, 2.59], [-1.08, 2.3], [-1.15, 1.16],
]

export function putrajayaNose(end: -1 | 1) {
  const root = new T.Group()
  root.name = 'Putrajaya streamlined cab end'
  const zAt = (height: number) => 11.05 - .79 * (height - .91)
  const add = (name: string, outline: readonly ProfilePoint[], material: T.Material, offset: number) => {
    const outline2D = outline.map(([x, y]) => new T.Vector2(x, y))
    const xyz = outline.flatMap(([x, y]) => [x, y, end * (zAt(y) + offset)])
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
    geometry.setIndex(T.ShapeUtils.triangulateShape(outline2D, []).flat())
    geometry.computeVertexNormals()
    const mesh = new T.Mesh(geometry, material)
    mesh.name = name
    root.add(mesh)
  }
  const panel = (color: string, roughness: number) =>
    new T.MeshStandardMaterial({ color, roughness, side: T.DoubleSide })
  const red = panel(putrajayaRed, .5)
  const shell = [...outer.flatMap(([x, y]) => [x, y, end * 9.6]),
    ...face.flatMap(([x, y]) => [x, y, end * zAt(y)])]
  const faces = outer.flatMap((_, i) => {
    const j = (i + 1) % outer.length
    return [i, j, j + 8, i, j + 8, i + 8]
  })
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(shell, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  root.add(new T.Mesh(geometry, red))
  add('MRT red nose', face, red, 0)
  add('MRT dark front mask', [[-.65, 1.27], [.65, 1.27], [.89, 1.7], [.89, 2.27], [.72, 2.49],
    [-.72, 2.49], [-.89, 2.27], [-.89, 1.7]], panel('#171e26', .48), .018)
  add('MRT windscreen', [[-.70, 1.64], [.70, 1.64], [.79, 1.84], [.77, 2.19], [-.77, 2.19], [-.79, 1.84]],
    panel('#344955', .24), .035)
  add('MRT windscreen wiper', [[-.53, 1.62], [-.49, 1.61], [.02, 2.16], [-.03, 2.18]],
    panel('#171a1d', .68), .05)
  add('MRT destination display', [[-.42, 2.29], [.42, 2.29], [.42, 2.39], [-.42, 2.39]],
    new T.MeshBasicMaterial({ color: '#d9bc62', side: T.DoubleSide }), .04)
  const lights = new T.MeshBasicMaterial({ color: end < 0 ? '#fff8db' : '#ee4e51', side: T.DoubleSide })
  for (const side of [-1, 1]) {
    add('MRT angled lamp housing', [[.73 * side, 1.19], [.91 * side, 1.26], [1.04 * side, 1.56], [.85 * side, 1.48]],
      panel('#282d35', .38), .025)
    add('MRT angled lamp', [[.81 * side, 1.28], [.88 * side, 1.31], [.98 * side, 1.48], [.91 * side, 1.45]], lights, .045)
  }
  return root
}
