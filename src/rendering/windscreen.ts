import * as T from 'three'
import { dryWiperAngle, strokeRange, type RainMotion } from './rain-motion'

const samples = 256
const bladeStart = .295, bladeEnd = 1.135
const pivotX = .31, pivotY = -.52
const width = 3.29, height = 1.27, centerY = .18
const crossings = Array.from({ length: samples }, (_, i) =>
  Math.acos(1 - 2 * i / (samples - 1)) / (2 * Math.PI))

type Sweep = ReturnType<RainMotion['update']>['sweep']

// Compute the last blade crossing of each angular sample, even if several
// strokes fell between frames at 8x. Red is water coverage, green is the
// short-lived film behind the rubber lip. Only incoming rain refills a wipe.
export class WipeHistory {
  private coverage = new Float64Array(samples).fill(1)
  private film = new Float64Array(samples)
  readonly pixels = new Uint8Array(samples * 4)

  update({ reset, startPhase, rate, wipingFor, delta, rain }: Sweep) {
    if (!delta && !reset) return false
    const end = startPhase + rate * wipingFor
    for (let i = 0; i < samples; i++) {
      const phase = crossings[i]
      const last = Math.max(Math.floor(end - phase) + phase, Math.floor(end + phase) - phase)
      const hit = wipingFor > 0 && last >= startPhase
      const elapsed = hit ? Math.max(0, delta - (last - startPhase) / rate) : delta
      const wet = hit ? 0 : reset ? 1 : this.coverage[i]
      const trace = hit ? 1 : reset ? 0 : this.film[i]
      this.coverage[i] = 1 - (1 - wet) * Math.exp(-elapsed * rain * 1.65)
      this.film[i] = trace * Math.exp(-elapsed * 5)
      this.pixels[4 * i] = Math.round(255 * this.coverage[i])
      this.pixels[4 * i + 1] = Math.round(255 * this.film[i])
      this.pixels[4 * i + 3] = 255
    }
    return true
  }
}

export function buildWiper(group: T.Group) {
  group.position.set(pivotX, pivotY, -1.94)
  group.rotation.z = dryWiperAngle
  const rubber = new T.MeshBasicMaterial({ color: '#111619' })
  const steel = new T.MeshStandardMaterial({ color: '#35424a', roughness: .43, metalness: .47 })
  const link = (x: number, a: number, b: number, z: number, w: number, d: number, material: T.Material) => {
    const part = new T.Mesh(new T.BoxGeometry(w, b - a, d), material)
    part.position.set(x, (a + b) / 2, z)
    group.add(part)
    return part
  }
  const middle = (bladeStart + bladeEnd) / 2
  link(0, bladeStart, bladeEnd, -.022, .023, .01, rubber).name = 'Cab wiper lip'
  link(0, bladeStart + .02, bladeEnd - .02, -.014, .014, .009, steel)
  link(-.023, .015, middle, .009, .015, .016, steel)
  link(-.006, .06, middle, .009, .009, .012, rubber)
  link(-.012, middle - .032, middle + .032, 0, .052, .032, rubber)
  for (const side of [-1, 1]) {
    const y = middle + side * .15
    link(0, y - .145, y + .145, -.005, .009, .012, steel).rotation.x = -.052 * side
    const joint = new T.Mesh(new T.CylinderGeometry(.012,.012,.011,12), steel)
    joint.rotation.x = Math.PI / 2
    joint.position.set(-.012, middle + side * .016, .018)
    group.add(joint)
  }
}

