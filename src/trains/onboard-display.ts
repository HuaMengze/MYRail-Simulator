import * as T from 'three'
import type { PassengerDisplayState } from './model'

const headings: Record<PassengerDisplayState['status'], [string, string]> = {
  destination: ['DESTINASI', 'DESTINATION'],
  next: ['STESEN SETERUSNYA', 'NEXT STATION'],
  arrived: ['KINI DI', 'NOW AT'],
  terminus: ['STESEN AKHIR', 'TERMINUS'],
  interrupted: ['PERJALANAN TERGENDALA', 'SERVICE INTERRUPTED'],
}

export class OnboardDisplay {
  readonly root = new T.Group()
  private readonly material = new T.MeshBasicMaterial({ color: '#10151e', toneMapped: false })
  private context: CanvasRenderingContext2D | null
  private last?: PassengerDisplayState

  constructor(box: T.BoxGeometry, private readonly service: string, private readonly accent: string) {
    const canvas = typeof document === 'undefined' ? null : document.createElement('canvas')
    if (canvas) {
      canvas.width = 640
      canvas.height = 160
    }
    this.context = canvas?.getContext('2d') ?? null
    if (this.context && canvas) {
      this.material.color.set('#ffffff')
      const texture = new T.CanvasTexture(canvas)
      texture.colorSpace = T.SRGBColorSpace
      this.material.map = texture
    }
    this.root.name = 'onboard-displays'
    const housing = new T.MeshStandardMaterial({ color: '#27343a', roughness: .86 })
    const pane = new T.PlaneGeometry(1.30, .275)
    for (const z of [-4.53, 4.53]) {
      const frame = new T.Mesh(box, housing)
      frame.scale.set(1.37, .323, .05)
      frame.position.set(0, 2.39, z)
      this.root.add(frame)
      for (const side of [-1, 1]) {
        const screen = new T.Mesh(pane, this.material)
        screen.name = 'onboard-display-face'
        screen.position.set(0, 2.39, z + side * .027)
        screen.rotation.y = side < 0 ? Math.PI : 0
        this.root.add(screen)
      }
    }
  }

  update(display: PassengerDisplayState) {
    const ctx = this.context
    if (!ctx || (this.last?.status === display.status && this.last.station === display.station)) return
    const [ms, en] = headings[display.status]
    ctx.fillStyle = '#10151e'
    ctx.fillRect(0, 0, 640, 160)
    ctx.fillStyle = this.accent
    ctx.fillRect(0, 0, 640, 41)
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 23px sans-serif'
    ctx.fillText(ms + ' / ' + en, 20, 28, 600)
    ctx.fillStyle = '#ffefb2'
    ctx.font = '700 55px sans-serif'
    ctx.fillText(display.station || this.service, 20, 106, 600)
    if (display.station) {
      ctx.fillStyle = '#bacbd4'
      ctx.font = '600 21px sans-serif'
      ctx.fillText(this.service, 20, 140, 600)
    }
    this.material.map!.needsUpdate = true
    this.last = display
  }
}
