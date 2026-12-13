import assert from 'node:assert/strict'
import { Mesh, MeshBasicMaterial, Raycaster, Vector3 } from 'three'

const radToDeg = 180 / Math.PI
function turn(a, b) {
  return radToDeg * Math.atan2(a.nx * b.nz - a.nz * b.nx, a.nx * b.nx + a.nz * b.nz)
}

export function checkAlignment(routes, { sampleTrackPoint }, { continuousRail, continuousBallast }, layout) {
  for (const route of routes) {
    const label = route.service + ' ' + route.direction
    const frame = route.trackFrame
    for (const stop of route.stations) {
      const p = route.point(stop.position), anchor = sampleTrackPoint(route.mapTrace, stop.position)
      assert(Math.hypot(p.x - anchor.x, p.z - anchor.z) < 1e-7, label + ' moved ' + stop.name)
    }
    for (const [s] of route.mapTrace) {
      const a = frame(s - .01), b = frame(s), c = frame(s + .01)
      assert(Math.abs(turn(a, c)) < .01, label + ' heading break at ' + s)
      assert(Math.abs(turn(a, b) - turn(b, c)) < .00001, label + ' curvature break at ' + s)
      const dx = c.x - a.x, dz = c.z - a.z
      assert(Math.abs(dx * b.nx + dz * b.nz) < 1e-7, label + ' heading must be tangent to rail')
    }
    let peak = 0, peakAt = 0, last = frame(-1), rate = 0
    for (let s = 0; s <= route.length; s++) {
      const current = frame(s)
      const yaw = turn(last, current)
      if (Math.abs(yaw) > peak) { peak = Math.abs(yaw); peakAt = s }
      assert(Math.abs(yaw - rate) < .02, label + ' sudden steering at ' + s)
      const ds = Math.hypot(current.x - last.x, current.z - last.z)
      assert(ds > .965 && ds < 1.01, label + ' chainage jump at ' + s)
      rate = yaw
      last = current
    }
    assert(peak < (route.electrification === 'third-rail' ? .45 : .30), label + ' abrupt corner')
    console.log(label + ' maximum one-metre yaw change ' + peak.toFixed(3) + ' deg at ' + peakAt + ' m')

    // Cross a streaming boundary as well as the worst local curve. Verify all
    // four running surfaces with downward rays, independent of vertex order.
    const seam = Math.round(peakAt / 546) * 546
    const at = s => ({ ...frame(s), y: route.elevation(s) })
    const exposure = s => .5 + .35 * Math.sin(s / 20)
    if (route.electrification!=='third-rail') {
      const a = continuousBallast(route,at,seam-300,seam,exposure)
      const b = continuousBallast(route,at,seam,seam+300,exposure)
      for(const field of ['position','color','uv','normal','trackRainExposure']) {
        const first = a.getAttribute(field).array, second = b.getAttribute(field).array
        assert.deepEqual(first.slice(-first.length/201),second.slice(0,second.length/201),label+' ballast seam '+field)
      }
      for(const bed of [a,b]) {
        const pos = bed.getAttribute('position')
        for(let i=0;i<pos.count;i+=9) {
          assert(pos.getY(i+4)-pos.getY(i)>.45 && pos.getY(i+4)-pos.getY(i+8)>.45)
        }
        bed.dispose()
      }
    }
    const steel = new MeshBasicMaterial()
    for (const siding of [undefined, () => -6.7]) {
      const span = (a, b) => new Mesh(continuousRail(route, at, a, b, exposure, siding), steel)
      const meshes = [span(seam - 300, seam), span(seam, seam + 300)]
      for (const key of ['position', 'normal', 'trackRainExposure']) {
        const [a, b] = meshes.map(mesh => mesh.geometry.getAttribute(key).array)
        const width = a.length / 201
        assert.deepEqual(a.slice(-width), b.slice(0, width), label + ' open seam in ' + key)
      }
      for (const s of [seam - .07, seam + .07, peakAt - .75, peakAt + .46]) {
        const p = at(s)
        const tracks = siding ? [[siding(), 0]] : [[0, 0], [layout.opposingTrackOffset(route, s), layout.opposingTrackHeight(route, s)]]
        for (const [center, lift] of tracks) for (const side of [-1, 1]) {
          const x = center + side * .755
          const origin = new Vector3(p.x + x * p.nx, p.y + lift + .5, p.z + x * p.nz)
          const hit = new Raycaster(origin, new Vector3(0, -1, 0), 0, .5).intersectObjects(meshes)[0]
          assert(hit && Math.abs(hit.distance - .38) < .006, label + ' crown missing at ' + s)
        }
      }
      for (const mesh of meshes) mesh.geometry.dispose()
    }
    steel.dispose()
  }
}
