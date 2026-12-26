// Fictional civilian campus. The bridge threshold is world y=0.
export function campus({T,scene,box,solid,oval,batch,print,helmet,white,steel,black,dark,orange,ice}){
 const ground=-26
 const site=new T.Group(),rover=new T.Group(),lift=new T.Group()
 scene.add(site,rover,lift)
 site.position.y=rover.position.y=lift.position.y=ground
 function attach(group,mesh=batch()){
  group.add(mesh)
  mesh.castShadow=false
  return mesh
 }
 function label(group,...args){return attach(group,print(...args))}
 function tube(color,x,y,z,r,h,rx=0,rz=0){
  solid(new T.CylinderGeometry(r,r,h,16),color,x,y,z,rx,0,rz)
 }
 // Terminal, runner, glazed vestibule and railings
 box(0x697e55,0,-.3,84,130,.54,230)
 box(0x4b555f,0,-.08,80,9,.16,146)
 box(0xaeb6bc,0,.015,147,18,.03,22)
 box(0x2d4256,0,.04,146,2.75,.025,19)
 box(white,0,3.32,148,8,.25,15)
 box(white,0,1.6,155,8,3.2,.25)
 for(const s of [-1,1]){
  box(white,s*4,1.65,143,5.2,3.3,.3)
  box(0x195790,s*4,1.28,142.8,5.2,2.56,.1)
  box(white,s*1.47,1.6,142.8,.28,3.2,.45)
  box(white,s*3.72,1.6,149,.2,3.2,12)
  for(let i=0;i<5;i++){
   const z=144+i*2.25
   box(0x2e485c,s*3.58,1.7,z,.12,1.72,2.09)
   box(steel,s*3.5,1.7,z,.09,1.72,.055)
   box(0xf7fdff,s*1.18,3.15,z,.26,.08,1.72)
   box(0x698797,s*2.44,.036,z,1.96,.014,.02)
  }
  for(const y of [.57,1.01])tube(steel,s*1.29,y,141,.032,8,Math.PI/2)
  for(let i=0;i<=4;i++)tube(steel,s*1.29,.54,137+2*i,.035,1.06)
  for(let i=0;i<4;i++){
   box(0xffefdc,s*1.07,.026,136-i*.58,.13,.012,.57)
   box(white,s*.74,.03,136-i*.58,.58,.02,.22)
  }
  for(let i=0;i<2;i++){
   const z=145.1+i*2.3
   box(0x243847,s*2.76,.52,z,1.05,.81,1.43,.09)
   for(const k of [-1,1]){
    box(steel,s*2.76,.53,z+.48*k,1.07,.83,.065)
    tube(black,s*2.76,.13,z+.48*k,.125,.85,0,Math.PI/2)
   }
   box(orange,s*2.76,.55,z+.724,.45,.16,.03)
  }
  box(0xecad42,s*2.85,.012,70,.09,.02,122)
 }
 box(white,0,2.98,143,3,.66,.35)
 label(site,'KESTREL   /   DEPARTURES',0,2.91,143.19,2.78,.51)
 label(site,'CREW    04',-2.39,1.86,143.17,1.38,.36)
 box(orange,0,.027,136.6,10,.014,.135)
 // Causeway, low coastal vegetation and moving parallax cues
 for(let i=0;i<29;i++){
  let z=19+i*4
  for(const s of [-1,1]){
   box(steel,s*3.7,.4,z,.08,.85,.1)
   box(white,s*3.7,.65,z,.14,.18,4)
   box(orange,s*3.6,.67,z,.07,.11,.21)
   if(i%5===0){
    tube(dark,s*4.5,2.65,z,.065,5.3)
    box(steel,s*4.07,5.29,z,1.03,.12,.26)
   }
   for(let j=0;j<2;j++){
    const h=1.5+Math.sin(i*41+j*24+s)
    solid(new T.IcosahedronGeometry(1,0).scale(2.4,h*.62,2.4),j===1?0x445d39:0x536943,s*(7+j*6+h),0,z)
   }
  }
 }
 for(const z of [36,75,116]){
  box(dark,2.98,1.46,z,.07,2.95,.09)
  label(site,'↑   PIER  1',2.98,2.52,z+.05,1.85,.55,'#0e595e')
 }
 // Tower and fictional distant silhouette
 for(const s of [-1,1]){
  for(const z of [16.61,19.48])box(dark,s*1.73,14,z,.3,28,.32)
  for(let i=0;i<8;i++){
   box(steel,s*1.73,1.75+i*3.5,18,.17,4.47,.17,0,i%2?.68:-.68)
   box(dark,s*1.73,i*3.5,18,.27,.28,3.16)
  }
 }
 tube(white,0,11,-2,3.2,22)
 tube(dark,0,20,-2,3.24,1)
 oval(white,0,22,-2,3.2,2,3.2)
 label(site,'LIFT   /   01',0,2.82,19.61,2.8,.44)
 attach(site)
 // Baked contact shading and surface grain, generated deterministically in-browser.
 let seed=1397
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function surface(parent,x,y,z,w,d,draw){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=1024
  draw(canvas.getContext('2d'))
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);parent.add(mesh)
 }
 function contact(parent,x,y,z,w,d){
  surface(parent,x,y,z,w,d,c=>{
   c.scale(1,2)
   const g=c.createRadialGradient(256,256,0,256,256,256)
   g.addColorStop(0,'#04101fd9');g.addColorStop(.6,'#04101f80');g.addColorStop(1,'#04101f00')
   c.fillStyle=g;c.fillRect(0,0,512,512)
  })
 }
 surface(site,0,.059,146,2.75,19,c=>{
  c.fillStyle='#31475d';c.fillRect(0,0,512,1024)
  for(let i=0;i<46000;i++){
   c.fillStyle=i%2?'#ffffff13':'#00000022'
   c.fillRect(random()*512,random()*1024,1.8,.9)
  }
  for(const x of [12,499]){
   c.fillStyle='#98afb6';c.fillRect(x,0,2,1024)
  }
  for(let y=0;y<1024;y+=98){
   c.fillStyle='#18273691';c.fillRect(0,y,512,1)
   c.fillStyle='#c3dbdb55';c.fillRect(0,y+1,512,1)
  }
  c.fillStyle='#ffffff31';c.fillRect(0,0,512,290)
  for(let i=0;i<2;i++){
   c.save();c.transform(1,-.19,0,1,0,84+i*38)
   c.fillStyle='#111d2677';c.fillRect(0,0,245,5);c.restore()
  }
  for(const y of [392,594,796]){
   c.fillStyle='#afced5';c.beginPath()
   for(const [x,dy] of [[223,0],[256,-8],[289,0],[289,3],[256,-4],[223,3]])c.lineTo(x,y+dy)
   c.closePath();c.fill()
  }
 })
 contact(rover,0,.065,0,4.2,6.4)
 contact(site,0,.02,18,7,8)
 for(const s of [-1,1]){
  for(let i=0;i<2;i++){
   const z=145.1+i*2.3
   contact(site,s*2.76,.043,z,2.4,2.75)
   label(site,'K   /   0'+(i+1),s*2.76,.55,z+.747,.4,.126,'#e9ad49','#182126')
   box(steel,s*2.76,.76,z+.74,.36,.06,.035)
  }
  for(let i=0;i<5;i++){
   const z=144+i*2.25
   box(steel,s*3.52,.73,z,.27,.08,2.25)
   for(let j=0;j<7;j++)box(0x7798af,s*3.505,2.44-j*.045,z,.036,.024,2.11)
   const lamp=new T.Mesh(new T.BoxGeometry(.23,.05,1.66),new T.MeshBasicMaterial({color:0xfaffff}))
   lamp.position.set(s*1.18,3.097,z);site.add(lamp)
  }
  for(const z of [131,123,96,66,45,26]){
   const px=s*(5.6+random()*3),h=4+random()*2.8
   tube(0x786754,px,h/2,z,.133,h)
   for(let j=0;j<12;j++){
    const a=j*2.4,r=1.25+random()*.5
    solid(new T.OctahedronGeometry(1,1).scale(.34,.13,r).rotateX(.42-random()*.84).rotateY(a),
     [0x4f753d,0x364f27,0x748a44][j%3],px+Math.sin(a)*r*.75,h,z+Math.cos(a)*r*.75)
   }
  }
 }
 // Civilian pier concourse and position markings
 for(const s of [-1,1]){
  box(steel,s*6,1.96,13,7,3.92,6)
  box(white,s*6,4,13,7.6,.32,6.6)
  box(0x27435a,s*6,2,16.02,6.7,1.24,.12)
  for(let j=0;j<6;j++)box(steel,s*(3.2+j),2,16.1,.07,1.43,.13)
  box(0x0e657a,s*6,3.42,16.08,7,.63,.17)
  label(site,'KESTREL   /   01',s*6,3.42,16.18,3.1,.42,'#0e657a')
  for(let k=0;k<3;k++){
   tube(orange,s*2.3,.45,20+k*1.25,.101,.9)
   tube(white,s*2.3,.71,20+k*1.25,.104,.105)
  }
 }
 attach(site)
 // Low-floor passenger shuttle with a clear aisle through both ends
 box(dark,0,.19,0,2.62,.32,4.6,.13)
 box(white,0,2.53,0,2.68,.18,4.68,.08)
 for(const s of [-1,1]){
  box(white,1.25*s,.62,0,.16,.74,4.58,.065)
  box(steel,1.21*s,1,0,.081,.08,4.42)
  for(const k of [-1,1]){
   box(white,s*1.22,1.62,k*2.17,.15,1.93,.16,.05)
   box(black,s*1.13,1.68,k*2.17,.066,1.81,.17)
   tube(black,s*1.22,.39,k*1.48,.392,.32,0,Math.PI/2)
   tube(steel,s*1.39,.39,k*1.48,.21,.046,0,Math.PI/2)
   box(white,s*.92,1.19,k*2.23,.66,1.76,.13,.055)
   tube(orange,s*.58,1.39,k*2.25,.032,1.86)
  }
  box(dark,s*.72,.62,.07,.65,.54,.85,.065)
  box(black,s*.72,1.18,.44,.66,1.22,.2,.09)
  box(steel,s*.75,2.39,0,.12,.07,4)
 }
 for(const s of [-1,1]){
  box(ice,s*1.24,.78,0,.064,.065,4.5)
  for(const k of [-1,1]){
   box(0xb01820,s*1.105,.72,k*2.316,.26,.1,.04,.018)
   box(steel,s*1.08,.46,k*2.326,.31,.095,.07,.025)
  }
  box(steel,s*.72,1.42,.552,.42,.24,.056,.027)
  label(rover,s===1?'04    YOU':'03    MILO',s*.72,1.42,.585,.397,.17)
  box(0x2a3640,s*.72,1.17,.531,.44,.058,.036)
 }
 box(white,0,2.28,2.23,2.6,.37,.17)
 label(rover,'01   •   CREW',0,2.28,2.33,1.75,.29)
 box(black,-.9,.7,-2.24,.59,.63,.13)
 label(rover,'PIER   01',-.9,.81,-2.16,.56,.2)
 // Seat companion, articulated visor and shoulder patch
 oval(white,-.7,1.31,.12,.26,.38,.215)
 oval(black,-.7,1.62,.1,.18,.065,.155)
 for(const s of [-1,1]){
  oval(white,-.7+.13*s,1,-.23,.124,.135,.36)
  oval(white,-.7+.13*s,.72,-.51,.115,.3,.12,-.13)
  oval(black,-.7+.13*s,.46,-.6,.13,.116,.21)
  oval(white,-.7+.254*s,1.29,.05,.103,.246,.116,.35)
  oval(white,-.7+.246*s,1.098,-.176,.106,.105,.221)
  oval(black,-.7+.244*s,1.09,-.38,.094,.081,.115)
  box(black,-.7+s*.141,1.32,-.076,.068,.56,.026,.01,.03,0,s*.17)
 }
 box(orange,-.35,1.37,.025,.023,.096,.126)
 for(const k of [-1,1]){
  oval(black,-.7+k*.244,1.095,-.312,.108,.106,.045)
  oval(dark,-.7+k*.13,1,-.478,.13,.133,.083)
  for(let i=0;i<4;i++)oval(0x253440,-.7+k*.244+i*.031-.047,1.09,-.466,.023,.035,.068)
 }
 for(let j=0;j<4;j++)box(steel,-.341,1.26-j*.025,.04,.012,.013,.105)

 attach(rover)
 const head=helmet.clone();head.position.set(-.7,1.795,.09);attach(rover,head)
 // Lift, glass rails and deck
 box(dark,0,-.09,0,3.1,.18,3)
 box(white,0,2.67,0,3.1,.17,3)
 for(const s of [-1,1]){
  for(const z of [-1.39,1.39])box(steel,s*1.41,1.35,z,.15,2.7,.14)
  for(const y of [.25,1,2.48])box(dark,s*1.41,y,0,.11,.11,3)
  box(orange,s*1.33,1.05,0,.05,.05,2.88)
 }
 box(dark,0,2.37,-1.4,2.9,.43,.15)
 label(lift,'↑    ACCESS   ARM',0,2.37,-1.31,1.62,.29)
 attach(lift)
 // Separate sliding panels retain a glass center during the ride.
 function panels(group,z,width,height){
  return [-1,1].map(s=>{
   const pane=new T.Group()
   for(const x of [0,width])box(steel,s*x,height/2,z,.045,height,.06)
   for(const y of [.14,height-.11])box(white,s*width/2,y,z,width,.22,.08)
   box(orange,s*width/2,1,z,width,.055,.05)
   attach(pane)
   const glass=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({color:0x438da1,opacity:.13,transparent:true,side:T.DoubleSide,depthWrite:false}))
   glass.position.set(s*width/2,height/2,z);pane.add(glass);group.add(pane)
   return u=>pane.position.x=s*width*u
  })
 }
 const doors=panels(site,143.04,1.32,2.63)
 const exit=panels(rover,-2.12,.61,2.44)
 const rear=panels(rover,2.12,.61,2.44)
 const gate=panels(lift,-1.39,1.38,2.19)
 const back=panels(lift,1.39,1.38,2.19)
 return {site,rover,lift,head,doors,exit,rear,gate,back,ground}
}
