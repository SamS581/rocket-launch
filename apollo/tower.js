import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {cape} from './cape.js'

// Original compressed theatre set. The top landing shares the room's world space.
export function tower(scene){
 const car=new T.Group(),leaves=[new T.Group(),new T.Group()]
 scene.add(car);car.add(...leaves)
 const steel=0x394449,rust=0x97422e,paint=0xc7c3b6,edge=0x737977,gold=0xe4a44b
 const batches=new Map()
 function slab(parent,color,x,y,z,w,h,d,rx=0,rz=0){
  if(!batches.has(parent))batches.set(parent,new Map())
  const parts=batches.get(parent)
  if(!parts.has(color))parts.set(color,[])
  parts.get(color).push(new T.BoxGeometry(w,h,d).rotateX(rx).rotateZ(rz).translate(x,y,z))
 }
 const meshMap=document.createElement('canvas')
 meshMap.width=meshMap.height=128
 const ctx=meshMap.getContext('2d')
 ctx.strokeStyle='#404745';ctx.lineWidth=5
 ctx.beginPath()
 for(const i of [-128,0,128]){
  ctx.moveTo(i,0);ctx.lineTo(i+128,128);ctx.moveTo(i,128);ctx.lineTo(i+128,0)
 }
 ctx.stroke()
 function mesh(parent,x,y,z,w,h,angle){
  const tex=new T.CanvasTexture(meshMap)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(w*7,h*7)
  tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace
  const pane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false}))
  pane.position.set(x,y,z);pane.rotation.y=angle;parent.add(pane)
 }
 // Evening-coloured steel and light filtering through the gates.
 slab(car,steel,0,-.08,12,2.94,.16,2.85)
 slab(car,steel,0,2.91,12,2.94,.13,2.85)
 slab(car,edge,0,1.45,13.39,2.94,2.9,.11)
 for(let i=-14;i<=14;i++)slab(car,steel,i*.1,1.45,13.317,.035,2.88,.048)
 for(const s of [-1,1]){
  const leaf=leaves[s===1?1:0]
  for(const y of [.08,.89,2.76])slab(leaf,steel,.735*s,y,10.64,1.47,.09,.086)
  for(const x of [.042,1.412])slab(leaf,steel,s*x,1.41,10.64,.075,2.77,.082)
  slab(leaf,edge,s*.734,.475,10.64,1.36,.72,.049)
  mesh(leaf,s*.735,1.82,10.64,1.37,1.84,0)
  mesh(car,1.41*s,1.84,12,2.68,1.99,Math.PI/2)
  slab(car,edge,s*1.42,.413,12,.1,.83,2.8)
  for(const y of [.84,2.79])slab(car,steel,s*1.394,y,12,.09,.082,2.8)
  slab(car,gold,s*1.265,.99,12,.052,.052,2.66)
  for(const z of [10.72,13.24]){
   slab(car,steel,s*1.39,1.45,z,.11,2.9,.12)
   slab(car,steel,s*1.306,.99,z,.18,.053,.057)
   slab(scene,rust,s*1.79,-16,z,.29,40,.32)
   for(let i=-6;i<=0;i++)slab(scene,rust,s*1.79,i*5,z,.39,.21,.41)
  }
  for(let j=0;j<7;j++){
   const y=2.5-5*j
   slab(scene,rust,s*1.79,y,12,.16,5.55,.14,j%2?.47:-.47)
   slab(scene,rust,s*1.79,y-2.5,12,.32,.24,3.02)
  }
  for(const z of [4.28,6.25,8.25,10.36]){
   slab(scene,paint,s*1.28,1.48,z,.12,2.97,.12)
   for(const y of [.21,1.19,2.72])slab(scene,edge,s*1.20,y,z,.055,.073,.14)
  }
  for(const y of [.18,.64,1.14,2.72])slab(scene,y===1.14?gold:steel,s*1.19,y,7.25,.067,.065,6.45)
  for(const z of [5.23,7.25,9.25])slab(scene,paint,1.32*s,1.47,z,.076,3.4,.08,.59)
  slab(scene,gold,1.07*s,.018,7.24,.057,.009,6.44)
 }
 slab(scene,steel,0,-.115,7.3,2.73,.23,6.58)
 slab(scene,paint,0,3,7.26,2.78,.17,6.55)
 for(let i=0;i<64;i++)slab(scene,edge,0,.005,4.06+i*.102,2.48,.008,.016)
 for(let i=0;i<7;i++)slab(scene,edge,0,2.87,4.06+i,2.61,.12,.068)
 const lamp=new T.Mesh(new T.BoxGeometry(1.45,.044,.22),new T.MeshBasicMaterial({color:0xffefca}))
 lamp.position.set(0,2.81,12);car.add(lamp)
 const glow=new T.PointLight(0xffdeb6,4,3.5);glow.position.set(0,2.61,12);car.add(glow)
 const bank=new T.Group();bank.position.set(0,-30,0);scene.add(bank)
 let seed=1969
 cape(bank,()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),slab)
 for(const [parent,colors] of batches)for(const [color,list] of colors){
  const obj=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({color,roughness:.61}))
  parent.add(obj)
 }
 scene.background=new T.Color(0xffc18f)
 scene.fog=new T.FogExp2(0xeebfa0,.0086)
 const sky=new T.Mesh(new T.SphereGeometry(310,32,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;void main(){
   vec3 ray=normalize(v);float a=distance(ray,normalize(vec3(1.,.08,-.26)));
   gl_FragColor=vec4(mix(vec3(.95,.49,.25),vec3(.06,.18,.37),smoothstep(-.09,.48,ray.y))+vec3(1.,.6,.28)*.025/(a*a+.004),1.);
   #include <colorspace_fragment>
  }`
 }))
 scene.add(sky)
 const floor=new T.Mesh(new T.PlaneGeometry(550,550),new T.ShaderMaterial({
  vertexShader:`varying vec3 p;void main(){
   p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`varying vec3 p;void main(){
   vec3 d=normalize(p-cameraPosition);
   float r=fract(sin(dot(floor(p.xz*vec2(6.,1.7)),vec2(12.9898,78.233)))*43758.5453);
   float sun=max(0.,d.x)*exp(-20.*abs(d.z+.25+.19*(r-.5)));
   vec3 lake=mix(vec3(.025,.065,.093),vec3(.32,.22,.175),smoothstep(.5,.99,1.+d.y));
   lake=lake*(.83+.3*r)+vec3(1.,.61,.28)*sun*(.1+2.*pow(r,4.));
   gl_FragColor=vec4(mix(vec3(.855,.521,.352),lake,exp(-.000074*dot(p-cameraPosition,p-cameraPosition))),1.);
   #include <colorspace_fragment>
  }`
 }))
 floor.rotation.x=-Math.PI/2;floor.position.y=-30.28;scene.add(floor)
 const sun=new T.DirectionalLight(0xffce98,1.08);sun.position.set(8,3,-4);scene.add(sun)
 const smooth=T.MathUtils.smoothstep
 return u=>{
  car.position.y=-30*(1-smooth(u,.025,.70))
  const slide=smooth(u,.72,.88)
  leaves[0].position.x=-1.46*slide;leaves[1].position.x=1.46*slide
  return car.position.y
 }
}
