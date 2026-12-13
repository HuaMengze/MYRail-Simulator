export const cameraModes = ['cab','chase','passenger'] as const
export type CameraMode = typeof cameraModes[number]

export class LookControls {
  yaw = 0
  pitch = 0
  dirty = false

  reset() {
    this.yaw = this.pitch = 0
    this.dirty = true
  }

  drag(mode: CameraMode, dx: number, dy: number, viewport: number) {
    const scale = Math.PI / Math.max(220,Math.min(920,viewport*.88))
    const yaw = this.yaw-dx*scale
    this.yaw = mode==='cab' ? Math.max(-Math.PI/2,Math.min(Math.PI/2,yaw)) : Math.atan2(Math.sin(yaw),Math.cos(yaw))
    const pitch = this.pitch-dy*scale
    this.pitch = mode==='cab' ? Math.max(-.62,Math.min(.39,pitch)) : Math.max(-1.14,Math.min(1.08,pitch))
    this.dirty = true
  }
}
