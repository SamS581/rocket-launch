import {portrait} from './portrait.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {recliner} from './recliner.js'

// Anonymous museum figures. NASA S69-39956 establishes clothing at the
// van door. The seated composition and gestures are original staging.
export function companions(room,contact){
 const looks=[]
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 room.userData.glance=t=>{
  for(const {head,side} of looks){
   const beat=side>0?t:.96-t
   const turn=still.matches?0:T.MathUtils.smoothstep(beat,.15,.32)*(1-T.MathUtils.smoothstep(beat,.63,.81))
   head.rotation.y=side*(.09+.42*turn)
   head.rotation.x=.045+turn*.064
  }
 }
 const fabric=new T.MeshStandardMaterial({vertexColors:true,roughness:.79})
 const glass=new T.MeshPhongMaterial({color:0x8da6b9,specular:0xf9efdc,
  shininess:74,transparent:true,opacity:.115,depthWrite:false})
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(vViewPosition);
   float rim=pow(1.-abs(dot(eye,normal)),2.);
   vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
   float strip=(1.-smoothstep(.02,.12,abs(ray.x)))*smoothstep(.34,.68,ray.y);
   float band=(1.-smoothstep(.055,.26,abs(ray.y)))*smoothstep(.5,.94,abs(ray.x));
   outgoingLight+=vec3(1.,.92,.74)*strip+.23*band;
   diffuseColor.a+=.49*rim+.15*strip+.08*band;
   #include <opaque_fragment>
  `)
 }
 for(const side of [-1,1]){
  const z=side>0?-3.52:-2.79
  const parts=[],profile=[],model=new T.Group()
  model.position.set(side*.745,0,z)
  model.rotation.y=side>0?-1.08:1.33
  room.add(model)
  function solid(g,color,x,y,z,rx=0,ry=0){
   if(color===0x524b46)return // replace the blank display head
   g.rotateX(rx).rotateY(ry).translate(x,y,z)
   g.computeBoundingBox()
   const above=g.boundingBox.min.y>1.85
   const p=g.attributes.position,c=new T.Color(color)
   const tones=[],shade=g.attributes.color
   for(let i=0;i<p.count;i++){
    let u=p.getX(i),h=p.getY(i),v=p.getZ(i)
    // Sit upright against the bench, draw the forearms over the lap
    // and tuck the feet back from the walking lane.
    const lap=T.MathUtils.smoothstep(v,.11,.42)*T.MathUtils.smoothstep(h,1.29,1.43)
    const low=1-T.MathUtils.smoothstep(h,.74,1.28)
    u*=.92-lap*(side>0?.49:.4)
    v=v*.89-.16*low+.19*(h-1.15)
    h=h*.957+.139-lap*(.085+.011*side)
    p.setXYZ(i,u,h,v)
    const gain=(.68+.29*T.MathUtils.smoothstep(h,1.24,1.75))
    tones.push(c.r*gain*(shade?.getX(i)??1),c.g*gain*(shade?.getY(i)??1),c.b*gain*(shade?.getZ(i)??1))
   }
   g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
   g.computeVertexNormals()
   if(above)profile.push(g.translate(0,-2.04,-.066))
   else parts.push(g)
  }
  function box(c,x,y,z,w,h,d,r,ry){solid(new T.BoxGeometry(w,h,d),c,x,y,z,0,ry)}
  recliner({solid,box,contact:()=>{},compact:true},0,0)
  // Fictional faces, sculpted without portrait textures. The cap shades
  // the temples and a low brow shades the eyes behind the clear bubble.
  function detail(color,u,h,v,w,r,d,tilt=0){
   solid(new T.SphereGeometry(1,12,8).scale(w,r,d).rotateZ(tilt),color,u,h,v)
  }
  solid(portrait(side),0xffffff,0,1.992,-.104)
  for(const s of [-1,1])detail(0x211e20,s*.125,2.006,-.13,.021,.073,.081)
  const body=new T.Mesh(mergeGeometries(parts),fabric)
  body.castShadow=body.receiveShadow=true
  model.add(body)
  const head=new T.Mesh(mergeGeometries(profile),fabric)
  head.position.set(0,2.04,.066)
  head.castShadow=head.receiveShadow=true
  model.add(head)
  looks.push({head,side})
  const dome=new T.Mesh(new T.SphereGeometry(1,36,24),glass)
  dome.scale.set(.169,.19,.189)
  dome.position.set(0,2.041,.072)
  model.add(dome)
  const ring=new T.Mesh(new T.TorusGeometry(.149,.012,8,44),new T.MeshStandardMaterial({color:0x888179,metalness:.48}))
  ring.position.set(0,1.907,.051);ring.rotation.x=Math.PI/2
  model.add(ring)
  contact(.744*side,1.214,z,.88,1.38)
  contact(.29*side,.656,z+.26,.85,1.03)
 }
 room.userData.glance(0)
}
