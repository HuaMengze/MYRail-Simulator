import { BufferAttribute, type Texture, type MeshStandardMaterial, type BufferGeometry } from 'three'

interface Wall {
  first: number
  end: number
  x: number
  z: number
  ux: number
  uz: number
  base: number
  vy: number
  seed: number
}

// Store spans after clearance clipping. Reproject every intersection on the
// original wall, keeping the room grid continuous across triangles and cuts.
export class CityFacades {
  constructor(private plaster?: Texture) {}
  private walls: Wall[] = []

  record(first: number, end: number, x: number, z: number, dx: number, dz: number,
    base: number, top: number, id: number, residential: boolean) {
    const length = Math.hypot(dx, dz)
    if (first === end || length < 2.6 || top - base < 2.7) return
    const bays = Math.max(1, Math.round(length / (residential ? 3.55 : 2.55)))
    const floors = Math.max(1, Math.round((top - base) / (residential ? 3.2 : 3.8)))
    const seed = 1 + Math.abs(id % 977)
    this.walls.push({ first, end, x, z, ux: dx * bays / (length * length), uz: dz * bays / (length * length),
      base, vy: floors / (top - base), seed: residential ? seed : -seed })
  }

  apply(geometry: BufferGeometry, material: MeshStandardMaterial, night: { value: number }) {
    if (!this.walls.length) return
    const vertices = geometry.getAttribute('position')
    const facade = new Float32Array(vertices.count * 3)
    for (const w of this.walls) {
      for (let i = w.first; i < w.end; i++) {
        facade[i * 3] = (vertices.getX(i) - w.x) * w.ux + (vertices.getZ(i) - w.z) * w.uz
        facade[i * 3 + 1] = (vertices.getY(i) - w.base) * w.vy
        facade[i * 3 + 2] = w.seed
      }
    }
    geometry.setAttribute('cityRoom', new BufferAttribute(facade, 3))
    const plaster = this.plaster
    material.customProgramCacheKey = () => plaster ? 'city-plaster-v2' : 'city-rooms-v2'
    material.onBeforeCompile = shader => {
      shader.uniforms.cityNight = night
      if (plaster) {
        shader.uniforms.plasterMap = { value: plaster }
        shader.fragmentShader = '#define CITY_PLASTER\nuniform sampler2D plasterMap;\n' + shader.fragmentShader
      }
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec3 cityRoom;\nvarying vec3 vCityRoom;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCityRoom = cityRoom;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float cityNight;\nvarying vec3 vCityRoom;')
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + roomSurface)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .29, cityGlass);')
    }
  }
}

