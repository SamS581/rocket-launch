import {field,sites} from './field.js'
import {eagleCabin} from './eagle_cabin.js'
import {passenger} from './passenger.js'
import {grains} from './grains.js'
import {ambience} from "./ambience.js"
import {film} from "./film.js"
import {boarding} from './boarding.js'
import {fragment,texture} from './relief.js'
import {tower} from './tower.js'
import {regolith} from './regolith.js'
import {departure} from './van.js'
import {journey} from './journey.js'
import {crinkles} from './foil.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id),scene=new T.Scene(),cam=new T.PerspectiveCamera(41,1,.026,420)
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
const gpu=renderer.getContext(),dbg=gpu.getExtension('WEBGL_debug_renderer_info')
const software=dbg&&/swiftshader|llvmpipe/i.test(gpu.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
let dirty=true
const canvas=renderer.domElement
document.body.appendChild(canvas)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=software?T.BasicShadowMap:T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.needsUpdate=true
renderer.setClearColor(0x040407)
function resize(){
 dirty=true;cam.aspect=innerWidth/innerHeight
 cam.fov=cam.aspect<1?60:41;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,(software?880:1536)/innerWidth,1120/innerHeight))
 renderer.setSize(innerWidth,innerHeight)
}
onresize=resize;resize()
let seed=19690720
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const light=new T.DirectionalLight(0xfffaf2,5.35)
light.position.set(-32,7.8,3.6);light.target.position.set(-1,0,0)
light.castShadow=true;light.shadow.mapSize.setScalar(2048)
Object.assign(light.shadow.camera,{left:-14,right:14,bottom:-9,top:9,near:1,far:62})
light.shadow.camera.updateProjectionMatrix()
light.shadow.normalBias=.004;light.shadow.bias=-.00013
scene.add(light,light.target,new T.HemisphereLight(0x9395a1,0xfff8ef,.395))
const load=new T.TextureLoader()
const asset=name=>window.assets?.[name]||'assets/'+name
function map(name,srgb){
 const texture=load.load(asset(name),t=>{
  dirty=true
  if(!software||!srgb)return
  // Convert once so repeated terrain samples filter in linear space.
  const c=document.createElement('canvas')
  c.width=t.image.width;c.height=t.image.height
  const ctx=c.getContext('2d')
  ctx.drawImage(t.image,0,0)
  const pixels=ctx.getImageData(0,0,c.width,c.height)
  const table=Uint8Array.from({length:256},(_,i)=>Math.round(255*T.ColorManagement.toWorkingColorSpace(new T.Color(i/255,0,0),T.SRGBColorSpace).r))
  const d=pixels.data
  for(let i=0;i<d.length;i+=4){
   d[i]=table[d[i]];d[i+1]=table[d[i+1]];d[i+2]=table[d[i+2]]
  }
  ctx.putImageData(pixels,0,0)
  t.image=c;t.needsUpdate=true
 })
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.anisotropy=software?1:4
 if(srgb&&!software)texture.colorSpace=T.SRGBColorSpace
 return texture
}
function mesh(geo,material,parent=scene){
 const obj=new T.Mesh(geo,material)
 obj.castShadow=obj.receiveShadow=true;parent.add(obj);return obj
}
const mat=(color,r=.8,m=0)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m})
const craters=[]
for(let i=0;i<155;i++){
 const a=rand()*Math.PI*2,r=4+rand()**1.7*66
 craters.push([r*Math.cos(a),r*Math.sin(a),Math.min(r*.12,.24+rand()**2*5)])
}
// Continuous, non-periodic relief sampled once per vertex. Use the same
// field for foot height and fragment placement without changing the seed.
function reliefAt(x,z){
 const i=Math.floor(x),j=Math.floor(z)
 const u=T.MathUtils.smoothstep(x-i,0,1),v=T.MathUtils.smoothstep(z-j,0,1)
 const h=(a,b)=>{
  let k=Math.imul(a,18739)^Math.imul(b,287117)
  k=Math.imul(k^(k>>>16),0x45d9f3b)
  return ((k^(k>>>16))>>>0)/4294967296-.5
 }
 return T.MathUtils.lerp(T.MathUtils.lerp(h(i,j),h(i+1,j),u),T.MathUtils.lerp(h(i,j+1),h(i+1,j+1),u),v)
}
function height(x,z){
 const dist=Math.hypot(x,z)
 const fan=Math.min(1,dist*.057)
 let h=fan*(1.06*reliefAt(.081*x,.081*z)+.44*reliefAt(.265*x,.265*z))
 const broken=reliefAt(1.17*x,1.17*z)
 h+=(.053+.092*fan)*broken+.032*reliefAt(2.76*x,2.76*z)
 for(const [u,v,r] of craters){
  if(Math.abs(x-u)>r*1.45||Math.abs(z-v)>r*1.45)continue
  const d=Math.hypot(x-u,z-v)/r*(1+.15*broken)
  h+=r*(.048*Math.exp(-((d-1)**2)*19)-.18*Math.max(0,1-d*d))
 }
 return h-Math.max(0,dist-65)*.017
}
const ground=new T.PlaneGeometry(2,2,256,256).rotateX(-Math.PI/2)
const {position,uv}=ground.attributes,colors=[]
function expand(u){return u*19+u**3*28+u**15*97}
for(let i=0;i<position.count;i++){
 const x=expand(position.getX(i)),z=expand(position.getZ(i))
 const h=height(x,z),fine=(rand()-.5)*.017
 position.setXYZ(i,x,h+fine,z);uv.setXY(i,x*.48,z*.48)
 const gray=.72+.215*reliefAt(.46*x,.46*z)+.18*rand()+.18*reliefAt(2.1*x,2.1*z)
 colors.push(.94*gray,gray,gray*1.09)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
const soil=new T.MeshStandardMaterial({map:map('dust.jpg',true),normalMap:map('grain.jpg'),normalScale:new T.Vector2(.93,.93),roughness:1,vertexColors:true})
// Share positions and normals across tiles. Each tile now has a local bound,
// so behind-camera terrain can be skipped without changing surface resolution.
const cells=ground.parameters.widthSegments
const tile=32
for(let row=0;row<cells;row+=tile)for(let col=0;col<cells;col+=tile){
 const patch=new T.BufferGeometry(),ids=[]
 for(const [key,value] of Object.entries(ground.attributes))patch.setAttribute(key,value)
 const bounds=new T.Box3(),point=new T.Vector3()
 for(let z=row;z<row+tile;z++){
  const start=6*(z*cells+col)
  for(const n of ground.index.array.subarray(start,start+tile*6)){
   ids.push(n)
   bounds.expandByPoint(point.fromBufferAttribute(position,n))
  }
 }
 patch.setIndex(ids)
 patch.boundingBox=bounds
 patch.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
 mesh(patch,soil)
}
const buckets=new Map()
function add(geometry,material,x,y,z,rx=0,ry=0,rz=0){
 // Preserve shared vertices on articulated surfaces through material batching.
 if(!geometry.index)geometry.setIndex(Array.from({length:geometry.attributes.position.count},(_,i)=>i))
 geometry.rotateX(rx);geometry.rotateY(ry);geometry.rotateZ(rz);geometry.translate(x,y,z)
 if(!buckets.has(material))buckets.set(material,[])
 buckets.get(material).push(geometry)
}
function batch(parent=scene){
 for(const [m,list] of buckets)mesh(mergeGeometries(list),m,parent)
 buckets.clear()
}
const stone=[0x444349,0x666365,0x817d78,0x39383c].map(c=>mat(c))
const grain=texture(11,false),contacts=[]
for(const rock of stone){rock.bumpMap=grain;rock.bumpScale=.0009;rock.roughness=.97}
for(let i=0;i<2150;i++){
 const d=1+rand()**1.75*34,a=rand()*Math.PI*2
 const x=Math.cos(a)*d,z=Math.sin(a)*d
 const r=.009+.062*rand()**5+Math.max(0,d-5)*.02*rand()**9
 if(d<11.6)contacts.push([x,z,r])
 add(fragment(r,x,z),stone[i%4],x,height(x,z),z,rand(),rand()*6)
}
batch()
const landscape=new Set(scene.children)
const lunarFilm=grains(window.assets?.['AS11-40-5878']||'archive/AS11-40-5878.jpg',()=>{
 dirty=true;document.body.dataset.grains='ready'
})
const prints=regolith(soil,rand,contacts,renderer,lunarFilm)
const foil=mat(0xb3aba0,.35,.36),white=mat(0xb4b3ae),trim=mat(0x989792),black=mat(0x26272a),blue=mat(0x4a5364)
function box(m,x,y,z,w,h,d,r=.015,rx=0,ry=0,rz=0){
 add(new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z,rx,ry,rz)
}
function oval(m,x,y,z,w,h,d,rx=0){
 add(new T.SphereGeometry(1,24,16).scale(w,h,d),m,x,y,z,rx)
}
function cylinder(m,x,y,z,r,h,rx=0,rz=0){
 add(new T.CylinderGeometry(r,r,h,20),m,x,y,z,rx,0,rz)
}
// Anonymous model with articulated sleeves and no face or portrait likeness.
const fabric=texture(1969,true)
white.bumpMap=trim.bumpMap=fabric
white.bumpScale=trim.bumpScale=.00077
white.roughness=.96
const suit=new T.Group()
scene.add(suit);suit.position.set(1.27,height(1.27,.54),.54);suit.rotation.y=-1.24
function sleeve(m,x,y,z,r,h,rx,rz){
 const geo=new T.CylinderGeometry(r*.97,r,h,34,46)
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),v=p.getY(i)/h
  const f=1+.015*Math.sin(96*v+6*Math.cos(a*3))+.055*Math.sin(32*v+4*Math.cos(a))+.033*Math.sin(61*v+5*a)+.08*Math.cos(6*v)+.028*Math.cos(9*a+v*8)
  p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)
 }
 geo.computeVertexNormals();add(geo,m,x,y,z,rx,0,rz)
}
// Broad quilted folds between compression bands. The same displacement
// drives the joined side seams and the body silhouette.
function jacket(a,v){
 const y=.77+.64*v
 const ridge=Math.sin(48*v+2.3*Math.cos(3*a+v*5)+.65*Math.sin(8*a))
 const pinch=Math.exp(-(((v-.39)*10)**2))
 const radius=.91+.09*Math.sin(Math.PI*v)-.06*pinch+.046*ridge+.018*Math.sin(106*v+7*a)
 const rounded=t=>Math.sign(t)*Math.pow(Math.abs(t),.76)
 return new T.Vector3(.238*rounded(Math.sin(a))*radius,y,.203*rounded(Math.cos(a))*radius)
}
{
 const g=new T.CylinderGeometry(1,1,1,72,74,true)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const q=jacket(Math.atan2(p.getX(i),p.getZ(i)),p.getY(i)+.5)
  p.setXYZ(i,q.x,q.y,q.z)
 }
 g.computeVertexNormals()
 add(g,white,0,0,0)
 oval(trim,0,.813,0,.214,.078,.182)
 for(const sign of [-1,1]){
  for(const angle of [.81,.86,1.68]){
   const seam=Array.from({length:75},(_,j)=>jacket(angle*sign,j/74))
   add(new T.TubeGeometry(new T.CatmullRomCurve3(seam),88,.004,5,false),trim,0,0,0)
  }
  // Gathered canvas surrounds a pair of recessed decorative fittings.
  for(let j=0;j<2;j++){
   const x=sign*(.072+.051*j),y=.97+.09*j,z=.199-.026*j
   for(const [r,d,m] of [[.043,0,trim],[.033,.012,foil],[.026,.018,black],[.017,.022,j?blue:trim]])
    cylinder(m,x,y,z+d,r,.019,Math.PI/2)
  }
 }
}
box(trim,0,1.211,-.29,.486,.785,.314,.066,.056)
box(white,0,1.224,-.321,.469,.746,.29,.063,.056)
box(white,0,1.696,-.323,.46,.216,.281,.044,.04)
for(const y of [.98,1.52,1.59])box(trim,0,y,-.344,.486,.027,.268,.01)
box(white,0,1.226,.224,.298,.192,.14,.028)
box(black,0,1.153,.302,.24,.044,.016)
cylinder(trim,0,1.416,.035,.191,.102)
oval(white,0,1.61,.041,.211,.229,.232)
oval(black,0,1.615,.105,.203,.181,.139)
const visor=new T.MeshBasicMaterial({color:0xffd083})
let reflected=false
function captureVisor(){
 const probe=new T.WebGLCubeRenderTarget(128)
 const eye=new T.CubeCamera(.05,100,probe)
 eye.position.copy(suit.position);eye.position.y+=1.61
 suit.visible=false
 eye.update(renderer,scene)
 suit.visible=true
 visor.envMap=probe.texture;visor.needsUpdate=true
 renderer.shadowMap.needsUpdate=true
 reflected=true
}
oval(visor,0,1.609,.171,.19,.17,.172)
add(new T.TorusGeometry(.179,.013,10,48).scale(1.07,.94,1),trim,0,1.61,.194)
box(white,0,1.789,.154,.367,.034,.219,.024,-.12)
for(const s of [-1,1]){
 const x=s*.13
 sleeve(white,x,.684,.005,.123,.421,.05,-s*.06)
 sleeve(trim,x,.314,.019,.115,.385,-.1,s*.038)
 for(const y of [.431,.49,.535])cylinder(trim,x,y,.011,.127,.019)
 box(blue,x,.112,.095,.232,.19,.386,.066)
 box(black,x,.049,.094,.24,.049,.396,.019)
 cylinder(trim,.208*s,1.621,.036,.071,.032,0,Math.PI/2)
 const curve=new T.CatmullRomCurve3([[.2*s,1.02,.183],[.276*s,.813,.16],[.294*s,.78,-.16],[.198*s,1.104,-.37]].map(a=>new T.Vector3(...a)))
 add(new T.TubeGeometry(curve,25,.016,8,false),white,0,0,0)
}
for(const s of [-1,1]){
 for(const [y,z] of [[1.38,-.052],[1.03,-.052],[.328,.026]])box(trim,s*.208,y,z,.038,.035,.32,.01)
 for(let j=0;j<3;j++)box(trim,.246*s,1.65+.051*j,-.308,.021,.017,.265,.005)
 box(white,.335*s,1.273,.01,.055,.119,.134)
 for(let j=0;j<7;j++)box(j<4?blue:trim,.366*s,1.31-j*.012,-.006,.006,.006,.091)
 box(white,.182*s,.71,.111,.111,.12,.08,.021)
 box(blue,.182*s,.731,.153,.086,.01,.007)
}
// Cloth piping, glove thumbs, stitched pockets and pack edging.
for(const s of [-1,1]){
 for(const y of [.409,.46,.58,.614])cylinder(white,s*.13,y,.012,.124,.021)
 for(const y of [.65,.77])box(trim,s*.182,y,.15,.107,.008,.009,.002)
 for(let i=0;i<3;i++)cylinder(i===1?blue:trim,s*.112,1.067+i*.071,.21,.026,.036,Math.PI/2)
 box(white,s*.21,1.23,-.46,.019,.666,.031,.008)
 box(trim,s*.21,1.415,-.458,.031,.028,.041,.004)
}
for(const y of [1.025,1.39])box(trim,0,y,-.469,.42,.017,.018,.006)
for(let i=0;i<6;i++)box(i%2?trim:black,-.095+.038*i,1.232,.298,.021,.032,.014,.003)
// Loose gathered hood around the glass, reinforced seams and a fabric harness.
for(const s of [-1,1]){
 const path=new T.CatmullRomCurve3([[.111*s,1.758,.211],[.191*s,1.694,.185],[.205*s,1.581,.17],[.183*s,1.489,.156],[.115*s,1.435,.126]].map(v=>new T.Vector3(...v)))
 add(new T.TubeGeometry(path,22,.024,10,false),white,0,0,0)
 const strap=new T.CatmullRomCurve3([[.21*s,.931,.145],[.193*s,1.23,.174],[.179*s,1.365,.135],[.18*s,1.42,-.01],[.16*s,1.383,-.19]].map(v=>new T.Vector3(...v)))
 add(new T.TubeGeometry(strap,26,.019,8,false),trim,0,0,0)
 for(const y of [1.051,1.324])box(trim,s*.192,y,.19,.061,.023,.019,.004)
 for(let k=0;k<7;k++)box(trim,s*.13,.075,.228-k*.043,.236,.011,.014,.003)
}
for(let j=0;j<4;j++)cylinder(j%2?trim:white,0,1.402+j*.013,.035,.206,.012)
batch(suit)
// Anonymous gallery figure. Local joint pivots keep the elbow and cuff connected.
const arms=[]
function joint(parent,x,y,z){
 const pivot=new T.Group(),geometry=new T.Group()
 parent.add(pivot);pivot.position.set(x,y,z);pivot.add(geometry)
 geometry.position.set(-x,-y,-z)
 return {pivot,geometry}
}
for(const s of [-1,1]){
 const shoulder=joint(suit,.238*s,1.35,.005)
 oval(white,.24*s,1.323,.01,.106,.115,.108)
 sleeve(white,.266*s,1.209,.016,.102,.345,-.08,s*.21)
 oval(white,.29*s,1.055,.035,.102,.097,.102)
 batch(shoulder.geometry)
 const elbow=joint(shoulder.geometry,.29*s,1.057,.035)
 sleeve(white,.291*s,.926,.101,.093,.316,-.43,s*.06)
 cylinder(trim,.294*s,.802,.151,.093,.061,-.43)
 for(const y of [.811,.841])cylinder(blue,s*.294,y,.15,.095,.008,-.43)
 batch(elbow.geometry)
 const wrist=joint(elbow.geometry,.294*s,.797,.156)
 // Curved fingers with reinforced pads and stitched knuckles.
 box(trim,s*.294,.737,.194,.108,.131,.14,.047,-.43)
 box(white,s*.344,.741,.19,.019,.084,.096,.009,-.43)
 for(let k=0;k<4;k++){
  const z=.163+.032*k
  const y=.665+.009*Math.abs(2-k)-.007*k
  const finger=new T.CatmullRomCurve3([
   [.302*s,.717,z-.017],[.304*s,y+.01,z],
   [.283*s,y-.024,z+.014],[.251*s,y-.033,z+.02]
  ].map(v=>new T.Vector3(...v)))
  add(new T.TubeGeometry(finger,14,.017,9,false),trim,0,0,0)
  oval(blue,.25*s,y-.033,z+.02,.025,.018,.016)
  oval(white,.316*s,y+.008,z,.009,.023,.014,-.31)
 }
 oval(trim,s*.237,.738,.236,.029,.058,.028,-.61)
 oval(blue,s*.226,.704,.266,.024,.028,.021,-.61)
 for(let i=-1;i<=1;i++)box(trim,s*.355,.738,.19+i*.021,.005,.056,.003,.001,-.43)
 batch(wrist.geometry)
 arms.push({side:s,shoulder:shoulder.pivot,elbow:elbow.pivot,wrist:wrist.pivot})
}
let poseTime=0,previousPose=-1
function pose(dt){
 const smooth=T.MathUtils.smoothstep
 if(view===4&&!hold&&!keys.size)poseTime+=Math.min(.35,dt)
 const u=matchMedia('(prefers-reduced-motion: reduce)').matches?0:
  smooth(poseTime,.55,3.2)-smooth(poseTime,5.1,8.7)
 if(Math.abs(previousPose-u)<.002)return
 previousPose=u
 for(const {side,shoulder,elbow,wrist} of arms){
  const lift=side===1?u:u*.24
  shoulder.rotation.set(-.09-lift*.29,0,side*(.02+.13*lift))
  elbow.rotation.set(-.23-lift*.99,-side*(.08+.41*lift),0,'YXZ')
  wrist.rotation.set(.08+.12*lift,-side*.31*lift,.17*side)
 }
 dirty=true;renderer.shadowMap.needsUpdate=true
 canvas.dataset.pose=u.toFixed(3)
}

