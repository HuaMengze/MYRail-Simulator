import * as T from 'three'
import { batch, type Placement } from './scene-batch'

// A single tuft mesh for each streamed section. The blade bases extend into
// the sampled slope to keep the cluster rooted on cambers.
export function vergeGrass(group:T.Group, roots:Placement[]) {
  if (!roots.length) return
  const xyz:number[] = [], colors:number[] = []
  for (let i=0;i<22;i++) {
    const angle = i*2.39996, x = Math.cos(angle), z = Math.sin(angle)
    const radius = Math.sqrt(i/22)*.31
    const h = .11+.16*(.5+.5*Math.sin(i*19.34))-.05*radius
    const w = .006+.007*Math.abs(Math.cos(i*7))
    const point = (r:number,y:number,d:number,c:number) => {
      xyz.push(r*x+d*z,y,r*z-d*x)
      colors.push(.72*c,c,.33*c)
    }
    point(radius,-.058,-w,.2)
    point(radius,-.058,w,.2)
    point(radius+.045,h*.63,-w*.7,.66)
    point(radius+.045,h*.63,-w*.7,.66)
    point(radius,-.058,w,.2)
    point(radius+.045,h*.63,w*.7,.63)
    point(radius+.045,h*.63,-w*.7,.66)
    point(radius+.045,h*.63,w*.7,.63)
    point(radius+.094,h,0,.98)
  }
  const tuft = new T.BufferGeometry()
  tuft.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  tuft.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  tuft.computeVertexNormals()
  const mat = new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
  // Fade rooted patches before removing the entire cell from the render list.
  mat.customProgramCacheKey=()=> 'near-verge-v1'
  mat.onBeforeCompile = shader => {
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec3 root=(modelMatrix*instanceMatrix[3]).xyz;
      transformed.y *= 1.-smoothstep(44.,84.,distance(cameraPosition,root));
    `)
  }
  const cells=new Map<string,Placement[]>()
  for (const root of roots) {
    const key=Math.floor(root.p.x/48)+':'+Math.floor(root.p.z/48)
    const cell=cells.get(key)
    if(cell) cell.push(root)
    else cells.set(key,[root])
  }
  for (const cell of cells.values()) {
    const lod=new T.LOD()
    const bounds=new T.Box3()
    for (const root of cell) bounds.expandByPoint(root.p)
    bounds.getCenter(lod.position)
    for (const root of cell) root.p.sub(lod.position)
    const mesh = batch(lod,tuft,mat,cell)
    mesh.receiveShadow=true
    mesh.name='Verge grass'
    lod.addLevel(mesh,0)
    lod.addLevel(new T.Object3D(),85+lod.position.distanceTo(bounds.max))
    group.add(lod)
  }
}
