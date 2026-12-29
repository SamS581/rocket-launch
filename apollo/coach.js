import {stations,bake} from './cove_data.js'
import * as T from 'three'

// The gathered door curtain is visible in NASA S69-39956. The cabin
// fabrics, upholstery and fittings are original interpretive scenery.
export function coach({room,solid,rod,box,ride}){
 const satin=0xb8ae96,steel=0x89949c,leather=0x76513c,welt=0xa67b54
 // Padded bays and their baked strip illumination share one draw.
 const roof=new T.PlaneGeometry(1,1,80,stations.length-1)
 const data=new DataView(Uint8Array.from(atob(bake),c=>c.charCodeAt(0)).buffer)
 const rp=roof.attributes.position,tones=[]
 for(let i=0;i<rp.count;i++){
  const value=(data.getUint8(i*3+2)/200)**2
  rp.setXYZ(i,(i%81-40)/40,data.getUint16(i*3,true)/10000,stations[Math.floor(i/81)])
  tones.push(value,value*.84,value*.63)
 }
 roof.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 room.add(new T.Mesh(roof,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
 if(!ride)doorPainting(room)
 function curtain(x,y,z,w,h,angle,folds,phase){
  const g=new T.PlaneGeometry(1,1,folds*9,16)
  const p=g.attributes.position,colors=[]
  for(let i=0;i<p.count;i++){
   const u=g.attributes.uv.getX(i),v=g.attributes.uv.getY(i)
   const a=u*folds*6.283+.43*Math.sin(13*u+phase)+.36*Math.cos(6*v+phase+u*7)
   const crease=Math.cos(a)+.19*Math.sin(a*2+v)
   const tied=w<.27?Math.exp(-((v-.42)**2)*24):0
   const tuck=.91-.39*tied+.09*Math.cos(6.28*v)+.035*Math.sin(3*v+phase)
   const hem=v<.051||v>.949
   p.setXYZ(i,(u-.5)*w*tuck+.012*Math.sin(4*v+phase)*Math.sin(v*Math.PI),
    (v-.5)*h+.008*Math.sin(17*u+phase)*(1-v),.022*crease*(1-.49*tied)+.008*Math.cos(8*u+v*4)+(hem?.004:0))
   const shade=(.68+.38*crease)*(hem?.78:1)*(1-.38*v**6-.21*(1-v)**5)
   colors.push(shade,shade,shade)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  solid(g,satin,x,y,z,0,angle)
 }
 function bolster(s,z,back){
  const w=back?.155:.58,h=back?.56:.152,d=1.37
  const g=new T.BoxGeometry(w,h,d,back?4:12,back?12:4,78)
  const p=g.attributes.position,limit=new T.Vector3(w/2-.051,h/2-.051,d/2-.051)
  const min=limit.clone().negate(),v=new T.Vector3(),q=v.clone(),colors=[]
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);q.copy(v).clamp(min,limit)
   v.sub(q).setLength(.051).add(q)
   const t=back?v.y/h:v.x/w,face=back?-s*v.x/w:v.y/h
   const u=v.z/.18,groove=Math.exp(-6*Math.cos(Math.PI*u)**2)
   const tuck=Math.exp(-48*t*t-14*Math.sin(Math.PI*u)**2)
   const depth=(.028-.023*groove-.018*tuck+.003*Math.cos(u*16+7*t)+.004*Math.cos(t*7))*
    T.MathUtils.smoothstep(face,.18,.5)*(1-4*t*t)
   if(back)v.x-=s*(depth-.071*v.y)
   else v.y+=depth
   p.setXYZ(i,v.x,v.y,v.z)
   const occupied=Math.exp(-(((v.z+z+(s>0?3.52:2.79))/.51)**2))
   const bag=Math.exp(-(((v.z+z+(s>0?.58:3.66))/.34)**2))
   const occlusion=1-(.72*occupied+.49*bag)*(back?.7-t:.86)
   const shade=occlusion*(.99-.32*groove-.38*tuck)*(back?.71+.28*(t+.5):.93-.34*s*t)
   colors.push(shade,shade,shade)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  solid(g,leather,s*(back?1.058:.84),back?1.436:1.114,z)
 }
 for(const s of [-1,1]){
  // Stepped headlining, shadow joint and continuous brushed valance.
  box(0x534338,s*1.025,2.474,-2.109,.173,.162,4.67,.031)
  box(0xe5dfcc,s*.993,2.503,-2.109,.214,.142,4.67,.042)
  box(0x432b1f,s*.939,2.413,-2.109,.149,.048,4.67,.018)
  rod(0xc89e69,s*.865,2.414,-2.109,.005,4.67,Math.PI/2)
  rod(steel,s*.909,2.44,-2.109,.014,4.67,Math.PI/2)
  for(let k=0;k<4;k++){
   const end=.225-1.43*k
   box(steel,s*.945,2.467,end,.115,.097,.026,.009)
   box(0x997554,s*.548,2.566,end,.83,.006,.009)
  }
  curtain(s*.54,1.99,-4.412+s*.018,1.19,.74,0,12,s)
  if(!ride){
   curtain(s*1.63,2.025,.83,.299,.88,-s*.22,6,s)
   for(let j=0;j<7;j++){
    const u=1.50+j*.043
    solid(new T.TorusGeometry(.022,.005,6,12),steel,s*u,2.469,.817+(u-1.61)*.224,0,Math.PI/2)
   }
   box(steel,s*1.812,1.977,.803,.717,.016,.018,.005,-s*.22)
   box(steel,s*1.81,2.482,.811,.89,.026,.033,.01,-s*.22)
   box(steel,s*1.81,1.564,.81,.89,.017,.022,.006,-s*.22)
  }else curtain(s*.625,1.96,.184,1.11,.78,Math.PI,12,s)
  for(let j=0;j<3;j++){
   const z=-.49-1.43*j
   for(const k of [-1,1]){
    curtain(s*.971,2.04,z+k*.53,.261,.646,-s*Math.PI/2,4,k+j)
    const band=new T.CylinderGeometry(1,1,.048,16,1,true).scale(.049,1,.083)
    solid(band,0x997554,s*.971,1.988,z+k*.53)
    for(const y of [1.967,2.009]){
     const rim=new T.TorusGeometry(1,.035,5,16).scale(.049,.083,.075)
     solid(rim,welt,s*.971,y,z+k*.53,Math.PI/2)
    }
   }
   if(j<2){
    const post=z-.715
    box(0x483328,s*1.036,2.04,post,.061,.669,.168,.018)
    box(0x795338,s*1.003,2.04,post,.016,.655,.108,.007)
    for(const edge of [-1,1])rod(steel,s*.996,2.04,post+edge*.058,.006,.658)
   }
   // Recessed glazing, layered rubber seal and polished inner lip.
   for(const [x,w,h,radius,stock,color] of [
    [1.038,.616,.32,.076,.032,0x211e1b],
    [1.012,.609,.314,.073,.015,steel],
    [.999,.605,.311,.071,.004,0xefe3cf]
   ]){
    const points=[]
    for(let k=0;k<4;k++){
     const a=(k+.5)*Math.PI/2
     for(let l=0;l<=7;l++){
      const b=(k+l/7)*Math.PI/2
      points.push(new T.Vector3(s*x,2.04+Math.sign(Math.cos(a))*(h-radius)+radius*Math.cos(b),
       z+Math.sign(Math.sin(a))*(w-radius)+radius*Math.sin(b)))
     }
    }
    // Sample each corner directly so straight runs need only two rings.
    const curve=new T.Curve()
    curve.getPointAt=(t,out=new T.Vector3())=>{
     const u=t*points.length,i=Math.floor(u)
     return out.lerpVectors(points[i%points.length],points[(i+1)%points.length],u-i)
    }
    curve.getTangentAt=(t,out=new T.Vector3())=>
     out.subVectors(curve.getPointAt((t+1.0001)%1),curve.getPointAt((t+.9999)%1)).normalize()
    solid(new T.TubeGeometry(curve,points.length,stock,6,true),color,0,0,0)
   }
   for(const y of [1.709,2.375]){
    box(0x292827,s*1.031,y,z,.074,.045,1.394,.009)
    box(steel,s*.994,y+.009,z,.023,.014,1.376,.004)
   }
   bolster(s,z,true);bolster(s,z,false)
   // Continuous welt around the front and both rolled corners.
   const lip=[[-.68,.91],[-.67,.63],[-.648,.57],[-.58,.556],[.58,.556],[.648,.57],[.67,.63],[.68,.91]]
   const path=new T.CatmullRomCurve3(lip.map(([u,x])=>new T.Vector3(s*x,1.157,z+u)))
   solid(new T.TubeGeometry(path,32,.007,6),welt,0,0,0)
   rod(welt,s*1.018,1.702,z,.008,1.28,Math.PI/2)
  }
 }
 // Frosted diffusers under brushed metal surrounds.
 for(const z of [-.41,-1.91,-3.41]){
  box(steel,0,2.527,z,.28,.058,1.11,.022)
  const lens=new T.Mesh(new T.BoxGeometry(.217,.024,1.025),new T.MeshBasicMaterial({color:0xfff5d7}))
  lens.position.set(0,2.489,z);room.add(lens)
  for(let k=-6;k<=6;k++)box(0xcfc9b8,0,2.476,z+k*.071,.212,.006,.006)
  for(const t of [-1,1])box(steel,0,2.48,z+t*.484,.238,.024,.024,.005)
 }
 const bounce=new T.PointLight(0xffeacf,2.9,3.6)
 bounce.position.set(0,2.22,-3.53);room.add(bounce)
}

// A painted landscape for the circular field in S69-39956. Original
// Earth and lunar terrain in place of the historical mission insignia.
function doorPainting(room){
 const paper=document.createElement('canvas')
 paper.width=paper.height=512
 const c=paper.getContext('2d')
 c.fillStyle='#111722';c.fillRect(0,0,512,512)
 const earth=c.createRadialGradient(161,147,3,184,178,72)
 earth.addColorStop(0,'#e1eee9');earth.addColorStop(.52,'#577e98')
 earth.addColorStop(.8,'#27445e');earth.addColorStop(1,'#0d1726')
 c.fillStyle=earth;c.beginPath();c.arc(184,178,71,0,Math.PI*2);c.fill()
 c.save();c.clip()
 c.strokeStyle='#e7ede389'
 for(let i=0;i<16;i++){
  c.lineWidth=2+3*Math.cos(i)**2
  c.beginPath();c.moveTo(103,122+i*7)
  c.bezierCurveTo(154,166+i*6,173,87+i*9,213,113+i*6);c.stroke()
 }
 c.restore()
 let seed=1969
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let j=0;j<3;j++){
  c.fillStyle=['#7c8287','#b5b5af','#dbd5c7'][j]
  c.beginPath();c.moveTo(0,512)
  for(let i=0;i<=512;i+=4)c.lineTo(i,316+j*23+17*Math.sin(i*.017+j)+7*Math.cos(i*.047+j*6)+rand()*6)
  c.lineTo(512,512);c.fill()
 }
 for(let i=0;i<440;i++){
  const x=512*rand(),y=378+134*rand(),r=1+rand()**8*32
  c.fillStyle='#3532359e';c.beginPath();c.ellipse(x,y,r,r*.23,0,0,Math.PI*2);c.fill()
  c.fillStyle='#f9eee1';c.fillRect(x-r,y+r*.19,r*1.3,2)
 }
 for(const [r,w,color] of [[247,18,'#c7a359'],[235,3,'#dbbf79']]){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(256,256,r,0,Math.PI*2);c.stroke()
 }
 const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace
 const art=new T.Mesh(new T.CircleGeometry(.319,72),new T.MeshStandardMaterial({map,roughness:.56}))
 art.rotation.y=.22;art.position.set(-1.812,.946,.745)
 room.add(art)
}
