import { MathUtils, SpotLight } from 'three'
import type { Scene } from 'three'
import type { EnvironmentFrame } from '../environment/weather'
import type { corridorFrame } from './corridor-ground'

const gradeSample = 16
const lampHeight = 1.67
const lampAheadOfNose = .65
const aimDistance = 50

export class TrainHeadlight {
  readonly beam = new SpotLight('#fff4d7', 0, 110, .37, .64, 1.6)

  constructor(scene: Scene) {
    scene.add(this.beam, this.beam.target)
  }

  update(front: ReturnType<typeof corridorFrame>, rearHeight: number,
    weather: Pick<EnvironmentFrame, 'daylight' | 'fog'>, insideTunnel: boolean) {
    const { x, y, z, nx, nz } = front
    const grade = MathUtils.clamp((y - rearHeight) / gradeSample, -.09, .09)
    const { daylight, fog } = weather
    const forwardX = nz, forwardZ = -nx
    this.beam.intensity = insideTunnel ? 365 : 100 + 390 * (1 - daylight) + 170 * fog
    this.beam.position.set(x + forwardX * lampAheadOfNose, y + lampHeight, z + forwardZ * lampAheadOfNose)
    this.beam.target.position.set(
      this.beam.position.x + forwardX * aimDistance,
      this.beam.position.y + grade * aimDistance - 1.35,
      this.beam.position.z + forwardZ * aimDistance,
    )
  }

  static sampleBehind(front: number) { return front - gradeSample }
}
