import type { Color } from 'three'
import type { Point } from './road-surface'

export interface StructureBatch {
  quad(a: Point, b: Point, c: Point, d: Point, color: Color): void
}

// Local metres along and across a mapped footprint, independent of driving direction.
export function structureFrame(batch: StructureBatch, x: number, z: number, bx: number, bz: number) {
  const length = Math.hypot(bx-x,bz-z), dx = (bx-x)/length, dz = (bz-z)/length
  const point = (s: number, u: number, y: number): Point => [x+dx*s-dz*u, y, z+dz*s+dx*u]
  const box = (a: number,b: number,l: number,r: number,lo: number,hi: number,c: Color) => {
    const A = point(a,l,lo), B = point(b,l,lo), C = point(b,r,lo), D = point(a,r,lo)
    const E = point(a,l,hi), F = point(b,l,hi), G = point(b,r,hi), H = point(a,r,hi)
    batch.quad(A,B,C,D,c)
    batch.quad(E,F,G,H,c)
    batch.quad(A,B,F,E,c)
    batch.quad(D,C,G,H,c)
    batch.quad(A,D,H,E,c)
    batch.quad(B,C,G,F,c)
  }
  return { length, dx, dz, point, box }
}
