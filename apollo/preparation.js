import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Visitor-scale furnishings after NASA KSC 69PC-365 and KSC-69P-558.
// Color, spacing and orientation are estimates. All objects are scenery.
export function preparation({box,rod,solid,room}){
 const vinyl=0xbab4a4,cloth=0xe5dfcc,steel=0x89949c,welt=0x594f43,seal=0x292c2f
 function seam(points,r=.005,c=welt,closed=true){
  const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)),closed)
  solid(new T.TubeGeometry(path,48,r,6,closed),c,0,0,0)
 }
 function cushion(x,y,z,w,h,d,angle,seed){
  const g=new RoundedBoxGeometry(w,h,d,8,.052),p=g.attributes.position
  function shape(a,b,c){
   const u=2*a/w,v=2*b/h
   const soft=(1-u*u)*(1-v*v)
   const folds=.013*Math.sin(37*v+7*u+seed)*u**4+.006*Math.sin(27*u+8*v)*v**4
   const depth=c+.041*soft+.015*Math.sin(6*u+2*v)*soft+folds
   return [x+a+.013*Math.sin(4*v+seed)*u*u,y+b*Math.cos(angle)-depth*Math.sin(angle)+.014*Math.sin(3*u+seed),z+b*Math.sin(angle)+depth*Math.cos(angle)]
  }
  for(let i=0;i<p.count;i++)p.setXYZ(i,...shape(p.getX(i),p.getY(i),p.getZ(i)))
  g.computeVertexNormals()
  solid(g,cloth,0,0,0)
  const edge=[]
  for(let j=0;j<64;j++){
   const a=j*Math.PI/32
   const curve=t=>Math.sign(t)*Math.abs(t)**.24
   edge.push(shape(curve(Math.cos(a))*(w*.5-.028),curve(Math.sin(a))*(h*.5-.028),d*.5-.003))
  }
  seam(edge,.006)
 }
 for(const s of [-1,1]){
  const x=1.56*s
  for(const z of [10,12.7]){
   box(seal,x,.66,z,.687,.191,.731,.038)
   box(vinyl,x,.858,z,.833,.276,.87,.077)
   box(cloth,x,1.035,z,.814,.212,.866,.093)
   box(vinyl,x,.924,z+.51,.744,.291,.192,.049,-.23)
   box(vinyl,x,1.566,z-.459,.842,1.233,.192,.064,-.245)
   cushion(x,1.464,z-.318,.736,.616,.133,-.25,z*s)
   cushion(x,1.967,z-.44,.782,.439,.146,-.25,z*s+1)
   for(const t of [-1,1]){
    const a=x+.414*t
    box(vinyl,a,1.074,z,.119,.548,.795,.04)
    box(cloth,a,1.347,z+.036,.175,.115,.907,.049)
    seam([[a-.067,1.34,z-.35],[a-.076,1.34,z+.41],[a,1.34,z+.485],[a+.076,1.34,z+.41],[a+.067,1.34,z-.35],[a,1.34,z-.41]])
    rod(steel,a,.784,z+.371,.023,.425)
    rod(steel,a,.815,z+.366,.026,.217,Math.PI/2)
    box(steel,x+t*.284,.83,z+.472,.027,.044,.297,.008)
   }
   // Loosely hung corrugated fabric on the wall side of each chair.
   const loop=new T.CatmullRomCurve3([[2.362*s,1.594,z-.49],[2.22*s,1.59,z-.39],[2.142*s,1.3,z-.281],[2.129*s,1.091,z+.116],[2.14*s,1.287,z+.433],[2.19*s,1.599,z+.339],[2.145*s,1.51,z+.058],[2.139*s,1.315,z+.081]].map(v=>new T.Vector3(...v)))
   const tube=new T.TubeGeometry(loop,260,.046,10)
   const a=tube.attributes.position,n=tube.attributes.normal
   for(let i=0;i<a.count;i++){
    const b=.004*Math.cos(Math.floor(i/11)*Math.PI/2)
    a.setXYZ(i,a.getX(i)+b*n.getX(i),a.getY(i)+b*n.getY(i),a.getZ(i)+b*n.getZ(i))
   }
   tube.computeVertexNormals();solid(tube,cloth,0,0,0)
   rod(0x233f62,2.139*s,1.307,z+.081,.047,.086)
   rod(steel,2.139*s,1.244,z+.081,.034,.041)
   box(steel,2.369*s,1.59,z-.49,.073,.203,.161,.024)
   box(seal,2.355*s,1.935,z+.48,.028,.148,.082,.009)
  }
 }
 // A separate, low-intensity bounce brings out the upholstery facing the entry.
 const fill=new T.PointLight(0xfff9ee,2.8,5)
 fill.position.set(-.35,2.62,14.1)
 room.add(fill)
}

