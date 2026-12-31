import {churn} from './churn.js'
import {powder} from './powder.js'
import * as T from 'three'

// Horizontal projection keeps impressions attached across changes in elevation.
export function regolith(material,random,contacts,renderer,lunarFilm,mare,contactMap,clods,chips,horizonLight,farPlain,scene,surfaceY){
 const dust=powder()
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
 // Soft contacts under the two display boots in the existing ground atlas.
 ctx.save()
 ctx.translate(1.27,.54)
 ctx.rotate(1.24)
 for(const x of [-.13,.13]){
  ctx.save()
  ctx.translate(x,.094)
  ctx.scale(.166,.253)
  const shade=ctx.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'rgba(0,0,0,.91)')
  shade.addColorStop(.65,'rgba(0,0,0,.68)')
  shade.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=shade
  ctx.fillRect(-1,-1,2,2)
  ctx.restore()
 }
 ctx.restore()
 // Red stores contact tone, green and blue store slopes, alpha holds local shadow.
 function packed(size){
  const t=new T.DataTexture(new Uint8Array(size*size*4),size,size)
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
  t.generateMipmaps=true
  return t
 }
 const map=packed(2048),stampMap=packed(64)
 // Read the staged contact field once. Both static marks and later
 // visitor impressions alter this same top-down source in place.
 let tone
 function update(texture,left,top){
  const {width:n,data:dst}=texture.image
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const j=((n-1-y)*n+x)*4
   dst[j]=tone[(y+top)*2048+x+left]
   dust.pack(dst,j,x+left,y+top)
  }
  texture.needsUpdate=true
 }
 function stamp(x,z,a,dynamic=false){
  dust.press(x,z,a,tone)
  if(dynamic){
   // Upload only the disturbed area. Source canvas is top-down, GPU UVs bottom-up.
   const left=T.MathUtils.clamp(Math.round(1024+84*x)-32,0,1984)
   const top=T.MathUtils.clamp(Math.round(1024-84*z)-32,0,1984)
   update(stampMap,left,top)
   renderer.copyTextureToTexture(stampMap,map,null,new T.Vector2(left,2048-top-64))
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
 const ridges=churn(ctx,steps,surfaceY)
 scene.add(ridges)
 const source=ctx.getImageData(0,0,2048,2048).data
 tone=new Uint8ClampedArray(2048*2048)
 for(let i=0;i<tone.length;i++)tone[i]=source[4*i]
 for(const step of steps)stamp(...step)
 update(map,0,0)
 const visible={value:1}
 material.onBeforeCompile=s=>{
  if(contactMap)s.uniforms.groundOcclusion={value:contactMap}
  if(mare)s.uniforms.mare={value:mare}
  if(farPlain)s.uniforms.farPlain={value:farPlain}
  if(horizonLight)s.uniforms.horizonLight={value:horizonLight}
  s.uniforms.chips={value:chips}
  s.uniforms.clods={value:clods}
  s.uniforms.lunarFilm={value:lunarFilm}
  s.uniforms.tracks={value:map};s.uniforms.walked=visible
  s.fragmentShader=(horizonLight?'uniform sampler2D horizonLight,farPlain;':'')+(contactMap?'uniform sampler2D groundOcclusion;':'')+(mare?'uniform sampler2D mare;':'')+'uniform sampler2D chips; uniform sampler2D clods; uniform sampler2D lunarFilm; uniform sampler2D tracks; uniform float walked;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=vMapUv/.48;
   float edgeDistance=max(abs(p.x),abs(p.y));
   vec3 bed=${mare?'texture2D(mare,p/48.+.5).rgb':'vec3(.64,.56,.51)'};
   float cover=1.-smoothstep(18.,23.,edgeDistance);
   float broken=mix(.45,smoothstep(.24,.77,bed.g),cover);
   float strength=.44+.51*broken;
   float streak=texture2D(map,mat2(.061,.049,-.049,.061)*p).g;
   // Two ground-space scales keep soil detail stable under translations.
   vec2 grainUv=mat2(.441,.31,-.31,.441)*p+vec2(.2,.13);
   vec3 fineFilm=texture2D(lunarFilm,grainUv,-.5).rgb-.502;
   float closeFilm=fineFilm.r;
   float wideFilm=texture2D(lunarFilm,p*.162).r-.502;
   // The baked density field breaks up the photographic repeat.
   // Its broad clumps modulate the strength of the finer particles.
   float bank=(bed.b-.51)*.63;
   // Oblique dust projection on the steep flanks, using world height
   // so the additional grain stays fixed to the rock during a turn.
   vec3 slopeN=inverseTransformDirection(normalize(vNormal),viewMatrix);
   float rise=cameraPosition.y-(vec4(vViewPosition,0.)*viewMatrix).y;
   float flank=smoothstep(.08,.42,1.-slopeN.y);
   vec2 sideUv=vec2(p.y+.24*p.x,rise-.17*p.x);
   vec2 frontUv=vec2(p.x-.13*p.y,rise+.23*p.y);
   float wall=texture2D(lunarFilm,mix(frontUv,sideUv,smoothstep(-.3,.3,
     abs(slopeN.x)-abs(slopeN.z)))*.32).r-.502;
   closeFilm=mix(closeFilm,wall,flank);
   float relief=closeFilm*(2.04+bank)+.76*wideFilm+.42*bank;
   // Reduce the inherited warm tint of the source dust texture.
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.24,.68,.08))),.62);
   diffuseColor.rgb*=clamp(1.+(1.8+.4*broken)*relief,.29,1.85);
   // Keep both relief layers aligned with the same sun. Blend at
   // unrelated scales, breaking up repeated pits with the film density.
   vec3 grainsA=texture2D(clods,p/4.86).rgb;
   vec3 grainsB=texture2D(clods,p/2.17+vec2(.31,.52)).rgb;
   vec3 reliefDust=mix(grainsA,grainsB,clamp(.37+bank*2.+wideFilm,.1,.87));
   vec4 printData=texture2D(tracks,p*(84./2048.)+.5,-.68);
   float tread=printData.r;
   diffuseColor.rgb*=clamp(.55+1.9*streak,.6,1.65)*mix(1.,1.992*tread*printData.a,walked);
  `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 slope=(printData.gb-vec2(128./255.))*2.;
    // Ground-space slopes stay fixed when the viewer turns or resizes.
    // Rotate the scan gradients back from grainUv into the ground plane.
    vec2 fines=mat2(.818,-.575,.575,.818)*fineFilm.gb;
    float powder=(.37+.53*strength)*(1.-flank);
    vec2 face=(reliefDust.gb-.5)*.37*strength+fines*powder;
    normal=normalize(normal-mat3(viewMatrix)*vec3(slope.x*.86*walked+face.x,0.,slope.y*.86*walked+face.y));
  `).replace('#include <opaque_fragment>',`
   // Stylized mixture of diffuse and single scattering on dusty ground.
   // Three supplies both light direction and surface normals in eye space.
   vec3 eye=normalize(vViewPosition);
   vec3 sun=directionalLights[0].direction;
   float incidence=max(0.,dot(normal,sun));
   float emission=max(.0,dot(normal,eye));
   float opposition=pow(max(0.,dot(sun,eye)),9.);
   float response=mix(.95,1.14/(.34+incidence+emission),.51);
   // Keep the directional response on sunlit dust. Simulate weak
   // reflected light on obscured slopes without washing out contacts.
   float facing=clamp(dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.)),0.,1.);
   vec3 bounce=diffuseColor.rgb*vec3(.045,.049,.054)*(1.45-.55*facing);
   outgoingLight=outgoingLight*clamp(response,.75,1.68)*(1.12+.29*opposition)+bounce;
   // One untiled field. Leave compressed footprints and shaded ground legible.
   float fieldEdge=1.-smoothstep(10.5,11.98,max(abs(p.x),abs(p.y)));
   // Keep distant gaps between modeled stones from turning into blank dust.
   float chipsLight=texture2D(chips,p/24.+.5).r-.502;
   float outerChips=texture2D(chips,p/59.+.5,-.42).r-.502;
   float apron=1.-smoothstep(21.,29.,max(abs(p.x),abs(p.y)));
   chipsLight=mix(.71*outerChips,chipsLight,fieldEdge);
   float visibleSun=smoothstep(.01,.14,outgoingLight.g);
   float exposed=apron*smoothstep(.26,.49,tread)*(.23+.77*visibleSun);
   outgoingLight*=mix(1.,clamp(1.+2.46*strength*chipsLight,.135,2.2),exposed);
   outgoingLight*=mix(1.,clamp(.11+1.95*reliefDust.r,.18,1.85),(.22+.54*visibleSun)*strength);
   ${mare?`
    // Ground-fixed low-angle visibility. The broad surface normals and
    // object shadows stay live, with a gentle fade outside the relief map.
    float baked=bed.r;
    float fade=cover;
    float detail=mix(1.,2.45*baked*baked,fade*(.33+.52*strength));
    detail*=1.+.88*(bed.b-.51)*cover;
    outgoingLight*=detail*mix(1.,.98,fade);
   `:''}
${contactMap?`
    vec2 local=(p+vec2(7.72,2.65))/12.;
    float ao=texture2D(groundOcclusion,local+.5).r;
    outgoingLight*=mix(ao*ao,1.,smoothstep(.41,.5,max(abs(local.x),abs(local.y))));
   `:''}
   ${horizonLight?`
    float radius=max(abs(p.x),abs(p.y));
    // Separate ground-space bake for the outer slopes. Preserve grazing
    // detail without carrying the close-field texture past its border.
    float farWeight=smoothstep(19.,43.,radius);
    float farShade=texture2D(farPlain,p/288.+.5,-1.35).r;
    outgoingLight*=mix(1.,clamp(2.1*farShade-.48,.21,1.49),farWeight);
    float daylight=texture2D(horizonLight,p/96.+.5,-.65*farWeight).r;
    float basinWeight=smoothstep(9.,15.,radius)*(1.-smoothstep(39.,47.,radius));
    outgoingLight*=mix(1.,clamp(.23+1.08*daylight,.57,1.29),basinWeight);
    // The baked value combines slope and visibility. Preserve intermediate
    // levels along hollow walls instead of treating them as binary shade.
    daylight=mix(daylight,smoothstep(.0,.57,daylight),basinWeight);
    float stretch=smoothstep(9.,32.,radius);
    float coarse=.72*wideFilm+.36*closeFilm;
    outgoingLight*=mix(1.,clamp(.68+1.9*coarse,.34,1.22),stretch);
    // Compress the bright, nearly tangent return across the outer plain.
    float grazing=stretch*(1.-smoothstep(.06,.32,emission));
    outgoingLight/=1.+grazing*max(0.,outgoingLight.g-.085)*1.65;
    // Broad reflected light on the outer plain follows the same dust
    // variation as the lit surface. Keep the inner footprint zone intact.
    float plain=smoothstep(8.,14.,radius);
    float scatter=clamp(.96+1.42*coarse+.63*outerChips*apron,.51,1.43);
    vec3 fill=bounce*scatter*(1.53+.85*(1.-incidence));
    outgoingLight+=plain*fill*(1.-smoothstep(.012,.096,outgoingLight.g));
    vec3 shaded=mix(bounce*1.85+outgoingLight*.105,fill+outgoingLight*.17,plain);
    outgoingLight=mix(outgoingLight,min(outgoingLight,shaded),
      (1.-daylight)*(1.-smoothstep(41.,47.,radius)));
   `:''}
   // Warm sunlit slopes subtly while preserving the blue-grey shade.
   outgoingLight*=mix(vec3(1.),vec3(1.16,1.15,1.12),visibleSun);
   // Roll off sun-facing rims without flattening the shadowed interiors.
   float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
   float excess=max(0.,peak-.22);
   outgoingLight*=1.-(excess*excess)/((excess+.52)*max(peak,.001));
   #include <opaque_fragment>
  `)
 }
 let lastX,lastZ,side=1
 return {
  chapter(fly){ridges.visible=!fly;visible.value=fly?0:1;lastX=undefined},
  step(x,z,yaw){
   if(lastX!==undefined){
    const d=Math.hypot(x-lastX,z-lastZ)
    if(d<.48)return
    if(d<1 && Math.max(Math.abs(x),Math.abs(z))<11.8){
     side=-side
     stamp(x+.12*side*Math.cos(yaw),z-.12*side*Math.sin(yaw),yaw+Math.PI+.1*side,true)
    }
   }
   lastX=x;lastZ=z
  }
 }
}
