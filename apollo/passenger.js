import * as T from 'three'

// Authored light and scenery beyond openings in the museum scan.
// Timing is editorial. The cloud plate is a later orbital photograph.
export function passenger(museum,asset,audio){
 const set=new T.Group()
 museum.add(set)
 const earth=new T.TextureLoader().load(asset('0-12'))
 earth.colorSpace=T.SRGBColorSpace
 const sky=new T.ShaderMaterial({
  side:T.DoubleSide,
  uniforms:{earth:{value:earth},mixing:{value:0},glow:{value:0}},
  vertexShader:`varying vec2 frame;
   void main(){frame=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 frame;
   uniform float mixing,glow;
   uniform sampler2D earth;
   void main(){
    vec3 daylight=mix(vec3(.84,.79,.73),vec3(.107,.32,.62),smoothstep(.21,.73,frame.y));
    vec2 uv=vec2(.794-(frame.y-.5)*1.63,frame.x);
    vec3 plate=texture2D(earth,clamp(uv,0.,1.)).rgb;
    vec3 cloud=mix(daylight,vec3(.94,.77,.56),glow*.75);
    gl_FragColor=vec4(mix(cloud,plate,mixing),1.);
    #include <colorspace_fragment>
   }`
 })
 const outside=new T.Mesh(new T.PlaneGeometry(22,19),sky)
 outside.rotation.y=-Math.PI/2;outside.position.set(6,2.1,0)
 set.add(outside)
 const scenery=new T.Group()
 set.add(scenery)
 function strip(y,z,h,w,color,angle=0){
  const part=new T.Mesh(new T.BoxGeometry(.18,h,w),new T.MeshBasicMaterial({color}))
  part.position.set(3.6,y,z);part.rotation.x=angle;scenery.add(part)
 }
 for(let n=-1;n<5;n++){
  const y=n*3.75
  strip(y,0,.28,10,0x754438)
  strip(y+.17,0,.048,10,0xbb8064)
  for(const z of [-2.7,.8,4.3])strip(y+1.9,z,.14,5.1,0x8b5240,n%2?.8:-.8)
 }
 for(let j=0;j<4;j++){
  const level=-1.62+j*3.8
  strip(level,0,.22,10,0x524643)
  for(let k=0;k<3;k++)strip(level+.25+k*.17,0,.032,10,0x6e544b)
  for(let i=-4;i<=4;i++)strip(level+.39,i,.72,.045,0x513f38)
 }
 for(const z of [-4.4,-.92,2.6])strip(6,z,21,.27,0x643d34)
 const sun=new T.PointLight(0xffe9c5,0,3.8)
 sun.position.set(.49,1.86,.24);set.add(sun)
 const ambient=museum.children.find(o=>o.isHemisphereLight)
 const standard=ambient.intensity
 const smooth=T.MathUtils.smoothstep
 let rumble=false,settled=false
 function reset(){
  set.visible=false
  ambient.intensity=standard
  rumble=false;settled=false
 }
 reset()
 function frame(t,cam,yaw,pitch){
  set.visible=true
  const turn=smooth(t,0,4.7),rise=smooth(t,5,12),space=smooth(t,11,17)
  const shake=matchMedia('(prefers-reduced-motion: reduce)').matches?0:
    smooth(t,4,6)*(1-smooth(t,10,15))
  if(!settled&&t>=14){audio.chapter("cabin");settled=true}
  if(!rumble&&t>=4){audio.chapter('launch');rumble=true}
  scenery.position.y=.52-24*rise
  sky.uniforms.glow.value=smooth(t,5,9)*(1-smooth(t,9,13))
  sky.uniforms.mixing.value=space
  ambient.intensity=standard-turn*1.42+space*.46
  sun.intensity=turn*(.31+.09*Math.sin(33*rise)+.26*sky.uniforms.glow.value)
  cam.position.set(-.11+.37*turn,1.76+.11*turn+.003*shake*Math.sin(17*t),.15+.31*turn)
  cam.rotation.set(.47+pitch-.47*turn+.003*shake*Math.cos(21*t),
   Math.PI+.44+yaw+.80*turn+.003*shake*Math.sin(24*t),-.047*turn*(1-space),'YXZ')
  cam.fov=83-28*turn-12*space
  cam.updateProjectionMatrix()
 }
 return {frame,reset}
}
