import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import {offsets,tone} from './occlusion.js'
export const dressed=!new URLSearchParams(location.search).has('oldFinish')
const visibility=atob(tone)

// Subdivide only the broad, flat decorative wrap. The same position field
// on adjacent triangles keeps the gathered vertical edges together.
// Loose decorative fabric between the eight painted corners. Derive both
// the folded sheet and its rolled hems from the same continuous field.
function cloth(x,y,z){
 const a=Math.atan2(z,x),t=T.MathUtils.clamp((y-1.06665)/1.35676,0,1)
 const bay=.5+.5*Math.cos(8*a)
 const pull=Math.sin(Math.PI*t)
 const sag=bay*(.073+.032*Math.sin(5*a+2*t))
 const q=t+.12*bay+.036*Math.sin(17*a+3*t)
 const tuck=Math.exp(-((Math.sin(8*a+3*t)*3)**2))
 const waves=.019*Math.sin(40*a+3*Math.sin(7*a)+7*t)+.011*Math.sin(83*a+13*t)
 const fold=.012*Math.sin(23*q+6*a)+.009*Math.sin(45*q+13*a)
 const r=1-.012+pull*(-.015+.019*bay-.019*tuck+.63*(waves+fold))+.009*Math.sin(48*a+6*t)
 // Ease the highest crests under the original painted rectangles.
 const inset=.998-.004*Math.log1p(Math.exp((.998-r)/.004))
 return [x*inset,y-sag*(1-t)**2+.014*Math.sin(24*a+2*t)*(1-t),z*inset]
}
function piping(parent,crease,photo){
 const parts=[]
 for(const [y,r] of [[1.067,.021],[1.11,.009],[2.407,.018]]){
  const pts=[]
  for(let i=0;i<160;i++){
   const a=i*Math.PI/80
   const d=1.51/Math.cos(a-Math.round(a*4/Math.PI)*Math.PI/4)
   pts.push(new T.Vector3(...cloth(d*Math.cos(a),y,d*Math.sin(a))))
  }
  const path=new T.CatmullRomCurve3(pts,true)
  parts.push(new T.TubeGeometry(path,160,r,6,true))
 }
 const m=new T.MeshStandardMaterial({color:0xb9afa4})
 finish(m,crease,photo,false,true)
 const hems=new T.Mesh(mergeGeometries(parts),m)
 hems.castShadow=hems.receiveShadow=true
 parent.add(hems)
}
function pleats(source){
 const pos=[],colors=[],ids=[],n=19
 const p=source.attributes.position,c=source.attributes.color
 for(let i=0;i<source.index.count;i+=3){
  const [a,b,d]=source.index.array.subarray(i,i+3)
  for(let j=0;j<=n;j++)for(let k=0;k<=n-j;k++){
   const v=j/n,w=k/n,u=1-v-w
   const mix=(attr,l)=>attr.getComponent(a,l)*u+attr.getComponent(b,l)*v+attr.getComponent(d,l)*w
   const x=mix(p,0),y=mix(p,1),z=mix(p,2)
   const h=pos.length/3
   pos.push(...cloth(x,y,z))
   for(let l=0;l<3;l++)colors.push(mix(c,l))
   if(k<n-j){
    const next=h+n-j+1
    ids.push(h,next,h+1)
    if(k<n-j-1)ids.push(h+1,next,next+1)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(ids);g.computeVertexNormals()
 return g
}
export function finishDisplay(gltf,object,crease,photo){
 const parser=gltf.parser,ref=parser.associations.get(object)
 const prim=parser.json.meshes[ref.meshes].primitives[ref.primitives??0]
 const key=prim.attributes.POSITION
 const g=object.geometry,m=object.material
 const values=new Float32Array(g.attributes.position.count*3)
 for(let i=0;i<values.length/3;i++){
  const a=.43+.57*visibility.charCodeAt(offsets[key]+i)/255
  values.set([a,a,a+.09*(1-a)],3*i)
 }
 g.setAttribute('color',new T.BufferAttribute(values,3))
 if(key===490){
  object.geometry=pleats(g)
  piping(object,crease,photo)
 }
 // Separate the fabric finish from the shared black paint elsewhere.
 if([154,160,166,172,178,235,241,253,199,205].includes(key)){
  const wrap=object.material=m.clone()
  wrap.vertexColors=true
  wrap.color.setHex(0xafa79c)
  finish(wrap,crease,photo,false,true)
  return
 }
 m.vertexColors=true
 if(!m.map)finish(m,crease,photo)
}
export function finish(m,crease,photo,small=false,silver=false){
 const gold=small||m.color.r>m.color.b*2
 if(!gold&&!silver){m.roughness=.67;m.metalness=.19;return}
 if(gold&&!small)m.color.setHex(0xe29c51)
 m.roughness=.46
 m.metalness=.35
 m.customProgramCacheKey=()=>silver?'pewter-relief':'foil-relief'
 m.onBeforeCompile=s=>{
  s.uniforms.foldTile={value:crease}
  s.uniforms.sheetPhoto={value:photo}
  s.vertexShader='varying vec3 wrapPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   wrapPoint=(modelMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 wrapPoint; uniform sampler2D foldTile, sheetPhoto;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 worldN=inverseTransformDirection(normal,viewMatrix);
   vec3 plane=abs(worldN);
   vec3 U=plane.z>=plane.x?vec3(1.,0.,0.):vec3(0.,0.,1.);
   if(plane.y>max(plane.x,plane.z))U=vec3(1.,0.,0.);
   vec3 V=normalize(cross(worldN,U));
   U=cross(V,worldN);
   vec2 st=plane.y>max(plane.x,plane.z)?wrapPoint.xz:
     vec2(plane.z>=plane.x?wrapPoint.x:wrapPoint.z,wrapPoint.y);
   vec3 fold=texture2D(foldTile,st*mat2(.76,.14,-.16,.63)).rgb-.5;
   vec3 grit=texture2D(foldTile,mat2(3.3,-1.7,1.7,3.3)*st).rgb-.5;
   float film=texture2D(sheetPhoto,st*vec2(.34,1.44)).r;
   vec2 crimp=fold.xy+.89*grit.xy;
   vec3 N=normalize(worldN+.81*(U*crimp.x+V*crimp.y));
   normal=mat3(viewMatrix)*N;
   diffuseColor.rgb*=clamp(.34+.96*film+fold.z*1.22+.96*grit.z,.17,1.54);
  `).replace('#include <opaque_fragment>',`
   vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float soil=smoothstep(-.2,.38,-ray.y);
   float glint=pow(max(0.,dot(ray,normalize(vec3(-31.,7.8,3.6)))),48.);
   vec3 tint=${silver?'vec3(.88,.83,.75)':'vec3(1.,.35,.104)'};
   float broad=fold.z+.5;
   outgoingLight*=mix(vec3(.62,.37,.3),vec3(1.1,1.,.95),smoothstep(.25,.72,broad));
   outgoingLight*=mix(.64,1.,soil);
   outgoingLight+=tint*soil*.082*(.53+film+grit.z+fold.z);
   outgoingLight+=vec3(1.,.9,.74)*glint*.96;
   #include <opaque_fragment>
  `)
 }
}
