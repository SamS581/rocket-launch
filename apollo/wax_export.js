import * as T from 'three'
import {studioSet} from './studio_set.js'
import {writeFileSync} from 'node:fs'
globalThis.location={search:''}
globalThis.matchMedia=()=>({matches:true})
globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})}
const room=new T.Scene(),pieces=studioSet(room)
import light from './studio_light.js'
// Rasterize 10 cm slices of the shaded furniture and sitter for wax reflections.
// Zero denotes air. The other codes store a pedestal and linear luminance.
const layers=new Uint8Array(192*256*18),bake=atob(light)
let offset=0
for(const g of pieces.concat(room.children.filter(m=>m.isMesh&&!m.material.transparent).map(m=>m.geometry.clone().translate(...m.position.toArray())))){
 const {position:p,color:c}=g.attributes
 const a=new T.Vector3(),b=a.clone(),d=a.clone(),q=a.clone()
 for(let j=0;j<g.index.count;j+=3){
  const k=g.index.getX(j)
  a.fromBufferAttribute(p,k)
  b.fromBufferAttribute(p,g.index.getX(j+1)).sub(a)
  d.fromBufferAttribute(p,g.index.getX(j+2)).sub(a)
  const n=Math.ceil(65*Math.max(b.length(),d.length()))||1
  const gain=pieces.includes(g)?(bake.charCodeAt(offset+k)/255)**2.14:1
  const value=Math.min(255,66+Math.round(230*gain*c.getY(k)))
  for(let u=0;u<=n;u++)for(let v=0;v<=n-u;v++){
   q.copy(a).addScaledVector(b,u/n).addScaledVector(d,v/n)
   const i=Math.floor(96+q.x*39),l=Math.floor((q.z-7.8)*36),r=Math.floor((q.y-.55)*10)
   if(i>=0&&i<192&&l>=0&&l<256&&r>=0&&r<18){
    const idx=i+192*(l+256*r)
    layers[idx]=Math.max(value,layers[idx])
   }
  }
 }
 offset+=p.count
}
writeFileSync(process.argv[2],layers)