export function cabDrops() {
  const history = new WipeHistory()
  const mask = new T.DataTexture(history.pixels, samples, 1, T.RGBAFormat)
  mask.minFilter = mask.magFilter = T.LinearFilter
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: {
      clock: { value: 0 }, rain: { value: 0 }, day: { value: 1 }, wiped: { value: mask },
      paneSize: { value: new T.Vector2(width, height) },
      pivot: { value: new T.Vector2(pivotX, pivotY - centerY) },
      arc: { value: new T.Vector4(dryWiperAngle, strokeRange, bladeStart, bladeEnd) },
    },
    vertexShader: `
      varying vec2 glassUV;
      void main() { glassUV = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: rainShader,
  })
  material.addEventListener('dispose', () => mask.dispose())
  const glass = new T.Mesh(new T.PlaneGeometry(width,height), material)
  glass.position.set(0, centerY, -1.967)
  glass.renderOrder = 5
  let dry = true
  return Object.assign(glass, {
    advance(sweep: Sweep) {
      if (!sweep.rain && material.uniforms.rain.value <= .025) { dry = true; return }
      if (history.update(dry ? { ...sweep, reset: true } : sweep)) mask.needsUpdate = true
      dry = false
    },
  })
}

const rainShader = `
varying vec2 glassUV;
uniform float clock, rain, day;
uniform sampler2D wiped;
uniform vec2 paneSize, pivot;
uniform vec4 arc;

vec3 random3(vec2 cell) {
  vec3 p = fract(cell.xyx * vec3(.1031,.11369,.13787));
  p += dot(p,p.yzx+19.19);
  return fract((p.xxy+p.yzz)*p.zyx);
}

// Independent jittered layers in metres. Larger beads slide in staggered
// streams, leaving thin wet trails that gather small droplets on their way.
vec3 beads(vec2 pos, float moving, float density) {
  float lane = random3(vec2(floor(pos.x),31.)).x;
  float t = clock * (.31 + 1.32*lane);
  pos.y += moving * (t + .095*sin(t*5. + lane*8.));
  vec3 n = random3(floor(pos));
  vec2 p = fract(pos) - (.19 + .62*n.xy);
  p.x += moving * .038*sin(pos.y*9. + lane*40.);
  float life = fract(clock*(.13 + .31*n.x) + n.z*7.);
  float growth = mix(.53,1.,smoothstep(0.,.82,life))*(1.-smoothstep(.94,1.,life));
  float size = (.046 + .103*n.z*n.z)*mix(max(.12,growth),1.,moving);
  vec2 q = p / size;
  q.y *= 1. - moving*(.13+n.y*.13);
  q.x *= 1. + clamp(q.y,-1.,1.)*.16*moving;
  float radius = length(q);
  float aa = clamp(fwidth(radius)*.48,.085,.65);
  float lens = 1. - smoothstep(1.-aa,1.+aa,radius);
  float glint = 1. - smoothstep(.1,.44+aa,length(q-vec2(-.28,.43)));
  float rim = smoothstep(.48,1.,radius)*smoothstep(.05,.8,-q.y);
  float trail = moving*(1.-smoothstep(.08,.29,abs(q.x))) * smoothstep(.2,1.,q.y)
    * (1.-smoothstep(.08,.31,p.y)) * smoothstep(.0,.07,1.-fract(pos.y));
  return vec3(lens, (glint+.59*rim)*lens,trail)*step(n.y,density);
}

void main() {
  vec2 pos = (glassUV-.5)*paneSize;
  vec2 arm = pos-pivot;
  float dist = length(arm);
  float phase = (atan(-arm.x,arm.y)-arc.x)/arc.y;
  vec2 history = texture2D(wiped,vec2(clamp(phase,0.,1.),.5)).rg;
  float span = smoothstep(-.008,.004,phase)*(1.-smoothstep(.996,1.008,phase));
  float area = span*smoothstep(arc.z-.007,arc.z+.006,dist)*(1.-smoothstep(arc.w-.006,arc.w+.007,dist));
  float wet = mix(1.,history.r,area);
  float trace = history.g*area;
  float density = .36 + rain*.58;
  vec3 flow = beads(pos*vec2(15.,10.)+10.,1.,density*.81);
  vec3 fine = beads(pos*45.+23.,0.,density);
  vec3 mist = beads((pos*mat2(.8,.6,-.6,.8))*79.+73.,0.,density*.7);
  // Let individual beads re-form at different times, avoiding a uniform
  // ghost of the previous layer immediately behind the blade.
  float refill = smoothstep(.0,.93,wet);
  vec3 drops = flow * refill + (.76*fine + .46*mist)*(1.-flow.z);
  float edge = mix(.477,.454,glassUV.y);
  float pane = (1.-smoothstep(edge-.022,edge,abs(glassUV.x-.5))) * smoothstep(.036,.060,glassUV.y) * (1.-smoothstep(.905,.938,glassUV.y));
  float streak = trace*(.025+.025*sin(dist*326.)) + span*(1.-history.r)*.12*(1.-smoothstep(.001,.005,abs(dist-arc.w)));
  float shine = drops.y*wet;
  float alpha = ((.28*drops.x+.095*drops.z)*wet + shine*.56 + streak) * rain * pane;
  vec3 tint = mix(vec3(.12,.17,.21),vec3(.9,.95,1.),clamp(shine*1.8+streak*6.,0.,1.));
  gl_FragColor = vec4(tint*(.53+.47*day),min(.8,alpha));
}`