// Static folded cloth held by the horizontal bar.
const fx=-.51,fz=0
cylinder(foil,fx,1.13,fz,.017,2.28)
cylinder(foil,fx-.516,2.205,fz,.012,1.055,0,Math.PI/2)
batch()
const banner=document.createElement('canvas');banner.width=950;banner.height=500
const ctx=banner.getContext('2d')
for(let i=0;i<13;i++){ctx.fillStyle=i%2?'#f9f5eb':'#c93330';ctx.fillRect(0,i*500/13,950,40)}
ctx.fillStyle='#172751';ctx.fillRect(570,0,380,270)
ctx.fillStyle='white'
for(let row=0;row<9;row++)for(let j=0;j<6-row%2;j++){
 const cx=601+j*63+(row%2)*31.5,cy=26+row*27
 ctx.beginPath()
 for(let k=0;k<10;k++){
  const a=k*Math.PI/5-Math.PI/2,r=k%2?5:13
  ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)
 }
 ctx.closePath();ctx.fill()
}
const flag=new T.PlaneGeometry(1.14,.8,65,48),fp=flag.attributes.position
for(let i=0;i<fp.count;i++){
 const u=flag.attributes.uv.getX(i),v=flag.attributes.uv.getY(i)
 fp.setXYZ(i,fx-1.1+u*1.09+.05*(1-v)*Math.sin(11*u),1.396+.809*v-.109*(1-u)*v+.043*Math.sin(7*u)*(1-v),fz+.056*Math.sin(19*u+v)+.027*Math.sin(37*v+u*9)+.031*Math.sin(29*u+4*v))
}
flag.computeVertexNormals()
const flagMap=new T.CanvasTexture(banner);flagMap.colorSpace=T.SRGBColorSpace
mesh(flag,new T.MeshStandardMaterial({map:flagMap,side:T.DoubleSide,roughness:1}))
field({scene,add,box,cylinder,batch,mat,height,photo:window.assets?.['AS11-40-5953']||'archive/AS11-40-5953.jpg',
 ready(){dirty=true;document.body.dataset.blanket='ready'}})
