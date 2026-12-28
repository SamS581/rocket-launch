import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {floor,wall} from './atelier_maps.js'

export const baked=!new URLSearchParams(location.search).has('plainPrep')
function finish(src){
 const map=new T.TextureLoader().load(src)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return new T.MeshBasicMaterial({map,toneMapped:false})
}
export function lining(room){
 const panels=[]
 function early(g,m){
  // Opaque linings hide the backing and distant courtyard before PBR shading.
  const mesh=new T.Mesh(g,m)
  mesh.renderOrder=-3
  room.add(mesh)
 }
 for(const side of [-1,1])for(let i=0;i<7;i++){
  const g=new RoundedBoxGeometry(.068,2.328,.972,2,.013)
  g.translate(2.329*side,1.913,8.39+i*.985)
  const {position:p,uv}=g.attributes
  const colors=new Float32Array(p.count*3)
  for(let j=0;j<p.count;j++){
   const y=p.getY(j),z=p.getZ(j)
   const reveal=Math.min(y-.749,3.077-y,z-7.9,14.79-z)
   const gain=(.56+.31*T.MathUtils.smoothstep(0,.24,reveal))*
    (.78+.22*T.MathUtils.smoothstep(.75,1.86,y))
   colors.fill(gain,j*3,j*3+3)
   uv.setXY(j,.5+(11.345-p.getZ(j))/6.895,.5+(p.getY(j)-1.913)/2.328)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  panels.push(g)
 }
 const enamel=finish(wall)
 enamel.vertexColors=true
 early(mergeGeometries(panels),enamel)
 const ground=new T.PlaneGeometry(4.9,7)
 ground.rotateX(-Math.PI/2)
 ground.translate(0,.557,11.3)
 const wax=finish(floor)
 wax.color.setHex(0x938b84)
 // Keep the overhead reflection dependent on the live camera.
 wax.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 q=vec2((vMapUv.x-.5)*4.9,11.3-(vMapUv.y-.5)*7.);
   vec2 hit=q+(q-cameraPosition.xz)*2.88/max(.3,cameraPosition.y-.557);
   float along=min(abs(hit.y-9.2),abs(hit.y-12.75));
   outgoingLight+=vec3(.086,.076,.062)*(1.-smoothstep(.21,1.34,abs(hit.x)))*(1.-smoothstep(.34,1.64,along));
   #include <opaque_fragment>
  `)
 }
 early(ground,wax)
}
