import * as T from 'three'
import type { EnvironmentFrame, WeatherShelter } from '../environment/weather'
import { RainMotion } from './rain-motion'

export { dryWiperAngle } from './rain-motion'

const nightSky = new T.Color('#10182f')
const daySky = new T.Color('#478bb8')
const stormSky = new T.Color('#536273')
const blueHorizon = new T.Color('#c5d8cc')
const nightHorizon = new T.Color('#1b2841')
const twilightHorizon = new T.Color('#e9a474')
const stormHorizon = new T.Color('#8f9fa9')
const mist = new T.Color('#cad7d6')
const warmSun = new T.Color('#ffc583')
const whiteSun = new T.Color('#fff0ce')

function skyDome() {
  const material = new T.ShaderMaterial({
    depthWrite: false, side: T.BackSide, toneMapped: false,
    uniforms: {
      horizon: { value: new T.Color() }, zenith: { value: new T.Color() }, sunVector: { value: new T.Vector3() },
      day: { value: 1 }, clouds: { value: 0 }, clock: { value: 0 }, fogAmount: { value: 0 },
      lightning: { value: 0 }, flashDirection: { value: new T.Vector2(0, 1) },
    },
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform vec3 horizon, zenith, sunVector;
      uniform float day, clouds, clock, fogAmount;
      uniform float lightning;
      uniform vec2 flashDirection;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
      }
      void main() {
        vec3 d = normalize(direction);
        float y = max(d.y, 0.);
        vec3 color = mix(horizon, zenith, smoothstep(0., .65, y) * (1. - .65 * fogAmount));
        float facingSun = max(0., dot(d, sunVector));
        float sun = (.25*pow(facingSun, 9.) + .8*pow(facingSun, 460.)) * day * (1.-clouds*.92);
        color += vec3(1., .64, .28)*sun;
        vec2 p = d.xz / (y + .28) * 3.1 + vec2(.0015, -.0009) * clock;
        float textureCloud = noise(p)*.56 + noise(p*2.1)*.27 + noise(p*4.4)*.12 + noise(p*8.)*.05;
        float cover = smoothstep(mix(.62,.29,clouds), mix(.78,.61,clouds), textureCloud) * smoothstep(.01,.18,y);
        vec3 cloudColor = mix(vec3(.047,.061,.09), mix(vec3(.91,.94,.90),vec3(.22,.26,.31),clouds), day);
        color = mix(color, cloudColor, cover*.91);
        vec2 starCell = d.xz / (.3 + y) * 280.;
        float star = step(.993, hash(floor(starCell))) * (1. - smoothstep(.06,.22,length(fract(starCell)-.5)));
        color += star * (1.-day) * (1.-cover) * (1.-fogAmount) * smoothstep(.04,.25,y) * .6;
        float cloudGlow = max(0., dot(d.xz, flashDirection));
        color += vec3(.46,.55,.71) * lightning * (.12 + .78*pow(cloudGlow, 4.)) * (1.-smoothstep(.35,.85,y));
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }`,
  })
  const dome = new T.Mesh(new T.SphereGeometry(1380, 36, 22), material)
  dome.renderOrder = -1
  return dome
}

function rainVolume() {
  const drops = 680
  const data = new Float32Array(drops * 2 * 4)
  let seed = 9763
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let i = 0; i < drops; i++) {
    const x = random(), y = random(), z = random()
    data.set([x, y, z, 0, x, y, z, 1], i * 8)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(drops * 6), 3))
  geometry.setAttribute('drop', new T.BufferAttribute(data, 4))
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { clock: { value: 0 }, rain: { value: 0 }, day: { value: 1 },
      drift: { value: new T.Vector2() }, relativeWind: { value: new T.Vector2() } },
    vertexShader: `
      attribute vec4 drop;
      uniform float clock, rain;
      uniform vec2 drift, relativeWind;
      varying float alpha;
      void main() {
        vec3 p;
        p.x = (fract(drop.x + drift.x)-.5)*17.;
        p.y = (fract(drop.y - clock*(.77 + drop.x*.48))-.5)*13.;
        p.z = -fract(drop.z - drift.y)*28. - 2.34;
        float tail = drop.w * (.16 + .19*drop.y);
        p += vec3(-tail*relativeWind.x, tail, -tail*relativeWind.y);
        alpha = rain * smoothstep(0., .10, rain*.8+.16-drop.x) * (1.-smoothstep(14.,30.,-p.z)) * (.26 + drop.y*.43);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `
      varying float alpha;
      uniform float day;
      void main() { gl_FragColor = vec4(vec3(.53,.65,.78)*(.52+.48*day), alpha); }
    `,
  })
  const mesh = new T.LineSegments(geometry, material)
  mesh.frustumCulled = false
  return mesh
}

