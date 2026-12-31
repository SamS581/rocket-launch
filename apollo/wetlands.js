import * as T from 'three'

// Interpretive scenery, laid out for the moving passenger view.
// Low coastal horizon and hardstanding after S69-39961 and S69-39959.
export function wetlands(road,box,rnd){
 const steel=0x464954,render=0xb8b9ae,dark=0x2b3640,trim=0x888d89
 // Low, irregular islands separate the reflected trees from the road verge.
 const points=[],colors=[]
 const blade=(x,z,y,h,width,bend,shade)=>{
  points.push(x,y,z-width,x,y,z+width,x+bend,y+h,z+width*.8)
  for(const f of [.34,.52,1])colors.push(.29*shade*f,.267*shade*f,.13*shade*f)
 }
 for(const s of [-1,1]){
  for(let i=0;i<37;i++){
   const x=s*(i%3?33+rnd()*7:12+rnd()*6),z=35-i*4.5,r=1+rnd()*4
   for(let j=0;j<480;j++){
    const t=rnd()*6.283,q=Math.sqrt(rnd())
    blade(x+r*q*Math.cos(t)*.54,z+r*q*Math.sin(t),-.065,
     (.27+rnd()*1.14)*(1.23-q*.7),.035+rnd()*.131,s*(rnd()-.45)*.55,.21+.63*rnd())
   }
  }
  for(let i=0;i<12500;i++){
   const z=50-188*rnd(),x=s*(8.8+2.9*rnd()+.62*Math.sin(z*.59))
   blade(x,z,-.08,.24+rnd()*(.56+.31*Math.cos(z*.76)),.044,.26-rnd()*.53,.32+rnd()*.52)
  }
  // Dry ground, pale curb, fence line and staggered office bays.
  box(0x928f84,s*26,.003,-195,38,.105,125)
  box(0xb3b0a5,s*8.41,.105,-195,.27,.17,125)
  for(let j=0;j<26;j++){
   const z=-133-3.6*j
   box(trim,s*10.1,1.03,z,.065,2,.065)
   box(steel,s*10.1,1.86,z-1.8,.037,.042,3.61)
   box(steel,s*10.1,.28,z-1.8,.037,.04,3.61)
  }
  for(const [z,x,h,bays] of [[-141,24,3.4,4],[-159,18,4.55,5],[-182,27,5.4,6],[-207,20,3.9,5]]){
   const length=bays*3.13
   // The solid core stops behind the glass. Separate heads, jambs
   // and aprons enclose the deep openings on the passenger side.
   const wall=(offset,y,u,w,t,d)=>box(render,s*(x+offset),y,u,w,t,d)
   wall(5.26,h/2,z,9.48,h,length)
   box(dark,s*(x+4.65),h,z,11,.19,length+.52)
   box(trim,s*(x+4.65),h+.135,z,11,.12,length+.52)
   for(let j=0;j<bays;j++){
    const a=z+(j-(bays-1)/2)*3.13
    const door=j===1,half=door?.74:1.245,head=door?2.42:2.82
    wall(.25,(h+head)/2,a,.56,h-head,3.126)
    for(const edge of [-1,1]){
     const w=1.565-half
     wall(.244,head/2,a+edge*(half+w/2),.56,head,w-.005)
    }
    wall(.096,h/2,a-1.475,.64,h,.167)
    if(door){
     box(steel,s*(x+.44),1.22,a,.12,2.42,1.48)
     box(0x586875,s*(x+.35),1.18,a,.06,2.25,1.32)
     box(dark,s*(x+.30),1.61,a,.06,.84,1.12)
     box(steel,s*(x-.68),2.6,a,1.44,.12,2.57)
     box(0xffe1a3,s*(x-.57),2.515,a,.17,.053,.69)
     continue
    }
    wall(.25,.59,a,.54,1.18,2.49)
    box(steel,s*(x-.022),.19,a,.044,.32,2.49)
    wall(.12,1.206,a,.77,.096,2.61)
    box(dark,s*(x+.45),2.02,a,.12,1.6,2.49)
    for(let k=-1;k<=1;k++){
     const u=a+k*.8
     box(rnd()<.39?0xffe1a3:0x425768,s*(x+.354),2.02,u,.036,1.46,.754)
     box(trim,s*(x+.285),2.33,u,.07,.052,.79)
     // Partly drawn shades at varied heights behind each reveal.
     const drop=.14+.105*((j*5+k+7)%6)
     box(0x887e6b,s*(x+.321),2.76-drop/2,u,.02,drop,.75)
     box(steel,s*(x+.299),2.76-drop,u,.038,.029,.764)
    }
   }
  }
 }
 const grass=new T.BufferGeometry()
 grass.setAttribute('position',new T.Float32BufferAttribute(points,3))
 grass.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 road.add(new T.Mesh(grass,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})))
}
