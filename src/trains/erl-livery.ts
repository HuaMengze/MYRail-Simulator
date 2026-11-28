import * as T from 'three'
import { services } from '../routes/services'
import type { ServiceId } from '../routes/services'

export const erlLivery = {
  transit: '#ad3d72',
  express: '#cc4f99',
} satisfies Record<ServiceId, string>

export function erlSideMarking(service: ServiceId) {
  const label = services[service].name
  const group = new T.Group()
  group.name = label + ' exterior lettering'
  const geometry = new T.PlaneGeometry(3.75, .237)
  const material = new T.MeshBasicMaterial({ transparent: true, alphaTest: .12, depthWrite: false })
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 80
    const context = canvas.getContext('2d')
    if (context) {
      context.fillStyle = erlLivery[service]
      context.beginPath()
      context.roundRect(0, 1, canvas.width, 78, 21)
      context.fill()
      context.fillStyle = '#fffaf8'
      context.font = '800 53px Arial, sans-serif'
      context.textBaseline = 'middle'
      context.translate(86, canvas.height / 2 + 1)
      const text = service === 'express' ? 'KLIA ekspres' : 'KLIA transit'
      context.scale(846 / context.measureText(text).width, 1)
      context.fillText(text, 0, 0)
      const texture = new T.CanvasTexture(canvas)
      texture.colorSpace = T.SRGBColorSpace
      material.map = texture
    }
  }
  material.visible = material.map !== null
  for (const side of [-1, 1]) {
    const decal = new T.Mesh(geometry, material)
    decal.name = side < 0 ? 'left exterior marking' : 'right exterior marking'
    decal.position.set(side * 1.414, 2.262, 0)
    decal.rotation.y = side * Math.PI / 2
    group.add(decal)
  }
  return group
}

export function cabLiveryAccents(service: ServiceId, end: -1 | 1) {
  const group = new T.Group()
  group.name = 'ERL cab-side accents'
  const pink = new T.MeshStandardMaterial({ color: erlLivery[service], side: T.DoubleSide })
  for (const side of [-1, 1]) {
    const addPanel = (polygon: number[][], material: T.Material) => {
      const shape = new T.Shape(polygon.map(([z, y]) => new T.Vector2(z, y)))
      const mesh = new T.Mesh(new T.ShapeGeometry(shape), material)
      mesh.rotation.y = -end * Math.PI / 2
      mesh.position.x = side * 1.420
      group.add(mesh)
    }
    addPanel([[7.62, 2.17], [8.41, 2.17], [9.05, 2.397], [8.22, 2.397]], pink)
    addPanel([[7.66, 1.405], [8.69, 1.405], [9.28, 1.165], [8.12, 1.165]], pink)
    if (service === 'express') {
      const colors = ['#419bc6', '#84b9d0', '#e1a82c', '#c2668c']
      for (const [index, color] of colors.entries()) {
        const pattern = new T.MeshStandardMaterial({ color, side: T.DoubleSide })
        const z = 8.9 + (index % 2) * .23, y = 2.08 + index * .07
        const cells: number[][] = []
        for (let spoke = 0; spoke < 16; spoke++) {
          const angle = spoke * Math.PI / 8
          const radius = spoke % 2 === 0 ? 1 : .33
          cells.push([z + Math.cos(angle) * radius * .18, y + Math.sin(angle) * radius * .066])
        }
        addPanel(cells, pattern)
      }
    }
  }
  return group
}
