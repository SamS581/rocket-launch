import * as T from 'three'
import {fitting} from './fitting.js'
import light from './fitting_light.js'

export function sitter(room,x,z,contact){
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.84})
 const visibility=atob(light)
 let k=0
 const [,head]=fitting((u,y,v,w,d)=>contact(x+u,y,z+v,w,d)).map(g=>{
  const tone=g.attributes.color
  for(let i=0;i<tone.count;i++){
   const value=visibility.charCodeAt(k++)/255
   const fill=g.attributes.normal.getY(i)*.07+1.33
   tone.setXYZ(i,tone.getX(i)*fill*value,tone.getY(i)*fill*value,tone.getZ(i)*fill*(.05+.95*value))
  }
  const mesh=new T.Mesh(g,material)
  mesh.position.set(x,0,z)
  mesh.receiveShadow=true
  mesh.castShadow=true
  room.add(mesh)
  return mesh
 })
 if(k!==visibility.length)throw Error('Rebuild the sitter lighting with bake_fitting.sh')
 // Small glance as the visitor passes. No continuous redraw at rest.
 head.geometry.translate(0,-1.88,.1)
 head.position.set(x,1.88,z-.1)
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 room.userData.sitter=eye=>{
  const phase=still.matches?0:T.MathUtils.smoothstep(eye,10.1,13.1)
  head.rotation.y=.24*(1-phase)
  head.rotation.x=.09*phase
 }
}
