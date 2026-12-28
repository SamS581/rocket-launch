import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Original, anonymous, static walkout studies. Local +Z is the gaze direction.
// Each garment is a series of cross sections with small irregular cloth folds.
export function witnesses(solid){
 const cream=0xd7d3c5,ink=0x202129,shoe=0x201c1a
 function person(x,z,angle,scale,shirt,pants,skin,hair,pose){
  const white=pose==='staff',photo=pose==='press'
  const suit=pose==='watch',garnish=white?0xbab7ac:suit?0x393637:0x645745
  let head=false
  function put(g,c,u,y,v){
   g.translate(u,y,v)
   if(head)g.translate(-lean,-1.51,0).rotateX(white?-.1:suit?.065:0)
    .rotateY(white?-.29:suit?-.59:photo?0:-.35).translate(lean,1.51,0)
   // Bake local cloth occlusion and bounce before batching all four people.
   const {position:P,normal:N}=g.attributes,base=new T.Color(c)
   const colors=new Float32Array(P.count*3)
   for(let i=0;i<P.count;i++){
    const h=P.getY(i),u=Math.abs(P.getX(i)-lean),v=P.getZ(i)
    const pit=Math.exp(-((u-.188)**2/.002+(h-1.262)**2/.023+v*v/.009))
    const collar=Math.exp(-(u*u/.009+(h-1.475)**2/.002+v*v/.014))
    const inseam=h<.88?Math.exp(-u*u/.003)*Math.min(1,h*2):0
    const hem=Math.exp(-(((h-.943)/.023)**2))
    const dye=(.86+.14*N.getY(i))*(1-.5*pit-.42*collar-.38*inseam-.22*hem)
       *(1-.54*Math.exp(-h*12))*(white?.85:1.12)
    colors.set([base.r*dye,base.g*dye,base.b*dye],i*3)
   }
   g.setAttribute('color',new T.BufferAttribute(colors,3))
   g.scale(scale,scale,scale).rotateY(angle)
   solid(g,0xfffffe,x,.036,z)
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
  function strip(c,points,r){
   const line=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   put(new T.TubeGeometry(line,9,r,6),c,0,0,0)
  }
  const lean=photo?.048:white?-.019:.023
  for(const s of [-1,1]){
   const foot=s*(photo?.195:white?.153:.116),step=s*lean*2.1
   // Layered hems over the instep and narrow creases down the front.
   strip(pants,[[s*.11,.78,.106],[s*.113,.496,step*.51+.115],[foot*.92,.28,step*.7+.077],[foot,.125,step+.086]],.004)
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
  cloth(shirt,[[suit?.785:.905,.192,.15],[suit?.899:.929,.189,.141],[.951,.178,.133],[.993,.19,.135],[1.023,.178,.126],[1.055,.186,.133],
   [1.14,.181,.12,lean*.45],[1.28,.19,.136,lean*.8,.009],[1.38,.212,.12,lean],
   [1.425,.195,.099,lean],[1.47,.09,.076,lean],[1.477,0,0,lean]],.033)
  oval(skin,lean,1.492,.006,.064,.098,.064)
  cloth(shirt,[[1.443,.106,.089,lean],[1.496,.081,.076,lean]],0)
  for(const s of [-1,1]){
   const shoulder=[lean+s*.18,1.357,0],elbow=[lean+s*(photo?.278:.237),photo?1.294:1.073,photo?.229:.024]
   const wrist=suit?[s*.128,1.012,.162]:photo?[lean+s*.103,1.562,.21]:pose==='fold'?[lean-s*.116,1.24+s*.044,.173]:[s*.206,.848+s*.044,.133+s*.064]
   // One continuous sleeve, with diagonal compression folds at the bend.
   const long=white||suit
   const V=p=>new T.Vector3(...p)
   const cuff=V(shoulder).lerp(V(elbow),.67)
   const path=new T.CatmullRomCurve3([V(shoulder).add(new T.Vector3(-s*.052,.042,0)),V(shoulder),
    ...(long?[V(elbow),V(wrist)]:[cuff])])
   const rings=long?24:11,frames=path.computeFrenetFrames(rings,false)
   const sleeve=new T.TubeGeometry(path,rings,.08,18,false),p=sleeve.attributes.position
   for(let j=0;j<=rings;j++){
    const t=j/rings,center=path.getPointAt(t)
    for(let k=0;k<=18;k++){
     const a=k*Math.PI/9
     const radius=(.091-(long?.035:.015)*t)*Math.min(1,.43+t*8)
     const bend=Math.exp(-(((t-.57)/.14)**2))
     const r=radius+(.0013+.004*bend)*Math.sin(38*t+4*Math.cos(a+3*t)+s+2*Math.sin(9*t))+.003*Math.sin(5*a+7*t)
     const point=center.clone().addScaledVector(frames.normals[j],-r*Math.cos(a)).addScaledVector(frames.binormals[j],r*Math.sin(a))
     p.setXYZ(j*19+k,...point.toArray())
    }
   }
   sleeve.computeVertexNormals()
   put(sleeve,shirt,0,0,0)
   if(!long){
    span(skin,cuff.toArray(),elbow,.059,.051)
    oval(skin,...elbow,.052,.054,.052)
    span(skin,elbow,wrist,.053,.031)
   }else span(garnish,V(wrist).lerp(V(elbow),.13).toArray(),wrist,.057,.05)
   const [a,b,d]=wrist
   oval(skin,a,b+(photo?.039:white?-.04:0),d,.035,.054,.032)
   if(white){
    for(let i=0;i<4;i++)oval(skin,a-.01*s,b-.09+.004*Math.abs(1-i),d-.023+i*.015,.013,.033,.009)
    oval(skin,a-.022*s,b-.05,d+.025,.014,.031,.014)
   }
   // Turned pointed collars and jacket lapels.
   strip(shirt,[[lean+s*.065,1.484,.041],[lean+s*.066,1.438,.072],[lean+s*.058,1.397,.102]],.018)
   if(suit)strip(garnish,[[lean+s*.089,1.449,.063],[lean+s*.119,1.363,.112],[lean+s*.02,1.154,.123]],.022)
  }
  if(suit){
   cloth(cream,[[1.198,.01,.01,lean,.132],[1.368,.066,.017,lean,.121],[1.448,.067,.02,lean,.082]],0)
   strip(ink,[[lean,1.443,.109],[lean,1.389,.138],[lean,1.206,.146]],.019)
  }else{
   strip(shirt,[[lean,1.426,.099],[lean*.8,1.28,.145],[lean*.45,1.14,.12],[0,.982,.13]],.009)
   for(const [h,v] of [[1.37,.129],[1.29,.146],[1.2,.135],[1.11,.127],[1.016,.133]])
    oval(white?0x918e82:cream,lean*(h-.98)*2.5,h,v,.005,.005,.004)
   piece(shirt,lean-.081,1.295,.121,.082,.083,.011)
   piece(garnish,lean-.081,1.328,.126,.081,.008,.006)
   if(white)oval(0x4a5969,lean+.083,1.328,.114,.024,.026,.007)
  }
  // Anonymous profiles. The attendant looks back towards the steps.
  head=true
  cloth(skin,[[1.509,0,0,lean,.062],[1.518,.038,.035,lean,.069],
   [1.538,.058,.061,lean,.041],[1.565,.072,.081,lean,.027],
   [1.6,.084,.095,lean,.017],[1.627,.086,.092,lean,.015],
   [1.647,.085,.099,lean,.015],[1.707,.082,.095,lean,.008],[1.744,0,0,lean]],0)
  oval(hair,lean,1.671,-.026,.094,.102,.102)
  oval(skin,lean,1.607,.112,.016,.025,.015)
  oval(skin,lean,1.591,.122,.017,.011,.016)
  oval(0x603731,lean,1.559,.107,.026,.003,.003)
  for(const s of [-1,1]){
   oval(skin,lean+s*.085,1.606,.001,.015,.029,.017)
   oval(hair,lean+s*.036,1.643,.106,.024,.005,.006)
   oval(0x342629,lean+s*.037,1.626,.103,.014,.004,.004)
   if(suit||photo){
    piece(ink,lean+s*.042,1.632,.112,.075,.038,.018,.008)
    piece(ink,lean+s*.082,1.637,.056,.007,.01,.105)
    piece(ink,lean,1.635,.116,.024,.009,.009)
   }
  }
  if(white){
   cloth(cream,[[1.656,.098,.12,lean],[1.67,.105,.124,lean],[1.735,.103,.12,lean],[1.763,.078,.09,lean],[1.777,0,0,lean]],.012)
   oval(garnish,lean,1.663,.118,.103,.008,.092)
   oval(cream,lean,1.669,.117,.104,.008,.093)
   cloth(garnish,[[1.66,.104,.124,lean],[1.674,.106,.126,lean]],0)
  }
  head=false
  if(photo){
   piece(ink,lean,1.623,.198,.189,.112,.09)
   oval(0x14151a,lean,1.62,.266,.047,.047,.068)
   oval(0x586575,lean,1.62,.329,.034,.034,.009)
  }
 }
 person(-2.05,1.87,.67,.995,cream,cream,0x945e44,0x342a25,'staff')
 person(-2.91,1.72,.88,.958,0x89735a,0x353638,0x784d39,0x292220,'press')
 person(-3.56,1.99,1.2,1.024,0x84969e,0x302e2b,0xa97554,0x4a3930,'fold')
 person(-3.14,2.62,1.12,.973,0x61574e,0x514943,0x63402e,0x211b18,'watch')
}
