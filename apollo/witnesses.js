import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Original, anonymous, static walkout studies. Local +Z is the gaze direction.
// Each garment is a series of cross sections with small irregular cloth folds.
export function witnesses(solid){
 const cream=0xd7d3c5,ink=0x202129,shoe=0x201c1a
 function person(x,z,angle,scale,shirt,pants,skin,hair,pose){
  const white=pose==='staff',photo=pose==='press'
  function put(g,c,u,y,v){
   g.translate(u,y,v).scale(scale,scale,scale).rotateY(angle)
   solid(g,c,x,.036,z)
  }
  function oval(c,u,y,v,a,b,d){
   put(new T.SphereGeometry(1,14,10).scale(a,b,d),c,u,y,v)
  }
  function piece(c,u,y,v,a,b,d,r=.005){
   put(new RoundedBoxGeometry(a,b,d,1,r),c,u,y,v)
  }
  function cloth(c,rows,fold=.025){
   const vs=[],ids=[],n=18
   rows.forEach(([y,w,d,u=0,v=0],j)=>{
    for(let i=0;i<n;i++){
     const a=i*Math.PI*2/n,k=j*n+i,b=j*n+(i+1)%n
     const f=1+fold*(Math.sin(5*a+y*3)+.66*Math.cos(8*a+23*y))
     vs.push(u+w*f*Math.cos(a),y,v+d*f*Math.sin(a))
     if(j)ids.push(k-n,k,b,b,b-n,k-n)
    }
   })
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(vs,3))
   g.setAttribute("uv",new T.BufferAttribute(new Float32Array(vs.length/3*2),2))
   g.setIndex(ids);g.computeVertexNormals();put(g,c,0,0,0)
  }
  function span(c,a,b,r,t){
   const p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p)
   const g=new T.CylinderGeometry(t,r,dir.length()+.022,14)
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
   put(g,c,...p.lerp(q,.5).toArray())
  }
  const lean=photo?.048:white?-.019:.023
  for(const s of [-1,1]){
   const foot=s*(photo?.195:white?.153:.116),step=s*lean*2.1
   piece(shoe,foot,.021,step+.042,.114,.038,.274,.017)
   oval(white?0x383533:shoe,foot,.062,step+.044,.06,.045,.137)
   cloth(pants,[[.061,.065,.078,foot,step],[.088,.082,.098,foot,step],
    [.117,.078,.087,foot,step],[.143,.081,.093,foot,step+.008],
    [.28,.073,.079,foot*.92,step*.7],[.452,.076,.082,s*.116,step*.54+.024],
    [.49,.084,.093,s*.114,step*.51+.027],[.514,.08,.089,s*.11,step*.5+.021],
    [.71,.094,.114,s*.1,0],[.836,.103,.124,s*.09,-.013],[.965,.086,.105,s*.08,0]])
  }
  cloth(pants,[[.78,.123,.077],[.85,.18,.13],[.94,.168,.115],[1,.145,.102]])
  cloth(white?0xb6b4aa:shoe,[[.931,.173,.122],[.97,.169,.122]],0)
  cloth(shirt,[[.951,.166,.119],[.993,.19,.135],[1.023,.178,.126],[1.055,.186,.133],
   [1.14,.169,.12,lean*.45],[1.28,.19,.136,lean*.8,.009],[1.38,.212,.12,lean],
   [1.425,.195,.099,lean],[1.47,.09,.076,lean],[1.477,0,0,lean]],.033)
  oval(skin,lean,1.492,.006,.064,.098,.064)
  cloth(shirt,[[1.443,.106,.089,lean],[1.496,.081,.076,lean]],0)
  for(const s of [-1,1]){
   const shoulder=[lean+s*.193,1.361,0],elbow=[lean+s*(photo?.278:.237),photo?1.294:1.073,photo?.229:.024]
   const wrist=photo?[lean+s*.103,1.562,.21]:pose==='fold'?[lean-s*.116,1.24+s*.044,.173]:[s*.213,.828,.096]
   oval(shirt,...shoulder,.077,.083,.09)
   const cuff=shoulder.map((v,i)=>v*.34+elbow[i]*.66)
   span(shirt,shoulder,cuff,.079,.071)
   span(white?shirt:skin,cuff,elbow,.059,.051)
   oval(white?shirt:skin,...elbow,.052,.054,.052)
   span(white?shirt:skin,elbow,wrist,white?.061:.053,white?.045:.031)
   oval(skin,wrist[0],wrist[1]+(photo?.039:white?-.058:0),wrist[2],.037,.068,.034)
  }
  piece(shirt,lean-.092,1.283,.133,.091,.095,.012)
  for(let i=0;i<5;i++)oval(white?0x918e82:cream,lean,1.37-.074*i,.144,.006,.006,.005)
  // Recessed profiles and dark glasses keep the faces anonymous.
  cloth(skin,[[1.514,0,0,lean,.062],[1.522,.049,.05,lean,.054],
   [1.559,.076,.082,lean,.027],[1.627,.087,.099,lean,.018],
   [1.707,.082,.095,lean,.008],[1.744,0,0,lean]],0)
  oval(hair,lean,1.679,-.019,.094,.1,.103)
  oval(skin,lean,1.598,.116,.019,.029,.022)
  for(const s of [-1,1]){
   oval(skin,lean+s*.085,1.606,.001,.017,.031,.017)
   piece(ink,lean+s*.042,1.632,.112,.075,.038,.018,.008)
   piece(ink,lean+s*.082,1.637,.056,.007,.01,.105)
  }
  piece(ink,lean,1.635,.116,.024,.009,.009)
  if(white){
   oval(cream,lean,1.711,.01,.113,.095,.128)
   oval(cream,lean,1.686,.033,.126,.013,.166)
  }
  if(photo){
   piece(ink,lean,1.623,.198,.189,.112,.09)
   oval(0x14151a,lean,1.62,.266,.047,.047,.068)
   oval(0x586575,lean,1.62,.329,.034,.034,.009)
  }
 }
 person(-2.05,1.87,1.03,.995,cream,cream,0x945e44,0x342a25,'staff')
 person(-2.91,1.72,.88,.958,0x89735a,0x353638,0x784d39,0x292220,'press')
 person(-3.56,1.99,1.2,1.024,0x84969e,0x302e2b,0xa97554,0x4a3930,'fold')
 person(-3.14,2.62,1.48,.973,0x494744,0x615447,0x63402e,0x211b18,'watch')
}
