import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Irregular split faces, chipped rims and softened edges on nearer stones.
function outcrop(x,z,r){
 const near=Math.hypot(x-2,z+18)<13
 const g=new T.IcosahedronGeometry(1,r>.28?(near?5:2):r>.11?1:0)
 const p=g.attributes.position,uv=g.attributes.uv,phase=x*7-z
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
  const breakage=.116*Math.cos(6*a+phase)*Math.sin(4*b-3*c)
    +.069*Math.sin(11*c+7*b+phase)+.041*Math.cos(18*a-9*c+phase)
  const length=r*(1+breakage)
  const h=Math.min(.64+.21*a+.11*c+.08*breakage,b)
  p.setXYZ(i,(a+.25*b)*length*1.14,h*length*.81,c*length*.87)
  uv.setXY(i,(a+.32*c)*r,(b+.27*c)*r)
 }
 g.computeVertexNormals()
 const normals=g.attributes.normal
 for(let i=0;i<p.count;i++){
  const v=new T.Vector3().fromBufferAttribute(p,i).normalize()
  v.lerp(new T.Vector3().fromBufferAttribute(normals,i),.57).normalize()
  normals.setXYZ(i,v.x,v.y,v.z)
 }
 return g
}

// An unvisited landscape for the gallery film only. No site coordinates,
// surface exhibit meshes, footstep textures or equipment visibility maps.
export function vista(soil,clods,noise){
 const scene=new T.Scene()
 let seed=1115
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const n=288,stride=n+1
 const geo=new T.PlaneGeometry(1,1,n,n).rotateX(-Math.PI/2)
 const {position:p,uv}=geo.attributes
 const hues=[],bowls=[],chips=[]
 // A broad asymmetric rim, smaller overlapping dishes and a broken lip.
 function hollow(x,z,r,depth){
  const skew=.83+.31*rand(),phase=rand()*6.28
  bowls.push({x,z,r,depth,skew,phase})
  if(r>1.3)for(let k=0;k<Math.min(70,r*8);k++){
   const a=phase+rand()**2*4,d=r*(.93+.64*rand())
   chips.push([x+d*Math.cos(a),z+d*Math.sin(a)*skew,.035+Math.min(.69,r*.091)*rand()**3])
  }
 }
 hollow(4,-9,7.8,.21)
 hollow(-6,-23,4.1,.19)
 hollow(6,-19,1.97,.22)
 hollow(1.8,-17.7,.82,.14)
 hollow(13,7,3.7,.18)
 for(let i=0;i<142;i++)hollow(rand()*70-34,rand()*65-49,.44+rand()**3*3.2,.09+.13*rand())
 function axis(t){return t*25+t**3*17+t**11*139}
 for(let i=0;i<p.count;i++){
  const x=axis(p.getX(i)*2),z=axis(p.getZ(i)*2)-10
  const fine=noise(1.65*x,1.65*z)
  const ground=noise(.12*x,.12*z)
  let h=.68*ground+.17*noise(.51*x,.51*z)+.046*fine+.016*(rand()-.5)
  for(const b of bowls){
   const dx=(x-b.x)/b.r,dz=(z-b.z)/(b.r*b.skew)
   if(Math.abs(dx)>1.6||Math.abs(dz)>1.6)continue
   const a=Math.atan2(dz,dx)+b.phase
   const d=Math.hypot(dx,dz)*(1+.042*Math.sin(5*a)+.024*Math.cos(9*a)+.034*fine)
   const lip=.052*(1+.35*Math.sin(4*a)+.2*Math.sin(11*a))
   h+=b.r*(lip*Math.exp(-23*(d-1)**2)-b.depth*Math.max(0,1-d*d)**1.48)
  }
  p.setXYZ(i,x,h,z);uv.setXY(i,x*.48,z*.48)
  const v=.88+.28*ground+.19*fine+.1*(rand()-.5)
  hues.push(v,v,v*.99)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(hues,3))
 geo.computeVertexNormals()
 const powder=new T.MeshStandardMaterial({map:soil.map,roughness:1,vertexColors:true})
 powder.onBeforeCompile=s=>{
  s.uniforms.clod={value:clods}
  s.fragmentShader='uniform sampler2D clod;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 ground=vMapUv/.48;
   float coarse=texture2D(clod,ground/15.7).r;
   float fine=texture2D(clod,ground/2.71).r;
   float gray=dot(diffuseColor.rgb,vec3(.27,.65,.08));
   diffuseColor.rgb=vec3(1.,.994,.98)*gray*(.06+1.32*coarse+.79*fine);
  `).replace('#include <opaque_fragment>',`
   outgoingLight=1.57*outgoingLight/(1.+outgoingLight*1.72);
   #include <opaque_fragment>
  `)
 }
 const land=new T.Mesh(geo,powder)
 land.castShadow=land.receiveShadow=true
 scene.add(land)
 // Ground each rock on the same triangles seen through the window.
 function sample(x,z){
  function locate(q){
   let i=0
   while(i<n-1&&axis(2*(i+1)/n-1)<q)i++
   const a=axis(2*i/n-1)
   return [i,(q-a)/(axis(2*(i+1)/n-1)-a)]
  }
  const [i,u]=locate(x),[j,v]=locate(z+10),k=i+j*stride
  const a=p.getY(k),b=p.getY(k+1),c=p.getY(k+stride),d=p.getY(k+stride+1)
  return u+v<1?a*(1-u-v)+b*u+c*v:d*(u+v-1)+b*(1-v)+c*(1-u)
 }
 const rubble=[]
 for(let i=0;i<980;i++)chips.push([rand()*44-20,rand()*46-35,.023+.24*rand()**6])
 for(const [x,z,r] of chips){
  const g=outcrop(x,z,r).rotateY(rand()*6.28).translate(x,sample(x,z)-.1*r,z)
  const v=.45+.55*rand(),c=[]
  for(let i=0;i<g.attributes.position.count;i++)c.push(v,v,v*.98)
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  rubble.push(g)
 }
 const rocks=new T.Mesh(mergeGeometries(rubble),new T.MeshStandardMaterial({map:soil.map,bumpMap:clods,bumpScale:.0019,vertexColors:true,roughness:1}))
 rocks.castShadow=rocks.receiveShadow=true
 scene.add(rocks)
 const sun=new T.DirectionalLight(0xfffcf8,5.4)
 sun.position.set(-66,16,-1);sun.target.position.set(0,0,-9)
 sun.castShadow=true
 sun.shadow.mapSize.setScalar(2048)
 Object.assign(sun.shadow.camera,{left:-35,right:35,top:12,bottom:-12,near:1,far:132})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00007;sun.shadow.normalBias=.014
 scene.add(sun,sun.target,new T.HemisphereLight(0xdde4ef,0xbbb6af,.29))
 return scene
}