function cabDrops() {
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { clock: { value: 0 }, rain: { value: 0 }, blade: { value: 0 }, wiping: { value: 0 }, day: { value: 1 } },
    vertexShader: `
      varying vec2 glassUV;
      void main() { glassUV = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `
      varying vec2 glassUV;
      uniform float clock, rain, blade, wiping, day;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(103.15,297.71))) * 27143.337); }
      void main() {
        vec2 grid = glassUV * vec2(83., 34.);
        float rate = .21 + hash(vec2(floor(grid.x),13.))*1.2;
        grid.y += clock*rate;
        vec2 cell = floor(grid);
        float h = hash(cell);
        vec2 p = fract(grid) - vec2(.29 + h*.37,.2 + hash(cell+7.)*.58);
        float drop = 1.-smoothstep(.07,.19,length(p*vec2(1.,.78)));
        float rim = 1.-smoothstep(.04,.115,length((p-vec2(-.042,.048))*vec2(1.,.9)));
        float smudge = (1.-smoothstep(.029,.076,abs(p.x))) * smoothstep(0.,.14,p.y) * (1.-smoothstep(.16,.48,p.y));
        vec2 fromPivot = (glassUV-.5)*vec2(3.29,1.27) + vec2(-.31,.70);
        float angle = atan(-fromPivot.x,fromPivot.y);
        float inArc = smoothstep(.12,.25,length(fromPivot)) * (1.-smoothstep(.94,1.07,length(fromPivot)));
        float clearArc = inArc * (1.-smoothstep(.11,.75,abs(angle-blade))) * wiping;
        float edge = mix(.477,.454,glassUV.y);
        float pane = (1.-smoothstep(edge-.022,edge,abs(glassUV.x-.5))) * smoothstep(.036,.060,glassUV.y) * (1.-smoothstep(.905,.938,glassUV.y));
        float alpha = (.19*drop + .37*rim + .10*smudge) * rain * step(h,.66) * (1.-clearArc*.95) * pane;
        vec3 color = mix(vec3(.08,.12,.17), vec3(.76,.86,.91)*(.64+.36*day), rim);
        gl_FragColor = vec4(color,alpha);
      }`,
  })
  const glass = new T.Mesh(new T.PlaneGeometry(3.29, 1.27), material)
  glass.position.set(0, .18, -1.967)
  glass.renderOrder = 5
  return glass
}

export class Atmosphere {
  readonly sky = skyDome()
  private fog = new T.FogExp2('#adbfbd', .00105)
  private fill = new T.HemisphereLight('#bed7f6', '#586047', 1.9)
  private sun = new T.DirectionalLight('#fff0ce', 2.1)
  private rain = rainVolume()
  private glass = cabDrops()
  private cabLight = new T.PointLight('#fff2dc', 0, 3.1, 1.35)
  private scratchColor = new T.Color()
  private rainMotion = new RainMotion()
  private localWind = new T.Vector3()
  private inverseView = new T.Quaternion()
  private fogScale = 1
  private reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')

  constructor(scene: T.Scene, private rig: T.Group, cab: T.Group) {
    scene.fog = this.fog
    scene.add(this.sky, this.fill, this.sun)
    rig.add(this.rain)
    this.cabLight.position.set(-.18, .21, -.99)
    cab.add(this.glass, this.cabLight)
  }

  setRenderRange(range: number, rainDensity: number) {
    this.sky.scale.setScalar(Math.min(1, (range - 60) / 1380))
    this.fogScale = Math.max(1, 1550 / range)
    const capacity = this.rain.geometry.getAttribute('position').count / 2
    this.rain.geometry.setDrawRange(0, Math.round(capacity * rainDensity) * 2)
  }

  get glassAnimationActive() { return this.rainMotion.active }

  resetRainMotion() { this.rainMotion.reset() }

  update(environment: EnvironmentFrame, speed: number, shelter: WeatherShelter, inCab: boolean,
    direction?: { x: number; z: number }, cabShelter = shelter, stationLight = 0) {
    const { daylight, twilight, clouds, rain, fog, seconds, wipers } = environment
    const covered = shelter === 'tunnel'
    const geographicSun = this.sun.position.set(environment.sunX, environment.sunY, environment.sunZ)
    this.sky.material.uniforms.sunVector.value.copy(geographicSun)
    geographicSun.multiplyScalar(110)
    const sky = this.sky.material.uniforms
    sky.zenith.value.copy(nightSky).lerp(daySky, daylight).lerp(stormSky, daylight*clouds*.73)
    sky.horizon.value.copy(nightHorizon).lerp(blueHorizon, daylight).lerp(twilightHorizon, twilight*(1-clouds*.68))
      .lerp(stormHorizon, daylight*clouds*.65).lerp(mist, fog*(.26+.48*daylight))
    sky.clouds.value = clouds
    sky.day.value = daylight
    sky.clock.value = seconds
    sky.fogAmount.value = fog
    const flash = covered || this.reducedMotion?.matches ? 0 : environment.lightning
    sky.lightning.value = flash
    sky.flashDirection.value.set(Math.cos(environment.lightningBearing), Math.sin(environment.lightningBearing))
    this.fog.color.copy(sky.horizon.value)
    this.fog.density = covered ? .0017 : .00118 * this.fogScale + fog*.0062
    // Artificial spill at a platform falls away smoothly towards the portals.
    this.fill.color.set(covered ? '#e6efff' : '#c9e1ff')
    this.fill.groundColor.set(covered ? '#817e79' : '#767266')
    this.fill.intensity = covered ? .43 + daylight*.14 + 1.96 * stationLight
      : .18 + daylight*(1.9 - clouds*.5) + .37 * flash + stationLight * (1 - daylight) * .76
    this.sun.intensity = covered ? .04 : daylight*Math.max(0, environment.sunY) * (2.48 - clouds*2.25)
    this.sun.color.copy(this.scratchColor.copy(whiteSun).lerp(warmSun, twilight))
    this.cabLight.intensity = inCab ? 1.65 + (covered ? .65 : (1-daylight)*.4) : 0

    const outsideRain = shelter === 'open' ? rain : 0
    const wind = this.localWind.set(
      environment.windX - (direction?.x ?? 0) * speed,
      0,
      environment.windZ - (direction?.z ?? 0) * speed,
    ).applyQuaternion(this.inverseView.copy(this.rig.quaternion).invert())
    if (!direction) wind.z += speed
    const motion = this.rainMotion.update(seconds, cabShelter === 'open' ? rain : 0, wind.x, wind.z, wipers)
    const rainUniforms = this.rain.material.uniforms
    this.rain.visible = outsideRain > .025
    rainUniforms.clock.value = seconds
    rainUniforms.rain.value = outsideRain
    rainUniforms.day.value = daylight
    rainUniforms.drift.value.set(motion.lateral, motion.forward)
    rainUniforms.relativeWind.value.set(T.MathUtils.clamp(wind.x / 7.5, -3, 3), T.MathUtils.clamp(wind.z / 7.5, -3, 3))

    this.glass.visible = inCab && motion.water > .025
    const glass = this.glass.material.uniforms
    glass.clock.value = seconds
    glass.rain.value = motion.water
    glass.blade.value = motion.blade
    glass.wiping.value = Number(motion.wiping)
    glass.day.value = daylight
    return motion.blade
  }
}

export function tagWetSurface<TMaterial extends T.MeshStandardMaterial>(material: TMaterial, minimumRoughness: number, darkening: number) {
  material.userData.wetSurface = { minimumRoughness, dryRoughness: material.roughness, color: material.color.clone(), darkening }
  return material
}

export function tagTrackWetSurface(material: T.MeshStandardMaterial, minimumRoughness: number, darkening: number) {
  const wetness = { value: 0 }
  material.userData.wetSurface = { wetness }
  material.customProgramCacheKey = () => 'track-wetness'
  material.onBeforeCompile = shader => {
    shader.uniforms.trackWetness = wetness
    shader.uniforms.trackWetRoughness = { value: minimumRoughness }
    shader.uniforms.trackWetDarkening = { value: darkening }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float trackRainExposure;\nvarying float vTrackRainExposure;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTrackRainExposure = trackRainExposure;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying float vTrackRainExposure;
        uniform float trackWetness;
        uniform float trackWetRoughness;
        uniform float trackWetDarkening;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float localWetness = trackWetness * vTrackRainExposure;
        diffuseColor.rgb *= 1.0 - trackWetDarkening * localWetness;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, trackWetRoughness, localWetness);`)
  }
  return material
}

export function setWetSurface(material: T.MeshStandardMaterial, wetness: number) {
  const wet = material.userData.wetSurface
  if (!wet) return
  if (wet.wetness) {
    wet.wetness.value = wetness
    return
  }
  material.roughness = T.MathUtils.lerp(wet.dryRoughness, wet.minimumRoughness, wetness)
  material.color.copy(wet.color).multiplyScalar(1 - wet.darkening * wetness)
}
