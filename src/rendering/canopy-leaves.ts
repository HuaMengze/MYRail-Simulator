import * as T from 'three'

// Seeded sprays with tapered leaves and a central vein. Transparent edges let
// light through even in the shadow pass. The same cutout is shared by a view.
export function leafCutout() {
  const size=256, pixels=new Uint8Array(size*size*4)
  // Keep colour in transparent texels so filtered edges do not turn black.
  for (let i=0;i<pixels.length;i+=4) {
    pixels[i]=152
    pixels[i+1]=175
    pixels[i+2]=132
  }
  let seed=183
  const next=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for (let i=0;i<212;i++) {
    const angle=i*2.399963, radius=Math.sqrt(next())*106
    const x=128+Math.cos(angle)*radius, y=126+Math.sin(angle)*radius
    const heading=angle+(next()-.5)*1.65
    const c=Math.cos(heading), s=Math.sin(heading)
    const length=9+next()*14, width=length*(.28+.29*next())
    const brightness=145+next()*87+radius*.19
    for (let j=Math.floor(y-length);j<=y+length;j++) for(let k=Math.floor(x-length);k<=x+length;k++) {
      if (k<0 || j<0 || k>=size || j>=size) continue
      const dx=k-x, dy=j-y
      const u=(dx*c+dy*s)/length, v=(dy*c-dx*s)/width
      if (u*u+Math.abs(v)>1) continue
      const shade=Math.min(255,brightness*(.91+v*.18+u*.08+(Math.abs(v)<.065 ? .17 : 0)))
      const p=(j*size+k)*4
      pixels[p]=shade*.95; pixels[p+1]=shade; pixels[p+2]=shade*.89; pixels[p+3]=255
    }
  }
  const map=new T.DataTexture(pixels,size,size)
  map.name='Broadleaf sprays'
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

// Tangent branches embedded in a sphere, with normals following the crown
// rather than the individual planes. Keep every tip inside the clearance radius.
export function leafyCrown() {
  const xyz:number[]=[], uv:number[]=[], normals:number[]=[], tones:number[]=[], indices:number[]=[]
  for (let i=0;i<55;i++) {
    const y=1-(2*i+1)/55, r=Math.sqrt(1-y*y), angle=i*2.399963
    const axis=new T.Vector3(r*Math.cos(angle),y,r*Math.sin(angle))
    const tangent=new T.Vector3(-Math.sin(angle),0,Math.cos(angle)).applyAxisAngle(axis,i*.77)
    const bitangent=new T.Vector3().crossVectors(axis,tangent)
    const depth=.54+.235*Math.abs(Math.sin(i*57.23))
    const scale=.325+.115*Math.sin(i*13.19)
    const tint=(1.33+.46*y)*(.88+.16*Math.sin(i*32.73))
    const offset=xyz.length/3
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      const p=axis.clone().multiplyScalar(depth).addScaledVector(tangent,a*scale)
        .addScaledVector(bitangent,b*scale).clampLength(0,1)
      xyz.push(p.x,p.y,p.z)
      uv.push((1+a)*.5,(1+b)*.5)
      const normal=p.normalize()
      normals.push(normal.x,normal.y,normal.z)
      const value=tint*(.94+.18*b)
      tones.push(value*(1+.13*y),value,value*.83)
    }
    indices.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(tones,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  return geo
}
