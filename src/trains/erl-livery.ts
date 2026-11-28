import * as T from 'three'
import { services } from '../routes/services'
import type { ServiceId } from '../routes/services'

export const erlLivery = {
  transit: '#087d4d',
  express: '#c53280',
} satisfies Record<ServiceId, string>

export function erlSideMarking(service: ServiceId) {
  const label = services[service].name
  const group = new T.Group()
  group.name = label + ' exterior lettering'
  const geometry = new T.PlaneGeometry(6.35, .30)
  const material = new T.MeshBasicMaterial({ transparent: true, alphaTest: .12, depthWrite: false })
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 64
    const context = canvas.getContext('2d')
    if (context) {
      context.fillStyle = '#ffffff'
      context.font = 'italic 700 49px system-ui, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      // Draw the wordmark wide enough to remain legible in a trackside view.
      const width = context.measureText(label).width
      context.translate(canvas.width / 2, canvas.height / 2)
      context.scale(Math.min(2.36, 850 / width), 1)
      context.fillText(label, 0, 0)
      const texture = new T.CanvasTexture(canvas)
      texture.colorSpace = T.SRGBColorSpace
      material.map = texture
    }
  }
  material.visible = material.map !== null
  for (const side of [-1, 1]) {
    const decal = new T.Mesh(geometry, material)
    decal.name = side < 0 ? 'left exterior marking' : 'right exterior marking'
    decal.position.set(side * 1.442, 1.34, 0)
    decal.rotation.y = side * Math.PI / 2
    group.add(decal)
  }
  return group
}