// Concrete bays, screened enclosure and the back of the sign visible in
// KSC-69P-558. Distances are shortened to keep the van in the same space.
export function loadingBay({room,box,rod,solid}){
 const trim=0x75818a,post=0x596469
 box(0x879099,0,4.1,-8,35,11,.4)
 for(let j=-3;j<=3;j++){
  const x=j*4.52
  box(0xadb0aa,x-2.26,4.1,-7.58,.38,9,.49)
  box(0x52595b,x,2.68,-7.742,4.18,.016,.04)
  box(0x3a4248,x,4.22,-7.721,4.17,1.42,.07)
  box(0xaaa69d,x,3.495,-7.645,4.19,.111,.23)
  for(let i=-2;i<=2;i++){
   const u=x+i*.816
   box((i+j)%3?0x283946:0x17222c,u,4.22,-7.667,.793,1.32,.029)
   box(trim,u+.408,4.22,-7.637,.023,1.39,.051)
  }
  for(let j=-1;j<=1;j++)box(0x626d70,x+j*1.04,1.41,-7.747,.015,2.78,.039)
 }
 box(0x42494b,0,1.11,-6.97,33,2.22,1.03)
 box(0x677070,0,2.221,-6.92,33,.077,1.13)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d')
 ctx.lineWidth=5;ctx.strokeStyle='#a4a59f'
 for(let i=-128;i<=128;i+=128){
  ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+128,128)
  ctx.moveTo(i+128,0);ctx.lineTo(i,128);ctx.stroke()
 }
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(214,32);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(30,2.59),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.57}))
 mesh.position.set(0,1.315,-5.56);room.add(mesh)
 for(let j=-6;j<=6;j++){
  const x=j*2.33
  rod(post,x,1.303,-5.606,.042,2.62)
  box(0x596366,x,2.782,-6.07,2.336,.047,1.194,.005,.39)
  box(0x3d464a,x,2.812,-6.048,.029,.046,1.194,.004,.39)
 }
 for(const y of [.11,1.27,2.56])rod(trim,0,y,-5.59,.041,30,0,Math.PI/2)
 for(const s of [-1,1]){
  box(0xbdbdb1,s*2.746,.009,-1.94,.136,.016,6.22)
  box(0xa4a297,s*3.22,.073,-4.51,3.05,.16,.272)
  rod(0x52595b,s*3.36,.617,-4.47,.089,1.2)
  rod(0xbf943f,s*3.36,.914,-4.47,.093,.38)
 }
 rod(trim,-2.94,1.36,-1.33,.036,2.72)
 solid(new T.BoxGeometry(.61,.61,.047),0x777b77,-2.94,2.512,-1.33,0,.23,Math.PI/4)
 box(trim,-2.94,2.502,-1.251,.05,.718,.063)
 for(let i=0;i<10;i++)rod(0x353a3b,-2.94,2.211+.063*i,-1.212,.009,.016,Math.PI/2)
 const sky=new T.PointLight(0xbfdcff,8,10)
 sky.position.set(-3.71,4.46,-2.7);room.add(sky)
}