const eagle=new T.Group();scene.add(eagle)
for(const obj of scene.children)if(!landscape.has(obj))obj.userData.exhibit=true
new GLTFLoader().load(asset('eagle.glb'),gltf=>{
 const model=gltf.scene,bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())
 console.log('Display model bounds',size.toArray(),center.toArray())
 model.position.set(-center.x,-bounds.min.y,-center.z)
 const wrinkles=crinkles()
 model.traverse(obj=>{if(obj.isMesh){obj.castShadow=obj.receiveShadow=true;const m=obj.material
 m.metalness=.11
 if(m.color.r>m.color.b*2){
  m.bumpMap=wrinkles;m.bumpScale=.008;m.roughness=.46;m.metalness=.22
  m.color.setHex(0xcf9245)
 }}})
 eagle.add(model);eagle.scale.setScalar(6.8/size.y)
 eagle.position.set(-7.72,-.15,-2.65);eagle.rotation.y=.61;dirty=true
 renderer.shadowMap.needsUpdate=true

 document.body.dataset.ready='yes'
},undefined,()=>{$('hint').textContent='Eagle could not load. Open this scene from its HTTP server.'})
const stops=[
 [0,6.35,0,-.111,'Flag and bootprints','View Eagle'],
 [-1.8,10.35,.44,.136,'Eagle at rest','Walk the tracks'],
 [-2.16,4.17,-.17,-.59,'Tracks in the dust','Look back'],
 [5.3,-2.25,2.04,-.08,'Across Tranquility Base','See suit'],
 [-.11,1.74,-.85,-.14,'Surface suit study','See reflector'],
 [-2.37,8.64,.43,-.643,'Lunar reflector','See seismic experiment'],
 [-5.78,8.48,.094,-.363,'Passive seismic experiment','Flag view']
]
let view=0,x,z,yaw,pitch,drag,hold=false,last=0
function visit(i){
 pose.last=0;poseTime=0;previousPose=-1;dirty=true;view=i;[x,z,yaw,pitch]=stops[i]
 const frame=[5875,5875,5878,5875,5903,5952,5953][i]
 $('surfaceFilm').dataset.frame='AS11-40-'+frame
 $('surfaceFilm').textContent=frame>=5952?'Inspect equipment photograph':frame===5878?'Inspect bootprint':frame===5903?'Inspect suit photograph':'Inspect flag photograph'
 $('title').textContent=stops[i][4];$('next').textContent=stops[i][5]+' →'
}
visit(0)
$('next').onclick=()=>mode==='museum'?seat((section+1)%seats.length):visit((view+1)%stops.length)
$('reset').onclick=()=>visit(0)
$('photo').onclick=()=>{
 dirty=true;$('compare').hidden=!$('compare').hidden
 $('photo').textContent=$('compare').hidden?'NASA photograph':'Return to 3D'
 $('photo').textContent=$('compare').hidden?'NASA photograph':'Return to 3D'
}
const keys=new Set(),options=$('options')
let cueVersion=0,pausedAt=0,cueTimer,press,touchTimer
const walkable=()=>['van','room','surface'].includes(mode)
function cue(text){
 clearTimeout(cueTimer)
 $('cue').textContent=text
 $('cue').classList.toggle('show',!!text)
 const version=++cueVersion
 if(text)requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(version===cueVersion)cueTimer=setTimeout(()=>$('cue').classList.remove('show'),2700)
 }))
}
const audio=ambience($('sound'))
function pause(){
 if(options.open)return
 if(!$('compare').hidden){$('photo').click();return}
 keys.clear();hold=false;drag=null;cue('')
 pausedAt=performance.now()
 options.showModal();audio.pause(true)
}
function resume(){
 if(!options.open)return
 started+=performance.now()-pausedAt
 options.close();audio.pause(false);document.activeElement?.blur()
 dirty=true
}
options.oncancel=e=>{e.preventDefault();resume()}
options.addEventListener('click',e=>{if(e.target.closest('button'))resume()},true)
$('access').onclick=$('menu').onclick=pause
$('advance').onclick=()=>$('forward').click()
$('closePhoto').onclick=()=>$('photo').click()
onkeydown=e=>{
 if(options.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.code==='Escape'&&!e.repeat){e.preventDefault();pause();return}
 if(!$('compare').hidden||e.target.tagName==='BUTTON'&&e.target.offsetWidth>0&&['Space','Enter'].includes(e.code))return
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)$('forward').click();return}
 if(e.code==='KeyV'&&!$('next').hidden&&!e.repeat){$('next').click();return}
 if(e.code==='ArrowUp'||e.code==='ArrowDown')pitch=T.MathUtils.clamp(pitch+(e.code==='ArrowUp'?.06:-.06),-1.42,1.23)
 keys.add(e.code);dirty=true
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{keys.clear();hold=false;clearTimeout(touchTimer);press=drag=null}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]
 press=[...drag]
 if(walkable())touchTimer=setTimeout(()=>{hold=true;press=null},350)
}
canvas.onpointerup=()=>{if(press)pause()}
canvas.onlostpointercapture=()=>{drag=press=null;hold=false;clearTimeout(touchTimer)}
canvas.onpointermove=e=>{
 if(!drag)return
 if(press&&Math.hypot(e.clientX-press[0],e.clientY-press[1])>6){press=null;clearTimeout(touchTimer)}
 dirty=true;yaw-=(e.clientX-drag[0])*.003
 pitch=T.MathUtils.clamp(pitch-(e.clientY-drag[1])*.003,-1.42,1.23)
 drag=[e.clientX,e.clientY]
}
const bay=departure(),padRoom=departure(true),ride=departure(false,true)
const lift=tower(padRoom)
const museum=new T.Scene()
museum.add(new T.HemisphereLight(0xfffaf1,0xc9d8f0,2.75))
const bounce=new T.PointLight(0xe2efff,.48,3,1.5)
bounce.position.set(.63,2.16,.32)
museum.add(bounce)
const seats=[[0,1.72,.0,3.14,.39],[-.3,1.83,.42,1.83,.33],[.26,1.87,.46,-1.86,.34],[.34,1.75,.53,.3,-.16]]
// A museum view inset, not a registration of the actual hatch geometry.
const cabinImage=new T.WebGLRenderTarget(1536,1536)
const cabinLens=new T.PerspectiveCamera(89,1,.025,20)
const inset=new T.Mesh(new T.CircleGeometry(.785,80),new T.MeshBasicMaterial({map:cabinImage.texture,fog:false}))
inset.position.set(0,1.46,-2.773)
padRoom.add(inset)
const flightScene=passenger(museum,key=>window.assets?.[key]||'archive/'+key+'.jpg',audio)
const board=boarding(renderer,cam,padRoom,museum,inset,cabinLens,flightScene)
let section=0
function seat(index){
 section=index
 ;[x,,z,yaw,pitch]=seats[section]
 $('next').textContent='Cabin view '+(section+1)+' / 4 →'
 dirty=true
}
new GLTFLoader().load(asset('columbia.glb'),data=>{
 for(const part of data.scenes.slice(1))data.scene.add(part)
 data.scene.scale.setScalar(.01)
 data.scene.traverse(obj=>{
  if(obj.isMesh){obj.material.side=T.DoubleSide;obj.material.metalness=0;obj.material.roughness=.84;obj.material.map.anisotropy=4}
 })
 museum.add(data.scene);dirty=true
 cabinLens.position.set(...seats[0].slice(0,3))
 cabinLens.rotation.set(.39,Math.PI,0,'YXZ')
 renderer.setRenderTarget(cabinImage)
 renderer.render(museum,cabinLens)
 renderer.setRenderTarget(null)
 document.body.dataset.museum='yes'
},undefined,()=>{document.body.dataset.museum='error'})

