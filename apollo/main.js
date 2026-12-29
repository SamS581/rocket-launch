import {layers} from "./apron_data.js"
import {vista} from './vista.js'
import lunarLight from "./lunar_light.js"
import {dressed,finishDisplay} from './sheen.js'
import {renewed,mantle,fans} from './mare.js'
import {plain,groundSampler} from './plain.js'
import {foldedFlag} from './banner.js'
import {garment,shoulderPatch} from './garment.js'
import {field,sites} from './field.js'
import {eagleCabin} from './eagle_cabin.js'
import {passenger} from './passenger.js'
import {grains} from './grains.js'
import {ambience} from "./ambience.js"
import {film} from "./film.js"
import {boarding} from './boarding.js'
import {outcrop,rimScatter} from './rim.js'
import {fragment,texture} from './relief.js'
import {tower} from './tower.js'
import {regolith} from './regolith.js'
import {departure} from './van.js'
import {journey} from './journey.js'
import {drape} from './foil.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
let filmLandscape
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
// BasicShadowMap quantizes the low sun into conspicuous steps at arm's
// length. Reconstruct visibility between adjacent texels on software GPUs.
// Only the lunar key light opts in. Hardware retains Three's PCFSoft.
if(software){
 const sample='shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );'
 T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace(sample,`
  if(shadowRadius>1.49){
   vec2 st=shadowCoord.xy*shadowMapSize-.5;
   vec2 uv=(floor(st)+.5)/shadowMapSize, f=fract(st), d=1./shadowMapSize;
   float z=shadowCoord.z;
   shadow=mix(
    mix(texture2DCompare(shadowMap,uv,z),texture2DCompare(shadowMap,uv+vec2(d.x,0.),z),f.x),
    mix(texture2DCompare(shadowMap,uv+vec2(0.,d.y),z),texture2DCompare(shadowMap,uv+d,z),f.x),f.y);
  }else{${sample}}
 `)
}
let walkingSet=false,surfaceDetail=false
function resize(){
 dirty=true;cam.aspect=innerWidth/innerHeight
 cam.fov=cam.aspect<1?60:41;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,(software?(walkingSet?640:surfaceDetail?1240:880):1536)/innerWidth,1120/innerHeight))
 renderer.setSize(innerWidth,innerHeight)
}
onresize=resize;resize()
let seed=19690720
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const light=new T.DirectionalLight(0xfffcf8,5.85)
light.position.set(-32,7.8,3.6);light.target.position.set(-1,0,0)
light.castShadow=true;light.shadow.mapSize.setScalar(2048)
Object.assign(light.shadow.camera,{left:-14,right:14,bottom:-9,top:9,near:1,far:62})
light.shadow.camera.updateProjectionMatrix()
light.shadow.normalBias=.004;light.shadow.bias=-.00013
scene.add(light,light.target,new T.HemisphereLight(0xb3bdcc,0xfff8ef,.67))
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
 obj.castShadow=true;obj.receiveShadow=!material.userData.exposedCloth;parent.add(obj);return obj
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
const terrain=plain()
// Contact marks under the four low spots of the static museum mesh.
const groundMarks=[[-5.54,.56],[-10.86,-.38],[-9.98,-5.8],[-4.51,-4.82]]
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
 h+=mantle(x,z)+terrain.relief(x,z,broken)-Math.max(0,dist-65)*.017
 if(dressed&&dist>32){
  const bearing=Math.atan2(z,x)
  h+=T.MathUtils.smoothstep(dist,32,72)*(.42*Math.cos(bearing*9)+.31*Math.sin(bearing*13)+.84*reliefAt(x*.044,z*.044))
 }
 for(const [u,v] of groundMarks){
  const d=(x-u)**2+(z-v)**2
  if(d<1.44)return T.MathUtils.lerp(-.035+.009*broken,h,T.MathUtils.smoothstep(d,.34,1.44))
 }
 return h
}
const ground=new T.PlaneGeometry(2,2,256,256).rotateX(-Math.PI/2)
const {position,uv}=ground.attributes,colors=[]
const apron=new Int16Array(Uint8Array.from(atob(layers),c=>c.charCodeAt(0)).buffer)
function expand(u){return u*19+u**3*28+u**15*97}
for(let i=0;i<position.count;i++){
 const x=expand(position.getX(i)),z=expand(position.getZ(i))
 const h=height(x,z),fine=(rand()-.5)*.017
 position.setXYZ(i,x,h+fine+(renewed?apron[2*i]*.001:0),z);uv.setXY(i,x*.48,z*.48)
 const gray=(renewed?apron[2*i+1]*.001:1)*(.70+.28*reliefAt(.46*x,.46*z)+.18*rand()+.18*reliefAt(2.1*x,2.1*z))
 colors.push(.975*gray,gray,gray*1.04)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
const soil=new T.MeshStandardMaterial({map:map('dust.jpg',true),normalMap:map('grain.jpg'),normalScale:new T.Vector2(1.12,1.12),roughness:1,vertexColors:true})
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
const surfaceY=groundSampler(position,cells)
function walkingHeight(x,z){
 const radius=Math.hypot(x,z)
 if(!renewed||radius<=10)return height(x,z)
 if(radius>=10.8)return surfaceY(x,z)
 return T.MathUtils.lerp(height(x,z),surfaceY(x,z),T.MathUtils.smoothstep(radius,10,10.8))
}
const stoneShape=renewed?outcrop:fragment
const stone=[0x444349,0x666365,0x817d78,0x39383c].map(c=>mat(c))
const lunarFilm=grains(window.assets?.['AS11-40-5878']||'archive/AS11-40-5878.jpg',()=>{
 dirty=true;document.body.dataset.grains='ready'
})
const grain=renewed?lunarFilm:texture(11,false),contacts=groundMarks.map(([x,z])=>[x,z,.51])
for(const rock of stone){rock.bumpMap=grain;rock.bumpScale=.0009;rock.roughness=.97}
for(let i=0;i<2150;i++){
 const d=1+rand()**1.75*34,a=rand()*Math.PI*2
 const x=Math.cos(a)*d,z=Math.sin(a)*d
 const r=.009+.062*rand()**5+Math.max(0,d-5)*.02*rand()**9
 if(d<11.6)contacts.push([x,z,r])
 add(stoneShape(r,x,z),stone[i%4],x,surfaceY(x,z)-.06*r,z,rand()*.5,rand()*6)
}
function debris(x,z,r,rx,ry){
 if(Math.max(Math.abs(x),Math.abs(z))<11.6)contacts.push([x,z,r])
 add(stoneShape(r,x,z),stone[Math.floor(ry*4)%4],x,surfaceY(x,z)-.09*r,z,rx,ry)
}
terrain.scatter(debris)
fans(debris)
if(renewed)rimScatter(debris)
if(renewed){
 // Spatially cull full rock groups behind the eye. Keep the original
 // linear colors, face normals and roughness in one shared material.
 const blocks=new Map(),center=new T.Vector3()
 const stoneFinish=stone[0].clone()
 stoneFinish.color.setHex(0xffffff)
 stoneFinish.vertexColors=true
 // Use the same NASA soil contrast on the chipped faces and in the dust.
 stoneFinish.bumpScale=.005
 stoneFinish.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float fleck=texture2D(bumpMap,vBumpMapUv*.41).r-.502;
   float grit=texture2D(bumpMap,vBumpMapUv*1.7).r-.502;
   float mineral=clamp(1.+3.1*fleck+1.9*grit,.41,1.82);
   outgoingLight=(outgoingLight+diffuseColor.rgb*.098)*mineral;
   #include <opaque_fragment>
  `)
 }
 for(const [m,list] of buckets)for(const g of list){
  g.computeBoundingBox()
  g.boundingBox.getCenter(center)
  const key=Math.floor(center.x/7)+32*Math.floor(center.z/7)
  if(!blocks.has(key))blocks.set(key,[])
  const rgb=new Float32Array(3*g.attributes.position.count)
  for(let i=0;i<rgb.length;i+=3){
   m.color.toArray(rgb,i)
   if(g.userData.tone){
    const tint=.059*g.userData.tone[i/3]
    for(let k=i;k<i+3;k++)rgb[k]=rgb[k]*.58*g.userData.tone[i/3]+tint
   }
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3))
  blocks.get(key).push(g)
 }
 for(const list of blocks.values())mesh(mergeGeometries(list),stoneFinish)
 buckets.clear()
}else batch()
const landscape=new Set(scene.children)
const clods=map("clods.jpg")
const prints=regolith(soil,rand,contacts,renderer,lunarFilm,renewed?map("mare.jpg"):null,dressed?map("underfoot.jpg"):null,clods,map("chips.jpg"))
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
 const geo=new T.CylinderGeometry(r*.97,r,h,34,48)
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),v=p.getY(i)/h
  // Oblique compression darts with short, tapering valleys.
  const phase=x*17+y*12, twist=a+phase
  let f=1+.078*Math.cos(5*v)+.022*Math.sin(5*twist+6*v)
  for(let k=0;k<7;k++){
   const t=twist+k*2.39
   const d=(v+.42-.137*k+.069*Math.sin(t)+.023*Math.sin(3*t+phase))*(19+6*Math.cos(k))
   f+=(.65+.35*Math.cos(2*t+v*6))*(.056*Math.exp(-d*d)-.088*Math.exp(-((d-.96)**2)*2))
  }
  f+=.014*Math.sin(81*v+3*Math.sin(5*a)+phase)+.009*Math.sin(11*a+17*v)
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
 }
}
box(trim,0,1.211,-.29,.486,.785,.314,.066,.056)
box(white,0,1.224,-.321,.469,.746,.29,.063,.056)
box(white,0,1.696,-.323,.46,.216,.281,.044,.04)
for(const y of [.98,1.52,1.59])box(trim,0,y,-.344,.486,.027,.268,.01)
garment({add,box,oval,cylinder,white,trim,black,foil,blue,mat})
cylinder(trim,0,1.416,.035,.191,.102)
oval(white,0,1.61,.041,.211,.229,.232)
oval(black,0,1.615,.105,.203,.181,.139)
const visor=new T.MeshBasicMaterial({color:0xffe2b2})
// Dark amber glass retains a little ambient light even above the horizon.
visor.onBeforeCompile=shader=>{
 const glass='varying float glassFacing;\n'
 shader.vertexShader=glass+shader.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  glassFacing=abs(dot(normalize(normalMatrix*normal),normalize(mvPosition.xyz)));
 `)
 shader.fragmentShader=glass+shader.fragmentShader
 shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_fragment>',`
  #include <envmap_fragment>

  // Low, cool veil over the sky and warm dust in the lower glass.
  #ifdef USE_ENVMAP
   float sky=smoothstep(-.21,.16,normalize(reflectVec).y);
   // Angle-dependent amber edge.
   float rim=pow(1.-clamp(glassFacing,0.,1.),3.);
   outgoingLight=outgoingLight*vec3(1.13,.94,.78)+mix(vec3(.024,.019,.013),vec3(.008,.014,.016),sky);
   outgoingLight+=vec3(.085,.046,.016)*rim;
  #endif
 `)
}
let reflected=false
function captureVisor(){
 const probe=new T.WebGLCubeRenderTarget(512,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const eye=new T.CubeCamera(.05,100,probe)
 eye.position.copy(suit.position);eye.position.y+=1.61
 // The camera-side observer is part of the one-time reflection only.
 // Share existing geometry and keep the ordinary walking scene untouched.
 const observer=suit.clone()
 observer.position.set(-2.52,height(-2.52,2.85),2.85)
 observer.rotation.y=Math.atan2(suit.position.x+2.52,suit.position.z-2.85)
 // Lift the white silhouette in the small backlit reflection, as in
 // AS11-40-5903. This tonal adjustment is only for the reflected image.
 const pale=white.clone()
 pale.emissive.setHex(0x99968b)
 observer.traverse(o=>{
  if(o.material===visor)o.material=black
  else if(o.material===white||o.material===trim)o.material=pale
 })
 scene.add(observer)
 suit.visible=false
 renderer.shadowMap.needsUpdate=true
 try{eye.update(renderer,scene)}
 finally{scene.remove(observer);suit.visible=true;pale.dispose()}
 visor.envMap=probe.texture;visor.needsUpdate=true
 renderer.shadowMap.needsUpdate=true
 reflected=true
}
add(new T.SphereGeometry(1,64,40).scale(.19,.178,.166),visor,0,1.609,.171)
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
 box(white,.182*s,.71,.111,.111,.12,.08,.021)
 box(blue,.182*s,.731,.153,.086,.01,.007)
}
// Cloth piping, glove thumbs, stitched pockets and pack edging.
for(const s of [-1,1]){
 for(const y of [.409,.46,.58,.614])cylinder(white,s*.13,y,.012,.124,.021)
 for(const y of [.65,.77])box(trim,s*.182,y,.15,.107,.008,.009,.002)
 box(white,s*.21,1.23,-.46,.019,.666,.031,.008)
 box(trim,s*.21,1.415,-.458,.031,.028,.041,.004)
}
for(const y of [1.025,1.39])box(trim,0,y,-.469,.42,.017,.018,.006)
// Loose gathered hood around the glass, reinforced seams and a fabric harness.
for(const s of [-1,1]){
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
 const cap=new T.SphereGeometry(1,28,20), cp=cap.attributes.position
 for(let i=0;i<cp.count;i++){
  const x=cp.getX(i),y=cp.getY(i),z=cp.getZ(i)
  const d=11*z+7*y+s*3*x
  const r=1+.021*Math.sin(d+2*Math.sin(4*x))+.009*Math.sin(2*d+6*x)+.012*Math.sin(17*y+4*z)
  cp.setXYZ(i,.108*r*x,.116*r*y,.11*r*z)
 }
 cap.computeVertexNormals()
 add(cap,white,.24*s,1.323,.01)
 sleeve(white,.266*s,1.209,.016,.102,.345,-.08,s*.21)
 oval(white,.29*s,1.055,.035,.102,.097,.102)
 batch(shoulder.geometry)
 if(s===1)shoulderPatch(shoulder.geometry)
 const elbow=joint(shoulder.geometry,.29*s,1.057,.035)
 sleeve(white,.291*s,.926,.101,.093,.316,-.43,s*.06)
 cylinder(trim,.294*s,.802,.151,.093,.061,-.43)
 for(const y of [.811,.841])cylinder(blue,s*.294,y,.15,.095,.008,-.43)
 batch(elbow.geometry)
 const wrist=joint(elbow.geometry,.294*s,.797,.156)
 // Curved fingers with reinforced pads and stitched knuckles.
 oval(trim,s*.294,.736,.194,.06,.083,.076,-.43)
 oval(white,s*.339,.741,.19,.016,.059,.058,-.43)
 for(let k=0;k<4;k++){
  const z=.163+.032*k
  const y=.665+.009*Math.abs(2-k)-.007*k
  const finger=new T.CatmullRomCurve3([
   [.302*s,.717,z-.017],[.304*s,y+.01,z],
   [.283*s,y-.024,z+.014],[.251*s,y-.033,z+.02]
  ].map(v=>new T.Vector3(...v)))
  add(new T.TubeGeometry(finger,14,.0185,9,false),trim,0,0,0)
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
// Offline fabric visibility, fixed in the cloth's rest frame. Avoid shading
// the live reflection or darkening the printed shoulder patch.
function shadeFigure(){
 const light=atob(lunarLight),parts=[]
 let count=0
 suit.traverse(o=>{
  if(o.isMesh){parts.push(o);count+=o.geometry.attributes.position.count}
 })
 if(count!==light.length){console.warn('Rebuild lunar_light.js for this mesh');return}
 let offset=0
 for(const {geometry:g,material:m} of parts){
  const p=g.attributes.position
  if(m!==visor&&!m.map){
   const color=new Uint8Array(3*p.count)
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const grain=Math.sin(49*x+36*y)*Math.cos(43*z-21*y)+.45*Math.sin(153*z+91*y)
    const dust=1-T.MathUtils.smoothstep(y+.05*grain,.13,.69)
    const cloth=m===white||m===trim||m.userData.exposedCloth
    const fade=cloth?.84+.045*grain-dust*.43:.94
    // Broad flat front panels have only edge samples. Limit spill from the piping.
    const visibility=light.charCodeAt(offset+i)
    const panel=y>1.12&&y<1.33&&z>.28&&Math.abs(x)<.14
    const value=(panel?145+.4*visibility:visibility)*fade
    color.set([value*(1-.045*dust),value*(1-.017*dust),value],i*3)
   }
   g.setAttribute('color',new T.BufferAttribute(color,3,true))
   m.vertexColors=true
  }
  offset+=p.count
 }
}
shadeFigure()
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

// Static folded cloth follows the sloping upper edge in AS11-40-5875.
const fx=-.51,fz=0
cylinder(foil,fx,1.13,fz,.017,2.28)
cylinder(foil,fx-.55,2.115,fz,.009,1.115,0,Math.PI/2+.162)
batch()
foldedFlag(mesh,fx,fz)
const crease=dressed?map("creases.jpg"):null
const foldMap=field({crease,scene,add,box,cylinder,batch,mat,height,photo:window.assets?.['AS11-40-5953']||'archive/AS11-40-5953.jpg',
 ready(){dirty=true;document.body.dataset.blanket='ready'}})
const eagle=new T.Group();scene.add(eagle)
for(const obj of scene.children)if(!landscape.has(obj))obj.userData.exhibit=true
new GLTFLoader().load(asset('eagle.glb'),gltf=>{
 const model=gltf.scene,bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())
 console.log('Display model bounds',size.toArray(),center.toArray())
 model.position.set(-center.x,-bounds.min.y,-center.z)
 model.traverse(obj=>{if(obj.isMesh&&gltf.parser.associations.has(obj)){obj.castShadow=obj.receiveShadow=true;const m=obj.material
 if(dressed)finishDisplay(gltf,obj,crease,foldMap)
 else drape(m,foldMap)
 }})
 eagle.add(model);eagle.scale.setScalar(6.8/size.y)
 eagle.position.set(-7.72,-.065,-2.65);eagle.rotation.y=.61;dirty=true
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
 else if(fly){filmLandscape??=vista(soil,clods,reliefAt);windowView??=eagleCabin();yaw=0;pitch=0;lean=0;started=performance.now()}
 else if(id==='lift'){started=performance.now();yaw=0;pitch=0}
 else if(id==='room'){lift(1);padRoom.userData.reflectGlass?.(renderer);x=0;z=11.93;yaw=0;pitch=-.075}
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
 // Limit fill cost only during software-rendered walking. Restore on release,
 // including touch cancellation, focus loss and chapter changes.
 const moving=!!(software&&(mode==="room"||mode==="van"||mode==="surface")&&(hold||keys.has("KeyW")||keys.has("KeyS")||keys.has("KeyA")||keys.has("KeyD")))
 const detail=!!(software&&mode==='surface'&&!moving)
 if(moving!==walkingSet||surfaceDetail!==detail){
  walkingSet=moving;surfaceDetail=detail
  light.shadow.radius=detail?1.5:1
  resize()
 }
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
  ride.userData.glance(u)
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
  // Artistic downward framing through the separately rendered reveal.
  cam.rotation.x-=.54-.36*T.MathUtils.smoothstep(u,.38,.97)
  renderer.render(filmLandscape,cam)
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
 cam.position.set(x,mode==="room"?1.59:mode==="van"?1.59+.51*T.MathUtils.smoothstep(z,4.92,7.08)+.61*T.MathUtils.smoothstep(1.48-z,0,1.06):1.57+walkingHeight(x,z),z)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 if(mode==="van")bay.userData.sitter?.(z)
 if(mode==="van")bay.userData.frameCabin(cam)
 renderer.render(mode==="room"?padRoom:mode==="van"?bay:scene,cam)
 canvas.dataset.eye=[x,cam.position.y,z].map(n=>n.toFixed(3)).join(',')
 canvas.dataset.triangles=String(renderer.info.render.triangles)
 canvas.dataset.frames=String(1+Number(canvas.dataset.frames||0))
}
requestAnimationFrame(loop)
