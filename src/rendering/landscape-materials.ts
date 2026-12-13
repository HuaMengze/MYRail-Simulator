import { leafCutout } from './canopy-leaves'
import * as T from 'three'
import { localAssetUrl } from '../local-assets'
import { tagWetSurface } from './atmosphere'

// Chunk geometry is already in world metres. Project the two surveys onto
// different axes so adjoining chunks share an uninterrupted patch of ground.
export class LandscapeMaterials {
  private maps = new Map<string,T.Texture>()

  texture(name: string) {
    if (typeof document==='undefined' || !document.createElementNS) return
    let texture = this.maps.get(name)
    if (!texture) {
      texture = new T.TextureLoader().load(localAssetUrl('materials/'+name+'.jpg').toString())
      texture.name = name
      texture.anisotropy = 4
      texture.wrapS = texture.wrapT = T.RepeatWrapping
      if (name.endsWith('Diffuse')) texture.colorSpace = T.SRGBColorSpace
      this.maps.set(name,texture)
    }
    return texture
  }

  leaves() {
    let map=this.maps.get('leaves')
    if (!map) {
      map=leafCutout()
      this.maps.set('leaves',map)
    }
    const foliage = new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:.36,roughness:.86})
    foliage.customProgramCacheKey = ()=>'translucent-foliage'
    foliage.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>',`
        #include <normal_fragment_begin>
        normal = normalize(normal*faceDirection + mat3(viewMatrix)*vec3(0.,.35,0.));
      `)
    }
    return foliage
  }

  bark(palm:boolean) {
    const map=this.texture(palm?'palm_bark/Diffuse':'bark_brown_01/Diffuse')
    const mat=new T.MeshStandardMaterial({map:map??null,vertexColors:true,roughness:1})
    if (!map) return mat
    const metres=palm?1.86:1
    mat.customProgramCacheKey=()=>palm?'palm-bark':'forest-bark'
    mat.onBeforeCompile=shader=>{
      shader.uniforms.barkSize={value:metres}
      shader.vertexShader='uniform float barkSize;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
        #include <uv_vertex>
        vMapUv *= vec2(max(1.,round(1.57*length(instanceMatrix[0].xyz)/barkSize)),length(instanceMatrix[1].xyz)/barkSize);
      `)
    }
    return mat
  }

  terrain() {
    const mat = tagWetSurface(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),.64,.24)
    const grass = this.texture('leafy_grass/Diffuse')
    if (!grass) return mat
    const dry = this.texture('grass_ground/Diffuse')
    const normal = this.texture('leafy_grass/nor_gl')
    const arm = this.texture('leafy_grass/arm')
    mat.customProgramCacheKey = () => 'ground-cover-v1'
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, {
        leafMap:{value:grass},soilMap:{value:dry},leafNormal:{value:normal},leafARM:{value:arm},
      })
      shader.vertexShader = 'varying vec2 vGround;\n'+shader.vertexShader
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vGround=position.xz;')
      shader.fragmentShader = `
        varying vec2 vGround;
        uniform sampler2D leafMap, soilMap, leafNormal, leafARM;
      `+shader.fragmentShader
        .replace('#include <color_fragment>',groundColor)
        .replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          roughnessFactor *= mix(1.,.54+.46*groundARM.g,cover);
        `)
        .replace('#include <normal_fragment_maps>',`
          #include <normal_fragment_maps>
          vec2 blades = texture2D(leafNormal,leafUV).xy*2.-1.;
          normal = normalize(normal+mat3(viewMatrix)*vec3(blades.x,0.,blades.y)*cover*.55);
        `)
    }
    return mat
  }
  dispose() {
    for (const texture of this.maps.values()) texture.dispose()
    this.maps.clear()
  }
}

const groundColor = `
  #include <color_fragment>
  vec2 leafUV = vGround*.5;
  vec2 soilUV = mat2(.8,.6,-.6,.8)*vGround/2.51;
  vec3 leaf = texture2D(leafMap,leafUV).rgb;
  vec3 soil = texture2D(soilMap,soilUV).rgb;
  vec3 groundARM = texture2D(leafARM,leafUV).rgb;
  // The vegetation palette is greener than either paved or flooded ground.
  float green = min(vColor.g-vColor.r,vColor.g-vColor.b);
  float cover = smoothstep(.003,.052,green)*step(.0001,leaf.g+soil.g);
  vec2 patchUV = vGround*.053;
  float wide = sin(patchUV.x+sin(patchUV.y*1.7))*cos(patchUV.y*.87)+
    .47*sin(patchUV.x*4.9+patchUV.y*2.8)+.31*sin(patchUV.y*8.-patchUV.x*4.);
  float mottling = texture2D(soilMap,soilUV*.067).g;
  float patchMix = smoothstep(-1.05,1.1,wide*.55+(soil.g-leaf.g)*2.+(mottling-.13)*4.);
  vec3 foliage = mix(leaf*vec3(.46,1.02,.48),soil*vec3(.85,1.38,.76),.19+.63*patchMix);
  foliage *= (.71+.23*patchMix+min(.37,mottling*1.12))*(.65+.35*groundARM.r);
  foliage *= clamp(.4+vColor.g*2.,.7,1.08);
  vec3 grit = mix(diffuseColor.rgb, diffuseColor.rgb*(.68+soil.r*1.48),.65);
  diffuseColor.rgb = mix(grit,diffuse*foliage,cover);
`
