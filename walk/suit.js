import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Tailored seated suit. Each row is height, half-width, depth, center Z.
// A varying radius around the rings gives the fabric folds without a displacement shader.
function garment(rows,fold=.004){
 const geo=new T.BufferGeometry(),p=[],uv=[],idx=[]
 const sides=32
 for(let j=0;j<rows.length;j++){
  const [h,w,d,z]=rows[j]
  for(let i=0;i<=sides;i++){
   const a=2*Math.PI*i/sides
   const r=fold*(Math.sin(6*a+.9*j)+.6*Math.cos(11*a-.68*j))
   p.push(Math.cos(a)*(w+r),h+r*.6,z+Math.sin(a)*(d+r))
   uv.push(i/sides,j/(rows.length-1))
   const v=j*(sides+1)+i
   if(j&&i)idx.push(v-sides-2,v-1,v,v-sides-2,v,v-sides-1)
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 return geo
}
export function seatedSuit(helmet){
 const root=new T.Group(),chest=new T.Group(),materials=new Map()
 root.add(chest)
 const mat=(color,roughness=.7,metalness=.04)=>new T.MeshStandardMaterial({color,roughness,metalness})
 const white=mat(0xdce3e7,.9),seam=mat(0x8494a5),dark=mat(0x172133),metal=mat(0x8c9ca4,.33,.45),gold=mat(0xe0932e)
 const fabric=document.createElement('canvas');fabric.width=fabric.height=128
 const c=fabric.getContext('2d')
 c.fillStyle='#cdcdcd';c.fillRect(0,0,128,128)
 for(let y=0;y<128;y+=3)for(let x=0;x<128;x+=3){
  c.fillStyle=(x+y)%2?'#666':'#fff';c.fillRect(x,y,2,1)
 }
 const bump=new T.CanvasTexture(fabric);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(5,4)
 white.bumpMap=bump;white.bumpScale=.00035
 function add(g,m,x,y,z,rx=0,ry=0,rz=0,parent=chest){
  if(g.index)g=g.toNonIndexed()
  g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
  if(!materials.has(parent))materials.set(parent,new Map())
  const table=materials.get(parent)
  if(!table.has(m))table.set(m,[])
  table.get(m).push(g)
 }
 function band(m,x,y,z,r,h,rx=0,rz=0,parent){
  add(new T.CylinderGeometry(r,r,h,24),m,x,y,z,rx,0,rz,parent)
 }
 function oval(m,x,y,z,a,b,d,rx=0,ry=0,parent){
  add(new T.SphereGeometry(1,16,10).scale(a,b,d),m,x,y,z,rx,ry,0,parent)
 }
 function cord(m,pts,r,parent){
  const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
  add(new T.TubeGeometry(path,18,r,7,false),m,0,0,0,0,0,0,parent)
 }
 add(garment([
  [.81,.175,.134,-.05],[.886,.208,.166,-.055],[.92,.204,.161,-.056],[.952,.215,.18,-.056],
  [.98,.194,.151,-.048],[1.04,.205,.168,-.04],[1.08,.193,.164,-.04],[1.12,.211,.171,-.042],
  [1.23,.223,.192,-.032],[1.32,.245,.167,-.016],[1.36,.241,.142,-.014],[1.409,.134,.115,-.006]
 ]),white,0,0,0)
 band(dark,0,1.411,-.021,.147,.061)
 band(metal,0,1.444,-.021,.151,.017)
 band(dark,0,.979,-.048,.206,.061)
 for(const s of [-1,1]){
  const x=s*.249
  add(garment([
   [.955,.072,.077,-.155],[.995,.094,.093,-.14],[1.017,.083,.078,-.127],
   [1.047,.103,.094,-.122],[1.082,.086,.077,-.111],[1.135,.091,.095,-.099],
   [1.2,.088,.103,-.08],[1.25,.099,.101,-.062],[1.312,.099,.101,-.044],
   [1.35,.082,.086,-.033],[1.376,.044,.047,-.025],[1.38,0,0,-.022]
  ],.003),white,x,0,0)
  // Shoulder yoke, restraint webbing, seam tape and embroidered badge.
  cord(dark,[[s*.108,1.387,-.015],[s*.168,1.354,-.167],[s*.16,1.19,-.22],[s*.072,.998,-.218]],.026)
  cord(seam,[[x,1.37,-.021],[s*.339,1.319,-.05],[s*.344,1.241,-.078],[s*.332,1.14,-.113]],.004)
  band(dark,s*.343,1.258,-.06,.06,.013,0,Math.PI/2)
  band(gold,s*.352,1.258,-.06,.052,.009,0,Math.PI/2)
  band(dark,s*.359,1.258,-.06,.046,.008,0,Math.PI/2)
  cord(white,[[s*.365,1.234,-.035],[s*.365,1.284,-.062],[s*.365,1.242,-.082]],.005)
  // Gloves curl over the thighs. Knuckles and thumbs are individual shells.
  add(garment([[0,.083,.068,0],[.047,.091,.079,0],[.09,.076,.064,0],[.13,.094,.079,0],[.154,.073,.069,0],[.219,.076,.068,0],[.255,.069,.063,0]]),white,x,1.017,-.128,-1.62)
  band(dark,x,1.009,-.392,.079,.075,Math.PI/2)
  band(metal,x,1.009,-.362,.081,.011,Math.PI/2)
  oval(white,x,1.002,-.477,.074,.054,.09)
  for(let i=0;i<4;i++){
   const fx=x+s*(i-1.5)*.031
   oval(dark,fx,.971,-.545,.018,.027,.062,-.49)
   oval(white,fx,1.002,-.528,.016,.018,.033,-.36)
  }
  oval(dark,x-s*.064,.981,-.479,.027,.034,.061,-.3,.38*s)
  for(let i=0;i<4;i++)band(seam,s*.133,.821,-.52-i*.021,.139,.009,Math.PI/2,0,root)
  oval(white,s*.135,.822,-.351,.134,.132,.389,0,0,root)
  oval(dark,s*.134,.762,-.694,.128,.15,.102,0,0,root)
  oval(white,s*.134,.512,-.681,.118,.301,.115,-.21,0,root)
  oval(dark,s*.134,.237,-.807,.127,.112,.226,0,0,root)
  // Helmet pivots sit flush with the shell and travel with the original head rig.
  for(const [r,offset,m] of [[.076,.193,dark],[.064,.206,white],[.04,.218,metal],[.026,.226,dark]])
   band(m,s*offset,-.016,0,r,.014,0,Math.PI/2,helmet)
  cord(dark,[[s*.125,-.135,-.124],[s*.182,-.052,-.1],[s*.163,.104,-.107],[s*.096,.135,-.145]],.012,helmet)
 }
 for(const [parent,table] of materials)for(const [material,geos] of table){
  const mesh=new T.Mesh(mergeGeometries(geos),material)
  mesh.receiveShadow=true;mesh.castShadow=false;parent.add(mesh)
 }
 return {root,chest}
}

// An art-directed six-sided reflection probe for the interior. These are luminous
// shapes matching window, ceiling strips and seat displays, not a live ray trace.
export function cabinProbe(){
 const faces=Array.from({length:6},(_,face)=>{
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d')
  const g=c.createLinearGradient(0,0,0,128)
  g.addColorStop(0,'#485666');g.addColorStop(.54,'#293745');g.addColorStop(1,'#08111c')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  c.fillStyle='#edfaff'
  for(let i=0;i<2;i++)c.fillRect(12+63*i,face===2?41:15,44,4)
  if(face===5){
   c.fillStyle='#aacde9';c.fillRect(25,31,78,32)
   c.fillStyle='#223447';c.fillRect(61,30,4,36)
   for(let j=0;j<3;j++){
    c.fillStyle='#2a687d';c.fillRect(8+j*38,79,34,24)
    c.fillStyle='#92f7ed';c.fillRect(10+j*38,81,24,2)
   }
  }
  return canvas
 })
 const map=new T.CubeTexture(faces)
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return map
}
