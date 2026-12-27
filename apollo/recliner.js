import * as T from 'three'

// A static, faceless clothing stand after NASA KSC-69PC-365.
// Local coordinates are relative to the existing chair.
export function recliner({solid,box,contact},x,z){
 const canvas=0xe9e6dd,glove=0x191b29,welt=0xbab4a4,boot=0xd4a72f
 function oval(color,u,y,v,w,h,d,tilt=0){
  solid(new T.SphereGeometry(1,22,16).scale(w,h,d),color,x+u,y,z+v,tilt)
 }
 function seam(points,r,c){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  solid(new T.TubeGeometry(path,26,r,8),c,x,0,z)
 }
 // Sweep a soft elliptical cross section around bends. Gather at elbows
 // and knees, with oblique folds and a finer ripple at the inside bend.
 function sleeve(rows,c=canvas,depth=1){
  const curve=new T.CatmullRomCurve3(rows.map(([a,b,d])=>new T.Vector3(a,b,d)))
  const n=32,m=16*(rows.length-1),vs=[],ids=[],uv=[],tones=[]
  const right=new T.Vector3(1,0,0)
  for(let j=0;j<=m;j++){
   const t=j/m,p=curve.getPoint(t),dir=curve.getTangent(t)
   const up=new T.Vector3().crossVectors(dir,right).normalize()
   const across=new T.Vector3().crossVectors(up,dir)
   const i=Math.min(rows.length-2,Math.floor(j/16))
   const [,,,r,k]=rows[i],[,,,r2,k2]=rows[i+1]
   const f=T.MathUtils.smoothstep(j/16-i,0,1)
   for(let a=0;a<n;a++){
    const u=2*Math.PI*a/n
    const phase=j*.68+3.2*Math.sin(u+j*.084)+1.37*Math.sin(u*3-j*.12)
      +.55*Math.sin(j*.46+u*6)+.37*Math.sin(j*1.87-u*3)
    const grain=.41*Math.sin(phase)+.19*Math.cos(phase*1.72)+.21*Math.sin(7*u+j*.18)
      -.42*Math.pow(.5+.5*Math.cos(phase),6)
    const radius=T.MathUtils.lerp(r,r2,f)*(1+grain*T.MathUtils.lerp(k,k2,f))
    const q=p.clone().addScaledVector(across,radius*Math.cos(u)).addScaledVector(up,depth*radius*Math.sin(u))
    const ambient=(.92+.27*grain)*(.67+.33*T.MathUtils.smoothstep(q.z,-.21,.08))
    tones.push(ambient,ambient,ambient)
    vs.push(...q.toArray());uv.push(a/n,t)
    const b=j*n+a,e=j*n+(a+1)%n
    if(j)ids.push(b-n,e-n,e,e,b,b-n)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vs,3))
  g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ids);g.computeVertexNormals();solid(g,c,x,0,z)
 }
 contact(x,1.144,z+.12,.83,.88)
 sleeve([[0,1.14,.07,.14,.02],[0,1.26,.055,.246,.09],[0,1.39,-.004,.228,.12],
  [0,1.56,-.048,.245,.06],[0,1.72,-.09,.269,.035],[0,1.81,-.12,.204,.03],
  [0,1.854,-.13,.103,.03]],canvas,.73)
 oval(0x58453c,0,1.826,-.114,.165,.045,.147,-.19)
 oval(0xb8a99c,0,1.845,-.112,.161,.031,.143,-.19)
 // Plain matte display head, no portrait or insignia.
 oval(0x514b47,0,1.889,-.12,.075,.109,.069)
 oval(0x524b46,0,1.999,-.111,.099,.137,.118,.12)
 oval(0xe4e2db,0,2.062,-.146,.119,.103,.135)
 box(welt,x,1.62,z+.122,.265,.14,.034,.014)
 box(0xe4e2db,x,1.628,z+.142,.256,.132,.023,.011)
 box(0xd2cec2,x,1.666,z+.158,.252,.047,.008)
 for(const s of [-1,1]){
  oval(glove,s*.099,2.006,-.134,.037,.111,.117,-.15)
  seam([[s*.217,1.703,-.024],[s*.215,1.55,.044],[s*.177,1.42,.1],[s*.129,1.323,.161]],.004,welt)
  const u=.19*s,v=.652+s*.037
  sleeve([[.104*s,1.27,-.025,.113,.035],[.14*s,1.26,.196,.148,.078],
   [.162*s,1.241,.414,.14,.095],[u,1.195,.566,.137,.115],
   [u,1.074,v,.142,.146],[u,.963,v+.025,.124,.19],[u,.779,v+.043,.104,.134],
   [u,.68,v+.053,.089,.107]])
  contact(x+u,.559,z+v+.12,.42,.61)
  oval(0x71522a,u,.581,v+.121,.099,.024,.191)
  oval(boot,u,.643,v+.121,.101,.079,.191)
  seam([[u-.08,.627,v+.006],[u-.093,.627,v+.16],[u,.628,v+.308],[u+.093,.627,v+.16],[u+.08,.627,v+.006]],.004,0x996c28)
  contact(x+s*.41,1.406,z+.225,.215,.62)
  oval(boot,u,.692,v+.04,.096,.072,.103)
  const a=.383*s
  sleeve([[.173*s,1.696,-.102,.097,.052],[.282*s,1.684,-.057,.124,.07],
   [.34*s,1.547,.006,.107,.142],[a,1.502,.113,.103,.137],
   [a,1.501,.234,.092,.1],[a,1.487,.357,.076,.048]])
  for(const [b,c] of [[.348,0x706667],[.365,s<0?0x89352b:0x283857],[.383,0xb2a69c]])
   oval(c,a,1.486,b,.079,.077,.017)
  oval(glove,a,1.46,.436,.067,.053,.088,.3)
  for(let j=0;j<4;j++){
   const d=a+s*(j-1.5)*.029,h=1.377+.01*Math.abs(j-1)
   seam([[d,1.456,.471],[d,1.439,.514],[d,1.401,.536],[d,h,.533]],.014,glove)
   oval(glove,d,h,.533,.014,.014,.014)
  }
  seam([[a,1.46,.426],[a-s*.065,1.449,.461],[a-s*.081,1.42,.487]],.019,glove)
 }
}
