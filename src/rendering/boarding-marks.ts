import { Color, MeshStandardMaterial, type BufferGeometry, type Group, type Vector3 } from 'three'
import { boardingEdge, boardingHeight } from '../routes/platform-layout'
import type { Station } from '../routes/model'
import type { TrainModel } from '../trains/model'
import { batch, segment, type Placement } from './scene-batch'

// The same door offsets used to place leaves on the car also locate the
// waiting lines. Paint stays behind the tactile strip, on the boarding side.
export function boardingMarks(group: Group, box: BufferGeometry, station: Station, train: TrainModel,
  front: number, track: (s: number, x: number, y: number) => Vector3) {
  if (!train.doorCenters?.length) return
  const { carLength, carPitch, carCount } = train.layout
  const side = station.platformLayout?.kind === 'island' ? 1 : -1
  const marks: Placement[] = []
  const ink = new Color('#235260'), light = new Color('#faf6dd')
  const floor = (s: number, u: number, layer = 0) =>
    track(s,side*(boardingEdge+u),boardingHeight+.026+layer)
  for (let i=0; i<carCount; i++) {
    const mid = front - carLength/2 - i*carPitch
    for (const offset of train.doorCenters) {
      const s = mid-offset
      for (const d of [-1,1]) {
        const x = s+d*.93
        marks.push({...segment(floor(x,.82),floor(x,1.66),.085,.014),color:ink})
        marks.push({...segment(floor(x,.82),floor(x+d*.56,.82),.085,.014),color:ink})
      }
      marks.push({...segment(floor(s-.33,1.1),floor(s+.33,1.1),.5,.014),color:ink})
      for (const d of [-1,1]) {
        marks.push({...segment(floor(s+d*.21,1,.012),floor(s,1.22,.012),.075,.012),color:light})
      }
    }
  }
  batch(group,box,new MeshStandardMaterial({roughness:.69}),marks).name = 'Boarding queue markings'
}
