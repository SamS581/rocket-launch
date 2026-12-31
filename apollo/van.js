import {apron,paving} from './paving.js'
import {colonnade} from './colonnade.js'
import {court} from './court.js'
import {entrance,recess,plaster} from './entrance.js'
import {spill} from './coach_spill.js'
import {surround} from './coach_door.js'
import {texture as twill} from './relief.js'
import {portico,finishFront} from './portico.js'
import {useStudio} from './studio.js'
import {roomLight} from './room_light.js'
import {bayFinish,floorFinish} from './bay_finish.js'
import {witnesses,shoeShade} from './witnesses.js'
import {coach} from './coach.js'
import {loadingBay} from './preparation.js'
import {trim,glazing} from './trim.js'
import {shore} from './road.js'
import {interior} from './interiors.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Visitor-scale evocation of the departure bay seen in S69-39956.
export function departure(pad=false,ride=false){
 const room=new T.Scene(),parts=new Map()
 room.background=new T.Color(0x11233a)
 const ivory=0xede4ce,chrome=0x89949c,glass=0x172637,walnut=0x503528,red=0x98342c,black=0x171c21
 let frontage
 const courtyard=[]
 let outside=false
 function solid(g,c,x,y,z,rx=0,ry=0,rz=0){
  // Preserve shared vertices on curved upholstery and courtyard figures.
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
  if(!parts.has(c))parts.set(c,[])
  g.userData.outside=outside
  parts.get(c).push(g)
 }
 function box(c,x,y,z,w,h,d,r=0,ry=0){
  solid(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z,0,ry)
 }
 function rod(c,x,y,z,r,h,rx=0,rz=0){
  solid(new T.CylinderGeometry(r,r,h,16),c,x,y,z,rx,0,rz)
 }
 const sign=(label,w,h,x,y,z,angle=0)=>{
  const board=document.createElement('canvas');board.width=768;board.height=160
  const c=board.getContext('2d');c.fillStyle='#8c3025';c.fillRect(0,0,768,160)
  c.fillStyle='#f6edda';c.font='bold 98px sans-serif';c.textAlign='center';c.fillText(label,384,115,712)
  const map=new T.CanvasTexture(board);map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map}))
  m.position.set(x,y,z);m.rotation.y=angle;room.add(m)
 }
 if(!ride)interior({room,box,rod,solid,sign},pad)
 if(!pad){
 coach({room,solid,box,rod,ride})
 trim({room,solid,box,rod},ride,false,useStudio)
 if(!ride){
 outside=true
 apron(box)
 loadingBay({room,box,rod,solid})
 frontage=portico(room,courtyard,box)
 court(room,courtyard)
 colonnade(room,courtyard)
 witnesses(solid)
 bayFinish({box,rod})
 for(const s of [-1,1]){
  // Recessed blue-grey return, metal corner guard and raised base.
  box(0x596469,3.54*s,2.24,4.91,.65,4.48,3.16)
  for(let i=0;i<5;i++){
   const z=3.648+i*.631
   box(0x8595a3,s*3.215,2.31,z,.044,4.25,.622,.009)
   box(0x374656,s*3.195,.126,z,.058,.177,.628,.006)
  }
  box(chrome,s*3.195,2.24,3.345,.072,4.4,.072,.017)
  box(0x48535e,s*3.185,.238,4.91,.071,.048,3.15,.008)
  box(0x374656,s*3.16,.069,4.91,.122,.056,3.15,.01)
  box(0xaba8a3,4.64*s,2.3,7.5,6.12,4.6,.51)
  // Enamel rail and stepped stone cheeks. Seat each shoe on its own course.
  const enamel=0xd5dad8,x=s*1.35
  for(let j=0;j<6;j++){
   const top=.192+.099*Math.min(j,4),z=5.17+j*.42
   box(0x898a85,x,(top+.03)/2,z,.174,top-.03,.42,.005)
   box(0x898a85,x,top,z,.19,.036,.424,.006)
  }
  for(let j=0;j<3;j++){
   const z=5.1+1.11*j,base=.21+.099*[0,2,4][j],h=1.57+(z-6.21)*.234-base
   box(enamel,x,base+h/2,z,.05,h,.05,.005)
   box(0x737a79,x,base+.014,z,.139,.028,.16,.006)
   box(enamel,x,base+.055,z,.074,.064,.074,.008)
   for(const k of [-1,1])rod(chrome,x,base+.034,z+k*.058,.012,.012)
  }
  for(const y of [1.015,1.57]){
   const cap=y>1.5
   solid(new RoundedBoxGeometry(cap?.081:.041,cap?.052:.046,2.39,2,cap?.012:.005),enamel,x,y,6.21,-.23)
  }
 }
 box(0x8595a3,0,4.59,4.8,15,.3,5.6)
 box(0x374656,0,4.422,2.025,15,.042,.12)
 box(0x75818a,0,4.441,1.965,15,.069,.035)
 for(let i=-8;i<=8;i++)box(0x48535e,i*.82,4.434,4.8,.015,.016,5.38)
 entrance({box,rod})
 }
 outside=false
 // White body and open double doors, with a walk-in aisle and facing benches.
 box(black,0,.429,-2.16,2.51,.32,5.15,.125)
 box(0x626464,0,.609,-2.16,2.36,.065,5.04)
 box(ivory,0,2.69,-2.16,2.62,.25,5.22,.12)
 box(ivory,0,1.624,-4.61,2.51,2.03,.13,.051)
 box(glass,0,1.962,-4.53,2.31,.92,.05,.023)
 box(ivory,0,1.962,-4.49,.07,.91,.05)
 // An invented divider with pleated shades, valance and upholstery.
 box(chrome,0,2.395,-4.41,2.31,.089,.118,.018)
 box(walnut,0,1.11,-4.5,2.21,.745,.072,.019)
 box(chrome,0,1.486,-4.431,2.29,.043,.117,.012)
 for(const s of [-1,1]){
  box(chrome,.58*s,1.593,-4.393,1.07,.024,.025)
  rod(black,.57*s,1.544,-4.376,.007,.107)
  rod(ivory,.57*s,1.48,-4.376,.016,.056)
  for(let k=0;k<10;k++)box(0x35251e,s*(.085+.103*k),1.1,-4.46,.009,.686,.013)
 }
 sign('NO SMOKING',.41,.09,0,1.303,-4.44)
 for(const s of [-1,1]){
  if(!pad){
   box(ivory,s*1.229,1.095,-2.08,.169,1.08,4.99)
   box(ivory,s*1.229,2.52,-2.08,.169,.33,4.99)
   for(let i=0;i<4;i++)box(ivory,s*1.177,2,.225-1.43*i,.23,.9,.212)
   if(ride)box(walnut,s*.63,1.6,.33,1.26,2,.11)
   if(ride)box(black,s*.63,1.96,.25,1.04,.85,.05)
  }else box(ivory,s*1.229,1.6,-2.08,.169,2.16,4.99,.06)
  box(chrome,s*1.037,1.665,-2.13,.092,.032,4.31)
  for(let i=0;i<15;i++)rod(black,s*.986,1.665,-.16-i*.277,.007,.012,0,Math.PI/2)
  box(walnut,s*1.132,1.2,-2.18,.08,1.05,4.79)
  for(let j=0;j<3;j++){
   const z=-.49-1.43*j
   if(!pad){
    if(!ride){
     const pane=new T.Mesh(new T.PlaneGeometry(1.32,.81),new T.MeshStandardMaterial({
      color:glass,transparent:true,opacity:.29,depthWrite:false,roughness:.28
     }))
     glazing(pane.material)
     pane.rotation.y=-s*Math.PI/2
     pane.position.set(s*1.078,1.99,z)
     room.add(pane)
    }
    for(const k of [-1,1]){
     box(chrome,s*1.08,2,z+k*.63,.065,.83,.059)
     box(chrome,s*1.08,1.99+.393*k,z,.069,.046,1.29)
    }
   }else{
   box(chrome,s*1.129,1.99,z,.066,.918,1.322,.03)
   box(glass,s*1.082,1.99,z,.044,.803,1.24,.021)
   }
   box(0x534338,s*.866,.879,z,.49,.465,1.356,.045)
   rod(chrome,s*.995,2.364,z,.022,1.39,Math.PI/2)
   for(const k of [-1,1])rod(chrome,s*1.043,2.364,z+.57*k,.023,.14,0,Math.PI/2)
   box(chrome,s*1.04,1.962,z,.031,.042,1.21)
   box(chrome,s*1.04,1.96,z,.031,.78,.045)
   rod(chrome,s*.562,.883,z,.025,.52)
  }
  for(const z of [-3.52,-.73]){
   rod(black,s*1.199,.406,z,.41,.24,0,Math.PI/2)
   rod(chrome,s*1.335,.406,z,.233,.05,0,Math.PI/2)
  }
  box(ivory,s*1.19,1.61,.442,.24,2.09,.13,.04)
  box(red,s*1.202,1.285,.513,.208,.05,.015)
  box(black,s*1.202,1.34,.513,.208,.031,.015)
  box(ivory,s*1.813,1.593,.613,1.13,2.039,.11,.045,-s*.22)
  box(walnut,s*1.812,1.594,.677,1.041,1.973,.055,.026,-s*.22)
  surround(s,solid,box)
  for(let j=0;j<3;j++)box(chrome,s*1.287,1+j*.638,.698,.107,.138,.08,.023)
 }
 sign('NO SMOKING',.603,.13,-1.84,1.35,.761,.22)
 for(let i=0;i<3;i++){
  for(let k=-4;k<=4;k++)box(0x414144,0,.175+i*.176,1.161-i*.307+.031*k,1.66,.006,.008,.002)
  box(black,0,.12+i*.176,1.161-i*.307,1.729,.105,.327,.028)
  box(0x363434,0,.075+i*.176,1.044-i*.307,1.664,.195,.166)
  for(const s of [-1,1])box(chrome,s*.805,.083+i*.176,1.147-i*.307,.066,.162,.348,.011)
  box(chrome,0,.149+i*.176,1.326-i*.307,1.721,.055,.039)
 }
 }
 // Stitched vinyl and brushed trim with object-space grain.
 const upholstery=new Set([0xb8ae96,0x76513c,walnut,0x534338,0xbab4a4,0xe6dfcc,0xe5dfcc,0xd7d6ce,0x999993,0x93938d])
 // Keep high-density furniture in separate bounds so that Three can
 // skip rows behind the visitor while retaining the complete silhouettes.
 function groups(list){
  // Separate the loading court so opaque furnishings can reject hidden
  // exterior fragments before the expensive material shaders run.
  if(list.some(g=>g.userData.outside)&&list.some(g=>!g.userData.outside)){
   return [true,false].flatMap(out=>Array.from(groups(list.filter(g=>g.userData.outside===out))))
  }
  if(pad||ride||list.reduce((n,g)=>n+g.index.count,0)<18000)return [list]
  const tiles=new Map()
  for(const g of list){
   g.computeBoundingSphere()
   const {x,z}=g.boundingSphere.center
   const id=z<.5?(x<0?6:7):z<4?0:z<8?1:z<11.4?(x<0?2:3):(x<0?4:5)
   if(!tiles.has(id))tiles.set(id,[])
   tiles.get(id).push(g)
  }
  return tiles.values()
 }
 const roomShade=pad?roomLight(parts):null
 for(const [color,batch] of parts)for(const list of groups(batch)){
  const o=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({color,roughness:color===chrome?.35:.74,metalness:color===chrome?.37:0}))
  if(frontage&&list[0].userData.outside)finishFront(o.material,color,frontage)
  if(frontage&&color===plaster)o.material=new T.MeshBasicMaterial({color})
  if(frontage&&list[0].userData.outside)recess(o.material,color,frontage)
  if(color===0xfffffe){o.material.vertexColors=true;o.material.roughness=.92}
  if(color===0xfffffd){
   const m=o.material
   m.vertexColors=true
   m.roughness=.93
   m.bumpMap=twill(39956,true)
   m.bumpScale=.00035
   m.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float fabric=smoothstep(.075,.29,diffuseColor.b);
     float yarn=texture2D(bumpMap,vBumpMapUv).r;
     diffuseColor.rgb*=1.+fabric*(yarn-.52)*.36;
    `)
   }
  }
  if(color===0xb8ae96||color===0x76513c){
   o.material.vertexColors=true
   o.material.roughness=color===0xb8ae96?.95:.48
   o.material.side=T.DoubleSide
  }
  if(color===0x545660||color===0xb4b2aa){
   paving(o,color===0xb4b2aa)
   o.material.roughness=.95
   o.material.onBeforeCompile=shader=>{
    shader.uniforms.castStone={value:frontage}
    shader.vertexShader='varying vec2 pavement;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npavement=position.xz;')
    shader.fragmentShader=`
     uniform sampler2D castStone;
     varying vec2 pavement;
     float mottling(vec2 q){
      vec3 h=fract(q.xyx*.1031);
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
     }
     float aggregate(vec2 q){
      vec2 p=floor(q),t=smoothstep(vec2(0.),vec2(1.),fract(q));
      return mix(mix(mottling(p),mottling(p+vec2(1,0)),t.x),
       mix(mottling(p+vec2(0,1)),mottling(p+1.),t.x),t.y);
     }
    `+shader.fragmentShader.replace('#include <map_fragment>',`
     float x=abs(pavement.x),z=pavement.y;
     float stones=dot(texture2D(map,vMapUv).rgb,vec3(.27,.61,.12));
     float wear=aggregate(pavement*1.15);
     float grit=aggregate(pavement*72.);
     float base=${color===0xb4b2aa?'.16':'.101'};
     float relief=clamp(stones/base,.21,2.45);
     vec3 pigment=diffuse;
     if(z>1.315+.008*(grit-.5)&&z<1.565+.01*(grit-.5)&&x<9.){
      float chips=smoothstep(.18,.42,relief+.38*grit-.17*wear);
      pigment=mix(pigment,vec3(.784,.39,.038),chips);
     }
     diffuseColor.rgb=pigment*mix(1.,relief,${color===0xb4b2aa?'.34':'.81'})*(.86+.22*wear+.08*grit);
     // The coach and stairs occlude ambient light even beyond the spotlight.
     float under=length(max(vec2(x-1.12,z-.44),vec2(0.)));
     float stair=length(max(vec2(x-.84,z-1.25),vec2(0.)));
     diffuseColor.rgb*=.31+.69*smoothstep(0.,.93,under);
     diffuseColor.rgb*=.38+.62*smoothstep(0.,.31,stair);
     // Soft pooled shade at the feet along the screened edge.
     vec2 group=(pavement-vec2(-3.19,2.08))*vec2(.83,1.22);
     vec2 attendant=(pavement-vec2(-2.05,1.87))*vec2(1.38,2.08);
     diffuseColor.rgb*=.46+.54*smoothstep(.02,1.,min(dot(group,group),dot(attendant,attendant)));
     // Narrow shoe contacts and diffuse shade from the overhang.
     ${shoeShade}
     vec2 sole=pavement-vec2(-2.056,1.913);
     vec2 local=mat2(.990,-.140,.140,.990)*sole;
     local=vec2(abs(local.x)-.152,local.y+.039*sign(local.x));
     diffuseColor.rgb*=.16+.84*smoothstep(.024,.164,length(local*vec2(1.,.55)));
     diffuseColor.rgb*=.54+.46*smoothstep(0.,.64,length(max(vec2(3.22-x,3.33-z),0.)));
     diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.56,.69),smoothstep(2.,5.,z));
     float lawn=length(max(vec2(1.49-x,3.4-z),vec2(0.)));
     diffuseColor.rgb*=.46+.54*smoothstep(0.,.29,lawn);
     float porch=length(max(vec2(1.48-x,4.92-z),vec2(0.)));
     diffuseColor.rgb*=.22+.78*smoothstep(0.,.72,porch);
     diffuseColor.rgb*=.31+.69*smoothstep(0.,.41,length(max(vec2(x-1.29,4.96-z),vec2(0.))));
     vec3 slab=texture2D(castStone,pavement*vec2(.37,.19)).rgb;
     float jointX=abs(fract(x/1.8+.5)-.5)*1.8;
     float jointY=min(abs(z-3.32),abs(z-5.42));
     float edge=min(jointX,jointY)+1.-smoothstep(1.2,1.42,z);
     float salt=.87+.44*(slab.r-.5)+.24*slab.b;
     diffuseColor.rgb*=salt*mix(.77,1.,smoothstep(.001,.046,edge+.016*(slab.r-.5)));
     diffuseColor.rgb*=.61+.39*smoothstep(.0,.88,abs(x-16.17));
     float joint=abs(z-3.32);
     diffuseColor.rgb*=mix(.31,1.,smoothstep(.003,.016,joint));
     diffuseColor.rgb*=.73+.27*smoothstep(0.,.17,abs(z-1.29));
     diffuseColor.rgb*=.43+.57*smoothstep(0.,1.16,z+5.55);
    `).replace('#include <opaque_fragment>',`
     // Warm spill onto the drive falls off at the curb and under the coach.
     float axis=min(abs(x-4.66),abs(pavement.x-(pavement.x<0.?-11.65:9.32)));
     float dz=z+4.94;
     float bounce=exp(-.24*axis*axis-.115*dz*dz)*smoothstep(-5.24,-4.92,z);
     float stop=length(max(vec2(abs(x-3.22)-1.51,abs(z+4.51)-.14),0.));
     outgoingLight+=vec3(.162,.102,.052)*bounce*(.52+relief*.43+.12*wear)
       *smoothstep(1.3,2.2,x);
     outgoingLight*=.35+.65*smoothstep(.0,.26,stop);
     #include <opaque_fragment>
    `)
   }
  }
  if(color===0xe9e6dd){
   o.material.vertexColors=true
   o.material.roughness=.91
  }
  if(color===0x191b29)o.material.roughness=.42
  const linoleum=!pad&&!ride&&(color===0x999993||color===0x93938d)
  if(linoleum){
   o.material.color.setHex(color===0x999993?0x74645a:0x79695f)
   o.material.roughness=.43
  }
  if(color===glass)glazing(o.material)
  if(color===0xe9e6dd||upholstery.has(color)||color===chrome||color===ivory){
   const carriage=color===0x76513c||color===0xb8ae96||color===ivory&&!pad
   const cushion=color===0xe6dfcc
   const finish=!pad&&!ride&&(color===0xd7d6ce||color===0xbab4a4)
   if(cushion)o.material.roughness=.89
   o.material.customProgramCacheKey=()=>carriage?'carriage'+color:finish?'room-finish':linoleum?'waxed':cushion?'seat-canvas':color===walnut?'van-walnut':'van-grain'
   o.material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 samplePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsamplePoint=position;')
    shader.fragmentShader='varying vec3 samplePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 cell=floor(samplePoint*vec3(340.,290.,340.));
     vec3 noise=fract(cell*.1031);
     noise+=dot(noise,noise.yzx+33.33);
     float fleck=fract((noise.x+noise.y)*noise.z);
     diffuseColor.rgb*=.93+.14*fleck;
     ${carriage?`
      vec3 p=samplePoint;
      float side=abs(p.x);
      float inside=(1.-smoothstep(.15,.56,p.z))*smoothstep(-4.7,-4.35,p.z);
      float rim=smoothstep(.58,1.16,side);
      float seam=1.-smoothstep(.0,.128,abs(p.y-1.196));
      float valance=smoothstep(2.28,2.56,p.y);
      float endFade=1.-smoothstep(-4.51,-3.92,p.z);
      float ambient=1.-rim*(.49*seam+.45*valance+.18)-.25*endFade;
      float daylight=exp(-abs(p.y-1.77)*3.)*rim;
      diffuseColor.rgb*=mix(vec3(1.),vec3(ambient)+daylight*vec3(.04,.13,.24),inside);
     `:''}
     ${finish?`
      // Bounce fades under padded arms and behind the two rows of chairs.
      vec3 q=samplePoint;
      float wall=smoothstep(2.12,2.25,abs(q.x));
      float row=min(abs(q.z-9.84),abs(q.z-12.54));
      float shade=(1.-smoothstep(.32,1.38,row))*(1.-smoothstep(1.12,2.41,q.y));
      float edge=1.-smoothstep(.02,.16,abs(q.y-1.294));
      float reveal=1.-smoothstep(7.91,8.48,q.z);
      float weight=mix(.36*edge+.24*(1.-smoothstep(.79,1.12,q.y)),
        .42*shade+.24*reveal+.18*edge,wall);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.9,.94,1.)*(1.-weight),smoothstep(7.8,8.02,q.z));
     `:''}
     ${cushion?`
      // Soft contact darkening where padding meets the armrests and seat.
      float side=abs(abs(samplePoint.x)-1.56);
      float seam=abs(samplePoint.y-1.758);
      float fold=abs(samplePoint.y-1.15);
      float edge=smoothstep(.26,.37,side)*(1.-smoothstep(.37,.43,side));
      diffuseColor.rgb*=1.-.26*edge*(1.-smoothstep(1.3,1.54,samplePoint.y))
        -.24*exp(-seam*24.)-.28*exp(-fold*19.);
      diffuseColor.rgb*=.965+.063*fleck;
     `:''}
     ${color===walnut?`
      if(samplePoint.z>.48){
       vec2 p=samplePoint.xy;
       float bend=sin(p.y*6.+p.x*17.)+2.*sin(2.*p.y+p.x*32.);
       float fibre=p.x*123.+bend+.4*sin(p.x*83.+p.y*5.);
       float streak=sin(fibre)*.078+.053*sin(fibre*2.54)+.043*sin(.22*fibre);
       float shade=smoothstep(0.,.095,abs(p.y-1.58));
       diffuseColor.rgb*=vec3(1.34,1.13,.96)*(.76+.24*shade+streak+.12*fleck);
      }
      float q=samplePoint.y*81.+samplePoint.z*5.;
      float g=samplePoint.x*218.+samplePoint.z*183.+sin(q*.18)*2.+.28*sin(q);
      diffuseColor.rgb*=1.+.081*sin(g)+.049*sin(2.8*g)+.045*sin(.36*g);
     `:''}
     diffuseColor.rgb*=.74+.26*smoothstep(.65,1.62,samplePoint.y);
    `)
    if(color===0x76513c||color===0xb8ae96){
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 loc=samplePoint;
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      float dist=abs(mod(loc.z+1.205,1.43)-.715);
      float aperture=1.-smoothstep(.27,.58,dist);
      float sky=aperture*smoothstep(1.07,1.8,loc.y);
      ${color===0x76513c?`
       // Blurred strip reflections in the rolled vinyl.
       vec3 ray=reflect(normalize(loc-cameraPosition),n);
       vec2 hit=loc.xz+ray.xz*(2.49-loc.y)/max(.05,ray.y);
       float along=abs(mod(hit.y+1.16,1.5)-.75);
       float gloss=exp(-2.2*hit.x*hit.x-3.7*along*along)*smoothstep(.13,.65,ray.y);
       float joint=1.-smoothstep(.59,.71,dist);
       float section=mod(loc.z+1.205,1.43)-.715;
       float tuck=abs(mod(section+.09,.18)-.09);
       float channel=1.-smoothstep(.0,.016,.09-tuck);
       float button=length(vec2(tuck,loc.y-1.445));
       float pull=(1.-smoothstep(.011,.045,button))*(1.-smoothstep(.40,.46,dist));
       float shade=1.-.47*pull-.25*channel;
       float edgeLight=pow(1.-clamp(abs(dot(n,normalize(cameraPosition-loc))),0.,1.),4.);
       outgoingLight*=shade*(.54+.28*joint);
       outgoingLight+=vec3(.088,.062,.043)*edgeLight*shade;
       outgoingLight+=diffuseColor.rgb*(vec3(.37,.44,.57)*sky+vec3(1.13,.96,.85)*gloss)*shade;
      `:`
       float edge=1.-smoothstep(.23,.34,abs(loc.y-2.04));
       // Daylight through the cloth is diffuse. Deep creases and the
       // doubled tape transmit less light than the open folds.
       float sidePanel=smoothstep(-4.39,-4.12,loc.z);
       float lightGap=1.-smoothstep(.25,.99,abs(loc.x));
       float passLight=mix(lightGap*.54+.29,.28+sky*.72,sidePanel);
       float sheen=pow(1.-abs(dot(n,normalize(cameraPosition-loc))),3.);
       outgoingLight*=.71;
       outgoingLight+=diffuseColor.rgb*(vec3(.61,.66,.73)*edge*passLight+vec3(.19,.15,.11)*sheen);
      `}
      #include <opaque_fragment>
     `)
    }
    if(linoleum)floorFinish(shader)
   }
  }
  if(pad){
   if(color===0xded8c9)o.material.roughness=.46
   const metal=color===chrome||color===0x767d7e
   if(metal){o.material.metalness=.31;o.material.roughness=.39}
   const floor=color===0x999993||color===0x93938d
   if(floor)o.material.roughness=.57
   // Baked corner falloff in set coordinates. Restrict to the indoor bay.
   const base=o.material.onBeforeCompile,cache=o.material.customProgramCacheKey()
   o.material.customProgramCacheKey=()=>cache+(floor?'-tile':'-gallery')
   o.material.onBeforeCompile=shader=>{
    base.call(o.material,shader)
    shader.vertexShader='varying vec3 galleryPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngalleryPoint=position;')
    shader.uniforms.roomShade={value:roomShade}
    shader.fragmentShader='uniform highp sampler3D roomShade; varying vec3 galleryPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 loc=galleryPoint;
     ${floor?`
      // Broad, scuffed reflections of the two banks of ceiling strips.
      vec3 ray=reflect(normalize(loc-cameraPosition),vec3(0.,1.,0.));
      vec2 ceiling=loc.xz+ray.xz*2.89/max(.05,ray.y);
      float spread=abs(ceiling.x);
      float along=min(abs(ceiling.y+1.6),abs(ceiling.y-1.95));
      float gloss=exp(-spread*spread*.85-along*along*.46);
      float mottling=.72+.11*sin(loc.z*45.+sin(loc.x*28.))+.22*fleck;
      outgoingLight+=vec3(.118,.098,.08)*gloss*mottling;
     `:''}
     float side=abs(loc.x);
     float edge=1.-smoothstep(.94,1.42,side);
     float floorBounce=smoothstep(.04,.7,loc.y);
     float corner=(1.-edge)*(1.-floorBounce);
     float top=smoothstep(2.46,3.,loc.y);
     float nearWall=1.-smoothstep(-2.9,-2.14,loc.z);
     float gain=1.-.56*corner-.27*top*(1.-edge)-.29*nearWall*(1.-edge);
     vec3 outward=inverseTransformDirection(normal,viewMatrix);
     vec3 voxel=loc*24.+vec3(48.,12.,84.);
     vec3 grid=vec3(96.,96.,192.);
     float contact=texture(roomShade,(voxel+outward*2.05)/grid).r;
     float broad=texture(roomShade,(voxel+outward*4.1)/grid).g;
     float shade=clamp(1.06-1.7*contact-1.29*broad,.32,1.);
     vec3 tone=mix(vec3(.76,.86,1.02),vec3(1.015,.984,.966),shade);
     outgoingLight*=mix(vec3(1.),tone*gain*shade,1.-smoothstep(3.7,4.,loc.z));
     #include <opaque_fragment>
    `)
   }
  }
  if(!pad&&!ride){
   if(list[0].userData.outside){courtyard.push(o);o.renderOrder=color===plaster?-2:4}
   if(color===0x545660)o.renderOrder=6
   if(color===0xb4b2aa)o.renderOrder=5
   else if([ivory,0x626464,black].includes(color))o.renderOrder=3
   else if([walnut,glass,chrome].includes(color))o.renderOrder=2
  }
  if(!pad&&!list[0].userData.outside&&[0x76513c,0xb8ae96,0x534338,0x494945,0x626464,walnut,0x513b30,0xa67b54].includes(color))spill(o.material)
  o.castShadow=true
  // The hard roof spotlight cuts diagonally through the upholstered seats.
  // Use their baked cushion contacts and diffuse cabin light instead.
  o.receiveShadow=color!==0x76513c&&color!==0xfffffd
  room.add(o)
 }
 room.add(new T.HemisphereLight(0xd6e7ff,0xb09884,1.04))
 const key=new T.SpotLight(0xffefd8,108,20,1.06,.48)
 key.position.set(...(pad?[0,2.7,1]:[-2.4,4.17,3.27]));key.target.position.set(.78,.69,.64)
 if(!pad&&!ride){key.intensity=57;key.penumbra=.81;key.color.set(0xfff5ea)}
 if(pad){key.target.position.set(0,1,-3);key.intensity=8}
 key.castShadow=true;key.shadow.mapSize.setScalar(!pad&&!ride?2048:1024);key.shadow.normalBias=.012
 room.add(key,key.target)
 const fill=new T.PointLight(0xffeedc,pad?1.3:1.8,5)
 fill.position.set(0,2.32,-1.45);room.add(fill)
 if(ride){
  room.userData.move=shore(room)
  for(const side of [-1,1]){
   const pane=new T.Mesh(new T.PlaneGeometry(4.17,.76),new T.MeshBasicMaterial({color:0xa4c4df,transparent:true,opacity:.073,depthWrite:false}))
   pane.rotation.y=-side*Math.PI/2;pane.position.set(1.074*side,2,-1.92);room.add(pane)
  }
 }
 // Only omit the courtyard when every corner ray goes forward through
 // the opaque cabin. Use a conservative opening inside the doorway.
 if(courtyard.length){
  const dir=new T.Vector3()
  room.userData.frameCabin=cam=>{
   const p=cam.position
   let enclosed=p.z<1.35
   if(enclosed)for(const x of [-1,1])for(const y of [-1,1]){
    dir.set(x,y,0).applyMatrix4(cam.projectionMatrixInverse).applyQuaternion(cam.quaternion)
    if(dir.z>=0){enclosed=false;continue}
    // Retain the exterior whenever a sightline can reach side glass.
    if(Math.abs(p.x+dir.x*(-4.1-p.z)/dir.z)>.98)enclosed=false
    const t=Math.min(0,.33-p.z)/dir.z
    const h=p.y+t*dir.y
    if(Math.abs(p.x+t*dir.x)>.98||h>2.53||h<.68)enclosed=false
   }
   for(const mesh of courtyard)mesh.visible=!enclosed
  }
 }
 return room
}
