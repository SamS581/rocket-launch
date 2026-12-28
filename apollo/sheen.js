import * as T from 'three'
import {offsets,tone} from './occlusion.js'
export const dressed=!new URLSearchParams(location.search).has('oldFinish')
const visibility=atob(tone)

// Subdivide only the broad, flat decorative wrap. The same position field
// on adjacent triangles keeps the gathered vertical edges together.
function pleats(source){
 const pos=[],colors=[],ids=[],n=17
 const p=source.attributes.position,c=source.attributes.color
 for(let i=0;i<source.index.count;i+=3){
  const [a,b,d]=source.index.array.subarray(i,i+3)
  for(let j=0;j<=n;j++)for(let k=0;k<=n-j;k++){
   const v=j/n,w=k/n,u=1-v-w
   const mix=(attr,l)=>attr.getComponent(a,l)*u+attr.getComponent(b,l)*v+attr.getComponent(d,l)*w
   const x=mix(p,0),y=mix(p,1),z=mix(p,2)
   const along=24*Math.atan2(z,x)+.58*Math.sin(7*y+x*4)
   const t=(y-1.06665)/1.35676
   const pull=Math.sin(Math.PI*t)
   const bulge=pull*(-.015+.007*Math.sin(along)+.004*Math.cos(2*along-y*9)+.003*Math.cos(18*y+along*.5))
   const h=pos.length/3
   pos.push(x*(1+bulge),y,z*(1+bulge))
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
 if(key===490)object.geometry=pleats(g)
 m.vertexColors=true
 if(!m.map)finish(m,crease,photo)
}
export function finish(m,crease,photo,small=false){
 const gold=small||m.color.r>m.color.b*2
 if(!gold){m.roughness=.67;m.metalness=.19;return}
 if(gold&&!small)m.color.setHex(0xe29c51)
 m.roughness=.46
 m.metalness=.35
 m.customProgramCacheKey=()=>'foil-relief'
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
   vec3 tint=vec3(1.,.45,.146);
   outgoingLight*=mix(.64,1.,soil);
   outgoingLight+=tint*soil*.082*(.53+film+grit.z+fold.z);
   outgoingLight+=vec3(1.,.9,.74)*glint*.96;
   #include <opaque_fragment>
  `)
 }
}
