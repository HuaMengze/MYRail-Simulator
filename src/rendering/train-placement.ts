import { Matrix4, Vector3 } from 'three'
import type { TrainModel } from '../trains/model'

export class TrainPlacement {
  private front = new Vector3()
  private rear = new Vector3()
  private up = new Vector3(0, 1, 0)
  private basis = new Matrix4()

  place(model: TrainModel, frontPosition: number, direction: 1 | -1, sample: (position: number) => Vector3) {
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
