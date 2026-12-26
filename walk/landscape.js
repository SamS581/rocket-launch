import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Site-local coordinates. The curb datum is zero. The whole landscape moves
// with the campus group, never with the viewer.
export function landscape(site,loader,software,print){
 const mats=new Map(),near=[],middle=[]
 let seed=2041
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const tex=(file,srgb=false)=>{
  const t=loader.load(file)
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=software?1:4
  if(srgb)t.colorSpace=T.SRGBColorSpace
  return t
 }
 const pbr=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.78,...props})
 const stone=pbr(0xe1e4e2,{map:tex('materials/concrete_panels_Diffuse.jpg',true),normalMap:tex('materials/concrete_panels_nor_gl.jpg'),normalScale:new T.Vector2(.36,.36),roughnessMap:tex('materials/concrete_panels_arm.jpg')})
 const asphalt=pbr(0xcbcfda,{map:tex('materials/clean_asphalt_Diffuse.jpg',true),normalMap:tex('materials/clean_asphalt_nor_gl.jpg'),normalScale:new T.Vector2(.42,.42),roughnessMap:tex('materials/clean_asphalt_arm.jpg')})
 const pavement=pbr(0xf0f3fc,{map:tex('materials/concrete_pavement_Diffuse.jpg',true)})
 if(software){
  for(const m of [stone,asphalt]){
   m.roughnessMap=null
   m.normalMap=null
  }
 }
 const grass=new T.MeshLambertMaterial({map:tex('materials/grass_ground_Diffuse.jpg',true),vertexColors:true})
 const zinc=pbr(0x9ca6ac,{metalness:.32,roughness:.4})
 const enamel=pbr(0xdee3e1),black=pbr(0x1b2830),blue=pbr(0x185477),yellow=pbr(0xe5ac46)
 const glass=pbr(0x365361,{metalness:.34,roughness:.18})
 const glow=new T.MeshBasicMaterial({color:0xfff8df})
 function add(m,g,x=0,y=0,z=0,rx=0,ry=0,zone=0){
  g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z)
  if(!mats.has(zone))mats.set(zone,new Map())
  const table=mats.get(zone)
  if(!table.has(m))table.set(m,[])
  table.get(m).push(g.index?g.toNonIndexed():g)
 }
 function box(m,x,y,z,w,h,d,zone=0){add(m,new T.BoxGeometry(w,h,d),x,y,z,0,0,zone)}
 function flat(m,x,y,z,w,h,size,rx=0,ry=0,zone=0){
  const g=new T.PlaneGeometry(w,h),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*w/size,uv.getY(i)*h/size)
  add(m,g,x,y,z,rx,ry,zone)
 }
 function sign(msg,x,y,z,width,height,back,turn=0){
  const mesh=print(msg,x,y,z,width,height,back)
  mesh.rotation.y=turn;site.add(mesh);near.push(mesh)
 }
 flat(asphalt,0,0,81,9,146,4,-Math.PI/2)
 flat(pavement,0,.023,147,31,21,3.6,-Math.PI/2)
 flat(pavement,0,.008,12,39,21,4,-Math.PI/2)
 // Canal banks: irregular grid, road-level verge, shallows then a low outer shore.
 function height(x,z){
  const a=Math.abs(x),r=Math.sin(x*.45+z*.26)*.22+Math.cos(z*.61)*.14
  const apron=Math.max(T.MathUtils.smoothstep(z,123,137),1-T.MathUtils.smoothstep(z,21,32))
  const bank=10+2.9*Math.sin(z*.13+x*.04)+11*apron
  const channel=T.MathUtils.smoothstep(a,bank-2,bank+4)*(1-T.MathUtils.smoothstep(a,36+6*Math.sin(z*.12),51))
  return -.11+(r+.17)*T.MathUtils.smoothstep(a,4.8,9)*(1-apron)-2.2*channel-9*T.MathUtils.smoothstep(a,56,92)-6*T.MathUtils.smoothstep(Math.abs(z-76),86,112)
 }
 const land=new T.PlaneGeometry(196,230,software?48:68,software?44:64).rotateX(-Math.PI/2).translate(0,0,76)
 const p=land.attributes.position,uv=land.attributes.uv,colors=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),h=height(x,z)
  p.setY(i,h);uv.setXY(i,x/7,z/7)
  const tint=.71+.19*Math.sin(z*.27+x*.49)+random()*.14
  colors.push(tint*.71,tint,.58*tint)
 }
 land.setAttribute('color',new T.Float32BufferAttribute(colors,3));land.computeVertexNormals()
 add(grass,land)
 // Small surface ripples and a sky reflection that changes with the eye angle.
 const water=new T.ShaderMaterial({
  vertexShader:`varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
  fragmentShader:`varying vec3 world;
  void main(){
   vec3 v=normalize(cameraPosition-world);
   vec2 p=world.xz;
   float wave=sin(23.*p.x+3.*sin(p.y*7.))+sin(39.*p.y+p.x*7.);
   float f=pow(clamp(1.-abs(v.y)+.018*wave,0.,1.),3.);
   vec3 c=mix(vec3(.035,.117,.135),vec3(.38,.59,.71),f*.81);
   c+=.009*wave;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 })
 flat(water,0,-.76,76,320,350,1,-Math.PI/2)
 // Alpha-tested foliage sits at fixed roots. Two planes for scrub and
 // a low-segment curved sheet for each palm, with a cheaper distant band.
 const cutout=file=>new T.MeshBasicMaterial({map:tex(file,true),alphaTest:.46,side:T.DoubleSide,vertexColors:true})
 const scrub=cutout('materials/scrub.png'),palm=cutout('materials/palm.png')
 function plant(m,x,z,w,h,rot,shade,zone=0){
  const g=new T.PlaneGeometry(w,h,software?2:4,1),pos=g.attributes.position,cols=[]
  for(let i=0;i<pos.count;i++){
   const u=pos.getX(i)/w
   pos.setZ(i,-u*u*w*.42)
   const l=shade*(pos.getY(i)<0?.62:1.08)
   cols.push(l,l,.97*l)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  const base=m===scrub?.18:.478
  add(m,g,x,height(x,z)+h*base,z,0,rot,zone)
 }
 for(const s of [-1,1]){
  for(let i=0;i<28;i++){
   const z=2+i*6.3
   plant(scrub,s*(52+random()*3),z,11+random()*4,7+random()*4,-s*1.4,.55+random()*.29)
  }
  for(let i=0;i<36;i++){
   const z=25+random()*109,x=s*(5.7+random()*2.8)
   const w=2.6+random()*4
   if(height(x,z)<-.45)continue
   for(const angle of [.44,1.58])plant(scrub,x,z,w,w*.72,-s*angle,.62+random()*.38,Math.round(z/24)*24)
  }
  for(const z of [139,131,125,105,87,65,55,36,27,21]){
   const h=4.9+random()*3.4
   const x=s*(6.1+random()*1.7+(z>135||z<23?6:0)),pz=z+random()*2
   plant(palm,x,pz,h*.72,h,-s*(.62+random()*.58),.78+random()*.25)
   if(z>135||z<23){
    box(stone,x,.153,pz,2.65,.31,2.65)
    box(black,x,.311,pz,2.31,.02,2.31)
   }
  }
 }
 // Covered walkout, fascia, cladding, strip drains and structural joints.
 for(const s of [-1,1]){
  box(enamel,s*9,3.46,150,15,6.92,14)
  flat(stone,s*9,3.41,142.94,14.98,6.8,8,0,Math.PI)
  box(blue,s*9,3.98,142.78,14.94,.27,.23)
  box(zinc,s*9,6.94,150,15.27,.21,14.65)
  for(let j=0;j<7;j++){
   const x=s*(2.72+j*2.01)
   box(black,x,5.38,142.83,1.91,1.65,.19,144)
   box(glass,x,5.4,142.694,1.77,1.46,.09,144)
   box(zinc,x,5.29,142.612,.042,1.44,.057,144)
   box(enamel,x,4.555,142.51,1.95,.062,.42,144)
  }
  for(let i=0;i<5;i++){
   const x=s*(4.9+i*2.35)
   box(zinc,x,1.53,142.81,.11,3,.22,144)
   for(let j=0;j<8;j++)box(enamel,x+.54*s,1.05+.089*j,142.71,.75,.033,.076,144)
  }
  for(const z of [137.4,140.5]){
   box(zinc,s*2.68,1.77,z,.126,3.53,.135,144)
   box(black,s*2.68,.13,z,.28,.24,.28,144)
  }
  box(black,s*2.68,3.27,140,.15,.215,7,144)
  for(let i=0;i<4;i++)box(glow,s*1.98,3.27,137.52+i*1.33,.12,.04,.82,144)
  for(let j=0;j<8;j++){
   box(zinc,s*1.29,.087,137+j,.17,.057,.17,144)
   box(black,s*1.62,.029,137+j,.18,.012,.986,144)
   for(let k=0;k<6;k++)box(zinc,s*1.62,.041,137+j+.15*k-.4,.17,.015,.036,144)
  }
 }
 box(enamel,0,3.56,139.9,6.11,.26,7.6)
 box(black,0,3.43,136.13,6.14,.37,.12)
 box(blue,0,3.06,142.58,8.38,.57,.18)
 sign('KESTREL    /    CREW HALL',0,3.04,142.46,2.87,.4,'#173951',Math.PI)
 sign('01     DEPARTURES',0,3.435,136.052,2.39,.3,'#15222e',Math.PI)
 for(let j=0;j<11;j++)box(zinc,0,3.39,136.31+j*.62,5.42,.095,.061,144)
 // Pier wings and passenger services. Keep the central aisle clear.
 for(const s of [-1,1]){
  flat(stone,s*6,1.95,16.009,6.99,3.9,5)
  box(enamel,s*9.66,1.99,13,.34,4.01,6.6)
  box(black,s*6,.24,16.05,7,.47,.12)
  box(zinc,s*6,2.75,16.53,7.68,.116,1.22)
  box(black,s*6,2.67,17.09,7.73,.12,.11)
  for(let j=0;j<7;j++){
   const x=s*(3+j)
   box(glass,x,1.98,16.089,.92,1.15,.025,24)
   box(enamel,x,1.69,16.135,.96,.049,.079,24)
   box(zinc,x,2.4,16.57,.047,.72,.052,24)
   for(let k=0;k<4;k++)box(zinc,x,2.41-k*.068,16.159,.938,.023,.067,24)
  }
  for(const k of [3.07,8.94]){
   box(zinc,s*k,1.34,17.02,.093,2.7,.099,24)
   box(black,s*k,.178,17.02,.23,.36,.23,24)
  }
  box(black,s*7.89,1.135,16.24,1.41,2.27,.146,24)
  box(blue,s*7.89,1.099,16.334,1.27,2.164,.052,24)
  box(glass,s*7.89,1.53,16.373,.79,.58,.029,24)
  box(zinc,s*7.89,1.031,16.44,.74,.071,.132,24)
  box(enamel,s*11.7,1.55,9.8,6.6,3.1,10.1)
  box(zinc,s*11.7,3.16,9.8,6.89,.17,10.38)
  for(const x of [4.3,6.53]){
   box(zinc,s*x,4.53,12.38,1.96,.77,2.5,24)
   for(let j=0;j<6;j++)box(black,s*x,4.274+j*.094,13.64,1.74,.044,.04,24)
   for(const k of [-1,1])box(enamel,s*x+.9*k,4.5,13.68,.059,.78,.085,24)
  }
  for(let i=0;i<9;i++){
   const h=i*3.2
   box(black,1.8*s,h,18,.37,.25,3.51)
   box(yellow,1.809*s,h+.15,19.73,.25,.1,.077,24)
   box(zinc,1.53*s,h+1.57,19.38,.06,3.2,.073,24)
  }
  for(let j=0;j<10;j++)box(yellow,s*2.01,.02,17.92+j*.417,.31,.022,.162,24)
 }
 // Merge by region and material. Drop small hardware at distance.
 for(const [zone,table] of mats){
  const cluster=new T.Group();site.add(cluster)
  for(const [m,geos] of table){
   const mesh=new T.Mesh(mergeGeometries(geos),m)
   mesh.receiveShadow=m!==water&&m!==glow&&m!==glass
   // Overdraw matters on the CPU. Resolve opaque architecture before the
   // distant bank and water. The foliage shader uses alpha testing.
   if(m===grass)mesh.renderOrder=2
   if(m===scrub||m===palm)mesh.renderOrder=3
   if(m===water)mesh.renderOrder=4
   mesh.castShadow=m!==grass&&m!==water&&m!==asphalt&&m!==pavement
   cluster.add(mesh)
  }
  if(zone)middle.push([zone,cluster])
 }
 return z=>{
  for(const [center,cluster] of middle)cluster.visible=Math.abs(center-z)<(software?39:55)
  for(const mesh of near)mesh.visible=Math.abs(mesh.position.z-z)<50
 }
}
