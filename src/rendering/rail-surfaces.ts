import { localAssetUrl } from '../local-assets'
import * as T from 'three'

// Tileable albedo for metre-scale surfaces. Build once per kind on the CPU,
// upload one copy per view and share it across the loaded route chunks.
type Finish = 'ballast' | 'tile' | 'panel' | 'sleepers' | 'grip' | 'tactile'
const tiles = new Map<Finish, Uint8Array>()
const size = 256

function pixels(kind: Finish) {
  const known = tiles.get(kind)
  if (known) return known
  const data = new Uint8Array(size * size * 4)
  let seed = 71
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296)
  const gravel = new Float32Array(size * size)
  if (kind === 'ballast') {
    // Overlapping angular granite chips with a darker lower facet.
    gravel.fill(76)
    for (let i = 0; i < 6900; i++) {
      const x = random() * size, y = random() * size
      const r = 1.2 + random() * 4.9, c = 88 + random() * 136
      const tilt = random() - .5, slope = random() + .6
      for (let v = -6; v <= 6; v++) for (let u = -6; u <= 6; u++) {
        const face = Math.abs(u + v * tilt) * slope + Math.abs(v)
        if (face > r) continue
        const index = ((Math.floor(y) + v) & 255) * size + ((Math.floor(x) + u) & 255)
        gravel[index] = face > r - .8 ? c * .55 : c * (v > u * tilt ? .85 : 1.12)
      }
    }
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x
    const grain = random() - .5
    let value = 255
    if (kind === 'ballast') value = gravel[i] + grain * 24
    if (kind === 'grip') value = 230 + grain * 46
    if (kind === 'sleepers') {
      const joint = Math.abs(Math.abs(x - 128) - 89)
      value = (joint < 8 ? 106 : joint < 14 ? 161 : 222) + grain * 38
    }
    if (kind === 'tile') {
      const panel = ((x >> 5) + (y >> 5)) % 4
      value = x % 32 < 1 || y % 32 < 1 ? 146 : 248 - 6 * panel + grain * 14
    }
    if (kind === 'panel') {
      const reveal = x % 64 === 0 || y % 32 === 0
      const edge = Math.min(y, 255 - y)
      value = (reveal ? 156 : 232 + grain * 12) * (.6 + .4 * Math.min(1, edge / 40))
      if (y === 24 || y === 223) value = 115
    }
    if (kind === 'tactile') {
      const v = y % 4
      value = Math.abs(x % 64 - 32) < 20 && v > 0 ? (v === 1 ? 255 : 173) : 226
    }
    const shade = Math.max(0, Math.min(255, Math.round(value)))
    data.set([shade, shade, shade, 255], i * 4)
  }
  tiles.set(kind, data)
  return data
}

export class RailSurfaces {
  private readonly textures = new Map<Finish, T.DataTexture>()
  get(kind: Finish) {
    let texture = this.textures.get(kind)
    if (!texture) {
      texture = new T.DataTexture(pixels(kind), size, size)
      texture.name = 'Rail surface · ' + kind
      texture.wrapS = texture.wrapT = T.RepeatWrapping
      texture.magFilter = T.LinearFilter
      texture.minFilter = T.LinearMipmapLinearFilter
      texture.generateMipmaps = true
      texture.anisotropy = 4
      texture.colorSpace = T.SRGBColorSpace
      texture.needsUpdate = true
      this.textures.set(kind, texture)
    }
    return texture
  }

  readonly night = { value: 0 }
  private concreteMaps = new Map<string,T.Texture>()

  // Two metres per repeat, ARM packed into one linear texture. Chunk-owned
  // materials retain the generated tile fallback until all three images decode.
  concrete(material: T.MeshStandardMaterial, width: number, length: number) {
    if (typeof document === 'undefined' || !document.createElementNS) return
    const key = width + '/' + length
    const load = (name: string) => {
      const id = key + '/' + name
      let texture = this.concreteMaps.get(id)
      if (!texture) {
        texture = new T.TextureLoader().load(localAssetUrl('materials/concrete_floor_02/'+name+'.jpg').toString())
        texture.name = id
        texture.wrapS = texture.wrapT = T.RepeatWrapping
        texture.repeat.set(width/2,length/2)
        texture.anisotropy = 4
        if (name==='Diffuse') texture.colorSpace = T.SRGBColorSpace
        this.concreteMaps.set(id,texture)
      }
      return texture
    }
    const diffuse = load('Diffuse'), normal = load('nor_gl'), arm = load('arm')
    const attach = () => {
      if (!diffuse.image || !normal.image || !arm.image) return
      material.map = diffuse
      material.normalMap = normal
      material.normalScale.set(.29,.29)
      material.roughnessMap = material.aoMap = arm
      material.aoMapIntensity = .82
      material.customProgramCacheKey = () => 'station-paving-v1'
      material.onBeforeCompile = shader => {
        shader.uniforms.platformSpan = {value:width}
        shader.uniforms.nightFactor = this.night
        shader.fragmentShader = 'uniform float platformSpan,nightFactor;\n' + shader.fragmentShader
          .replace('#include <map_fragment>', `
            #include <map_fragment>
            // 11 x 8 panels on each 6.94 x 5 m bay. Filter fine joints in the distance.
            vec2 panelCoord = vMapUv * vec2(11./3.47, 8./2.5);
            vec2 edge = abs(fract(panelCoord+.5)-.5);
            vec2 px = max(fwidth(panelCoord),vec2(.001));
            vec2 grout = 1.-smoothstep(vec2(.002),vec2(.006)+px*.65,edge);
            float seam = max(grout.x*min(1.,.011/px.x),grout.y*min(1.,.011/px.y));
            float tint = fract(sin(dot(floor(panelCoord),vec2(51.4,7.2)))*821.);
            diffuseColor.rgb = (diffuseColor.rgb*.49+vec3(.235,.248,.246))*(.94+.08*tint-.44*seam);
            float lateral = vMapUv.x*2.;
            float canopyAO = smoothstep(0.,1.15,min(lateral,platformSpan-lateral));
            float lightSpill = exp(-.44*pow(abs(lateral-platformSpan*.444),2.))+.91*exp(-.66*pow(abs(lateral-platformSpan+.53),2.));
            if (inverseTransformDirection(vNormal,viewMatrix).y>.5) {
              diffuseColor.rgb *= .78+.22*canopyAO;
              totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.86,.65)*lightSpill*(.046+.48*nightFactor);
            }
          `)
      }
      material.needsUpdate = true
      material.onBeforeRender = () => {}
    }
    material.onBeforeRender = attach
    attach()
  }

  dispose() {
    for (const texture of this.concreteMaps.values()) texture.dispose()
    this.concreteMaps.clear()
    for (const texture of this.textures.values()) texture.dispose()
    this.textures.clear()
  }
}
