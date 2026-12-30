import {baked} from './atelier.js'
// Static architectural dressing. The recessed opening and bright metal
// edges are suggested by S69-39956. The interior finish is interpretive.
export function bayFinish({box}){
 const steel=0x89949c, enamel=0xd7d6ce,shadow=0x34373a
 for(const side of [-1,1]){
  const wall=(c,x,y,z,w,h,d)=>box(c,side*x,y,z,w,h,d)
  // Deep wall returns, satin reveals, rub rails and a continuous coved base.
  wall(shadow,1.313,1.816,7.94,.12,2.55,.26)
  wall(steel,1.299,1.82,8.061,.098,2.54,.053)
  wall(enamel,1.368,1.82,8.014,.044,2.54,.138)
  wall(steel,1.26,1.817,7.83,.032,2.53,.287)
  wall(shadow,1.876,1.78,7.895,.99,2.42,.054)
  for(let i=0;i<2;i++)
   wall(enamel,1.638+i*.491,1.845,7.95,.483,2.226,.059)
  wall(steel,1.883,.686,7.944,.98,.227,.061)
  wall(steel,1.879,1.389,7.988,.99,.092,.047)
  wall(shadow,1.879,1.328,7.988,.99,.012,.03)
  wall(shadow,2.388,1.83,11.35,.036,2.59,6.9)
  for(let i=0;i<7;i++){
   const z=8.39+i*.985
   if(!baked)wall(enamel,2.329,1.913,z,.068,2.328,.972)
   wall(steel,2.295,1.913,z+.486,.024,2.337,.014)
   wall(steel,2.275,1.38,z,.065,.076,.981)
   if(i%2===0){
    wall(steel,2.28,1.938,z-.232,.039,.167,.094)
    wall(shadow,2.253,1.938,z-.232,.021,.135,.071)
    for(const y of [1.91,1.966])wall(0x121315,2.24,y,z-.232,.009,.032,.033)
   }
  }
  if(baked){
   // Rolled lips and a narrow shadow line at the ceiling return.
   box(shadow,side*2.276,3.136,11.36,.06,.046,6.88,.009)
   box(enamel,side*2.264,3.312,11.36,.086,.328,6.88,.016)
   box(steel,side*2.238,3.483,11.36,.062,.023,6.88,.009)
   box(shadow,side*2.268,.739,11.36,.072,.017,6.86,.006)
   box(shadow,side*2.257,.578,11.36,.086,.046,6.86,.016)
  }
  wall(steel,2.305,.65,11.36,.115,.18,6.86)
  wall(enamel,2.5,3.31,11.36,.47,.41,6.88)
  wall(steel,2.253,3.094,11.36,.066,.038,6.88)
  for(const z of [9.2,12.75]){
   wall(enamel,.632,3.437,z,.044,.165,1.94)
   wall(steel,.604,3.353,z,.025,.02,1.945)
  }
 }
 for(const z of [9.2,12.75]){
  // Recessed fluorescent eggcrate with a rolled satin fascia.
  for(const side of [-1,1]){
   box(steel,.588*side,3.355,z,.063,.055,1.894,.012)
   box(enamel,0,3.374,z+side*.924,1.23,.124,.062,.014)
   box(shadow,0,3.327,z+side*.881,1.137,.012,.019)
  }
  for(let j=-5;j<=5;j++)box(enamel,0,3.38,z+j*.164,1.124,.036,.012)
  for(let j=-2;j<=2;j++)box(steel,j*.222,3.371,z,.01,.023,1.764)
 }
 box(shadow,0,3.042,7.969,2.688,.096,.24)
 box(steel,0,3.057,8.09,2.75,.058,.048)
 box(steel,0,.559,7.814,2.52,.014,.159)
 for(let j=0;j<10;j++)box(0x222525,0,.551,7.086+j*.067,2.55,.009,.031)
 for(let j=0;j<5;j++){
  const y=.151+j*.099,z=5.17+j*.42
  for(let i=0;i<6;i++)box(0x232325,0,y,z-.144+i*.052,2.51,.012,.026)
 }
}

// Approximate a wide fluorescent reflection from the reflected viewing
// direction. No secondary scene pass or photography is used.
export function floorFinish(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec2 q=samplePoint.xz;
  vec3 ray=reflect(normalize(samplePoint-cameraPosition),vec3(0.,1.,0.));
  vec2 hit=q+ray.xz*(2.88/max(.08,ray.y));
  float along=min(abs(hit.y-9.2),abs(hit.y-12.75));
  float soft=1.-smoothstep(.22,1.31,abs(hit.x));
  float panel=soft*(1.-smoothstep(.26,1.81,along));
  float wear=.87+.024*sin(q.x*72.+sin(q.y*23.))+.12*fleck;
  float spill=(1.-smoothstep(7.83,10.44,q.y))*(1.-smoothstep(.74,1.6,abs(q.x)));
  outgoingLight+=wear*(vec3(.093,.087,.073)*panel+vec3(.036,.058,.092)*spill);
  vec2 offset=vec2(abs(q.x)-1.235,q.y-8.055);
  float gap=length(offset-vec2(q.x>0.?.07:-.025,.999)*clamp(dot(offset,vec2(q.x>0.?.07:-.025,.999)),0.,1.226));
  outgoingLight*=1.-.37*exp(-gap*14.)-.24*exp(-gap*3.4);
  #include <opaque_fragment>
 `)
}
