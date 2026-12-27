import * as T from 'three'

// Soft goods study from NASA JSC AS11-40-5903. All relief is decorative.
export function garment({add,box,oval,cylinder,white,trim,black,foil,blue,mat}){
 const binding=mat(0x625443),red=mat(0x8b3533),canvas=mat(0xb8b5ae)
 canvas.bumpMap=white.bumpMap;canvas.bumpScale=.001
 // A gathered hood turns back over the helmet, with the brow projecting
 // beyond the cheek seams. Keep the aperture clear of the reflecting dome.
 function shell(a,t){
  const top=Math.max(0,Math.cos(a)),side=Math.sin(a)
  const fullness=Math.sin(t*Math.PI)
  const fold=(.14+.51*fullness)*(.0035*Math.sin(14*a+7*t)+.003*Math.sin(49*t+3*Math.cos(a*5))+.0017*Math.cos(38*a-9*t))
  const width=.184+.046*fullness+.012*t+fold
  return new T.Vector3(width*side,1.611+(.173+.051*fullness+.026*t+fold)*Math.cos(a),
   .236+.045*top**3-t*(.33+.045*top**3)+.002*Math.sin(6*a+7*t))
 }
 const hood=new T.PlaneGeometry(1,1,96,38),p=hood.attributes.position
 for(let i=0;i<p.count;i++){
  const v=shell(Math.PI-2*Math.PI*(i%97)/96,Math.floor(i/97)/38)
  p.setXYZ(i,v.x,v.y,v.z)
 }
 hood.computeVertexNormals()
 canvas.side=T.DoubleSide
 add(hood,canvas,0,0,0)
 for(const [t,r,m] of [[0,.009,binding],[.026,.006,white],[.09,.003,trim],[.104,.002,trim],[.73,.004,white]]){
  const points=Array.from({length:96},(_,i)=>shell(i*Math.PI/48,t))
  add(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),96,r,7,true),m,0,0,0)
 }
 // A shadowed liner behind the sewn lip.
 add(new T.TorusGeometry(.17,.014,10,72).scale(1.04,.965,1),black,0,1.612,.226)
 // Canvas top flap, rolled side hems, inset panels and faded stitch marks.
 box(white,0,1.223,.225,.265,.186,.133,.019)
 box(trim,0,1.224,.29,.258,.17,.008,.004)
 box(canvas,0,1.224,.295,.247,.162,.009,.004)
 box(white,0,1.314,.257,.27,.017,.096,.008,-.06)
 for(const s of [-1,1]){
  box(white,s*.12,1.222,.301,.009,.166,.008,.004)
  for(const y of [1.156,1.285]){
   box(foil,s*.135,y,.259,.016,.023,.064,.004)
   cylinder(binding,s*.134,y,.294,.006,.008,Math.PI/2)
  }
  for(let k=0;k<15;k++)box(trim,s*.11,1.156+.009*k,.3,.002,.005,.002,.0005)
 }
 box(foil,-.019,1.253,.304,.061,.106,.009,.003)
 box(trim,-.019,1.255,.31,.044,.087,.006,.002)
 for(const s of [-1,1])for(const y of [1.212,1.294])cylinder(binding,-.019+s*.024,y,.311,.003,.006,Math.PI/2)
 box(white,-.02,1.192,.303,.05,.014,.007,.002)
 box(trim,-.082,1.204,.303,.023,.087,.009,.004)
 for(let i=0;i<8;i++)box(binding,-.082,1.172+i*.009,.308,.015,.003,.003,.001)
 for(let i=0;i<3;i++)box(i===0?red:trim,.08,1.29-i*.009,.301,.036,.004,.002,.001)
 for(let j=0;j<5;j++)box(trim,.071,1.148+j*.006,.301,.074-(j%3)*.012,.002,.003,.001)
 // Ribbed fabric curves tuck into the jacket. No moving parts.
 for(const s of [-1,1]){
  const line=new T.CatmullRomCurve3([[.058*s,1.138,.256],[.055*s,1.064,.273],[.104*s,.97,.245],[.147*s,.871,.21],[.23*s,.842,.123]].map(q=>new T.Vector3(...q)))
  add(new T.TubeGeometry(line,36,.023,10,false),trim,0,0,0)
  for(let j=0;j<27;j++){
   const t=j/27,v=line.getPoint(t)
   const ring=new T.TorusGeometry(.022,.003,5,12)
   ring.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),line.getTangent(t)))
   add(ring,white,v.x,v.y,v.z)
  }
  for(let i=0;i<2;i++){
   cylinder(foil,s*.13,1.074-i*.099,.202,.039,.065,Math.PI/2)
   cylinder(i?red:blue,s*.13,1.074-i*.099,.237,.033,.021,Math.PI/2)
   oval(i?red:blue,s*.13,1.074-i*.099,.248,.026,.026,.021)
  }
 }
}

// Woven shoulder emblem on the anonymous figure. Follow the arm pivot.
export function shoulderPatch(parent){
 const cloth=document.createElement('canvas')
 cloth.width=380;cloth.height=208
 const c=cloth.getContext('2d')
 c.fillStyle='#c4bfb5';c.fillRect(0,0,380,208)
 c.fillStyle='#8f3638'
 for(let i=0;i<13;i+=2)c.fillRect(8,6+15*i,364,15)
 c.fillStyle='#394258';c.fillRect(8,6,147,105)
 c.fillStyle='#e2dfd3'
 for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++){
  c.beginPath()
  for(let k=0;k<10;k++){
   const r=k%2?1.9:4.7,a=k*Math.PI/5
   c.lineTo(20+24.5*j+12.25*(i%2)+r*Math.sin(a),16+10.5*i-r*Math.cos(a))
  }
  c.fill()
 }
 const map=new T.CanvasTexture(cloth)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const g=new T.PlaneGeometry(1,1,36,20),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const t=p.getX(i),v=p.getY(i),a=1.03+1.51*t,r=.121+.002*Math.sin(13*t+5*v)
  p.setXYZ(i,.246-.021*v+r*Math.sin(a),1.292+.093*v-.019*t,.013+r*Math.cos(a))
 }
 g.computeVertexNormals()
 const patch=new T.Mesh(g,new T.MeshStandardMaterial({map,roughness:.99,side:T.DoubleSide}))
 patch.receiveShadow=true
 parent.add(patch)
}
