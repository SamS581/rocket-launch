import * as T from 'three'
// Procedural crinkling for a display surface, using a seeded triangular height field.
export function crinkles(){
 const c=document.createElement('canvas')
 c.width=c.height=512
 const ctx=c.getContext('2d')
 let seed=11374
 const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 ctx.fillStyle='#888';ctx.fillRect(0,0,512,512)
 for(let size of [64,26,8,3]){
  ctx.globalAlpha=size===64?.83:.36
  for(let i=0;i<Math.floor(800000/(size*size));i++){
   const x=random()*512,y=random()*512
   const a=random()*Math.PI*2
   const v=40+Math.round(random()*198)
   ctx.fillStyle='rgb('+v+','+v+','+v+')'
   ctx.beginPath();ctx.moveTo(x,y)
   ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a))
   ctx.lineTo(x-size*.69*Math.sin(a),y+size*.63*Math.cos(a))
   ctx.fill()
  }
 }
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(4,4)
 return map
}

// Project contrast from AS11-40-5953 onto the static display in scene
// coordinates. The imported UVs stretch to lines across some large faces.
export function drape(m,folds){
 const gold=m.color.r>m.color.b*2
 m.metalness=gold?.32:.11
 if(m.map||(!gold&&m.color.r<.2))return
 m.roughness=gold?.48:.75
 if(gold)m.color.setHex(0xd78e42)
 m.customProgramCacheKey=()=>gold?'wrap':'satin'
 m.onBeforeCompile=s=>{
  s.uniforms.folds={value:folds}
  s.vertexShader='varying vec3 sheetPos;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   sheetPos=(modelMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 sheetPos; uniform sampler2D folds;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 axis=abs(inverseTransformDirection(normal,viewMatrix));
   vec2 st=axis.y>max(axis.x,axis.z)?sheetPos.xz:
           vec2(axis.x>axis.z?sheetPos.z:sheetPos.x,sheetPos.y);
   vec2 weave=st*vec2(1.27,.68);
   float pleat=texture2D(folds,weave).r;
   float crease=texture2D(folds,mat2(3.3,-1.1,1.1,3.3)*st).r;
   float wrinkle=pleat*.69+crease*.31;
   vec2 slope=vec2(dFdx(wrinkle),dFdy(wrinkle));
   normal=normalize(normal-vec3(slope*${gold?'2.55':'.48'},0.));
   diffuseColor.rgb*=${gold?'clamp(.10+2.8*wrinkle*wrinkle,.13,1.85)':'(.78+.34*wrinkle)'};
  `).replace('#include <opaque_fragment>',`
   ${gold?`
    // Broad, broken reflections of the bright plain against dark sky.
    vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float earthward=smoothstep(-.06,.37,-reflected.y);
    outgoingLight+=vec3(.29,.17,.075)*earthward*wrinkle*wrinkle;
    outgoingLight+=vec3(.76,.61,.39)*smoothstep(.68,.97,wrinkle)*earthward;
   `:''}
   #include <opaque_fragment>
  `)
 }
}
