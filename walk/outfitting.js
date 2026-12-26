import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Local facing is +Z. Build the printed pieces once and share one UV atlas.
function atlas(){
 const sheet=document.createElement('canvas')
 sheet.width=1024;sheet.height=1024
 const c=sheet.getContext('2d')
 let seed=63
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const labels=['04    /    YOU','03    /    MILO','ENTRY','CREW     01','KESTREL','SEAT   04','PASSENGER','K   •   01']
 labels.forEach((line,i)=>{
  c.save();c.translate(i%2*512,Math.floor(i/2)*256)
  c.fillStyle=i===2?'#e09b36':'#1d2b3c';c.fillRect(0,0,512,256)
  c.fillStyle=i===2?'#182332':'#eaf3f7'
  c.font='bold 30px monospace';c.fillText(i<2?'KESTREL    /    FLIGHT':'KESTREL   •   01',29,54)
  c.fillRect(30,72,448,3)
  c.font='bold 74px sans-serif';c.fillText(line,25,161,457)
  for(let j=0;j<90;j++)c.fillRect(30+3*j,196,1+rand()*2,15+rand()*16)
  c.fillStyle=i===2?'#142634':'#e9a340';c.fillRect(403,198,72,21)
  c.restore()
 })
 const texture=new T.CanvasTexture(sheet);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 return texture
}
function bakedShade(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(64,64,1,64,64,64)
 g.addColorStop(0,'#081427eb');g.addColorStop(.56,'#040e1e8c');g.addColorStop(1,'#07142700')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(canvas)
}
export function outfit(scene,loader,software){
 const group=new T.Group(),deck=new T.Group(),bins=new Map()
 scene.add(group);group.add(deck)
 const read=name=>{
  const m=loader.load(name);m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4;return m
 }
 const albedo=read('materials/blue.jpg'),normal=read('materials/normal.jpg'),arm=read('materials/arm.jpg')
 albedo.colorSpace=T.SRGBColorSpace
 const finish=(color,roughness,metalness,props={})=>new T.MeshStandardMaterial({color,roughness,metalness,...props})
 const enamel=finish(0xd3dce2,.51,.12,{normalMap:normal,normalScale:new T.Vector2(.16,.16)})
 const plate=finish(0xffffff,.72,.18,{map:albedo,normalMap:normal,roughnessMap:arm,normalScale:new T.Vector2(.44,.44)})
 if(software)enamel.normalMap=null
 const brushed=finish(0xacbbc7,.37,.46,{roughnessMap:arm,normalMap:normal,normalScale:new T.Vector2(.2,.2)})
 if(software){brushed.normalMap=null;brushed.roughnessMap=null}
 const seal=finish(0x19232d,.78,.02)
 const gold=finish(0xf39e34,.49,.16)
 const cloth=finish(0x465462,.94,.04)
 const lamp=new T.MeshBasicMaterial({color:0xe8faff})
 const decal=finish(0xffffff,.63,.04,{map:atlas()})
 const shade=new T.MeshBasicMaterial({map:bakedShade(),transparent:true,depthWrite:false})
 function part(material,geometry,x,y,z,rx=0,ry=0,rz=0,target=group){
  if(geometry.index)geometry=geometry.toNonIndexed()
  geometry.rotateX(rx);geometry.rotateY(ry);geometry.rotateZ(rz);geometry.translate(x,y,z)
  if(!bins.has(target))bins.set(target,new Map())
  const table=bins.get(target)
  if(!table.has(material))table.set(material,[])
  table.get(material).push(geometry)
 }
 function block(m,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0,target){
  part(m,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz,target)
 }
 function tile(id,x,y,z,w,h,rx=0,ry=0){
  const g=new T.PlaneGeometry(w,h)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(id%2+.01+.98*uv.getX(i))/2,1-(Math.floor(id/2)+.99-.98*uv.getY(i))/4)
  part(decal,g,x,y,z,rx,ry)
 }
 function pipe(m,points,r){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  part(m,new T.TubeGeometry(path,28,r,9,false),0,0,0)
 }
 // Every surface stays fixed in the vehicle or the walkway as the camera translates.
 const deckGeo=new T.PlaneGeometry(1.77,16.5)
 const uv=deckGeo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*9)
 part(plate,deckGeo,0,.002,8.25,-Math.PI/2,0,0,deck)
 for(let j=0;j<17;j++){
  block(seal,0,.004,j,1.77,.002,.012,0,0,0,0,deck)
  for(const s of [-1,1]){
   for(let k=0;k<6;k++)block(brushed,.81*s,.006,j+.074*k+.065,.083,.006,.023,0,0,0,0,deck)
   block(brushed,1.203*s,1.008,j,.065,.029,.94,.012,0,0,0,deck)
  }
 }
 // Door jamb. Segmented flange, dark gasket, countersunk fittings and grab loops.
 for(const [r,t,z,m] of [[.998,.018,.035,seal],[.973,.028,.079,brushed],[.894,.049,.093,enamel],[.843,.024,.079,seal],[.831,.013,.099,brushed]]){
  part(m,new T.TorusGeometry(r,t,10,80).scale(1,1.28,1),0,1.18,z)
 }
 for(let j=0;j<32;j++){
  const a=j*Math.PI/16,x=.949*Math.cos(a),y=1.18+1.214*Math.sin(a)
  part(seal,new T.CylinderGeometry(.026,.026,.009,12),x,y,.116,Math.PI/2)
  part(brushed,new T.CylinderGeometry(.018,.018,.014,6),x,y,.121,Math.PI/2,0,a)
  block(seal,x,y,.129,.019,.004,.002,0,0,0,a)
 }
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   block(enamel,1.148*s,.49+j*.82,.022,.25,.782,.04,.014)
   for(const k of [-1,1])block(brushed,(1.149+.085*k)*s,.78+j*.82,.05,.023,.023,.018,.006)
  }
  pipe(gold,[[1.11*s,1.01,.09],[1.11*s,1.056,.2],[1.11*s,1.45,.2],[1.11*s,1.52,.09]],.032)
  tile(s<0?2:3,s*1.143,1.78,.049,.214,.105)
  for(let i=0;i<4;i++){
   const q=.018*i
   pipe(i===2?gold:seal,[[s*(1.21-q),2.12,.066],[s*(1.15-q),2.32,.076],[s*.87,2.44+q,.064],[s*.61,2.48+q,.051]],.009)
  }
  for(let j=0;j<2;j++){
   block(brushed,s*.68,2.38,-.85-j*2.53,.065,.45,.055,.016)
   block(seal,s*.68,2.14,-.85-j*2.53,.84,.075,.141,.025)
   block(lamp,s*.68,2.102,-.85-j*2.53,.745,.02,.09,.01)
  }
  // Seat rear shells, recessed handholds and woven cargo pockets
  const x=.57*s,h=s<0?1.14:.91
  block(enamel,x,h,-1.329,.704,s<0?1.13:.69,.138,.067,-.17)
  block(plate,x,h,-1.252,.61,s<0?1.01:.62,.054,.026,-.17)
  block(seal,x,h+.202,-1.177,.395,.081,.056,.022,-.17)
  block(brushed,x,h+.192,-1.148,.34,.029,.026,.012)
  tile(s<0?1:0,x,h+.033,-1.21,.303,.145,-.17)
  block(cloth,x,h-.174,-1.208,.53,.2,.069,.023,-.17)
  block(seal,x,h-.097,-1.166,.54,.032,.018,.007)
  for(let j=-5;j<=5;j++)block(brushed,x+j*.043,h-.17,-1.166,.003,.134,.006)
  for(const k of [-1,1]){
   block(seal,x+.247*k,h,-1.172,.044,.59,.039,.014,-.17)
   block(gold,x+.247*k,h-.018,-1.136,.047,.081,.023,.009,-.17)
  }
  part(shade,new T.PlaneGeometry(1.65,2.36),x,.012,-1.81,-Math.PI/2)
  for(let j=0;j<5;j++){
   const z=-.61-j*.72
   block(plate,s*1.805,.59,z,.12,.455,.69,.026)
   block(brushed,s*1.773,2.283,z,.058,.071,.71,.02)
   for(const y of [1.15,1.96])block(seal,s*1.865,y,z,.047,.019,.705)
   tile(7,s*1.841,1.064,z,.196,.097,0,-s*Math.PI/2)
  }
  for(const y of [1.27,2.445]){
   block(brushed,s*.634,y,-4.283,1.26,.048,.14,.019)
   for(let i=0;i<8;i++)part(seal,new T.CylinderGeometry(.013,.013,.011,8),s*(i+.5)*.157,y,-4.209,Math.PI/2)
  }
  block(plate,s*1.523,1.823,-4.31,.299,1.188,.114,.046)
  tile(4,s*1.52,1.894,-4.24,.215,.11)
  block(enamel,s*1.211,1.063,-3.091,.103,.676,.345,.047)
  pipe(seal,[[s*1.02,.98,-3.22],[s*1.13,.63,-3.57],[s*1.55,.51,-3.86],[s*1.86,.53,-3.77]],.035)
 }
 for(let j=0;j<6;j++){
  const z=-.6-j*.72
  block(seal,0,2.57,z,1.18,.085,.688,.032)
  block(enamel,0,2.53,z,1.128,.077,.633,.032)
  for(const s of [-1,1])block(lamp,s*.485,2.484,z,.039,.016,.563)
 }
 for(const x of [-.76,0,.76]){
  block(seal,x,.805,-3.022,.725,.095,.142,.016)
  block(seal,x,1.383,-3.045,.744,.051,.289,.018)
  for(const k of [-1,1])for(const y of [.896,1.315])
   part(brushed,new T.CylinderGeometry(.009,.009,.02,6),x+.352*k,y,-2.94,Math.PI/2)
 }
 for(const [target,table] of bins)for(const [m,geos] of table){
  const mesh=new T.Mesh(mergeGeometries(geos),m)
  mesh.receiveShadow=m!==shade;mesh.castShadow=m!==shade&&m!==decal&&m!==lamp
  target.add(mesh)
 }
 return {group,deck}
}
