import {wetlands} from './wetlands.js'
import {coast} from './coast.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Cinematic scenery only. The view is invented, with no geographical registration.
export function shore(scene){
 const road=new T.Group(),pieces=new Map()
 scene.add(road)
 scene.fog=new T.FogExp2(0xffcf9f,.009)
 const sky=new T.Mesh(new T.SphereGeometry(344,48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 ray;
  float noise(vec2 a){
   vec2 f=fract(a),i=floor(a);
   f=f*f*(3.-2.*f);
   vec4 g=fract(sin(dot(i,vec2(41.,73.))+vec4(0.,41.,73.,114.))*4375.51);
   return mix(mix(g.x,g.y,f.x),mix(g.z,g.w,f.x),f.y);
  }
  void main(){
   vec3 d=normalize(ray);
   float r=distance(d,normalize(vec3(1.,.079,-.29)));
   vec3 c=mix(vec3(1.,.51,.27),vec3(.055,.14,.31),smoothstep(-.06,.48,d.y));
   vec2 q=vec2(d.z*6.+d.x*1.3,d.y*24.);
   float cloud=noise(q)+.5*noise(2.4*q)+.25*noise(6.*q);
   c=mix(c,vec3(.28,.23,.26)+vec3(.35,.16,.05)*smoothstep(.9,1.3,cloud),
    .78*smoothstep(.61,1.21,cloud)*smoothstep(.015,.103,d.y));
   c+=vec3(1.,.58,.22)*(.019/(.015+r*r*4.)+1.-smoothstep(.017,.021,r));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 }))
 scene.add(sky)
 let seed=711
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function part(c,g,x,y,z){
  if(!pieces.has(c))pieces.set(c,[])
  pieces.get(c).push(g.translate(x,y,z))
 }
 const box=(c,x,y,z,w,h,d)=>part(c,new T.BoxGeometry(w,h,d),x,y,z)
 const steel=0x464954,lamp=0xffe1a3
 box(0x363945,0,-.12,-84,10,.22,440)
 box(0x454b36,0,-.26,-84,500,.4,530)
 for(const s of [-1,1]){
  for(let j=0;j<420;j++){
   const z=75-353*rnd()
   part(0x535734,new T.IcosahedronGeometry(1,0).scale(1,.14+rnd()*.54,1.2),s*(7+4*rnd()),0,z)
  }
  for(let j=0;j<80;j++){
   const z=60-3.7*j
   box(steel,4.35*s,.36,z,.095,.74,.09)
   box(lamp,4.29*s,.59,z,.04,.094,.09)
  }
  box(0x8b8780,s*4.35,.49,-85,.15,.16,307)
  for(let j=0;j<12;j++){
   const z=40-j*22
   box(steel,s*6,3.4,z,.088,6.8,.088)
   box(steel,s*5.4,6.78,z,1.3,.08,.11)
   box(lamp,s*4.9,6.7,z,.48,.1,.19)
  }
 }
 // Distant industrial skyline and floodlights.
 for(let i=0;i<4;i++){
  const z=-159-i*9
  box(steel,31,14,z,.34,28,.35)
  for(let j=0;j<6;j++)box(lamp,30.8,27-j%2,z+Math.floor(j/2)-1,.7,.57,.61)
 }
 coast(road,rnd)
 wetlands(road,box,rnd)
 for(const [c,geos] of pieces){
  const mat=c===lamp?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:c===0x425768?.26:.87,metalness:c===steel?.47:.06})
  if(c===0xb8b9ae)officeFinish(mat)
  road.add(new T.Mesh(mergeGeometries(geos),mat))
 }
 const sun=new T.DirectionalLight(0xffba7a,2.6)
 sun.position.set(9,1,-3);scene.add(sun)
 return u=>{
  road.position.z=154*(u-Math.sin(2*Math.PI*u)/(2*Math.PI))
  sun.intensity=2.1+.55*Math.cos(road.position.z*.32)
 }
}

// Reuse the walkout wall sample. The coordinates travel with the scenery.
function officeFinish(material){
 const texture=file=>{
  const map=new T.TextureLoader().load(window.assets?.[file]||'assets/'+file)
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
 }
 const stone=texture('wall004.jpg'),grain=texture('wall004n.jpg')
 material.onBeforeCompile=s=>{
  s.uniforms.stone={value:stone}
  s.uniforms.grain={value:grain}
  s.vertexShader='varying vec3 localWall; varying vec3 face;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   localWall=position;face=normal;
  `)
  s.fragmentShader='uniform sampler2D stone,grain; varying vec3 localWall,face;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 p=localWall;
   float height=p.z>-150.?3.4:p.z>-170.?4.55:p.z>-195.?5.4:3.9;
   float centre=p.z>-150.?-141.:p.z>-170.?-159.:p.z>-195.?-182.:-207.;
   float x=abs(p.x)-(centre==-141.?24.:centre==-159.?18.:centre==-182.?27.:20.);
   float phase=(p.z-centre)/3.13+(centre==-159.||centre==-207.?0.:.5);
   vec2 uv=vec2(p.z+p.x,p.y+p.x*abs(face.y))*.5+floor(phase+.5)*vec2(.27,.19);
   vec3 n=texture2D(grain,uv).xyz*2.-1.;
   float wash=clamp(1.+2.7*(texture2D(stone,uv).r-.47)+dot(n.xy,vec2(.38,-.65)),.5,1.38);
   float sky=smoothstep(.0,.86,height-p.y);
   float recess=mix(1.,.35,smoothstep(.0,.43,x)*(1.-smoothstep(.52,.66,x)));
   float pier=smoothstep(.36,.49,fract(phase+.5));
   float edge=1.-.36*pier*smoothstep(-.19,-.04,x);
   float ao=(.32+.68*sky)*(.36+.64*smoothstep(.04,.64,p.y))*recess*edge;
   vec3 dawn=mix(vec3(.085,.115,.165),vec3(.43,.26,.13),max(0.,-face.z));
   outgoingLight=(outgoingLight*.51+dawn)*ao*wash;
   #include <opaque_fragment>
  `)
 }
}
