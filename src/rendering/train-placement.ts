import { Line3, Matrix4, Vector3 } from 'three'
import type { TrainModel } from '../trains/model'
import { consistLength, visualBogieWheelbase } from '../trains/consist'
import type { ConsistLayout } from '../trains/consist'
import type { RailRoute } from '../routes/model'
import type { PassingTrainSound } from '../audio/passing-trains'

export type MovingConsist = { id: string; speed: number; model: TrainModel }

const segment = new Line3()
const nearest = new Vector3()
const sample = new Vector3()

export function passingTrainSound({ id, speed, model }: MovingConsist, ear: Vector3, right: Vector3): PassingTrainSound | undefined {
  const { cars } = model
  if (speed < .3 || cars.length === 0) return
  nearest.copy(cars[0].position)
  let distanceSquared = nearest.distanceToSquared(ear)
  for (let i = 1; i < cars.length; i++) {
    segment.set(cars[i - 1].position, cars[i].position).closestPointToPoint(ear, true, sample)
    const candidate = sample.distanceToSquared(ear)
    if (candidate >= distanceSquared) continue
    distanceSquared = candidate
    nearest.copy(sample)
  }
  if (distanceSquared >= 140 ** 2) return
  const distance = Math.sqrt(distanceSquared)
  const pan = nearest.sub(ear).dot(right) / Math.max(distance * .75, 1)
  return { id, speed, distance, pan: Math.max(-1, Math.min(1, pan)) }
}

export function trainFrontOffset(route: Pick<RailRoute, 'positionReference'>, layout: ConsistLayout) {
  return route.positionReference === 'center' ? consistLength(layout) / 2 : 0
}

export class TrainPlacement {
  private front = new Vector3()
  private rear = new Vector3()
  private up = new Vector3(0, 1, 0)
  private basis = new Matrix4()

  place(model: TrainModel, frontPosition: number, direction: 1 | -1, sample: (position: number) => Vector3, railheadOffset = -.01) {
    const { carLength, carPitch, bogieSpacing = carLength * .7 } = model.layout
    const halfBogieSpacing = bogieSpacing / 2
    for (const [index, car] of model.cars.entries()) {
      const center = frontPosition - direction * (carLength / 2 + index * carPitch)
      const nose = sample(center + direction * halfBogieSpacing)
      const tail = sample(center - direction * halfBogieSpacing)
      car.position.copy(nose).add(tail).multiplyScalar(.5)
      // The model points along local -Z. Keep its pitch in the same basis as its yaw.
      car.quaternion.setFromRotationMatrix(this.basis.lookAt(tail, nose, this.up))
      car.updateMatrix()
      const bogies = model.bogies?.[index]
      if (!bogies) continue
      const halfWheelbase = visualBogieWheelbase / 2
      for (const [i, bogie] of bogies.entries()) {
        const pivot = center + direction * (i === 0 ? halfBogieSpacing : -halfBogieSpacing)
        const frontAxle = sample(pivot + direction * halfWheelbase)
        const rearAxle = sample(pivot - direction * halfWheelbase)
        bogie.position.copy(frontAxle).lerp(rearAxle, .5)
        bogie.position.y += railheadOffset
        bogie.quaternion.setFromRotationMatrix(this.basis.lookAt(rearAxle, frontAxle, this.up))
      }
    }
    for (const [index, connection] of (model.connections ?? []).entries()) {
      this.front.set(0, 1.49, carLength / 2).applyMatrix4(model.cars[index].matrix)
      this.rear.set(0, 1.49, -carLength / 2).applyMatrix4(model.cars[index + 1].matrix)
      connection.position.copy(this.front).lerp(this.rear, .5)
      connection.quaternion.setFromRotationMatrix(this.basis.lookAt(this.rear, this.front, this.up))
      connection.scale.z = this.front.distanceTo(this.rear) + .09
    }
  }
}
