import * as T from 'three'
import type { ErlPlatformInfo } from '../routes/erl-wayfinding'

function printBoard(info: ErlPlatformInfo, overhead: boolean, transfer: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 224
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = info.name === 'Bandar Tasik Selatan' ? '#762343' : '#101923'
  ctx.fillRect(0, 0, 768, 224)
  ctx.fillStyle = info.platform === 'B' ? '#247c81' : '#ad3d72'
  ctx.fillRect(0, 0, 11, 224)
  if (transfer) {
    ctx.fillStyle = '#f1f4ec'
    ctx.fillRect(0,0,768,224)
    ctx.fillStyle = '#192944'
    ctx.font = 'bold 54px Arial'
    ctx.fillText('KELUAR / Exit',24,129,306)
    ctx.textAlign = 'center'
    for (const [i,service] of ['KTM','LRT','MRT','MR'].entries()) {
      const left = 353+i*101
      ctx.fillStyle = ['#285c99','#ba385d','#207b6d','#609337'][i]
      ctx.fillRect(left,57,88,105)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 31px Arial'
      ctx.fillText(service,left+44,121,82)
    }
  } else if (overhead) {
    ctx.fillStyle = '#fcfeff'
    ctx.font = 'bold 103px Arial'
    ctx.fillText(info.name, 32, 117, 704)
    ctx.font = 'bold 45px Arial'
    ctx.fillStyle = '#88dfec'
    ctx.fillText(info.service + (info.platform ? '   ·   ' + info.platform : ''), 35, 186, 695)
  } else {
    ctx.fillStyle = '#f6d9e7'
    ctx.font = 'bold 27px Arial'
    ctx.fillText(info.service, 27, 38, 711)
    if (info.platform) {
      ctx.textAlign = 'right'
      ctx.fillText('Platform ' + info.platform, 741, 38)
      ctx.textAlign = 'left'
    }
    ctx.fillStyle = '#f8fafe'
    ctx.font = 'bold 60px Arial'
    ctx.fillText(info.name, 27, 103, 714)
    ctx.fillStyle = '#314455'
    ctx.fillRect(27, 117, 714, 2)
    ctx.fillStyle = '#e8f0ff'
    ctx.font = 'bold 34px Arial'
    ctx.fillText(info.destination ? 'Ke / Towards  ' + info.destination : 'Ketibaan / Arrivals', 27, 163, 714)
    if (info.connection) {
      ctx.fillStyle = '#b8cede'
      ctx.font = 'bold 21px Arial'
      ctx.fillText('Sambungan / Connections  ·  ' + info.connection, 27, 200, 714)
    }
  }
  const texture = new T.CanvasTexture(canvas)
  texture.anisotropy = 4
  texture.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({ map: texture, toneMapped: false })
}

export function erlPlatformSign(info: ErlPlatformInfo, distanceToSurface: number, width = 4.05, hanging = false, transfer = false) {
  const group = new T.Group()
  group.name = 'ERL platform wayfinding'
  const height = transfer ? .67 : width * 224 / 768
  const backing = new T.MeshStandardMaterial({ color: '#29353d', roughness: .72 })
  const plate = new T.Mesh(new T.BoxGeometry(width, height, .055), backing)
  group.add(plate)
  const faceGeometry = new T.PlaneGeometry(width, height)
  const print = printBoard(info, hanging, transfer)
  for (const side of [-1, 1]) {
    const face = new T.Mesh(faceGeometry, print)
    face.name = info.name
    face.position.z = side * .045
    face.rotation.y = side < 0 ? Math.PI : 0
    group.add(face)
  }
  const legLength = distanceToSurface - height / 2
  const post = new T.BoxGeometry(.07, legLength, .075)
  for (const side of [-1, 1]) {
    const leg = new T.Mesh(post, backing)
    leg.name = 'ERL wayfinding support'
    leg.position.set(side * width * .36, (hanging ? 1 : -1) * (height + legLength) / 2, 0)
    group.add(leg)
    if (hanging) {
      const plate = new T.Mesh(new T.BoxGeometry(.34, .06, .16), backing)
      plate.name = 'ERL wayfinding ceiling plate'
      plate.position.set(leg.position.x, distanceToSurface - .01, 0)
      group.add(plate)
    }
  }
  return group
}
