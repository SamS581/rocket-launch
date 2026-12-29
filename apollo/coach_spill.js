import packed from './coach_field.js'
import * as T from 'three'

const field=new T.Data3DTexture(Uint8Array.from(atob(packed),c=>c.charCodeAt(0)),24,20,48)
field.format=T.RGFormat
field.minFilter=field.magFilter=T.LinearFilter
field.needsUpdate=true

export function spill(m){
 const base=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-coach'
 m.onBeforeCompile=shader=>{
  base.call(m,shader)
  shader.uniforms.spillMap={value:field}
  shader.vertexShader='varying vec3 coachPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoachPoint=position;')
  shader.fragmentShader='uniform highp sampler3D spillMap; varying vec3 coachPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 uvw=(coachPoint-vec3(-1.2,.6,-4.5))/vec3(2.4,2.,4.8);
    vec2 energy=texture(spillMap,uvw).rg;
    float blend=smoothstep(.0,.04,uvw.z)*(1.-smoothstep(.94,1.,uvw.z));
    vec3 wash=vec3(.35,.39,.48)+energy.r*vec3(.91,.74,.53)+energy.g*vec3(.37,.55,.88);
    outgoingLight=mix(outgoingLight,outgoingLight*wash+diffuseColor.rgb*energy.g*vec3(.055,.085,.14),blend);
    #include <opaque_fragment>
  `)
 }
}
