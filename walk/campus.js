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
   for(let j=0;j<3;j++){
    const h=1.5+Math.sin(i*41+j*24+s)
    solid(new T.IcosahedronGeometry(1,1).scale(2.6,h,2.8),j===1?0x445d39:0x536943,s*(7+j*6+h),0,z)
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
