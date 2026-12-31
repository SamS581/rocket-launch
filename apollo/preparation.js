import {sitter} from './sitter.js'
import {recliner} from './recliner.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Visitor-scale furnishings after NASA KSC 69PC-365 and KSC-69P-558.
// Color, spacing and orientation are estimates. All objects are scenery.
export function preparation({box,rod,solid,room},desk=false){
 const vinyl=0xa5978c,cloth=0xe6dfcc,steel=0x89949c,welt=0x594f43,seal=0x292c2f
 function seam(points,r=.005,c=welt,closed=true){
  const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)),closed)
  solid(new T.TubeGeometry(path,Math.max(48,points.length*2),r,6,closed),c,0,0,0)
 }
 // Sample the middle of the arm as well as the rolled ends.
 // A rounded box with unsplit long faces bridges the dip in the pad.
 function padded(w,h,d,r){
  const g=new T.BoxGeometry(w,h,d,10,12,28),p=g.attributes.position
  const hi=new T.Vector3(w/2-r,h/2-r,d/2-r),lo=hi.clone().negate()
  const center=new T.Vector3(),q=new T.Vector3()
  for(let i=0;i<p.count;i++){
   q.fromBufferAttribute(p,i)
   center.copy(q).clamp(lo,hi)
   q.sub(center).setLength(r).add(center)
   p.setXYZ(i,q.x,q.y,q.z)
  }
  return g
 }
 function cushion(x,y,z,w,h,d,angle,seed){
  // A dense face grid lets folds cross the centre, not just the corners.
  const g=new T.BoxGeometry(w,h,d,46,34,6),p=g.attributes.position
  function shape(a,b,c){
   const u=2*a/w,v=2*b/h
   const soft=(1-u*u)*(1-v*v)
   // Seams constrain the stuffing. Unequal pulls fan into a shallow hollow.
   const left=u<0?-1:1
   const reach=Math.abs(u)
   const low=Math.sin(seed+left)*.13-.09
   const fan=(v-low)/(reach+.56)
   const line=(a,b)=>Math.exp(-((fan-a)**2)/b)
   const pinch=.018*line(.41,.004)+.013*line(.12,.006)+.021*line(-.22,.005)+.011*line(-.43,.009)
   const folds=(.008*Math.sin(22*fan+seed)-pinch)*reach**1.55
    +.005*Math.cos(19*u+2*v+seed)*v**6
   const dent=(w>.85?.103:.072)*Math.exp(-8*(u+.07*Math.sin(seed))**2-3*(v+.07)**2)
   const depth=c+(c>0?1:-.2)*(.103*soft-dent+folds+.019*u*u*(1-v*v))*Math.min(1,Math.abs(c)*2/d)
   return [x+a*(1-.082*v**6+.025*v)+.008*Math.sin(3*v+seed)*u*u,
    y+b*(1-.095*u**6)*Math.cos(angle)-depth*Math.sin(angle)+.015*Math.sin(3*u+seed)-.013*soft,
    z+b*Math.sin(angle)+depth*Math.cos(angle)]
  }
  const center=new T.Vector3(),q=new T.Vector3()
  const limits=new T.Vector3(w/2-.044,h/2-.044,d/2-.044),lower=limits.clone().negate()
  for(let i=0;i<p.count;i++){
   q.fromBufferAttribute(p,i)
   center.copy(q).clamp(lower,limits)
   q.sub(center).setLength(.044).add(center)
   p.setXYZ(i,...shape(q.x,q.y,q.z))
  }
  g.computeVertexNormals()
  solid(g,cloth,0,0,0)
  const edge=[]
  for(let sign of [1,-1]){
   for(let i=0;i<22;i++)edge.push(shape(sign*(i/11-1)*(w/2-.036),sign*(h/2-.036),d/2+.003))
   for(let i=0;i<34;i++)edge.push(shape(sign*(w/2-.036),sign*(1-i/17)*(h/2-.036),d/2+.003))
  }
  seam(edge,.0042,0x78624d)
 }
 // Soft contact shadows under the chair base, upholstery and loose gloves.
 const shade=document.createElement('canvas');shade.width=shade.height=128
 const ctx=shade.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'#161210de');gradient.addColorStop(.51,'#16121082');gradient.addColorStop(1,'#16121000')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
 const shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false})
 function contact(x,y,z,w,d){
  const o=new T.Mesh(new T.PlaneGeometry(w,d),shadow)
  o.rotation.x=-Math.PI/2;o.position.set(x,y,z);room.add(o)
 }
 function gloves(x,z){
  // Unoccupied display. The dark gloves in 69PC-365 are worn in the photo.
  for(const s of [-1,1]){
   const a=x+s*.081,b=z+.18+s*.029,navy=0x222535
   contact(a,1.143,b,.225,.434)
   box(navy,a,1.177,b,.127,.071,.133,.034)
   rod(steel,a,1.187,b-.09,.069,.055,Math.PI/2)
   rod(seal,a,1.187,b-.12,.06,.007,Math.PI/2)
   rod(0x14151e,a,1.187,b-.125,.047,.009,Math.PI/2)
   for(let i=0;i<4;i++){
    const u=a+s*(i-1.5)*.029,len=.071+.034*Math.sin(i*1.25)
    seam([[u,1.177,b+.03],[u,1.176,b+.064],[u+.004*s,1.169,b+.046+len],[u+.01*s,1.155,b+.051+len]],.014,navy,false)
    solid(new T.SphereGeometry(.014,10,8),navy,u+.01*s,1.155,b+.051+len)
   }
   seam([[a+s*.037,1.17,b-.012],[a+s*.075,1.17,b+.01],[a+s*.083,1.16,b+.062]],.019,navy,false)
  }
 }
 for(const s of [-1,1]){
  const x=1.56*s
  for(const z of [10,12.7]){
   if(desk&&s>0&&z>12)continue
   box(seal,x,.659,z,.805,.177,.811,.027)
   box(vinyl,x,.817,z,.836,.353,.876,.068)
   box(cloth,x,1.035,z,.814,.212,.866,.093)
   solid(new RoundedBoxGeometry(.744,.291,.192,3,.049),vinyl,x,.924,z+.51,-.23)
   solid(new RoundedBoxGeometry(.842,1.233,.167,3,.064),vinyl,x,1.566,z-.495,-.245)
   contact(x,.559,z,1.76,1.87)
   contact(x,1.143,z-.259,1.06,.43)
   if(s<0&&z>12)gloves(x-.116,z)
   if(s<0&&z===10){
    if(new URLSearchParams(location.search).has('plainSuit'))recliner({solid,box,contact},x,z)
    else sitter(room,x,z,contact)
   }
   cushion(x,1.464,z-.318,.736,.616,.133,-.25,z*s)
   cushion(x,2.013,z-.44,.936,.584,.157,-.25,z*s+1)
   for(const t of [-1,1]){
    const a=x+.414*t
    // Narrow tubular edge catches the overhead strip lights.
    rod(steel,a,.85,z+.01,.017,.80,Math.PI/2)
    rod(steel,a,.834,z-.36,.021,.36)
    rod(seal,a,.636,z-.36,.029,.058)
    box(steel,a,1.271,z,.106,.02,.77,.008)
    // KSC 69PC-365 shows a continuous, padded return below the arm.
    // Fit the panel on a curved profile with a narrow piped front roll.
    const cheek=padded(.159,.68,.96,.048)
    const cp=cheek.attributes.position
    function wrap(q,y,v){
     const u=v/.48,h=y/.68+.5
     const back=T.MathUtils.smoothstep(-u,.34,.96)
     const top=1.312+.052*u*u-.046*u+.148*back
     const bow=(1-u*u)*h*(1-h)
     const wrinkle=.003*Math.sin(36*v+7*h+z)*h**4
     // Tension at the stitched corners gathers into the outer face.
     const fan=1-Math.abs(u)
     const wave=Math.sin(56*h+7*fan+z*t)*Math.exp(-6*fan)
     const pull=Math.sin(33*u+5*h+z)*h**9
     return [a+q*(1+.64*bow+.07*back+wrinkle*11+.06*wave+.045*pull),
      .634+h*(top-.634)+.012*bow,
      z+v-.056-.073*h*h*back+.013*(1-u*u)*h+wrinkle]
    }
    for(let k=0;k<cp.count;k++)cp.setXYZ(k,...wrap(cp.getX(k),cp.getY(k),cp.getZ(k)))
    cheek.computeVertexNormals()
    solid(cheek,vinyl,0,0,0)
    const piping=[]
    for(let j=0;j<=28;j++)piping.push(wrap(.08*t,.286,-.412+j*.829/28))
    for(let j=1;j<=18;j++)piping.push(wrap(.08*t,.286-.55*j/18,.417))
    for(let j=1;j<=24;j++)piping.push(wrap(.08*t,-.264,.417-j*.825/24))
    seam(piping,.0032,0x766557,false)
    for(const foot of [-.36,.371]){
     rod(seal,a,.573,z+foot,.033,.032)
     rod(steel,a,.593,z+foot,.026,.017)
    }
    // Rolled, padded arm with a rising rear and a turned-under nose.
    const arm=padded(.184,.133,.949,.063)
    const ap=arm.attributes.position
    for(let k=0;k<ap.count;k++){
     const u=ap.getZ(k)/.475,b=ap.getY(k)
     ap.setXYZ(k,ap.getX(k)*(1+.08*u),b+.057*u*u-.051*u+.124*T.MathUtils.smoothstep(-u,.43,1)+.005*Math.sin(15*u+t)*b/.072,ap.getZ(k))
    }
    arm.computeVertexNormals()
    solid(arm,0xcebfab,a,1.326,z+.032)
    const cord=[]
    for(let k=0;k<80;k++){
     const angle=k*Math.PI/40
     const end=Math.sin(angle),side=Math.cos(angle)
     const u=Math.sign(end)*Math.abs(end)**.32
     const w=Math.sign(side)*(.029+Math.sqrt(Math.max(0,.063**2-Math.max(0,.475*Math.abs(u)-.412)**2)))
     cord.push([a+w*(1+.08*u),1.326+.057*u*u-.051*u+.124*T.MathUtils.smoothstep(-u,.43,1),z+.032+.475*u])
    }
    seam(cord,.0035,0x917c63)
    rod(steel,a,.637,z+.371,.023,.089)
   }
   // Loosely hung corrugated fabric on the wall side of each chair.
   const loop=new T.CatmullRomCurve3([[2.362*s,1.594,z-.49],[2.22*s,1.59,z-.39],[2.142*s,1.3,z-.281],[2.129*s,1.091,z+.116],[2.14*s,1.287,z+.433],[2.19*s,1.599,z+.339],[2.145*s,1.51,z+.058],[2.139*s,1.315,z+.081]].map(v=>new T.Vector3(...v)))
   const tube=new T.TubeGeometry(loop,260,.046,10)
   const a=tube.attributes.position,n=tube.attributes.normal
   for(let i=0;i<a.count;i++){
    const b=.004*Math.cos(Math.floor(i/11)*Math.PI/2)
    a.setXYZ(i,a.getX(i)+b*n.getX(i),a.getY(i)+b*n.getY(i),a.getZ(i)+b*n.getZ(i))
   }
   tube.computeVertexNormals();solid(tube,0xe5dfcc,0,0,0)
   rod(0x233f62,2.139*s,1.307,z+.081,.047,.086)
   rod(steel,2.139*s,1.244,z+.081,.034,.041)
   box(steel,2.369*s,1.59,z-.49,.073,.203,.161,.024)
   box(seal,2.355*s,1.935,z+.48,.028,.148,.082,.009)
  }
 }
 // A separate, low-intensity bounce brings out the upholstery facing the entry.
 const fill=new T.PointLight(0xf5faff,4.3,5)
 fill.position.set(-.05,2.88,14.29)
 room.add(fill)
}

