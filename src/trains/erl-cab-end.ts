import * as T from 'three'

// Heights before the shared car's Y scale. At the joint the cross section
// matches bodyShell exactly. Each horizontal strip wraps around both cheeks.
const rows = [
  [.86, 10.72], [.95, 10.89], [1.06, 10.97], [1.16, 11], [1.32, 11],
  [1.46, 10.98], [1.53, 10.95], [1.59, 10.92], [1.7, 10.86],
  [2.04, 10.66], [2.24, 10.54], [2.4, 10.43], [2.49, 10.35],
  [2.56, 10.25], [2.65, 10.08], [2.72, 9.8],
] as const
const seam = 9.6
function width(y: number) {
  return 1.4 - Math.max(0, 1.16 - y) * .42 - Math.max(0, y - 2.4) * 1.225
}
function depth(u: number, tip: number) {
  return seam + (tip - seam) * Math.sqrt(Math.max(0, 1 - u ** 4))
}

export function erlCabEnd(end: -1 | 1, service: string, paint: T.Color, stripe: T.Color) {
  const cab = new T.Group()
  cab.name = 'ERL streamlined cab'
  cab.rotation.y = end === -1 ? Math.PI : 0
  const mask = new T.Color('#101a24'), skirt = new T.Color('#3a4956')
  const windows = new T.Color('#36566b'), sky = new T.Color('#7295a1')
  const skin: number[] = [], colors: number[] = []
  const steps = 40
  for (let j = 0; j < rows.length - 1; j++) {
    const [y, tip] = rows[j], [nextY, nextTip] = rows[j + 1]
    for (let i = 0; i < steps; i++) {
      const x = (k: number) => Math.sin((k / steps - .5) * Math.PI)
      const a = x(i), b = x(i + 1)
      const side = Math.abs((a + b) / 2)
      const surround = j >= 6 && j <= 12 && side < .88
      const glass = j >= 7 && j <= 9 && side < .79
      const lower = j <= 2
      const band = j >= 3 && j <= 5
      const tint = surround ? mask : lower ? skirt : band ? stripe : paint
      for (const [u, v, z] of [[a,y,tip],[b,y,tip],[b,nextY,nextTip],[a,y,tip],[b,nextY,nextTip],[a,nextY,nextTip]]) {
        const cheek = Math.max(0, (Math.abs(u) - .79) / .21)
        // Taper to the same stripe height as the door leaves at the seam.
        const lift = v === 1.06 ? .1 * cheek : v === 1.16 ? .211 * cheek : v === 1.32 ? .09 * cheek
          : v === 1.46 ? -.025 * cheek : v === 1.53 ? -.073 * cheek
          : v >= 2.4 ? -.09 * Math.max(0, 1 - Math.abs(v - 2.56) / .16) * Math.min(1, (Math.abs(u) / .9) ** 6) * (1 - cheek)
          : 0
        skin.push(u * width(v + lift), v + lift, depth(u, z))
        const color = glass ? windows.clone().lerp(sky, (v - 1.59) * .7).multiplyScalar(1 - u * u * .42) : tint
        colors.push(color.r, color.g, color.b)
      }
    }
  }
  for (const [y, tip] of [rows[0], rows[rows.length - 1]]) {
    for (let i = 0; i < steps; i++) {
      const a = Math.sin((i / steps - .5) * Math.PI), b = Math.sin(((i + 1) / steps - .5) * Math.PI)
      for (const u of [a, b, null]) {
        skin.push((u ?? 0) * width(y), y, u === null ? seam : depth(u, tip))
        const c = y < 1 ? skirt : paint
        colors.push(c.r, c.g, c.b)
      }
    }
  }
  const shape = new T.BufferGeometry()
  shape.setAttribute('position', new T.Float32BufferAttribute(skin, 3))
  shape.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  shape.computeVertexNormals()
  const body = new T.Mesh(shape, new T.MeshStandardMaterial({
    vertexColors: true, side: T.DoubleSide, roughness: .42, metalness: .13,
  }))
  body.name = 'ERL wraparound nose'
  cab.add(body)
  const black = new T.MeshStandardMaterial({ color: '#141c25', roughness: .57 })
  const chrome = new T.MeshStandardMaterial({ color: '#aeb9c1', metalness: .4 })
  const light = new T.MeshBasicMaterial({ color: end < 0 ? '#ffead1' : '#f64245' })
  const box = new T.BoxGeometry()
  function block(x: number, y: number, z: number, w: number, h: number, d: number) {
    const item = new T.Mesh(box, black)
    item.position.set(x, y, z)
    item.scale.set(w, h, d)
    cab.add(item)
    return item
  }
  block(0, .91, 10.79, .61, .32, .32)
  block(0, .89, 10.99, .37, .19, .12)
  const arms: ((stroke: number) => void)[] = []
  for (const side of [-1, 1]) {
    const cluster = new T.Group()
    cluster.position.set(side * .85, 1.32, depth(.85 / 1.4, 11))
    cluster.rotation.y = side * .45
    cab.add(cluster)
    for (const [size, z, mat] of [[.142, 0, black], [.109, .035, chrome], [.086, .049, light]] as const) {
      const disc = new T.Mesh(new T.CylinderGeometry(size, size, .048, 20), mat)
      disc.rotation.x = Math.PI / 2
      disc.position.z = z
      if (mat === light) disc.name = end < 0 ? 'ERL headlight lens' : 'ERL tail light lens'
      cluster.add(disc)
    }
    const pivot = block(side * .58, 1.59, 10.92, .048, .07, .09)
    pivot.rotation.x = -.5
    const links = Array.from({ length: 5 }, () => block(0, 0, 0, .021, 1, .022))
    for (const link of links) link.name = 'ERL wiper blade segment'
    links[0].name = 'ERL windscreen wiper'
    // Follow the same swept windscreen as the shell. A straight blade rotating
    // in a flat plane would sink into the curved glass at its outer edge.
    const a = new T.Vector3(), b = new T.Vector3(), up = new T.Vector3(0, 1, 0)
    arms.push(stroke => {
      const angle = 1.08 - stroke * 1.89
      const dx = -side * Math.sin(angle), dy = Math.cos(angle) * .86
      a.set(side * .58, 1.59, 10.93)
      for (let i = 0; i < links.length; i++) {
        const r = (i + 1) * .12
        const x = side * .58 + dx * r, y = 1.59 + dy * r
        const tip = y < 1.7 ? 10.92 - (y - 1.59) * .06 / .11 : 10.86 - (y - 1.7) * .59
        b.set(x, y, depth(x / width(y), tip) + .032)
        const mesh = links[i]
        mesh.position.lerpVectors(a, b, .5)
        mesh.scale.y = a.distanceTo(b) + .003
        mesh.quaternion.setFromUnitVectors(up, a.subVectors(b, a).normalize())
        a.copy(b)
      }
    })
  }
  let message = ''
  let print: ((text: string) => void) | undefined
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 76
    const pen = canvas.getContext('2d')!
    const map = new T.CanvasTexture(canvas)
    print = text => {
      pen.fillStyle = '#101920'
      pen.fillRect(0, 0, 512, 76)
      pen.fillStyle = '#ffc269'
      pen.textAlign = 'center'
      pen.font = 'bold 58px Arial'
      pen.fillText(text, 256, 59, 482)
      map.needsUpdate = true
    }
    map.colorSpace = T.SRGBColorSpace
    const sign = new T.Mesh(new T.PlaneGeometry(1.26, .18), new T.MeshBasicMaterial({ map, toneMapped: false }))
    sign.position.set(0, 2.36, 10.48)
    sign.rotation.x = -.61
    sign.name = service + ' cab display'
    cab.add(sign)
  }
  let previous = -1
  function update(destination: string, sweep: number) {
    const text = destination || service
    if (text !== message) {
      print?.(text)
      message = text
      cab.userData.destination = text
    }
    const stroke = end < 0 ? T.MathUtils.clamp(sweep, 0, 1) : 0
    if (previous === stroke) return
    for (const arm of arms) arm(stroke)
    previous = stroke
  }
  update('', 0)
  return { cab, update }
}
