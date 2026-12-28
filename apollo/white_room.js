import {gallery} from './gallery.js'
import * as T from 'three'
import {count,packed,light} from './textile.js'

// Planar UVs match the orthographic Cycles pass. Keep the perspective
// camera live so every ridge moves with the visitor's changing viewpoint.
function fabric(room){
 const bytes=Uint8Array.from(atob(packed),c=>c.charCodeAt(0))
 const xyz=Float32Array.from(new Int16Array(bytes.buffer,0,count*3),v=>v/10000)
 const shade=new Float32Array(count*3)
 const uv=new Float32Array(count*2)
 for(let i=0;i<count;i++){
  // Warm wall bounce with less fill below the steps and at each return.
  const x=Math.abs(xyz[i*3]),y=xyz[i*3+1]
  const gain=(.38+.48*T.MathUtils.smoothstep(y,.28,2.4))*
   (1-.29*T.MathUtils.smoothstep(x,.96,1.22))*
   (1-.62*(1-T.MathUtils.smoothstep(y,.52,.76))*(1-T.MathUtils.smoothstep(x,.66,.86)))
  shade.set([gain,.934*gain,.824*gain],3*i)
  uv[i*2]=.5+xyz[i*3]/2.5
  uv[i*2+1]=.5+(xyz[i*3+1]-1.46)/2.5
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(xyz,3))
 g.setAttribute('color',new T.BufferAttribute(shade,3))
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,count*6),1))
 const map=new T.TextureLoader().load(light)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 room.add(new T.Mesh(g,new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,toneMapped:false})))
}

// One continuous folded sleeve per drop. Keep the collars concentric,
// letting the canvas bow slightly between them like the rehearsal photo.
function sleeve(solid,z,cloth){
 const g=new T.CylinderGeometry(1,1,2.78,24,54*6,true)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const y=p.getY(i)+1.4,a=Math.atan2(p.getZ(i),p.getX(i))
  const sag=Math.sin((y-.23)*Math.PI/2.16)
  const fold=Math.cos(Math.floor(i/25)*Math.PI/3+.48*Math.sin(a*3+y*7)+.3*Math.cos(y*9))
  const radius=.137+.014*((1+fold)/2)**2+.003*Math.sin(a*4+y*8)
  p.setXYZ(i,radius*Math.cos(a)-.031*sag,y-1.4,radius*Math.sin(a)+.017*sag*Math.sin(y*3+z))
 }
 g.computeVertexNormals()
 solid(g,cloth,1.225,1.4,z)
}

