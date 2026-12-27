import * as T from 'three'

// Horizontal projection keeps impressions attached across changes in elevation.
export function regolith(material,random,contacts,renderer,lunarFilm){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=2048
 const ctx=sheet.getContext('2d')
 ctx.fillStyle='#808080';ctx.fillRect(0,0,2048,2048)
 ctx.translate(1024,1024);ctx.scale(84,-84)
 // Ground contact and short penumbra centered below the larger fragments.
 for(const [x,z,r] of contacts){
  const falloff=ctx.createRadialGradient(x,z,0,x,z,2.35*r)
  falloff.addColorStop(0,'rgba(0,0,0,.85)')
  falloff.addColorStop(.45,'rgba(0,0,0,.3)')
  falloff.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=falloff;ctx.fillRect(x-2.4*r,z-2.4*r,r*4.8,r*4.8)
 }
 // Pack the signed one-texel differences alongside the tread. Linear
 // interpolation commutes with subtraction, so one fetch serves all three.
 function packed(size){
  const t=new T.DataTexture(new Uint8Array(size*size*4),size,size)
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
  t.generateMipmaps=true
  return t
 }
 const map=packed(2048),stampMap=packed(48)
 function update(texture,left,top){
  const {width:n,data:dst}=texture.image
  const src=ctx.getImageData(left-1,top-1,n+2,n+2).data,stride=(n+2)*4
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=(y+1)*stride+(x+1)*4,j=((n-1-y)*n+x)*4
   dst[j]=src[i]
   dst[j+1]=(256+src[i+4]-src[i-4])>>1
   dst[j+2]=(256+src[i-stride]-src[i+stride])>>1
   dst[j+3]=255
  }
  texture.needsUpdate=true
 }
 function stamp(x,z,a,dynamic=false){
  ctx.save();ctx.translate(x,z);ctx.rotate(-a)
  ctx.fillStyle='rgba(44,44,44,.34)'
  ctx.beginPath();ctx.ellipse(0,0,.119,.206,0,0,Math.PI*2);ctx.fill()
  ctx.beginPath();ctx.roundRect(-.078,-.16,.156,.32,.056)
  ctx.fillStyle='#414141';ctx.fill()
  ctx.strokeStyle='#a9a9a9';ctx.lineWidth=.012;ctx.stroke();ctx.clip()
  for(let i=-4;i<=4;i++){
   ctx.fillStyle='#929292';ctx.fillRect(-.07,i*.032,.14,.013)
   ctx.fillStyle='#232323';ctx.fillRect(-.07,i*.032+.013,.14,.009)
  }
  ctx.restore()
  // Crumbled rims preserve the same pattern when viewed from another angle.
  for(let k=0;k<52;k++){
   const t=k*2.4,r=.93+.16*Math.sin(193*k+x)
   const dx=r*.083*Math.cos(t),dz=r*.17*Math.sin(t)
   ctx.fillStyle=k%3?'rgba(66,66,66,.44)':'rgba(187,187,187,.75)'
   ctx.fillRect(x+dx*Math.cos(a)+dz*Math.sin(a),z-dx*Math.sin(a)+dz*Math.cos(a),.011,.014)
  }
  if(dynamic){
   // Upload only the disturbed area. Source canvas is top-down, GPU UVs bottom-up.
   const left=Math.round(1024+84*x)-24,top=Math.round(1024-84*z)-24
   update(stampMap,left,top)
   renderer.copyTextureToTexture(stampMap,map,null,new T.Vector2(left,2048-top-48))
  }
 }
 // Hand-staged forks converge near the work area. Scuffs extend beyond
 // the tread edges and overlap more strongly where the paths cross.
 const routes=[
  [[-6,.2],[-3,.6],[-1,1.8],[1.1,1.1],[2.7,.65],[5,-2]],
  [[-5,-1],[-3,.4],[-2,2.4],[-.6,3.3],[1.6,3.9],[4,3.6],[7,2]],
  [[-3,.35],[-1.8,.3],[-.3,-.4],[1.2,-.5],[1.6,1],[1.2,2.7],[1.65,4.2]],
  [[-1,3.18],[-2.12,4.34],[-2.63,6.36],[-3.2,7.29],[-4.3,6.7],[-5.94,6.53],[-6.86,6.24],[-7.7,5.16]]
 ]
 const steps=[]
 for(const row of routes){
  const route=new T.CatmullRomCurve3(row.map(([x,z])=>new T.Vector3(x,0,z)))
  const length=route.getLength()
  let side=1
  for(let d=0;d<length;d+=.27+random()*.24){
   const {x,z}=route.getPointAt(d/length),t=route.getTangentAt(d/length)
   const shift=side*(.07+.115*random())
   side*=-1
   steps.push([x+t.z*shift,z-t.x*shift,Math.atan2(t.x,t.z)+.55*(random()-.5)])
   for(let j=0;j<10;j++){
    const u=x+.64*(random()-.5),v=z+.64*(random()-.5),r=.05+.32*random()
    const fade=ctx.createRadialGradient(u,v,0,u,v,r)
    fade.addColorStop(0,'rgba(0,0,0,.16)')
    fade.addColorStop(1,'rgba(0,0,0,0)')
    ctx.fillStyle=fade;ctx.fillRect(u-r,v-r,2*r,2*r)
   }
  }
 }
 for(const step of steps)stamp(...step)
 update(map,0,0)
 const visible={value:1}
 material.onBeforeCompile=s=>{
  s.uniforms.lunarFilm={value:lunarFilm}
  s.uniforms.tracks={value:map};s.uniforms.walked=visible
  s.fragmentShader='uniform sampler2D lunarFilm; uniform sampler2D tracks; uniform float walked;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=vMapUv/.48;
   float streak=texture2D(map,mat2(.061,.049,-.049,.061)*p).g;
   vec2 micro=mat2(1.61,.8,-.8,1.61)*p;
   float flecks=texture2D(map,micro).r;
   diffuseColor.rgb*=clamp(.65+flecks*1.65,.65,1.45);
   // Two ground-space scales keep soil detail stable under translations.
   vec2 grainUv=mat2(.441,.31,-.31,.441)*p+vec2(.2,.13);
   float closeFilm=texture2D(lunarFilm,grainUv).r-.502;
   float wideFilm=texture2D(lunarFilm,p*.162).r-.502;
   float relief=closeFilm+.56*wideFilm;
   diffuseColor.rgb*=clamp(1.+1.55*relief,.37,1.56);
   vec3 printData=texture2D(tracks,p*(84./2048.)+.5).rgb;
   float tread=printData.r;
   diffuseColor.rgb*=clamp(.55+1.9*streak,.6,1.65)*mix(1.,1.992*tread,walked);
  `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 slope=(printData.gb-vec2(128./255.))*2.;
    vec2 grains=vec2(dFdx(closeFilm),dFdy(closeFilm));
    normal=normalize(normal-mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*.43*walked-vec3(grains*.49,0.));
  `).replace('#include <opaque_fragment>',`
   // Stylized mixture of diffuse and single scattering on dusty ground.
   // Three supplies both light direction and surface normals in eye space.
   vec3 eye=normalize(vViewPosition);
   vec3 sun=directionalLights[0].direction;
   float incidence=max(0.,dot(normal,sun));
   float emission=max(.0,dot(normal,eye));
   float opposition=pow(max(0.,dot(sun,eye)),9.);
   float response=mix(.95,1.14/(.34+incidence+emission),.51);
   outgoingLight*=clamp(response,.75,1.8)*(1.16+.55*opposition);
   #include <opaque_fragment>
  `)
 }
 let lastX,lastZ,side=1
 return {
  chapter(fly){visible.value=fly?0:1;lastX=undefined},
  step(x,z,yaw){
   if(lastX!==undefined){
    const d=Math.hypot(x-lastX,z-lastZ)
    if(d<.48)return
    if(d<1 && Math.max(Math.abs(x),Math.abs(z))<11.8){
     side=-side
     stamp(x+.12*side*Math.cos(yaw),z-.12*side*Math.sin(yaw),yaw+.1*side,true)
    }
   }
   lastX=x;lastZ=z
  }
 }
}
