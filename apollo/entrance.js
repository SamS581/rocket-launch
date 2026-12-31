// Interpret the tall sheltered walkout in NASA S69-39956.
// Open back into the gallery is an intentional compression of the route.
export const plaster=0xbabbb6, rubber=0x383939
export function entrance({box,rod}){
 const trim=0x89949c,dark=0x374656
 for(const side of [-1,1]){
  const wall=(c,x,y,z,w,h,d,r)=>box(c,side*x,y,z,w,h,d,r)
  wall(plaster,1.784,2.24,7.04,.586,4.45,1.35,.024)
  wall(dark,1.785,.111,7.04,.61,.14,1.367,.011)
  wall(plaster,2.65,2.24,7.06,1.21,4.45,1.24,.017)
  wall(dark,2.65,.124,6.427,1.21,.19,.052)
  wall(trim,2.65,.229,6.42,1.21,.022,.074)
  // Folded jambs, nested returns and a recessed transom.
  wall(dark,1.438,1.815,7.26,.098,2.46,.17,.007)
  wall(trim,1.436,1.815,7.166,.089,2.46,.033,.007)
  wall(trim,1.39,1.815,7.195,.021,2.46,.098,.004)
  wall(dark,1.477,3.61,6.62,.08,.398,.337,.018)
  for(const y of [3.46,3.76])wall(trim,1.41,y,6.62,.137,.035,.312,.009)
  wall(trim,1.481,2.27,7.21,.019,4.32,.049)
  // Flush metal handrail brackets and a shadow gap above the stair string.
  {
   const z=7.32,y=1.57+(z-6.21)*.234
   rod(trim,side*1.426,y,z,.023,.154,0,Math.PI/2)
   rod(dark,side*1.488,y,z,.062,.018,0,Math.PI/2)
  }
  wall(dark,1.42,3.047,7.26,.157,.064,.088)
  wall(trim,1.478,3.61,6.62,.035,.33,.28,.012)
  wall(0xfef2ce,1.392,3.61,6.62,.112,.275,.287,.04)
 }
 box(plaster,0,3.77,7.364,3.04,1.39,.19)
 box(dark,0,3.08,7.255,3.01,.044,.041)
 box(trim,0,3.125,7.244,3.01,.053,.048)
 box(trim,0,3.79,7.25,.027,1.29,.038)
 box(dark,0,3.05,7.21,2.9,.092,.18)
 box(trim,0,3.09,7.118,2.94,.053,.048,.006)
 box(rubber,0,.548,7.404,2.56,.018,.774)
 for(let i=0;i<5;i++){
  const y=.089+i*.099,z=5.17+i*.42
  box(rubber,0,y,z,2.56,.117,.43,.009)
  box(0xd5dad8,0,y+.052,z-.205,2.55,.026,.055,.005)
  box(0x171c21,0,y+.031,z-.213,2.55,.016,.024)
  for(let j=0;j<3;j++)box(0x171c21,0,y+.059,z-.155+j*.021,2.54,.004,.005)
 }
}
export function recess(material,color,map){
 if(color===0xfef2ce){material.emissive.setHex(0xffe9c9);return}
 const paint=color===0xd5dad8,stone=color===0x898a85
 if(color!==plaster&&color!==rubber&&!paint&&!stone)return
 if(paint)material.roughness=.36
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
    float pool=length((vec3(x,p.zy)-vec3(1.39,6.62,3.61))*vec3(1.,1.25,.93));
    float shade=(.35+.65*smoothstep(-.05,.44,y))*(.53+.47*rim);

    shade*=.55+.45*smoothstep(.0,.55,4.45-p.y);
    // The light on the pale plaster falls off below the rail.
    float inner=1.-smoothstep(.008,.065,abs(x-1.491));
    float projected=p.y-.234*(p.z-6.21);
    float distanceRail=min(abs(projected-1.39),abs(projected-.835));
    float post=abs(mod(p.z-5.1+.555,1.11)-.555);
    float railShadow=exp(-distanceRail*15.)+.42*exp(-post*14.)*(1.-smoothstep(1.28,1.58,projected));
    shade*=1.-.42*inner*min(1.,railShadow);
    float corner=smoothstep(6.365,6.55,p.z);
    shade*=1.-.31*corner*smoothstep(1.95,2.15,x);
    float wash=texture2D(stone,vec2((p.x+p.z)*.225,p.y*.13)).b;
    shade*=.82+.34*wash;
    float joint=abs(mod(p.y-.23+.48,.96)-.48);
    shade*=1.-.29*(1.-smoothstep(.002,.009,joint))*step(1.49,x);
    shade*=.56+.44*smoothstep(.0,.12,abs(x-2.077)+abs(p.z-6.44));
    shade*=.84+.3*texture2D(stone,vec2(p.x+p.z,p.y)*1.7).r;
    vec3 ambient=mix(vec3(.21,.257,.32),vec3(.042,.064,.103),back);
    outgoingLight=(outgoingLight*(.046+.091*(1.-back))+ambient+vec3(.79,.61,.36)*exp(-pool*1.78))*shade*wear;
   `:paint||stone?`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    float sky=clamp(.44+.45*n.y-.23*n.z,.08,1.);
    float foot=abs(mod(p.z-5.1+.555,1.11)-.555);
    float contact=1.-.61*exp(-length(vec2(foot,x-1.35))*16.);
    float shade=(1.-.42*smoothstep(5.7,7.48,p.z))*wear;
    float fleck=.3+.32*patina.b;
    outgoingLight=(outgoingLight*.28+vec3(.41,.46,.54)*sky)*shade
     *${stone?'contact*(.28+.28*fleck)':'(.72+.23*fleck)'};
   `:`
    float edge=1.-smoothstep(.91,1.31,x);
    float top=max(0.,inverseTransformDirection(normal,viewMatrix).y);
    float depth=mod(p.z-4.955,.42);
    float occlusion=.39+.61*smoothstep(0.,.17,.42-depth);
    vec3 dust=fract(floor(p.xzy*260.)*.1031);
    dust+=dot(dust,dust.yzx+33.33);
    float grit=fract((dust.x+dust.y)*dust.z);
    float track=exp(-pow(abs(x-.42)*3.5,2.));
    outgoingLight=(outgoingLight*.45+vec3(.048,.055,.067))*wear*(.35+.65*edge)*(.41+.59*top)
     *mix(1.,occlusion,top)*(.76+grit*.33+.18*track);
   `}
   #include <opaque_fragment>
  `)
 }
}
