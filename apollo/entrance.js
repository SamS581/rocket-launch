// Interpret the tall sheltered walkout in NASA S69-39956.
// Open back into the gallery is an intentional compression of the route.
export const plaster=0xbabbb6, rubber=0x383939
export function entrance({box,rod}){
 const trim=0x89949c,dark=0x374656
 for(const side of [-1,1]){
  const wall=(c,x,y,z,w,h,d,r)=>box(c,side*x,y,z,w,h,d,r)
  wall(plaster,1.784,2.24,6.32,.586,4.45,2.79,.024)
  wall(dark,1.785,.111,6.32,.61,.14,2.807,.011)
  wall(plaster,2.65,2.24,6.98,1.21,4.45,1.24,.017)
  wall(trim,1.481,2.27,7.21,.019,4.32,.049)
  // Flush metal handrail brackets and a shadow gap above the stair string.
  for(let j=0;j<3;j++){
   const z=5.1+1.11*j,y=1.57+(z-6.21)*.234
   rod(trim,side*1.426,y,z,.023,.154,0,Math.PI/2)
   rod(dark,side*1.488,y,z,.062,.018,0,Math.PI/2)
  }
  wall(dark,1.42,3.047,7.26,.157,.064,.088)
  wall(trim,1.478,3.61,5.43,.035,.33,.28,.012)
  wall(0xfef2ce,1.453,3.61,5.43,.037,.271,.241,.015)
 }
 box(plaster,0,3.77,7.364,3.04,1.39,.19)
 box(dark,0,3.08,7.255,3.01,.044,.041)
 box(trim,0,3.125,7.244,3.01,.053,.048)
 box(trim,0,3.941,7.25,.027,.994,.038)
 box(rubber,0,.548,7.404,2.56,.018,.774)
 for(let i=0;i<5;i++){
  const y=.089+i*.099,z=5.17+i*.42
  box(rubber,0,y,z,2.56,.117,.43,.009)
  box(trim,0,y+.056,z-.2,2.56,.02,.045,.006)
  for(let j=0;j<3;j++)box(dark,0,y+.059,z-.155+j*.021,2.54,.004,.009)
 }
}
export function recess(material,color,map){
 if(color===0xfef2ce){material.emissive.setHex(0xffe9c9);return}
 if(color!==plaster&&color!==rubber)return
 material.customProgramCacheKey=()=> 'stair'+color
 material.onBeforeCompile=s=>{
  s.uniforms.stone={value:map}
  s.vertexShader='varying vec3 stairPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstairPoint=position;')
  s.fragmentShader='uniform sampler2D stone; varying vec3 stairPoint;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 p=stairPoint;
   float x=abs(p.x);
   float y=p.y-.14-.234*(p.z-5.);
   vec3 patina=texture2D(stone,vec2((p.x+p.z)*.48,(p.y+p.z*.27)*.31)).rgb;
   float wear=.81+.32*patina.r+.14*patina.b;
   ${color===plaster?`
    float back=smoothstep(6.5,7.33,p.z);
    float rim=smoothstep(.0,.26,abs(x-1.49)+abs(p.z-7.27));
    float pool=length((p.zy-vec2(5.43,3.61))*vec2(1.25,.93));
    float rail=abs(y-1.10);
    float shade=(.35+.65*smoothstep(-.05,.44,y))*(.53+.47*rim);
    shade*=.68+.32*smoothstep(0.,.23,rail);
    shade*=.55+.45*smoothstep(.0,.55,4.45-p.y);
    // The light on the pale plaster falls off below the rail.
    float inner=1.-smoothstep(.008,.065,abs(x-1.491));
    float projected=p.y-.234*(p.z-6.21);
    float distanceRail=min(abs(projected-1.39),abs(projected-.68));
    float post=abs(mod(p.z-5.1+.555,1.11)-.555);
    float railShadow=exp(-distanceRail*15.)+.42*exp(-post*14.)*(1.-smoothstep(1.28,1.58,projected));
    shade*=1.-.42*inner*min(1.,railShadow);
    float corner=smoothstep(4.93,5.13,p.z);
    shade*=1.-.31*corner*smoothstep(1.95,2.15,x);
    float wash=texture2D(stone,vec2((p.x+p.z)*.225,p.y*.13)).b;
    shade*=.82+.34*wash;
    vec3 ambient=mix(vec3(.21,.257,.32),vec3(.042,.064,.103),back);
    outgoingLight=(outgoingLight*(.046+.091*(1.-back))+ambient+vec3(.79,.61,.36)*exp(-pool*1.78))*shade*wear;
   `:`
    float edge=1.-smoothstep(.91,1.31,x);
    float top=max(0.,inverseTransformDirection(normal,viewMatrix).y);
    outgoingLight=(outgoingLight*.46+vec3(.011,.015,.022))*wear*(.38+.62*edge)*(.42+.58*top);
   `}
   #include <opaque_fragment>
  `)
 }
}
