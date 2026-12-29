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
 add(head,figure(...skin),0xffffff)
 for(const s of [-1,1]){
  oval(0xd7bba5,s*.034,0,.093,.014,.012,.014)
  oval(0x53382b,s*.034,.001,.106,.0058,.0058,.002)
  oval(0x171617,s*.034,.001,.107,.0034,.0035,.0017)
  oval(0xf2dfcf,s*.034-.002,.003,.109,.0011,.0011,.0007)
  cord([[s*.014,.018,.116],[s*.033,.021,.113],[s*.048,.021,.108],[s*.059,.016,.099]],.0038,0x49342a)
 }
 // Soft lining in the gap between neck and costume.
 for(const [r,y,c] of [[.114,1.849,0x312733],[.135,1.843,0x382829],[.147,1.84,0x58352d]]){
  solid(new T.TorusGeometry(r,.014,10,56).scale(1,.9,1),c,0,y,-.104,Math.PI/2+.123)
 }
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
 for(const s of [-1,1]){
  oval(ink,s*.087,-.006,-.014,.03,.095,.086)
  oval(0x343239,s*.105,-.009,-.013,.018,.069,.056)
  cord([[s*.065,.091,.068],[s*.082,.043,.072],[s*.079,-.034,.057],[s*.055,-.096,.049],[s*.024,-.137,.038]],.009,ink)
  cord([[s*.065,.091,.068],[s*.071,.112,-.015],[s*.064,.067,-.102],[s*.054,-.036,-.116]],.003,0x91867a)
  cord([[s*.092,-.035,.026],[s*.087,-.064,.089],[s*.054,-.06,.131]],.0028,ink)
  oval(ink,s*.05,-.06,.131,.014,.009,.008)
 }
 const skull=mergeGeometries(head)
 skull.rotateZ(.058).rotateY(.19).rotateX(-.14).translate(-.014,1.973,-.174)
 return [mergeGeometries(body),skull]
}