const archival=key=>window.assets?.[key]||'archive/'+key+'.jpg'
const setFilm=film(archival)
$('surfaceFilm').onclick=()=>{
 $('inspect').dataset.frame=$('surfaceFilm').dataset.frame
 $('inspect').click()
}
let chapter=0,mode='',timer,started=0
let windowView,lean=0
const moon=journey.findIndex(j=>j[0]==='surface')
function openChapter(i){
 clearInterval(timer)
 chapter=i
 const [id,day,title,description,credit]=journey[i]
 setFilm(id)
 const previous=mode
 flightScene.reset();delete canvas.dataset.passenger
 audio.chapter(id==='launch'?'cabin':id);mode=id;dirty=true;hold=false;keys.clear()
 renderer.shadowMap.needsUpdate=true
 $('compare').hidden=true
 const isMoon=id==='surface',isVan=id==='van',scan=id==='museum',fly=id==='descent',archive=id!=="board"&&id!=="lift"&&id!=="road"&&id!=="room"&&!isMoon&&!isVan&&!fly&&!scan
 $('album').hidden=!archive
 $('surfaceFilm').hidden=!isMoon
 $('photo').hidden=!isMoon&&!isVan
 $('photo').textContent='NASA photograph'
 $('original').src=isVan?archival('0-4'):asset('as11-40-5875.jpg')
 $('compare').querySelector('p').textContent=isVan?'July 16, 1969. Door colors and curtains reference this view. Cabin furnishings are approximate.':'July 1969. The 3D view estimates perspective, distance and terrain.'
 $('original').alt=isVan?'NASA crew walkout and transfer van':'NASA surface photograph AS11-40-5875'
 $('compare').querySelector('h1').textContent=isVan?'S69-39956 · NASA':'AS11-40-5875 · NASA / Neil Armstrong'
 $('reset').hidden=!isMoon&&!isVan&&!scan
 $('jump').hidden=isMoon
 $("restart").hidden=i===0||i===journey.length-1
 $('back').hidden=i===0
 $('next').hidden=!isMoon&&!scan
 $('forward').textContent=i===journey.length-1?'Start again':i===moon-1?'Explore in 3D →':i===moon?'Reunion →':'Continue →'
 $('meta').textContent=scan?'SMITHSONIAN   /   3D COLLECTION':archive?'':'JULY 1969   /   '+(fly||id==='board'||id==='lift'||id==='road'?'CINEMATIC RECONSTRUCTION':'3D RECONSTRUCTION')
 $('title').textContent=title
 $('hint').textContent=archive?'':isMoon?'':description
 if(archive){
  $('date').textContent=day+' 1969    /    '+'APOLLO 11'
  $('headline').textContent=title;$('description').textContent=description
  $('credit').textContent='NASA  /  '+credit
  $('plate').alt=title
  if(id==='launch'){
   let j=0
   $('plate').src=archival('0-6')
   timer=setInterval(()=>{if(options.open)return;j=(j+1)%3;$('plate').src=archival('0-'+(j+6))},1450)
  }else $('plate').src=archival(id)
 }else if(scan)seat(0)
 else if(isMoon)visit(0)
 else if(id==='board'){
  lift(1);started=performance.now();board.start(0,previous==='room');yaw=0;pitch=0
 }
 else if(fly){windowView??=eagleCabin();yaw=0;pitch=0;lean=0;started=performance.now()}
 else if(id==='lift'){started=performance.now();yaw=0;pitch=0}
 else if(id==='room'){lift(1);x=0;z=11.93;yaw=0;pitch=-.075}
 else if(isVan){x=0;z=13.93;yaw=0;pitch=-.1}
 else {started=performance.now();if(id==='road'){yaw=-1.21;pitch=.085}}
 $('advance').textContent=i===journey.length-1?'Start again':i===0?'Begin →':'Continue →'
 $('help').textContent=archive?'Space to continue · Escape for options':(walkable()?'WASD or hold to walk. ':'')+'Drag to look around. '+(scan||isMoon?'V changes view. ':'')+'Space to continue. Tap or Escape for options.'
 cue(archive?'':id==='board'?'Reconstruction to museum scan':id==='lift'?'Imagined ascent · time compressed':id==='road'?'Imagined ride · time compressed':fly?'Reconstruction · Drag to look · A / D to lean':scan?'Drag to look · V changes view · Esc for options':(matchMedia('(pointer:coarse)').matches?'Hold to walk · drag to look · tap for options':'WASD to walk · drag to look · Esc for options'))
 prints.chapter(fly)
 for(const obj of scene.children)if(obj.userData.exhibit)obj.visible=!fly
}
$('jump').onclick=()=>openChapter(moon)
$("restart").onclick=()=>openChapter(0)
$('forward').onclick=()=>openChapter((chapter+1)%journey.length)
$('back').onclick=()=>openChapter(Math.max(0,chapter-1))
$('reset').onclick=()=>openChapter(chapter)
openChapter(location.hash==='#moon'?moon:0)

