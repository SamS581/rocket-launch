import * as T from 'three'

// Anonymous costume study. Rounded palm, folded edges and turned fingertips.
export function gauntlet(s,add,mat){
 const cloth=mat(0x898880,.95),welt=mat(0xaaa89e,.89),pad=mat(0x464e5e,.71)
 const place=(x,t,z)=>new T.Vector3(s*(.294+x),.8-.927*t+.375*z,.156+.375*t+.927*z)
 const signed=v=>Math.sign(v)*Math.pow(Math.abs(v),.72)
 function patch(n,m,fn,color,reverse=true){
  const geo=new T.PlaneGeometry(1,1,n,m),p=geo.attributes.position
  for(let j=0;j<=m;j++)for(let k=0;k<=n;k++){
   const q=fn(j/m,(reverse?-1:1)*s*2*Math.PI*k/n)
   p.setXYZ(j*(n+1)+k,q.x,q.y,q.z)
  }
  geo.computeVertexNormals()
  const normal=geo.attributes.normal
  for(let j=0;j<=m;j++){
   const i=j*(n+1),v=new T.Vector3().fromBufferAttribute(normal,i)
   v.add(new T.Vector3().fromBufferAttribute(normal,i+n)).normalize()
   for(const k of [i,i+n])normal.setXYZ(k,v.x,v.y,v.z)
  }
  add(geo,color,0,0,0)
 }
 function seam(fn,r,m=welt){
  const curve=new T.CatmullRomCurve3(Array.from({length:19},(_,i)=>fn(i/18)))
  add(new T.TubeGeometry(curve,22,r,6),m,0,0,0)
 }
 function palm(t,a){
  const drape=.0027*Math.sin(6*a+7*t)+.002*Math.cos(32*t+2*Math.sin(3*a))
  const f=1-.095*Math.sin(6*t)-.76*T.MathUtils.smoothstep(t,.75,1)
  return place((.052+drape)*signed(Math.cos(a))*f-.01*t,.014+.132*t,
   (.064+drape)*signed(Math.sin(a))*f+.009*t)
 }
 patch(40,24,palm,cloth)
 for(const a of [-1.07,1.07])seam(t=>palm(.07+t*.72,a),.0025)
 for(const t of [.08,.14,.63])seam(u=>palm(t+.018*Math.cos(u*7),u*2*Math.PI),.002)
 for(let k=0;k<4;k++){
  const length=[.082,.099,.106,.095][k],z=(k-1.5)*.032+.008
  function finger(t,a){
   const bend=1.66*t+.19*t*t+.06*k
   const r=(.018-.003*t+.0014*Math.sin(16*t))*Math.sqrt(1-Math.pow(t,13))
   const lateral=r*signed(Math.cos(a))
   return place(.014-length*(1-Math.cos(bend))*.56+lateral*Math.cos(bend),
     .096+length*.56*Math.sin(bend)+lateral*Math.sin(bend),z+r*signed(Math.sin(a))+.005*t)
  }
  patch(14,14,(t,a)=>finger(.72*t,a),cloth)
  patch(14,8,(t,a)=>finger(.72+.28*t,a),pad)
  seam(t=>finger(.07+.64*t,1.01),.0015)
 }
 function thumb(t,a){
  const r=.026*(1-.26*t)*Math.sqrt(1-t**10)
  return place(-.025-.053*Math.sin(t*1.84)+r*Math.cos(a),.04+.054*t-.56*r*Math.sin(a),
   .037+.04*t+.83*r*Math.sin(a))
 }
 patch(18,14,(t,a)=>thumb(t*.73,a),cloth)
 patch(18,7,(t,a)=>thumb(.73+t*.27,a),pad)
}

// Soft overboots. The toe widens ahead of the instep and the ankle
// gathers into the trouser leg. Each contour is in the costume rest pose.
export function overboot(s,add,materials){
 const [rubber,dust,binding,cloth]=materials
 const curve=new T.CatmullRomCurve3([
  [.108,.042,.192],[.108,.077,.191],[.106,.124,.179],
  [.103,.15,.157],[.103,.189,.129],[.105,.239,.119],[.111,.291,.116]
 ].map(v=>new T.Vector3(...v)))
 const point=(t,a)=>{
  const {x:w,y,z:d}=curve.getPoint(t)
  const cos=Math.cos(a),sin=Math.sin(a)
  const shape=q=>Math.sign(q)*Math.pow(Math.abs(q),.75)
  const fold=(.001+.006*t)*Math.sin(31*t+2*Math.sin(3*a)+s)
    +t*.004*Math.cos(8*a+4*t)
  const forward=shape(sin)
  return new T.Vector3(s*.13+(w+fold)*shape(cos)*(.92+.09*forward)+s*.018*(1-t)*forward,
   y+.01*(1-t)*Math.max(0,forward)**6+.006*t*Math.cos(3*a),
   -.099+d+(d+fold)*forward)
 }
 function band(lo,hi,bulge,m,rows){
  const g=new T.PlaneGeometry(1,1,44,rows),p=g.attributes.position
  for(let j=0;j<=rows;j++)for(let i=0;i<=44;i++){
   const t=j/rows,a=i*Math.PI/22
   const v=point(lo+(hi-lo)*t,a)
   const h=bulge*(.75+.25*Math.sin(t*Math.PI))
   p.setXYZ(j*45+i,v.x+h*Math.cos(a),v.y,v.z+h*Math.sin(a))
  }
  g.computeVertexNormals()
  add(g,m,0,0,0)
 }
 band(0,1,0,cloth,26)
 band(0,.21,.009,rubber,6)
 band(.19,.25,.011,binding,4)
 band(.36,.39,.004,dust,3)
 band(.68,.77,.009,dust,5)
 band(.89,.96,.011,binding,4)
 for(const t of [.052,.144,.225,.74,.92]){
  const path=new T.CatmullRomCurve3(Array.from({length:48},(_,i)=>{
   const a=i*Math.PI/24,v=point(t,a)
   return v.add(new T.Vector3(.009*Math.cos(a),0,.009*Math.sin(a)))
  }),true)
  add(new T.TubeGeometry(path,48,.0027,5,true),t<.18?rubber:binding,0,0,0)
 }
 for(const side of [-1,1]){
  const seam=new T.CatmullRomCurve3(Array.from({length:20},(_,j)=>{
   const t=.25+.72*j/19
   return point(t,Math.PI/2+side*(.57+.48*t))
  }))
  add(new T.TubeGeometry(seam,24,.0036,6),binding,0,0,0)
 }
}
