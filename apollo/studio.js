import * as T from 'three'
import {studioSet} from './studio_set.js'
import light from './studio_light.js'

export const useStudio=!['plainFurniture','plainSuit','plainPrep'].some(k=>new URLSearchParams(location.search).has(k))
export function placeStudio(room){
 const values=atob(light)
 const gathers=new T.TextureLoader().load(window.assets?.['gathers.jpg']||'assets/gathers.jpg')
 const hide=new T.TextureLoader().load(window.assets?.['upholstery_grain.jpg']||'assets/upholstery_grain.jpg')
 hide.wrapS=hide.wrapT=T.RepeatWrapping
 const material=new T.MeshBasicMaterial({vertexColors:true})
 material.onBeforeCompile=shader=>{
  shader.uniforms.hideMap={value:hide}
  shader.uniforms.gathers={value:gathers}
  shader.vertexShader='attribute float finishId; varying float finish; attribute vec2 gather; varying vec2 foldUV; varying vec3 seatPoint,seatNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   finish=finishId;foldUV=gather;seatPoint=position;seatNormal=normal;
  `)
  shader.fragmentShader='varying float finish; uniform sampler2D hideMap,gathers; varying vec2 foldUV; varying vec3 seatPoint,seatNormal;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 N=normalize(seatNormal);
   vec3 V=normalize(cameraPosition-seatPoint);
   bool vinyl=finish==1.;
   // Blend the grain over the curved arms and rolled cushion edges.
   vec3 q=seatPoint/.6;
   vec3 w=N*N;
   vec2 a=texture2D(hideMap,q.zy).rg-.5;
   vec2 b=texture2D(hideMap,q.xz).rg-.5;
   vec2 c=texture2D(hideMap,q.xy).rg-.5;
   if(vinyl){
    vec3 ripple=w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c,0.);
    N=normalize(N+1.25*ripple);
   }
   vec3 ray=reflect(-V,N);
   vec2 light=seatPoint.xz+ray.xz*(3.4-seatPoint.y)/max(.01,ray.y);
   float strip=min(abs(light.y-9.2),abs(light.y-12.75));
   float gloss=(1.-smoothstep(.18,1.31,abs(light.x)))*(1.-smoothstep(.38,1.6,strip))*step(0.,ray.y);
   float grazing=pow(1.-clamp(dot(N,V),0.,1.),3.);
   vec3 cell=floor(seatPoint*480.);
   float grain=fract(dot(fract(cell*.1031),fract(cell.yzx*.271))*87.);
   float metal=step(2.5,finish);
   float window=(1.-smoothstep(.13,.55,abs(ray.x-.33)))*step(ray.z,-.54)*(1.-smoothstep(.19,.44,abs(ray.y)));
   if(abs(seatPoint.x)<.98 && seatPoint.z>14.3 && seatPoint.y<2.9){
    // Matte cotton. Keep chair crease shadows and chrome glints off the cloth.
    float thread=sin(1300.*seatPoint.y)*sin(950.*(seatPoint.x+.31*seatPoint.z));
    float fade=1.-smoothstep(.001,.005,fwidth(seatPoint.y));
    outgoingLight*=.95+.1*grain+.053*thread*fade;
    outgoingLight+=vec3(.023,.026,.022)*grazing;
   }else{
   // Blue light from the open end fades into warm reflected floor light.
   float door=exp(-.38*max(0.,seatPoint.z-7.8))*max(0.,-N.z);
   float bounce=max(0.,-N.y)*exp(-.85*max(0.,seatPoint.y-.56));
   outgoingLight*=vec3(.91,.93,.96)+door*vec3(.10,.24,.44)+bounce*vec3(.25,.12,.045);
   outgoingLight*=.96+.08*grain;
   if(vinyl||finish==2.){
    float side=abs(abs(seatPoint.x)-1.56);
    float seat=abs(seatPoint.y-1.136);
    float seam=abs(seatPoint.y-1.75);
    outgoingLight*=1.-.47*exp(-seat*22.)*smoothstep(.20,.41,side)-.24*exp(-seam*38.);
   }
   if(vinyl){
    vec3 L=normalize(vec3(-seatPoint.x,3.4-seatPoint.y,seatPoint.z<11.?9.2-seatPoint.z:12.75-seatPoint.z));
    float sheen=pow(max(dot(ray,L),0.),12.);
    outgoingLight*=.7+.42*max(0.,dot(L,N));
    outgoingLight+=vec3(.98,.9,.79)*(.14*sheen+.10*gloss+.052*grazing);
   }else{
    outgoingLight+=vec3(1.,.95,.86)*((.025+.39*metal)*gloss+(.012+.11*metal)*grazing);
   }
   outgoingLight+=vec3(.043,.059,.08)*window*(.32+.68*metal);
   if(foldUV.x>0.){
    float creases=texture2D(gathers,foldUV).r;
    outgoingLight*=mix(1.,clamp(.09+1.34*creases,.25,1.27),smoothstep(.18,.72,N.z));
   }
   }
   #include <opaque_fragment>
  `)
 }
 let i=0
 for(const geometry of studioSet(room)){
  const c=geometry.attributes.color
  for(let j=0;j<c.count;j++){
   const l=(values.charCodeAt(i++)/255)**2.14
   c.setXYZ(j,c.getX(j)*l,c.getY(j)*l*(1.02-.063*l),c.getZ(j)*l*(1.1-.157*l))
  }
  const mesh=new T.Mesh(geometry,material)
  mesh.castShadow=true
  mesh.renderOrder=-2
  room.add(mesh)
 }
 if(i!==values.length)throw Error('Regenerate the preparation room lighting')
}
