import * as T from 'three'
import {fitting} from './fitting.js'
import light from './fitting_light.js'

export function sitter(room,x,z,contact){
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.84})
 // Dark gloves catch the fluorescent strip more sharply than the white cloth.
 // Use the existing vertex colors to keep this in two draws.
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 localSuit;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalSuit=position;')
  shader.fragmentShader='varying vec3 localSuit;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float dark=1.-smoothstep(.012,.12,diffuseColor.g);
   float cuff=step(.28,abs(localSuit.x))*step(.31,localSuit.z)*step(1.26,localSuit.y);
   roughnessFactor=mix(.84,.39,cuff*dark);
   vec3 grain=fract(floor(localSuit*745.)*vec3(.139,.177,.128));
   grain+=dot(grain,grain.yzx+11.38);
   float fibre=fract((grain.x+grain.z)*grain.y);
   diffuseColor.rgb*=.936+.128*fibre;
  `).replace('#include <opaque_fragment>',`
   vec3 v=normalize(vViewPosition);
   vec3 r=inverseTransformDirection(reflect(-v,normal),viewMatrix);
   float strip=smoothstep(.45,.95,r.y)*(1.-smoothstep(.18,.65,abs(r.z)));
   outgoingLight+=vec3(.105,.103,.099)*cuff*dark*strip;
   #include <opaque_fragment>
  `)
 }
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
  head.rotation.y=.21*(1-phase)
  head.rotation.x=.09*phase
 }
}
