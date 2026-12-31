import strips from "./strip_visibility.js"
import waxMap from './wax_map.js'
import contact from './bay_contact.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {floor,wall} from './atelier_maps.js'

export const baked=!new URLSearchParams(location.search).has('plainPrep')
function finish(src){
 const map=new T.TextureLoader().load(src)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return new T.MeshBasicMaterial({map,toneMapped:false})
}
export function lining(room){
 // Suspended acoustic surface. Bake panel edge shading, perforations
 // and fluorescent spill into a single diffuse texture in room space.
 const ceiling=document.createElement('canvas')
 ceiling.width=1024;ceiling.height=1536
 const ctx=ceiling.getContext('2d')
 const field=ctx.createImageData(1024,1536)
 let seed=365
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<1536;j++)for(let i=0;i<1024;i++){
  const x=Math.abs(i/1024-.5)*4.56,z=7.8+j*7/1536
  const dx=Math.min(i%128,127-i%128),dz=Math.min(j%128,127-j%128)
  const edge=Math.min(dx,dz)
  const along=Math.max(0,Math.min(Math.abs(z-9.2),Math.abs(z-12.75))-.82)
  const across=Math.max(0,x-.57)
  const spill=Math.exp(-1.62*Math.hypot(along,across))
  const bounce=.68+.32*T.MathUtils.smoothstep(0,.28,Math.min(2.28-x,z-7.8,14.8-z))
  const seam=edge<1?.4:edge<3?.87:edge<4?.55:.77+.23*Math.min(1,edge/12)
  const grain=random()<.064?.48:.93+.13*random()
  const l=(163+78*spill)*bounce*seam*grain
  const o=(j*1024+i)*4
  field.data[o]=l;field.data[o+1]=l*.985;field.data[o+2]=l*(.975-.045*spill);field.data[o+3]=255
 }
 ctx.putImageData(field,0,0)
 const acoustic=new T.CanvasTexture(ceiling)
 acoustic.colorSpace=T.SRGBColorSpace
 acoustic.anisotropy=4
 const lid=new T.PlaneGeometry(4.56,7)
 lid.rotateX(Math.PI/2);lid.translate(0,3.531,11.3)
 acoustic.flipY=false
 early(lid,new T.MeshBasicMaterial({map:acoustic}))
 const panels=[]
 const ambient=atob(contact),direct=atob(strips)
 const channels=new Uint8Array(ambient.length*2)
 for(let i=0;i<ambient.length;i++){
  channels[2*i]=ambient.charCodeAt(i)
  channels[2*i+1]=direct.charCodeAt(i)
 }
 const atlas=new T.DataTexture(channels,96,432,T.RGFormat)
 atlas.magFilter=atlas.minFilter=T.LinearFilter
 atlas.needsUpdate=true
 const slices=new T.TextureLoader().load(waxMap)
 slices.flipY=false
 slices.generateMipmaps=false
 slices.minFilter=T.LinearFilter
 function shellLight(shader){
  shader.uniforms.slices={value:slices}
  shader.uniforms.bayLight={value:atlas}
  shader.vertexShader='varying vec3 roomPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   roomPoint=position;
  `)
  shader.fragmentShader='uniform sampler2D slices,bayLight; varying vec3 roomPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   bool floorTile=roomPoint.y<.65;
   float band=floorTile?0.:(roomPoint.x<0.?1.:2.);
   float u=floorTile?.5+roomPoint.x/4.9:(roomPoint.y-.749)/2.328;
   vec2 uv=vec2(u,(band+clamp((14.8-roomPoint.z)/7.,.004,.996))/3.);
   vec2 lighting=texture2D(bayLight,uv).rg;
   float occlusion=lighting.r;
   outgoingLight*=mix(vec3(.42,.48,.57),floorTile?vec3(.84,.73,.72):vec3(1.38,1.37,1.33),lighting.g);
   outgoingLight*=mix(vec3(.86,.91,1.),vec3(1.),occlusion)*(.14+.86*occlusion);
   float row=min(abs(roomPoint.z-9.2),abs(roomPoint.z-12.75));
   float pool=exp(-row*row*.69);
   float spill=1.-smoothstep(8.,11.45,roomPoint.z);
   outgoingLight*=floorTile?vec3(1.03+.32*pool):mix(vec3(.79,.82,.91),vec3(1.33,1.30,1.23),smoothstep(.8,2.85,roomPoint.y))*(1.00+.28*pool);
   outgoingLight+=vec3(.011,.023,.042)*spill*occlusion;
   if(!floorTile){
    // Broad reflections of frosted ceiling lenses in semi-gloss panels.
    vec3 incident=roomPoint-cameraPosition;
    vec2 mirror=roomPoint.yz+incident.yz*2.3/max(.2,abs(incident.x));
    // Indirect shadow behind the chair backs, under the rail and
    // at the ceiling reveal, independent of viewing direction.
    float back=min(abs(roomPoint.z-9.73),abs(roomPoint.z-12.43));
    float penumbra=exp(-2.3*back*back-2.8*pow(abs(roomPoint.y-1.54),2.));
    float trimShadow=exp(-19.*abs(roomPoint.y-1.32))+exp(-14.*abs(roomPoint.y-3.07));
    outgoingLight*=1.-.34*penumbra-.41*trimShadow;
    float dy=(mirror.x-3.41)*1.55;
    float dz=max(0.,min(abs(mirror.y-9.2),abs(mirror.y-12.75))-.73);
    outgoingLight+=vec3(.31,.30,.27)*exp(-dy*dy-dz*dz)*occlusion;
   }
   #include <opaque_fragment>
  `)
 }
 function early(g,m){
  // Opaque linings hide the backing and distant courtyard before PBR shading.
  const mesh=new T.Mesh(g,m)
  mesh.renderOrder=-3
  room.add(mesh)
 }
 for(const side of [-1,1])for(let i=0;i<7;i++){
  const g=new RoundedBoxGeometry(.068,2.328,.972,2,.013)
  g.translate(2.329*side,1.913,8.39+i*.985)
  const {position:p,uv}=g.attributes
  const colors=new Float32Array(p.count*3)
  for(let j=0;j<p.count;j++){
   const y=p.getY(j),z=p.getZ(j)
   const reveal=Math.min(y-.749,3.077-y,z-7.9,14.79-z)
   const gain=(.56+.31*T.MathUtils.smoothstep(0,.24,reveal))*
    (.78+.22*T.MathUtils.smoothstep(.75,1.86,y))
   colors.fill(gain,j*3,j*3+3)
   uv.setXY(j,.5+(11.345-p.getZ(j))/6.895,.5+(p.getY(j)-1.913)/2.328)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  panels.push(g)
 }
 const enamel=finish(wall)
 enamel.vertexColors=true
 enamel.onBeforeCompile=shellLight
 early(mergeGeometries(panels),enamel)
 // Carry the side-wall enamel around the return, using its baked
 // light falloff instead of the point light behind the visitor.
 const back=[]
 for(let k=-2;k<=2;k++){
  const g=new RoundedBoxGeometry(.917,2.995,.052,2,.013)
  g.translate(.92*k,2.047,14.697)
  const {position:p,uv}=g.attributes
  const colors=new Float32Array(p.count*3)
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j)
   const border=Math.min(2.3-Math.abs(x),3.545-y,y-.55)
   const edge=T.MathUtils.smoothstep(.442,.46,Math.abs(x-.92*k))
   const light=(.48+.48*T.MathUtils.smoothstep(.55,2.9,y))*(1-.62*edge)
   colors.fill(light*(.54+.46*T.MathUtils.smoothstep(0,.32,border)),3*j,3*j+3)
   uv.setXY(j,.5+x/6.895,(y-.55)/3)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  back.push(g)
 }
 const returnWall=enamel.clone()
 early(mergeGeometries(back),returnWall)
 const ground=new T.PlaneGeometry(4.9,7)
 ground.rotateX(-Math.PI/2)
 ground.translate(0,.557,11.3)
 const wax=finish(floor)
 wax.color.setHex(0x826956)
 // Keep the overhead reflection dependent on the live camera.
 wax.onBeforeCompile=shader=>{
  shellLight(shader)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 q=vec2((vMapUv.x-.5)*4.9,11.3-(vMapUv.y-.5)*7.);
   vec2 hit=q+(q-cameraPosition.xz)*2.88/max(.3,cameraPosition.y-.557);
   float along=min(abs(hit.y-9.2),abs(hit.y-12.75));
   // Sample the static layers from the floor upwards along the reflected
   // eye ray. Fade layers before reaching their atlas borders.
   vec2 slope=(q-cameraPosition.xz)/max(.3,cameraPosition.y-.557);
   float through=1.,bounce=0.;
   for(int j=0;j<18;j++){
    float layer=float(j);
    vec2 xy=q+slope*(.043+.1*layer);
    vec2 st=vec2(.5+xy.x*39./192.,(xy.y-7.8)*36./256.);
    if(any(lessThan(st,vec2(.005)))||any(greaterThan(st,vec2(.995))))break;
    vec2 tile=vec2(mod(layer,3.),floor(layer/3.));
    float density=texture2D(slices,(st+tile)/vec2(3.,6.)).r;
    float opacity=min(1.,density*2.45);
    bounce+=through*max(0.,density-.165*opacity);
    through*=1.-opacity;
   }
   float fresnel=smoothstep(.24,2.4,length(slope));
   float mottled=.83+.31*texture2D(map,vMapUv).r;
   outgoingLight*=.52+.36*through;
   outgoingLight+=vec3(.32,.30,.28)*bounce*(.4+.6*fresnel)*mottled*(.3+.7*occlusion);
   // Project the opening onto the wax. Near the sill the dark frame
   // interrupts the cooler light reflected from the apron.
   float rise=(q.y-7.85)/max(.04,-slope.y);
   float across=abs(q.x+slope.x*rise);
   float blur=.08+.21*max(0.,rise);
   float aperture=(1.-smoothstep(1.22-blur,1.22+blur,across))*
                   (1.-smoothstep(1.85,2.98,rise))*smoothstep(.0,.26,rise);
   float rail=smoothstep(.31,.88,rise)*(1.-smoothstep(.88,1.38,rise));
   float glass=.38+.62*(1.-smoothstep(.35,1.03,across));
   outgoingLight+=vec3(.078,.102,.142)*through*occlusion*aperture*glass*(1.-.66*rail);
   outgoingLight+=vec3(.24,.233,.225)*through*occlusion*(1.-smoothstep(.32,1.04,abs(hit.x)))*(1.-smoothstep(.51,1.34,along));
   // Contact under narrow feet falls below the room atlas texel size.
   if(q.x>.83 && q.y>11.98){
    vec2 desk=abs(q-vec2(1.83,12.94))-vec2(.31,.77);
    vec2 seat=abs(mat2(.982,.189,-.189,.982)*(q-vec2(1.327,12.82)))-vec2(.21,.19);
    float d=min(length(desk),length(seat));
    outgoingLight*=1.-.66*exp(-d*27.)-.17*exp(-d*8.);
   }
   #include <opaque_fragment>
  `)
 }
 early(ground,wax)
}