function loop(time){
 requestAnimationFrame(loop)
 const dt=Math.min(.18,(time-last)/1000);last=time
 if(options.open||!$('compare').hidden||!$('album').hidden){pose.last=time;return}
 const fov=mode==='descent'?(cam.aspect<1?80:65):mode==='museum'?83:(mode==='van'||mode==='room'||mode==='lift'||mode==='road')?62:cam.aspect<1?60:41
 if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
 if(mode==='museum'){
  if(!dirty)return
  dirty=false;cam.position.set(x,seats[section][1],z)
  cam.rotation.set(pitch,yaw,0,'YXZ')
  renderer.render(museum,cam)
  return
 }
 if(mode==='board'){
  if(document.body.dataset.museum!=='yes'){
   started=time
   if(document.body.dataset.museum==='error')openChapter(chapter+1)
   return
  }
  const state=board.frame(time-started,yaw,pitch)
  if(state==='seated'&&canvas.dataset.board!=='seated')cue('Liftoff · compressed reconstruction')
  canvas.dataset.board=state
  if(state==='done')openChapter(chapter+1)
  return
 }
 if(mode==='lift'){
  const u=T.MathUtils.clamp((time-started)/15500,0,1)
  const pan=T.MathUtils.smoothstep(u,.07,.36)-T.MathUtils.smoothstep(u,.54,.83)
  cam.position.set(0,lift(u)+1.59,11.93)
  cam.rotation.set(pitch-.075-.14*pan,yaw-1.26*pan,0,'YXZ')
  renderer.render(padRoom,cam)
  canvas.dataset.ascent=u.toFixed(4)
  if(u>=1){
   const lastYaw=yaw,lastPitch=pitch
   openChapter(chapter+1)
   yaw=lastYaw;pitch=lastPitch-.075
  }
  return
 }
 if(mode==='road'){
  const u=T.MathUtils.clamp((time-started)/19000,0,1)
  ride.userData.move(u)
  const sway=Math.sin(Math.PI*u)
  cam.position.set(-.56,1.99+.013*sway*Math.sin(51*u),-1.92)
  cam.rotation.set(pitch,yaw+.13*Math.sin(u*5),sway*.009*Math.sin(41*u),'YXZ')
  renderer.render(ride,cam)
  canvas.dataset.ride=u.toFixed(3)
  if(u>=1)openChapter(chapter+1)
  return
 }
 if(mode==='descent'){
  const t=T.MathUtils.clamp((time-started)/23000,0,1)
  const u=T.MathUtils.smoothstep(t,.05,.87)
  lean=T.MathUtils.clamp(lean+dt*.26*(Number(keys.has('KeyD'))-Number(keys.has('KeyA'))),-.136,.136)
  yaw=T.MathUtils.clamp(yaw+dt*(Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight'))),-1.04,.77)
  pitch=T.MathUtils.clamp(pitch,-.61,.56)
  const pan=yaw-.205*(1-T.MathUtils.smoothstep(u,.05,.35))
  const ease=1-(1-u)**2
  cam.position.set(2.4+6*(1-ease)+lean+.059*Math.sin(6*u),2.4+17*(1-ease)-.039*u,-14+46*(1-ease))
  cam.rotation.set(-.16+pitch-.096*Math.sin(u*Math.PI),pan+.21-.17*ease,0,'YXZ')
  renderer.render(scene,cam)
  windowView(renderer,cam,u,yaw,pitch,lean)
  canvas.dataset.windowTime=t.toFixed(4)
  canvas.dataset.lean=lean.toFixed(3)
  if(t>=1)openChapter(chapter+1)
  return
 }
 if(mode==='surface')pose(Math.min(.4,(time-(pose.last||time))/1000))
 pose.last=time
 if(!dirty&&!hold&&!keys.size)return
 dirty=false
 const f=Number(hold||keys.has('KeyW'))-Number(keys.has('KeyS'))
 const l=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
 yaw+=dt*(Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight')))
 const step=dt*1.26/Math.max(1,Math.hypot(f,l))
 const X=x+step*(l*Math.cos(yaw)-f*Math.sin(yaw)),Z=z-step*(f*Math.cos(yaw)+l*Math.sin(yaw))
 if(mode==='room'){z=T.MathUtils.clamp(Z,-1.63,12.85);x=T.MathUtils.clamp(X,-.94,.94)}else if(mode==='van'){
  z=T.MathUtils.clamp(Z,-3.94,14.24)
  const bound=z<1.46?.47:z>8?.81:1.06
  x=T.MathUtils.clamp(X,-bound,bound)
 }else if(Math.hypot(X,Z)<21&&sites.every(([a,b,r])=>Math.hypot(X-a,Z-b)>r)&&Math.hypot(X+7.72,Z+2.65)>4.5&&Math.hypot(X-1.27,Z-.54)>.59&&Math.hypot(X-fx,Z)>.38){x=X;z=Z}
 if(mode==="surface"&&!reflected&&eagle.children.length)captureVisor()
 audio.step(x,z)
 if(mode==="surface")prints.step(x,z,yaw)
 cam.position.set(x,mode==="room"?1.59:mode==="van"?1.59+.51*T.MathUtils.smoothstep(z,4.92,7.08)+.61*T.MathUtils.smoothstep(1.48-z,0,1.06):1.57+height(x,z),z)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 renderer.render(mode==="room"?padRoom:mode==="van"?bay:scene,cam)
 canvas.dataset.eye=[x,cam.position.y,z].map(n=>n.toFixed(3)).join(',')
 canvas.dataset.triangles=String(renderer.info.render.triangles)
 canvas.dataset.frames=String(1+Number(canvas.dataset.frames||0))
}
requestAnimationFrame(loop)
