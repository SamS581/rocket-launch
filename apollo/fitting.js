import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {figure} from './attendant.js'
import {skin} from './sitter_skin.js'
import {recliner} from './recliner.js'

// A fictional sitter in the preparation room. Keep the two meshes in
// chair space for the Blender visibility bake.
export function fitting(contact=()=>{}){
 const body=[],head=[]
 function add(list,g,color,x=0,y=0,z=0){
  g.translate(x,y,z)
  const p=g.attributes.position,c=new T.Color(color),tones=[],t=g.attributes.color
  for(let i=0;i<p.count;i++){
   let a=p.getX(i),b=p.getY(i),d=p.getZ(i)
   if(list===body){
    // Relax one elbow, offset the knees and let the feet fall outward.
    const side=Math.sign(a)
    const knee=T.MathUtils.smoothstep(d,.31,.64)*(1-T.MathUtils.smoothstep(b,1.28,1.4))
    const arm=T.MathUtils.smoothstep(Math.abs(a),.23,.35)*T.MathUtils.smoothstep(b,1.31,1.45)
    a+=side*knee*(.027+.018*side+Math.max(d-.75,0)*.33)
    d+=knee*side*.018+arm*.046*side
    b-=arm*.018*T.MathUtils.smoothstep(d,.38,.53)
    const lean=T.MathUtils.smoothstep(b,1.32,1.87)
    d-=.061*lean
    a-=.019*lean
    a+=side*.019*T.MathUtils.smoothstep(b,1.46,1.65)*T.MathUtils.smoothstep(Math.abs(a),.21,.32)
    p.setXYZ(i,a,b,d)
   }
   tones.push(c.r*(t?.getX(i)??1),c.g*(t?.getY(i)??1),c.b*(t?.getZ(i)??1))
  }
  g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
  g.deleteAttribute('uv')
  g.computeVertexNormals()
  if(!g.index)g.setIndex(Array.from({length:p.count},(_,i)=>i))
  list.push(g)
 }
 function solid(g,c,x,y,z,rx=0,ry=0){
  add(body,g.rotateX(rx).rotateY(ry),c,x,y,z)
 }
 function box(c,x,y,z,w,h,d,r,ry){
  solid(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,0,ry)
 }
 function touch(u,y,v,w,d){
  const side=Math.sign(u)
  if(y<.6){
   u+=side*(.027+.018*side+Math.max(v-.75,0)*.33)
   v+=side*.018
   contact(u,.564,v,.29,.52)
  }
  contact(u,y,v,w,d)
 }
 recliner({solid,box,contact:touch,customHead:true},0,0)
 // Topstitched cloth edging and short, wrinkled thigh pocket flaps.
 function braid(points,r,c){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  solid(new T.TubeGeometry(path,24,r,6),c,0,0,0)
 }
 for(const side of [-1,1]){
  for(const shift of [0,.008]){
   braid([[.19*side,1.792,-.063],[.251*side,1.757+shift,.031],
    [.286*side,1.645+shift,.058],[.23*side,1.528,.027]],.004+shift*.28,shift?0xb9ae9d:0xe9e6dd)
   braid([[.108*side,1.389,.316+shift],[.158*side,1.392,.327+shift],
    [.229*side,1.367,.336+shift],[.284*side,1.315,.336+shift]],.004,shift?0xb9ae9d:0xe9e6dd)
  }
  braid([[.082*side,1.197,.651],[.105*side,1.079,.721],
   [.132*side,.962,.761],[.129*side,.792,.768]],.005,0xcdbfae)
 }
 const ink=0x22212a,cloth=0xe5dfcd
 function oval(c,x,y,z,w,h,d){
  add(head,new T.SphereGeometry(1,18,12).scale(w,h,d),c,x,y,z)
 }
 function cord(points,r,c){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  add(head,new T.TubeGeometry(path,20,r,6),c)
 }
 // Keep the CC0 face anonymous. Vary the painted undertone at the
 // cheeks, jaw and sockets, without sampling a portrait.
 const face=figure(...skin)
 const skinPos=face.attributes.position,pigment=face.attributes.color
 for(let i=0;i<skinPos.count;i++){
  const x=Math.abs(skinPos.getX(i)),y=skinPos.getY(i),z=skinPos.getZ(i)
  const bloom=(a,b,w,h)=>Math.exp(-(((x-a)/w)**2+((y-b)/h)**2))
  const flush=bloom(.046,-.027,.029,.018)+.63*bloom(0,-.033,.012,.01)
  const socket=bloom(.034,.006,.024,.014)
  const beard=T.MathUtils.smoothstep(-y,.038,.098)*T.MathUtils.smoothstep(z,.04,.092)
  const v=1-.21*socket-.1*beard
  pigment.setXYZ(i,pigment.getX(i)*v*(1+.104*flush-.09*beard),
   pigment.getY(i)*v*(1-.075*flush),pigment.getZ(i)*v*(1+.11*beard))
 }
 add(head,face,0xffffff)
 for(const s of [-1,1]){
  oval(0xd7bba5,s*.034,0,.093,.014,.012,.014)
  oval(0x53382b,s*.034,.001,.106,.0058,.0058,.002)
  oval(0x171617,s*.034,.001,.107,.0034,.0035,.0017)
  oval(0xf2dfcf,s*.034-.002,.003,.109,.0011,.0011,.0007)
  // Tapered brow, lash line and shallow crease above each eye.
  for(let k=0;k<4;k++){
   const h=.002*k
   cord([[s*.014,.016+h,.116],[s*.03,.02+h,.114],[s*.047,.019+h*.68,.108],
    [s*.059,.014+h*.18,.1]],.0012, k===3?0x745039:0x462e23)
  }
  cord([[s*.021,-.001,.104],[s*.03,.005,.106],[s*.039,.005,.106],[s*.047,.001,.103]],.001,0x59362b)
 }
 // Continuous ruched cloth from the upper chest to the neck.
 const bib=new T.CylinderGeometry(1,1,1,64,14,true)
 const clothPos=bib.attributes.position
 for(let i=0;i<clothPos.count;i++){
  const u=clothPos.getY(i)+.5,a=Math.atan2(clothPos.getX(i),clothPos.getZ(i))
  const fold=.006*Math.sin(a*10+u*3)+.004*Math.cos(19*a-5*u)
  const radius=.207-.124*u+fold+.009*Math.sin(15*u+Math.sin(a*4))
  clothPos.setXYZ(i,Math.sin(a)*radius,1.743+.107*u-.026*Math.cos(a)+fold,
    -.099+radius*Math.cos(a)*.94)
 }
 solid(bib,0xeee9dd,0,0,0)
 for(const [r,y,c] of [[.104,1.859,0x392625],[.127,1.85,0x88432e],[.143,1.838,0xa35231],[.159,1.824,0xdfd5ba]]){
  solid(new T.TorusGeometry(r,.011,10,56),c,0,y,-.099,Math.PI/2+.172)
 }
 // Dark knit liner fades into the hood below the chin.
 oval(0x28242a,0,-.128,-.018,.081,.084,.092)
 // Soft two-tone cap. The leading edge follows the brow and temples.
 const cap=new T.SphereGeometry(1,44,18,0,2*Math.PI,0,Math.PI*.5)
 const p=cap.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i))
  const u=1-cap.attributes.uv.getY(i)
  const angle=u*(1.149+1.291*T.MathUtils.smoothstep(Math.abs(a),.62,1.98))
  const r=Math.sin(angle)*(.104+.002*Math.sin(13*a+u*6)*u)
  p.setXYZ(i,r*Math.sin(a),.147*Math.cos(angle),.009+1.39*r*Math.cos(a))
 }
 cap.computeVertexNormals()
 add(head,cap,cloth)
 const hem=[]
 for(let j=0;j<=44;j++)hem.push([p.getX(810+j),p.getY(810+j),p.getZ(810+j)])
 cord(hem,.0023,0xc6bca8)
 for(const s of [-1,1]){
  oval(ink,s*.081,-.009,-.014,.032,.093,.086)
  oval(0x343239,s*.098,-.009,-.013,.018,.071,.056)
  cord([[s*.065,.091,.068],[s*.082,.043,.072],[s*.079,-.034,.057],[s*.055,-.096,.049],[s*.024,-.137,.038]],.009,ink)
  cord([[s*.065,.091,.068],[s*.071,.112,-.015],[s*.064,.067,-.102],[s*.054,-.036,-.116]],.003,0x91867a)
  cord([[s*.092,-.035,.026],[s*.087,-.064,.089],[s*.054,-.06,.131]],.0028,ink)
  oval(ink,s*.05,-.06,.131,.014,.009,.008)
 }
 const skull=mergeGeometries(head)
 skull.scale(1.045,1.045,1.045).rotateX(-.15).rotateZ(.039).rotateY(.95).translate(-.012,1.997,-.155)
 return [mergeGeometries(body),skull]
}