// No screen-space or time-based random input. Each room retains its blinds
// and colour on the return trip and after a chunk is unloaded and rebuilt.
const roomSurface = `
float cityGlass = 0.;
vec2 cityAA = max(fwidth(vCityRoom.xy) * .55, vec2(.003));
if (abs(vCityRoom.z) > .5 && vCityRoom.y >= 0.) {
  bool flatRoom = vCityRoom.z > 0.;
  vec2 cell = floor(vCityRoom.xy);
  vec2 local = fract(vCityRoom.xy);
  float key = abs(round(vCityRoom.z));
  vec3 hash = fract((cell.xyx + vec3(key, key * .3, key * .7)) * vec3(.1031, .1030, .0973));
  hash += dot(hash, hash.yzx + 33.33);
  vec3 noise = fract((hash.xxy + hash.yzz) * hash.zyx);
  float family = fract(key*.618034);
  bool entry = flatRoom && cell.y==0. && mod(cell.x,5.)==0.;
  vec2 extent = flatRoom ? vec2(.24+.102*family,.24+.043*family) : vec2(.445,.315+.075*family);
  if (entry) extent=vec2(.192,.372);
  vec2 delta = abs(local - vec2(.5,entry ? .382 : .547));
  vec2 rim = smoothstep(-cityAA, cityAA, extent - delta);
  vec2 pane = smoothstep(-cityAA, cityAA, extent - delta - .027);
  float resolve = 1. - smoothstep(.13,.48,max(cityAA.x,cityAA.y));
  float frame = rim.x * rim.y;
  float mullion = smoothstep(.012-cityAA.x,.012+cityAA.x,delta.x);
  float transom = smoothstep(.009-cityAA.y,.009+cityAA.y,abs(local.y-.675));
  float glass = pane.x * pane.y * mix(1.,mullion*transom,resolve);
  float floorBand = 1. - smoothstep(.032-cityAA.y,.032+cityAA.y,abs(local.y-.076));
  float sill = smoothstep(-cityAA.y,cityAA.y,.037-abs(local.y-.517+extent.y)) * rim.x;
  vec3 wall = diffuseColor.rgb * (1. - resolve * (.28*floorBand + .24*sill));
  #ifdef CITY_PLASTER
    vec2 wallUV = vCityRoom.xy * (flatRoom ? vec2(3.55,3.2) : vec2(2.55,3.8))/2.23;
    vec3 stucco = texture2D(plasterMap,wallUV).rgb;
    float weathering = texture2D(plasterMap,wallUV*.317+key*.04).r;
    wall *= .45+.85*stucco+.29*weathering;
  #endif
  float bay = step(.5,fract((cell.x+key)*.25));
  if (flatRoom) {
    vec3 accent = mix(vec3(.53,.72,.76),vec3(.83,.52,.34),family);
    wall *= mix(vec3(1.),accent,step(.78,fract(cell.x*.31+key*.1))*.72);
    wall *= .68+.32*smoothstep(.05,.21,vCityRoom.y);
    wall *= 1.-.27*smoothstep(.77,.95,local.y);
    wall *= 1.-.16*bay*(1.-smoothstep(.01,.07,min(local.x,1.-local.x)));
  }
  wall = mix(wall,mix(vec3(.034,.046,.05),vec3(.17,.18,.17),family),frame);
  float blind = smoothstep(.79 - noise.y*.38,.82 - noise.y*.38,local.y) * step(.54,noise.z);
  vec3 sky = mix(vec3(.029,.059,.077),vec3(.17,.28,.33),.26 + noise.x*.23 + local.y*.46);
  vec3 eyeRay = normalize(inverseTransformDirection(-vViewPosition,viewMatrix));
  float reflection = smoothstep(-.22,.22,eyeRay.y+.05*(noise.y-.5));
  vec3 horizon = mix(vec3(.028,.054,.049),vec3(.18,.315,.415),reflection);
  float curtain = step(.63,noise.z)*smoothstep(.07,.25,delta.x);
  float pleats = .7+.18*cos(local.x*81.+noise.z);
  sky = mix(sky*.51,horizon,.55);
  sky = mix(sky,vec3(.38,.34,.29)*pleats,curtain*.8);
  sky = mix(sky,vec3(.29,.31,.3),blind*.72);
  sky *= .63+.37*smoothstep(.0,.07,extent.y-delta.y);
  if(entry) sky *= vec3(.38,.34,.3);
  vec3 surface = mix(wall,sky,glass);
  float averageGlass = flatRoom ? .3 : .58;
  diffuseColor.rgb = mix(mix(diffuseColor.rgb,vec3(.09,.15,.19),averageGlass),surface,resolve);
  cityGlass = glass * resolve;
  float lights = smoothstep(.09 + noise.y*.49,.46 + noise.y*.49,cityNight);
  float occupied = step(noise.x, flatRoom ? .49 : .27)*(1.-curtain*.53);
  vec3 lamp = mix(vec3(1.,.53,.23),vec3(.73,.86,1.),noise.z * noise.z);
  totalEmissiveRadiance += lamp * lights * (1.-.63*blind) * (.32+.42*noise.y) * occupied * cityGlass;
}
`
