import {tailor} from './tailoring.js'
import * as T from 'three'

// A static, faceless clothing stand after NASA KSC-69PC-365.
// Local coordinates are relative to the existing chair.
export function recliner({solid,box,contact,compact=false,customHead=false},x,z){
 const seated=customHead&&!compact
 const canvas=0xe9e6dd,glove=compact?0x343338:0x191b29,welt=0xbab4a4,boot=compact?0xb08a46:0xd4a72f
 function oval(color,u,y,v,w,h,d,tilt=0){
  solid(new T.SphereGeometry(1,compact||customHead?12:18,compact||customHead?8:12).scale(w,h,d),color,x+u,y,z+v,tilt)
 }
 function seam(points,r,c){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  solid(new T.TubeGeometry(path,points.length>4?26:14,r,7),c,x,0,z)
 }
 // Sweep a soft elliptical cross section around bends. Gather at elbows
 // and knees, with oblique folds and a finer ripple at the inside bend.
 function sleeve(rows,c=canvas,depth=1){
  const curve=new T.CatmullRomCurve3(rows.map(([a,b,d])=>new T.Vector3(a,b,d)))
  const n=compact?20:customHead?28:32,m=16*(rows.length-1),vs=[],ids=[],uv=[],tones=[]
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
    // Break the regular rings with asymmetric darts on the passenger costumes.
    const dart=compact?.94*grain+.21*Math.sin(9*u+3*Math.sin(j*.21)+j*.17)
     -.42*Math.exp(-((Math.sin(.19*j+1.6*Math.cos(2*u)+.54*Math.sin(5*u))*3)**2)):grain
    const fold=customHead&&!compact
     ?.61*grain+.21*Math.cos(.27*j+4*u+Math.sin(7*u))-.31*Math.exp(-((Math.sin(.31*j+1.3*Math.cos(u*3)+.22*Math.sin(j*.58))*4)**2))
     :dart
    const tuck=seated?Math.sin(2.1*j/4+2.3*Math.sin(2*u+t*4)+Math.cos(5*u+1.2*t)+Math.sin(3*u-j*.086)):0
    const crease=seated?(.53*tuck-.86*Math.exp(-((tuck+.68)**2)*17))*(.24+.76*Math.sin(t*3.1)**2):0
    const radius=T.MathUtils.lerp(r,r2,f)*(1+(fold+crease*.62)*T.MathUtils.lerp(k,k2,f))
    const q=p.clone().addScaledVector(across,radius*Math.cos(u)).addScaledVector(up,depth*radius*Math.sin(u))
    // A diagonal pull into the shoulder interrupts the horizontal
    // bands on the front of the seated costume.
    if(seated&&rows[0][1]===1.14){
     const pull=T.MathUtils.smoothstep(q.y,1.52,1.74)*T.MathUtils.smoothstep(q.z,-.08,.025)
     const a=q.y+.24*q.x+.028*Math.sin(14*q.x)
     q.z+=pull*(.008*Math.sin(78*a)+.004*Math.cos(149*a+12*q.x))
     q.y+=pull*.058*q.x
    }
    const ambient=(.96+.38*(customHead&&!compact?fold+crease*.62:grain))*(.67+.33*T.MathUtils.smoothstep(q.z,-.21,.08))
    // Cool occluded fabric under the sleeves and between the legs.
    const gap=Math.abs(q.x)
    const cavity=Math.exp(-44*gap)*T.MathUtils.smoothstep(q.z,.12,.4)
    const under=Math.exp(-20*Math.abs(q.y-1.35)-17*Math.abs(gap-.265))
    const value=ambient*(1-.46*cavity-.5*under)
    tones.push(value,value,value+.045*(1-value))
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
  [0,1.854,-.13,.103,.03]],canvas,customHead&&!compact ? .789 : .73)
 if(!seated)oval(0x58453c,0,1.826,-.114,.165,.045,.147,-.19)
 if(!seated)oval(customHead ? 0x241d20 : 0xb8a99c,0,1.845,-.112,.161,.031,.143,customHead ? .14 : -.19)
 // Plain matte display head, no portrait or insignia.
 if(!customHead){
  oval(0x514b47,0,1.889,-.12,.075,.109,.069)
  oval(0x524b46,0,1.999,-.111,.099,.137,.118,.12)
  oval(0xe4e2db,0,2.062,-.146,.119,.103,.135)
 }
 // Raised quilted bib and contrasting reliefs. Invented display trim,
 // deliberately unmarked and unconnected, inspired by KSC-69PC-365.
 const navy=0x263659,oxide=0x943021,ivory=0xe4e2db
 function piping(y,v,w,r,c){
  seam([[-w,y+.018,v-.045],[-w*.5,y,v-.01],[.01,y-.009,v],[w*.6,y+.002,v-.014],[w,y+.015,v-.045]],r,c)
 }
 if(!seated)piping(1.835,.07,.132,.012,glove)
 if(!seated)piping(1.814,.083,.146,.013,welt)
 for(const [u,y,v,c] of [[-.095,1.705,.117,navy],[.069,1.66,.14,oxide],[-.088,1.55,.153,glove],[.119,1.538,.137,navy]]){
  oval(welt,u,y,v-.017,.058,.06,.032)
  oval(0x777670,u,y,v,.046,.046,.027)
  oval(c,u,y+.005,v+.021,.039,.04,.025)
  oval(glove,u,y+.008,v+.037,.026,.028,.014)
 }
 seam([[-.067,1.724,.136],[-.004,1.592,.143],[.035,1.48,.167],[.071,1.388,.176],[.166,1.324,.234]],.01,glove)
 box(0xcca135,x-.092,1.469,z+.17,.066,.095,.034,.012,-.21)
 piping(1.413,.181,.185,.006,welt)
 for(const s of [-1,1]){
  // Cap binding, shoulder darts, thigh flaps and folded wrist seams.
  if(!customHead){
   seam([[s*.107,2.045,-.06],[s*.079,1.977,-.023],[s*.061,1.911,-.035],[s*.053,1.84,-.046]],.009,glove)
   seam([[s*.008,2.161,-.138],[s*.061,2.138,-.113],[s*.096,2.085,-.082]],.003,welt)
  }
  seam([[s*.205,1.797,-.12],[s*.225,1.766,.007],[s*.231,1.664,.043]],.009,ivory)
  oval(navy,s*.374,1.662,-.047,.022,.047,.051)
  const side=x+s*.29
  box(welt,side,1.24,z+.398,.039,.154,.216,.017)
  box(ivory,side+s*.019,1.239,z+.398,.034,.145,.209,.015)
  box(0xd3cfc3,side+s*.037,1.275,z+.398,.018,.06,.214,.008)
  seam([[s*.271,1.279,.493],[s*.315,1.183,.589],[s*.327,1.046,.679],[s*.302,.853,.725]],.005,welt)
  if(!seated)for(const i of [-1,0,1]){
   const dx=.383*s+.028*i
   seam([[dx,1.512,.408],[dx,1.512,.456],[dx,1.485,.503]],.003,0x393b48)
  }
 }
 for(const s of [-1,1]){
  if(!customHead)oval(glove,s*.099,2.006,-.134,.037,.111,.117,-.15)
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
  for(let j=0;j<3;j++){
   const t=v+.049*j+.06
   seam([[u-.083,.66,t],[u-.064,.711,t+.009],[u,.748-.011*j,t],[u+.065,.71,t],[u+.084,.657,t]],.006,0xc09227)
  }
  const a=.383*s
  sleeve([[.173*s,1.696,-.102,.097,.052],[.282*s,1.684,-.057,.124,.07],
   [.34*s,1.547,.006,.107,.142],[a,1.502,.113,.103,.137],
   [a,1.501,.234,.092,.1],[a,1.487,.357,.076,.048]])
  if(seated){tailor(s,solid,seam,oval);continue}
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
