import {passage} from "./passage.js"
import {morning} from './morning.js'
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
 }
 slab(scene,steel,0,-.115,7.3,2.73,.23,6.58)
 slab(scene,paint,0,3,7.26,2.78,.17,6.55)
 passage(scene)
 const lamp=new T.Mesh(new T.BoxGeometry(1.45,.044,.22),new T.MeshBasicMaterial({color:0xffefca}))
 lamp.position.set(0,2.81,12);car.add(lamp)
 const glow=new T.PointLight(0xffdeb6,4,3.5);glow.position.set(0,2.61,12);car.add(glow)
 const bank=new T.Group();bank.position.set(0,-30,0);scene.add(bank)
 let seed=1969
 cape(bank,()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),slab)
 for(const [parent,colors] of batches)for(const [color,list] of colors){
  const obj=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({color,roughness:.61}))
  if(parent===scene)obj.castShadow=obj.receiveShadow=true
  parent.add(obj)
 }
 scene.background=new T.Color(0xffc18f)
 scene.fog=new T.FogExp2(0xb4c8d6,.0057)
 scene.add(morning())
 const inlets=new T.TextureLoader().load(window.assets?.['inlets.jpg']||'assets/inlets.jpg')
 const floor=new T.Mesh(new T.PlaneGeometry(800,800),new T.ShaderMaterial({
  uniforms:{inlets:{value:inlets}},
  vertexShader:`varying vec3 p;void main(){
   p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`uniform sampler2D inlets; varying vec3 p;void main(){
   vec3 d=normalize(p-cameraPosition);
   float r=fract(sin(dot(floor(p.xz*vec2(6.,1.7)),vec2(12.9898,78.233)))*43758.5453);
   float swell=sin(p.z*1.7+sin(p.x*.83)+sin(p.z*.65));
   float ripple=sin(p.x*8.+p.z*2.+swell*2.);
   // Project the same baked shoreline as the land, allowing small
   // horizontal breaks in the reflection rather than a uniform fringe.
   vec3 wet=texture2D(inlets,.5+vec2(p.x,-p.z+.21*swell+.13*ripple)/512.).rgb;
   float rough=.37+.63*wet.g;
   float channel=smoothstep(.04,.92,wet.r+.16*(wet.g-.5));
   float sparkle=pow(r,6.)*rough;
   float sun=max(0.,d.x)*exp(-14.*abs(d.z+.25+.14*rough*(r-.5)+.032*swell));
   vec3 deep=mix(vec3(.015,.064,.085),vec3(.14,.22,.31),smoothstep(.53,.98,1.+d.y));
   vec3 lake=mix(vec3(.062,.096,.072),deep,channel);
   lake*=mix(.36,1.,wet.b)*(.72+.39*wet.g+.15*r+.058*ripple+.054*swell);

   // Wide, sheltered sound on one side and sunlit breakers on the other.
   float sea=p.x-117.-8.*sin(.023*p.z);
   float ocean=smoothstep(-1.,1.,sea);
   float reach=clamp(-d.y*2.,0.,1.);
   vec3 blue=mix(vec3(.042,.12,.18),vec3(.009,.043,.071),reach);
   float shoal=1.-smoothstep(.08,.96,channel);
   lake=mix(lake,blue*(.66+.33*wet.g+.19*r)+vec3(.044,.066,.025)*shoal,.64*wet.b);
   // The reflected ray crosses a low scrub silhouette beyond the
   // water sample. Use the baked bank mask to break up the far edge.
   vec2 away=d.xz/max(.15,-d.y);
   vec2 mirror=p.xz+away*(2.1+.52*swell+.45*ripple);
   float reflected=texture2D(inlets,.5+vec2(mirror.x,-mirror.y)/512.).b;
   float bank=(1.-smoothstep(.025,.6,reflected))*wet.b;
   // Oblique wind streaks from two scales of the baked noise field.
   // Keep their coordinates fixed in the landscape across camera moves.
   vec2 wind=mat2(.93,-.37,.37,.93)*p.xz;
   vec2 uv=.5+vec2(p.x,-p.z)/512.;
   float lane=texture2D(inlets,uv+vec2(swell*.002,.009*sin(wind.y*.39+wet.g*4.))).g;
   float breeze=smoothstep(.29,.78,lane*.57+wet.g*.43);
   float facet=smoothstep(.44,.97,r*.57+.43*(.5+.5*ripple));
   float rim=pow(1.-max(0.,-d.y),4.);
   lake*=vec3(.56,.72,.8)+.56*breeze;
   lake+=vec3(.23,.31,.39)*rim*(.32+.68*breeze)*wet.b;
   lake+=vec3(.18,.24,.29)*facet*breeze*wet.b;
   lake=mix(lake,vec3(.017,.038,.033),bank*.84);
   float line=sea+.53*swell+.22*ripple+.46*sin(.46*p.z);
   float crest=exp(-abs(line-1.3)*1.65)+.52*exp(-abs(line-4.8-1.4*sin(.17*p.z))*1.4);
   lake+=ocean*vec3(.69,.75,.72)*crest*(.32+.68*r);
   lake+=vec3(1.,.76,.45)*sun*wet.b*(1.-.8*bank)*(.045+(.75+4.5*breeze)*sparkle);
   vec3 haze=mix(vec3(.53,.61,.67),vec3(.95,.64,.36),exp(-2.*distance(d,normalize(vec3(1.,.19,-.26)))));
   gl_FragColor=vec4(mix(haze,lake,exp(-.000007*dot(p-cameraPosition,p-cameraPosition))*(1.-smoothstep(177.,298.,distance(p,cameraPosition)))),1.);
   #include <colorspace_fragment>
  }`
 }))
 floor.rotation.x=-Math.PI/2;floor.position.y=-30.28;scene.add(floor)
 const sun=new T.DirectionalLight(0xffdfae,2.25)
 sun.position.set(13,2.47,3.62);sun.target.position.set(0,0,7)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-6,right:6,bottom:-3,top:4,near:.1,far:25})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.009;sun.shadow.bias=-.00025
 sun.shadow.mapSize.set(1024,1024)
 scene.add(sun,sun.target)
 const smooth=T.MathUtils.smoothstep
 return u=>{
  car.position.y=-30*(1-smooth(u,.025,.70))
  const slide=smooth(u,.72,.88)
  leaves[0].position.x=-1.46*slide;leaves[1].position.x=1.46*slide
  return car.position.y
 }
}
