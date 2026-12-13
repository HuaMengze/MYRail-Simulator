import * as T from 'three'
import type { LandscapeMaterials } from './landscape-materials'

// Preserve the shared infrastructure batch. Only upward roadway triangles get aggregate.
export function roadFinish(geometry:T.BufferGeometry, material:T.MeshStandardMaterial, ranges:number[], maps:LandscapeMaterials) {
  if (!ranges.length) return
  const asphalt=maps.texture('asphalt_04/Diffuse')
  if (!asphalt) return
  const normal=geometry.getAttribute('normal')
  const mask=new Uint8Array(normal.count)
  for(let k=0;k<ranges.length;k+=2)for(let i=ranges[k];i<ranges[k+1];i++)
    if(Math.abs(normal.getY(i))>.76)mask[i]=1
  geometry.setAttribute('asphaltMask',new T.BufferAttribute(mask,1))
  const relief=maps.texture('asphalt_04/nor_gl'), arm=maps.texture('asphalt_04/arm')
  material.customProgramCacheKey=()=>'mapped-asphalt'
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{roadMap:{value:asphalt},roadRelief:{value:relief},roadARM:{value:arm}})
    shader.vertexShader='attribute float asphaltMask; varying vec3 vPaving;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvPaving=vec3(position.xz/4.04,asphaltMask);')
    shader.fragmentShader='varying vec3 vPaving; uniform sampler2D roadMap,roadRelief,roadARM;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 roadSample=texture2D(roadMap,vPaving.xy).rgb;
        vec3 roadData=texture2D(roadARM,vPaving.xy).rgb;
        float paved=vPaving.z*step(.001,roadSample.r);
        float speckle=texture2D(roadMap,mat2(.6,.8,-.8,.6)*vPaving.xy*.138).g;
        vec3 finish=roadSample*(.69+.31*roadData.r)*(.86+speckle);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*finish*(.30+vColor.g*1.4),.85*paved);`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor*=mix(1.,.65+.4*roadData.g,paved);')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        vec3 grains=texture2D(roadRelief,vPaving.xy).xyz;
        normal=normalize(normal+mat3(viewMatrix)*vec3(grains.x-.5,0.,grains.y-.5)*(.54*paved*step(.2,grains.z)));`)
  }
}