// Concrete bays, screened enclosure and the back of the sign visible in
// KSC-69P-558. Distances are shortened to keep the van in the same space.
export function loadingBay({room,box,rod,solid}){
 const trim=0x75818a,post=0x596469
 box(0x84929c,0,4.1,-8,35,11,.4)
 for(let j=-3;j<=3;j++){
  const x=j*4.52
  // Broad pale spandrels and a deeply shaded ribbon of windows.
  box(0x8999a7,x-2.26,4.73,-7.58,.44,9.53,.57,.028)
  // Narrow joints and a chamfer catch light between the broad piers.
  for(const [base,top] of [[3.46,5.17],[6.36,8.12],[9.32,9.44]]){
   for(let k=-2;k<=2;k++){
    const proud=.013*Math.sin(13*j+7*k)
    box(0x84929c,x+k*.816,(base+top)/2,-7.675+proud,.805,top-base,.203,.011)
   }
  }
  for(const lift of [0,2.95]){
   const y=5.765+lift
   box(0x111d2b,x,y,-7.766,4.12,1.09,.047)
   box(0xaaa69d,x,y-.555,-7.577,4.11,.088,.403,.009)
   box(0x374656,x,y-.625,-7.604,4.12,.051,.274)
   for(let i=-2;i<=2;i++){
    const u=x+i*.816
    box((i+j)%3?0x283946:0x17222c,u,y,-7.72,.782,1.01,.021)
    box(trim,u+.408,y,-7.638,.033,1.074,.165)
    box(0x111d2b,u+.377,y,-7.695,.017,1.034,.041)
   }
   box(trim,x,y+.567,-7.59,4.12,.085,.31)
   box(0x374656,x,y+.508,-7.628,4.12,.039,.173)
   box(0x8999a7,x,y+.155,-7.629,4.12,.039,.149)
   box(0x111d2b,x,y+.125,-7.682,4.12,.021,.049)
  }
  for(let j=-1;j<=1;j++)box(0x626d70,x+j*1.04,1.41,-7.747,.015,2.78,.039)
 }
 box(0x42494b,0,1.11,-6.97,33,2.22,1.03)
 box(0x677070,0,2.221,-6.92,33,.077,1.13)
 box(0x404836,0,.048,-5.535,30.35,.096,.62)
 box(0x656863,0,.074,-5.2,30.35,.148,.085)
 // Recessed square screen and inclined sheet canopy after KSC-69P-558.
 for(let j=-6;j<=6;j++){
  const x=j*2.33
  rod(post,x,1.303,-5.606,.042,2.62)
  box(0x131b23,x,1.31,-5.79,2.33,2.58,.053)
  box(0x596469,x-1.165,1.31,-5.69,.045,2.58,.09)
  for(let k=-1;k<=1;k++){
   const u=x+k*.7766
   solid(new T.BoxGeometry(.774,.057,1.44),0x788593,u,2.964,-6.102,.56)
   solid(new T.BoxGeometry(.028,.087,1.44),0x424e55,u+.378,2.972,-6.102,.56)
  }
  box(0x939da1,x,2.58,-5.487,2.33,.096,.058)
  box(0x26343c,x,2.504,-5.519,2.33,.064,.065)
 }
 for(const y of [.11,1.27,2.56])rod(trim,0,y,-5.59,.041,30,0,Math.PI/2)
 for(const s of [-1,1]){
  box(0xbdbdb1,s*2.746,.009,-1.94,.136,.016,6.22)
  box(0xa4a297,s*3.22,.073,-4.51,3.05,.16,.272)
  rod(0x52595b,s*3.36,.617,-4.47,.089,1.2)
  rod(0xbf943f,s*3.36,.914,-4.47,.093,.38)
 }
 // KSC-69P-558 shows the blank reverse and a perforated upright.
 // Rotate in the sheet plane first so the diamond stays vertical.
 const plate=new T.Shape(),r=.031,h=.344,t=h-r
 plate.moveTo(-t,-h)
 plate.lineTo(t,-h);plate.absarc(t,-t,r,-Math.PI/2,0)
 plate.lineTo(h,t);plate.absarc(t,t,r,0,Math.PI/2)
 plate.lineTo(-t,h);plate.absarc(-t,t,r,Math.PI/2,Math.PI)
 plate.lineTo(-h,-t);plate.absarc(-t,-t,r,Math.PI,1.5*Math.PI)
 const sheet=new T.ExtrudeGeometry(plate,{depth:.005,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:3})
 solid(sheet.rotateZ(Math.PI/4),0xaca99c,-3.18,2.512,.54,0,.23)
 // Shared local origin keeps the folded edges seated against the back.
 function upright(g,c,z){
  solid(g.translate(0,0,z),c,-3.18,0,.54,0,.23)
 }
 const web=new T.Shape()
 web.moveTo(-.021,0);web.lineTo(.021,0);web.lineTo(.021,2.88);web.lineTo(-.021,2.88);web.closePath()
 for(let i=0;i<24;i++){
  const hole=new T.Path()
  hole.absarc(0,2.155+.03*i,.0065,0,2*Math.PI,true)
  web.holes.push(hole)
 }
 upright(new T.ExtrudeGeometry(web,{depth:.004,bevelEnabled:false,curveSegments:4}),trim,.034)
 for(const side of [-1,1])
  upright(new T.BoxGeometry(.004,2.88,.027).translate(.02*side,1.44,0),post,.0215)
 for(const y of [2.215,2.815])
  upright(new T.CylinderGeometry(.011,.011,.009,6).rotateX(Math.PI/2).translate(0,y,0),trim,.042)
 const sky=new T.PointLight(0xbfdcff,26,10)
 sky.position.set(-4.57,3.76,-2.76);room.add(sky)
}