// Scenic interpretation of NASA 69HC704. The fixtures are inert and the
// circular museum view is independently framed by the boarding transition.
export function whiteRoom({room,box,rod,solid}){
 const classic=new URLSearchParams(location.search).has("classicRoom")
 gallery({room,box,rod,solid})
 const alloy=0x89949c,graphite=0x363937,cloth=0xede4ce,cream=0xded8c9,
  red=0xa33220,slate=0x767d7e,dark=0x282c31
 function line(color,r,path){
  const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
  solid(new T.TubeGeometry(curve,36,r,10),color,0,0,0)
 }
 function loop(c,r,thickness,x,y,z,ry=0){
  solid(new T.TorusGeometry(r,thickness,10,72),c,x,y,z,0,ry)
 }
 // Glazed circular face, enamel surround and bundled lines on the left.
 box(slate,-1.356,1.615,-.57,.192,1.734,1.397,.051)
 box(cream,-1.224,1.617,-.57,.102,1.696,1.352,.035)
 const face=-1.159
 rod(dark,face,1.993,-.57,.324,.04,0,Math.PI/2)
 loop(alloy,.28,.011,face+.043,1.993,-.57,Math.PI/2)
 loop(graphite,.318,.021,face+.027,1.993,-.57,Math.PI/2)
 // Rolled edges and layered trim suggested by the oblique rehearsal view.
 // Inert relief, with no readable instruments or replicated panel layout.
 for(const dz of [-.634,.634]){
  rod(alloy,face-.012,1.616,-.57+dz,.021,1.59)
  for(const y of [.88,1.25,1.66,2.08,2.36])
   rod(graphite,face+.009,y,-.57+dz,.008,.006,0,Math.PI/2)
 }
 loop(dark,.297,.022,face+.046,1.993,-.57,Math.PI/2)
 loop(slate,.323,.007,face+.035,1.993,-.57,Math.PI/2)
 for(const y of [1.306,.843]){
  box(graphite,face-.01,y,-.57,.018,.012,1.24)
  box(cream,face,y+.017,-.57,.027,.026,1.24,.008)
 }
 for(let j=0;j<8;j++){
  const z=-1.03+j*.132
  box(slate,face,1.56,z,.031,.069,.085,.008)
  box(graphite,face+.017,1.56,z,.009,.045,.064,.004)
  box(0xbeb6a1,face+.022,1.56,z,.006,.032,.048)
  rod(alloy,face+.013,1.438,z,.039,.025,0,Math.PI/2)
  rod(j%3===0?red:graphite,face+.027,1.438,z,.027,.043,0,Math.PI/2)
 }
 for(let j=0;j<4;j++){
  const x=-1.151+.031*j
  line(j%2?alloy:slate,.016,[[x,2.81,-1.82],[x,2.6,-1.24],[x,2.5,.13],
   [x,2.28,.21],[x,.89,.22],[x,.652,.11],[x,.625,-.96],[x,.78,-1.27],[x,1.29,-1.32]])
 }
 box(cream,-1.225,1.31,-1.348,.404,.169,.197,.021)
 box(alloy,-1.107,1.234,-1.32,.178,.052,.081,.012)
 for(const y of [.91,1.81,2.21])box(red,-1.102,y,.22,.163,.043,.058,.01)
 for(const z of [-.81,-.19])box(red,-1.102,.63,z,.159,.058,.046,.01)
 // Corrugated fabric ducts, canvas binding and a folded service stand.
 for(const z of [-1.93,-1.58]){
  if(classic){
   rod(cloth,1.225,1.4,z,.143,2.78)
   for(let i=0;i<50;i++)rod(cream,1.225,.15+i*.051,z,.15,.017)
  }else sleeve(solid,z,cloth)
  for(const y of [.23,2.39,2.63])rod(alloy,1.225,y,z,.154,.035)
  line(cloth,.143,[[1.225,2.64,z],[1.215,2.818,z],[1.099,2.841,z+.13],[1.085,2.841,z+.33]])
 }
 line(red,.025,[[1.33,1.867,-2.13],[1.067,1.93,-1.966],[1.067,2.049,-1.541],[1.32,2.11,-1.39]])
 for(const s of [-1,1]){
  const z=-.57+.32*s
  solid(new T.BoxGeometry(.046,1.59,.045),red,1.17,.818,z,0,0,-.164)
  box(graphite,1.047,.062,z,.075,.093,.075,.013)
  rod(alloy,1.271,1.494,z,.031,.076,0,Math.PI/2)
 }
 for(let j=0;j<5;j++)box(alloy,1.053+.044*j,.231+j*.27,-.57,.093,.042,.631,.011)
 box(red,1.276,1.605,-.57,.134,.06,.749,.014)
 // Lower wall liners, equipment recesses and continuous trim.
 for(const s of [-1,1]){
  for(const y of [.18,2.521])box(alloy,1.347*s,y,.5,.079,.041,6.8)
  for(const z of [1.4,2.8]){
   box(slate,s*1.36,1.618,z,.089,1.117,1.228,.027)
   box(cream,s*1.312,1.618,z,.023,1.09,1.201,.01)
   for(let i=0;i<7;i++)box(graphite,s*1.298,1.847+.032*i,z,.011,.012,.56)
   box(alloy,s*1.279,1.397,z+.382,.048,.171,.042,.013)
   for(const a of [-1,1])for(const b of [-1,1])
    rod(graphite,1.297*s,1.62+a*.495,z+b*.546,.012,.01,0,Math.PI/2)
  }
  for(const z of [-1.6,1.95]){
   for(let i=0;i<3;i++)rod(cream,s*(.843+i*.157),2.758,z,.062,3.56,Math.PI/2)
   for(const d of [-1.31,0,1.31]){
    box(alloy,1.001*s,2.688,z+d,.56,.026,.067)
    for(const x of [.742,1.263])rod(alloy,s*x,2.844,z+d,.012,.33)
   }
   box(slate,.637*s,2.886,z,.041,.139,1.863)
  }
 }
 // Soft contact shading on the floor, separate from the spotlight.
 const c=document.createElement('canvas')
 c.width=c.height=128
 const ctx=c.getContext('2d')
 const falloff=ctx.createRadialGradient(64,64,0,64,64,64)
 falloff.addColorStop(0,'rgba(0,0,0,.85)')
 falloff.addColorStop(.6,'rgba(0,0,0,.42)')
 falloff.addColorStop(1,'rgba(0,0,0,0)')
 ctx.fillStyle=falloff;ctx.fillRect(0,0,128,128)
 const contact=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})
 for(const [x,z,w,d] of [[0,-2.42,2.65,2.07],[1.23,-1.76,.83,1.51],[1.05,-.89,.42,.31],[1.05,-.25,.42,.31],[-1.36,-.57,.86,2.41]]){
  const shadow=new T.Mesh(new T.PlaneGeometry(w,d),contact)
  shadow.rotation.x=-Math.PI/2;shadow.position.set(x,.011,z);room.add(shadow)
 }
 // Canvas folds around the dark inner edge. Keep the projection clear.
 box(0xb1afa5,0,1.5,-3,3,3,.16)
 box(slate,0,1.45,-2.898,2.435,2.467,.044,.019)
 box(cream,0,1.45,-2.867,2.37,2.404,.04,.018)
 if(!classic) fabric(room)
 else {
  const skirt=new T.RingGeometry(.855,1.156,304,28)
  const p=skirt.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),a=Math.atan2(y,x)
   const t=(Math.hypot(x,y)-.855)/.301
   const f=1+.148*t*t*Math.sin(2*a)**2
   const crease=.026*Math.sin(a*39+4*t+3*Math.cos(9*a)+Math.sin(19*a))+.013*Math.sin(83*a-7*t+2*Math.cos(17*a))+.016*Math.cos(13*a+t*4)
   p.setXYZ(i,x*f,y*f,.066*Math.sin(t*Math.PI)+crease*Math.sin(t*Math.PI))
  }
  skirt.computeVertexNormals()
  solid(skirt,cloth,0,1.46,-2.82)
 }
 for(const [r,w,c,z] of [[.823,.047,graphite,-2.807],[.845,.017,alloy,-2.753],[.884,.023,cream,-2.76],[.793,.012,dark,-2.76]])
  loop(c,r,w,0,1.46,z)
 for(let j=0;j<24;j++){
  const a=j*Math.PI/12
  rod(alloy,.867*Math.sin(a),1.46+.867*Math.cos(a),-2.743,.013,.021,Math.PI/2)
 }
 for(let j=0;j<3;j++){
  const h=.178*(j+1),z=-1.989-j*.285
  box(slate,0,h/2,z,1.401,h,.304,.016)
  box(graphite,0,h,z,1.434,.026,.301,.009)
  box(alloy,0,h,z+.15,1.439,.036,.026,.006)
  for(let i=-2;i<=2;i++)box(0x545958,0,h+.014,z+i*.048,1.37,.006,.015)
 }
}
