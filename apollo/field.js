import {finish as finishFoil} from './sheen.js'
import * as T from 'three'
import {crinkles} from './foil.js'

// Original, static gallery silhouettes after JSC photographs 5952 and 5953.
// These visitor-scale props compress the distances around the landing site.
export const sites=[[-3.3,6.6,.58],[-6,5.7,1.23]]
export function field({crease,scene,add,box,cylinder,batch,mat,height,photo,ready}){
 const silver=mat(0xb6b4ac,.51,.25),dark=mat(0x2e3030),rim=mat(0x7d7976,.68,.16)
 const foil=mat(0xc37952,.49,.28),white=mat(0xc8c5b8),glass=mat(0x263032,.23,.14)
 foil.side=T.DoubleSide;foil.map=blanket(photo,ready)
 const wrinkles=crinkles()
 foil.bumpMap=wrinkles;foil.bumpScale=.004
 if(crease)finishFoil(foil,crease,foil.map,true)
 function finish(i,angle){
  const [x,z]=sites[i],group=new T.Group()
  batch(group)
  group.position.set(x,height(x,z)-.012,z)
  group.rotation.y=angle
  scene.add(group)
 }
 function bar(c,r,...points){
  add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),18,r,7),c,0,0,0)
 }
 // Pale low plinth, bright blanket edge and a dark tiled face.
 box(white,0,.068,0,.715,.124,.754,.022)
 box(silver,0,.139,0,.759,.034,.793)
 box(rim,0,.321,0,.64,.072,.703,.01,.49)
 box(glass,0,.361,.021,.602,.017,.687,.006,.49)
 for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
  const t=k*.072
  cylinder((j+k)%3?dark:glass,j*.064,.378-t*Math.sin(.49),.031+t*Math.cos(.49),.027,.009,.49)
 }
 for(const s of [-1,1]){
  box(silver,.328*s,.326,0,.037,.092,.725,.005,.49)
  box(white,.288*s,.262,-.198,.042,.247,.158)
  bar(silver,.014,[s*.335,.134,-.31],[s*.329,.345,-.356],[s*.322,.565,-.333],[s*.206,.57,-.324])
  for(let i=-3;i<=3;i++)cylinder(dark,s*.35,.327-i*.042,i*.079,.011,.013,0,Math.PI/2)
 }
 finish(0,-.4)
 // Copper-colored folds between two dark wings, with silver crosspieces.
 box(rim,0,.09,0,.614,.195,.73,.017)
 const wrap=new T.CylinderGeometry(.282,.335,.48,64,22)
 const p=wrap.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),y=p.getY(i)
  const f=1+.041*Math.cos(13*a+2*y)+.028*Math.sin(21*a-7*y)+.016*Math.cos(7*a+37*y)
  p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)
 }
 wrap.computeVertexNormals()
 add(wrap,foil,0,.397,0)
 cylinder(silver,0,.65,0,.258,.025)
 cylinder(rim,0,.712,0,.086,.112)
 cylinder(silver,0,.803,0,.055,.117)
 bar(white,.016,[0,.82,0],[-.12,1.13,0],[-.27,1.53,0])
 for(const s of [-1,1]){
  box(silver,.364*s,.214,0,.066,.094,.77,.006)
  for(let i=0;i<2;i++){
   const x=s*(.563+i*.354)
   box(rim,x,.224,.003,.35,.041,.751,.005)
   box(glass,x,.247,.003,.33,.012,.725,.003)
   for(let k=-3;k<=3;k++)box(dark,x,.254,k*.095,.317,.006,.006,0)
   for(const t of [-1,1])box(silver,x,.247,t*.383,.354,.037,.023,.004)
  }
  for(const t of [-1,1])box(white,.338*s,.114,t*.305,.079,.257,.073,.01)
  bar(foil,.005,[.229*s,.485,0],[.33*s,.526,-.06],[.465*s,.351,-.14],[.524*s,.26,-.16])
  for(let j=-4;j<=4;j++){
   box(dark,s*.341,.261,j*.072,.021,.016,.038,.004)
   box(silver,s*.477,.258,j*.082,.186,.009,.003,0)
  }
  box(silver,.12*s,.728,0,.018,.206,.025,.003)
  bar(silver,.008,[.12*s,.82,0],[.16*s,.859,0],[.17*s,.869,.11],[.171*s,.807,.119])
  cylinder(foil,.169*s,.802,.12,.017,.021)
 }
 for(let i=0;i<9;i++){
  const a=i*2.4
  const sheet=new T.PlaneGeometry(.197,.233,8,8)
  const q=sheet.attributes.position
  for(let j=0;j<q.count;j++)q.setZ(j,.016*Math.sin(i+j*4)+.013*Math.cos(j*3))
  sheet.computeVertexNormals()
  add(sheet,foil,.308*Math.sin(a),.285,.308*Math.cos(a),-.43,a,0)
 }
 finish(1,.21)
 return foil.map
}

// Local contrast of the copper folds only. Retain the original NASA scan
// for the light table. A white placeholder leaves the fallback tint intact.
function blanket(url,ready){
 const n=256,bytes=new Uint8Array(n*n*4).fill(255)
 const map=new T.DataTexture(bytes,n,n)
 map.wrapS=map.wrapT=T.MirroredRepeatWrapping
 map.repeat.set(5,1)
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.needsUpdate=true
 const scan=new Image()
 scan.onload=()=>{
  const sheet=document.createElement('canvas')
  sheet.width=sheet.height=n
  const ctx=sheet.getContext('2d')
  ctx.drawImage(scan,1720,2640,490,355,0,0,n,n)
  const source=ctx.getImageData(0,0,n,n).data
  for(let i=0;i<source.length;i+=4){
   const v=source[i]
   const value=Math.min(255,Math.max(42,Math.round(151+(v-89)*1.67)))
   bytes[i]=bytes[i+1]=bytes[i+2]=value
  }
  map.needsUpdate=true
  ready()
 }
 scan.src=url
 return map
}
