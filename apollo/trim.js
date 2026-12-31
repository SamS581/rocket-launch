import {companions} from './companions.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Original scenic props. The crew photograph establishes the visual vocabulary,
// not the placement of personal effects or the arrangement of the room.
export function trim({room,solid,box,rod},ride,furnitureOnly=false,skipRows=false){
 const nickel=0x89949c,rubber=0x252729,linen=0xe5dfcc,web=0xaca691,edge=0x997554
 const pipe=(c,r,points)=>solid(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),30,r,7),c,0,0,0)
 const shade=document.createElement('canvas')
 shade.width=shade.height=128
 const ctx=shade.getContext('2d'),fall=ctx.createRadialGradient(64,64,0,64,64,64)
 fall.addColorStop(0,'rgba(0,0,0,.84)');fall.addColorStop(.58,'rgba(0,0,0,.4)');fall.addColorStop(1,'rgba(0,0,0,0)')
 ctx.fillStyle=fall;ctx.fillRect(0,0,128,128)
 const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false})
 function contact(x,y,z,w,d){
  const o=new T.Mesh(new T.PlaneGeometry(w,d),ao)
  o.rotation.x=-Math.PI/2;o.position.set(x,y,z);room.add(o)
 }
 function kit(x,y,z){
  contact(x,y+.008,z,.65,.79)
  const cloth=new RoundedBoxGeometry(.396,.36,.49,6,.071)
  const p=cloth.attributes.position
  for(let i=0;i<p.count;i++){
   const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
   p.setX(i,a*(1+.043*Math.sin(47*b+2*Math.sin(23*c))+.023*Math.cos(39*c+9*b)))
   p.setY(i,b+.009*Math.sin(42*a+13*c))
  }
  cloth.computeVertexNormals()
  solid(cloth,linen,x,y+.184,z)
  for(const t of [-1,1]){
   const u=z+t*.147
   box(web,x,y+.369,u,.31,.012,.038,.005)
   for(const s of [-1,1]){
    box(web,x+s*.203,y+.178,u,.017,.264,.04,.005)
    box(nickel,x+s*.215,y+.224,u,.009,.044,.06,.004)
    box(rubber,x+s*.221,y+.224,u,.008,.021,.039)
    pipe(web,.018,[[x+s*.203,y+.27,u],[x+s*.19,y+.346,u],[x+s*.141,y+.367,u]])
   }
  }
  pipe(rubber,.014,[[x,y+.37,z-.133],[x,y+.436,z-.09],[x,y+.44,z+.09],[x,y+.37,z+.133]])
  box(web,x,y+.205,z+.25,.242,.166,.016,.008)
  box(linen,x,y+.21,z+.261,.22,.134,.007)
  box(0x455065,x,y+.239,z+.267,.17,.017,.005)
  for(let j=0;j<3;j++)box(0x777469,x-.028,y+.207-j*.017,z+.267,.11,.004,.005)
 }
 if(!ride){
  if(!skipRows){
  for(const s of [-1,1]){
   for(const z of [10,12.7]){
    if(furnitureOnly&&s>0&&z>12)continue
    const x=s*1.56
    contact(x,.562,z,2.18,2.46)
   }
   // Wheeled service trolley with pressed trays and corner guards.
   const x=s*1.61,z=11.57
   contact(x,.56,z,1.64,1.48)
   for(const a of [-.29,.29])for(const b of [-.3,.3]){
    rod(rubber,x+a,.636,z+b,.073,.05,0,Math.PI/2)
    rod(nickel,x+a,.636,z+b,.028,.06,0,Math.PI/2)
    rod(nickel,x+a,1.107,z+b,.019,.868)
   }
   for(const y of [.779,1.429]){
    box(nickel,x,y,z,.66,.049,.694,.015)
    box(0x494e4f,x,y+.026,z,.587,.009,.611)
    for(const b of [-1,1])box(nickel,x+b*.321,y+.049,z,.018,.068,.685)
   }
   kit(x, .816,z)
   if(s===1){
    // Rounded white carry case with metal edging as seen in KSC-69P-558.
    contact(x,1.463,z,.72,.59)
    box(linen,x,1.718,z,.408,.508,.256,.049)
    box(nickel,x,1.718,z+.113,.402,.499,.047,.02)
    box(linen,x,1.718,z+.13,.384,.481,.041,.019)
    pipe(nickel,.012,[[x-.139,1.949,z],[x-.082,2.052,z],[x+.082,2.052,z],[x+.139,1.949,z]])
    box(rubber,x,2.059,z,.162,.036,.034,.015)
    for(const t of [-1,1]){
     for(const y of [1.53,1.86]){
      rod(nickel,x+t*.146,y,z+.16,.022,.024,Math.PI/2)
      rod(rubber,x+t*.146,y,z+.175,.011,.009,Math.PI/2)
     }
     box(nickel,x+t*.21,1.693,z,.031,.084,.18,.007)
    }
    for(let i=0;i<5;i++)box(web,x,1.767-i*.018,z+.154,.15,.008,.009)
    rod(nickel,x,1.563,z+.158,.057,.035,Math.PI/2)
    rod(rubber,x,1.563,z+.181,.041,.016,Math.PI/2)
   }
   else{
    // Empty display helmet with a clear bubble, rear padding and locking rim.
    for(const [dy,r,c] of [[0,.18,rubber],[.032,.192,nickel],[.064,.185,0x9d432e],[.083,.173,linen]])
     rod(c,x,1.49+dy,z,r,.029)
    solid(new T.SphereGeometry(1,28,20).scale(.173,.18,.081),linen,x,1.719,z-.112)
    const dome=new T.Mesh(new T.SphereGeometry(.213,40,30,0,Math.PI*2,0,2.37),
     new T.MeshPhongMaterial({color:0x91a6b6,transparent:true,opacity:.28,shininess:28,specular:0xffffff}))
    if(furnitureOnly){
     // Two broken banks of fluorescent reflections and the bright open door.
     dome.material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 V=normalize(vViewPosition);
       vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
       float rim=pow(1.-abs(dot(V,normal)),2.5);
       vec2 hit=vec2(-1.61,11.57)+R.xz*1.68/max(.01,R.y);
       float bank=min(abs(hit.y-9.2),abs(hit.y-12.75));
       float lamps=(1.-smoothstep(.55,.68,abs(hit.x)))*(1.-smoothstep(.82,.95,bank))*step(.0,R.y);
       lamps*=.55+.45*smoothstep(-.6,.05,cos(hit.x*28.3));
       float door=(1.-smoothstep(.26,.39,abs(R.x-.41)))*(1.-smoothstep(.21,.35,abs(R.y)))*step(R.z,-.3);
       outgoingLight+=vec3(1.,.93,.8)*lamps*1.5+vec3(.52,.72,.95)*door*.6+vec3(.4)*rim;
       diffuseColor.a=clamp(.105+.54*rim+.68*lamps+.31*door,.1,.94);
       #include <opaque_fragment>
      `)
     }
    }
    dome.position.set(x,1.72,z);room.add(dome)
    for(const t of [-1,1])rod(nickel,x+t*.197,1.711,z,.042,.026,0,Math.PI/2)
   }
  }
  if(furnitureOnly)return
  }
  contact(0,.006,.22,4.9,4.14)
  for(const s of [-1,1]){
   const a=-s*.22
   function panel(c,u,y,w,h,depth){
    box(c,s*(1.812+u),y,.719+u*.224,w,h,depth,.006,a)
   }
   for(const t of [-1,1]){
    panel(nickel,.5*t,1.6,.025,1.936,.023)
    panel(nickel,0,1.6+t*.948,1.04,.027,.026)
    for(let k=0;k<9;k++)rod(rubber,s*(1.812+t*.501),.72+k*.22,.738+t*.112,.008,.01,Math.PI/2)
   }
   panel(rubber,.318,1.418,.16,.103,.052)
   panel(nickel,.318,1.418,.143,.082,.062)
   // Framed, fluted side lights and bumper ends.
   for(const y of [.808,1.005]){
    box(nickel,s*1.188,y,.522,.17,.157,.046,.022)
    box(y<1?0x991e14:0xb24820,s*1.188,y,.553,.143,.133,.034,.019)
    for(let j=-3;j<=3;j++)box(0xeb8660,s*1.188+j*.016,y,.573,.004,.092,.004)
   }
   box(nickel,s*1.102,.358,.552,.492,.129,.193,.033)
  }
 }
 companions(room,contact)
 kit(.771,1.204,-.58)
 kit(-.77,1.204,-3.66)
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const z=-.49-1.43*j
   contact(s*.77,.647,z,1.31,2.75)
   box(rubber,s*.609,.86,z,.027,.27,1.16,.013)
   box(0x513b30,s*.589,.86,z,.022,.238,1.11,.009)
   box(nickel,s*.574,.921,z,.022,.022,.169,.006)
   for(let k=-2;k<=2;k++){
    const u=z+k*.18
    rod(edge,s*.974,1.445,u,.014,.029,0,Math.PI/2)
    box(nickel,s*1.063,1.696,u,.047,.049,.013)
   }
  }
  for(let k=0;k<11;k++)box(0x494945,s*(.037+k*.046),.647,-2.15,.013,.01,4.91)
 }
}

// Broad reflections of the loading bay lights in dark glazing. These use
// view-dependent bands on the glass rather than an environment photograph.
export function glazing(material){
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 panePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanePoint=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='varying vec3 panePoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 ray=reflect(-normalize(vViewPosition),normal);
   ray=inverseTransformDirection(ray,viewMatrix);
   float strip=abs(ray.y-.42);
   float reflection=.013*max(0.,ray.y)+.047*(1.-smoothstep(.01,.07,strip));
   reflection*=.4+.6*smoothstep(.16,.91,cos(ray.x*11.+ray.z*6.));
   outgoingLight+=vec3(.91,.96,1.)*reflection;
   // A dim reflection of the opposite recessed doorway and overhead strip.
   if(panePoint.z>.42 && abs(panePoint.x)>1.32){
    vec3 bay=panePoint+ray*((7.93-panePoint.z)/max(.05,ray.z));
    vec2 offset=abs(bay.xy-vec2(0.,1.84));
    float opening=1.-smoothstep(1.08,1.29,max(offset.x,offset.y));
    float trimLine=1.-smoothstep(.02,.13,abs(max(offset.x,offset.y)-1.25));
    float stripLight=(1.-smoothstep(.68,1.08,abs(bay.x)))*(1.-smoothstep(.05,.21,abs(bay.y-3.29)));
    float bayPanel=1.-smoothstep(.01,.065,abs(fract(.46*bay.x)-.5));
    float horizon=1.-smoothstep(-.34,.24,ray.y);
    vec3 reflected=vec3(.022,.038,.072)*(.45+max(0.,ray.y))+
     vec3(.029,.023,.014)*horizon+vec3(.09,.068,.04)*opening+
     vec3(.08)*trimLine+vec3(.85,.73,.5)*stripLight;
    outgoingLight=.18*outgoingLight+reflected*(1.-.42*bayPanel)*(1.-.32*smoothstep(2.27,2.46,panePoint.y));
   }
   // Approximate the opposite padded wall and ceiling in the parked
   // side windows. Intersect reflected sightlines with the scenic planes.
   if(panePoint.z<.22 && abs(panePoint.x)>1. && panePoint.z> -4.15){
    vec3 wall=panePoint+ray*(2.04/max(.04,abs(ray.x)));
    float bay=abs(mod(wall.z+.49+.715,1.43)-.715);
    float join=smoothstep(.42,.53,bay);
    float frame=1.-smoothstep(.025,.065,abs(wall.y-1.7));
    float width=smoothstep(-4.35,-4.06,wall.z)*(1.-smoothstep(.11,.32,wall.z));
    float pleat=.66+.34*cos(104.*bay+sin(7.*wall.y));
    float channels=.8+.2*cos(wall.z*35.);
    vec3 vinyl=vec3(.082,.035,.018)*channels*smoothstep(.98,1.44,wall.y);
    vec3 curtains=vec3(.09,.077,.052)*join*pleat+vec3(.008,.011,.018);
    vec3 reflected=mix(vinyl,curtains,smoothstep(1.65,1.74,wall.y))+.08*frame;
    reflected=mix(reflected,vec3(.115,.086,.055),smoothstep(2.31,2.53,wall.y));
    vec3 roof=panePoint+ray*((2.49-panePoint.y)/max(.02,ray.y));
    float lens=1.-smoothstep(.066,.18,abs(roof.x));
    lens*=1.-smoothstep(.44,.56,abs(mod(roof.z+1.16,1.5)-.75));
    lens*=step(-3.96,roof.z)*step(roof.z,.11)*step(.02,ray.y);
    outgoingLight=outgoingLight*.6+width*reflected+vec3(.38,.31,.21)*lens;
   }
   #include <opaque_fragment>
  `)
 }
}
