import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import tile from './deck_data.js'

// Imagined period finishes for the museum crossing.
export function passage(scene){
 const parts=[],cream=0xd9d5c8,zinc=0x939690,ochre=0xffb638,slate=0x485354
 function add(g,c,x,y,z){
  if(g.index)g=g.toNonIndexed()
  const color=new T.Color(c),rgb=[]
  for(let i=0;i<g.attributes.position.count;i++)rgb.push(color.r,color.g,color.b)
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  parts.push(g.translate(x,y,z))
 }
 function strip(c,x,y,z,w,h,d,r=0,a=0){
  add((r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)).rotateX(a),c,x,y,z)
 }
 function tube(c,x,y,z,r,len,side=false){
  const g=new T.CylinderGeometry(r,r,len,16)
  add(side?g.rotateZ(Math.PI/2):g.rotateX(Math.PI/2),c,x,y,z)
 }
 for(const s of [-1,1]){
  for(const z of [4.28,6.25,8.25,10.36]){
   strip(cream,s*1.28,1.48,z,.12,2.97,.134,.012)
   strip(zinc,s*1.265,.138,z,.171,.27,.216,.009)
   for(const y of [.64,1.14]){
    tube(slate,s*1.212,y,z,.051,.091,true)
    tube(zinc,s*1.156,y,z,.042,.114)
    for(const t of [-1,1])tube(0x4b463c,s*1.156,y,z+t*.057,.043,.008)
   }
   for(const y of [.19,2.65]){
    strip(0xbcb9ab,s*1.211,y,z,.025,.285,.266,.011)
    for(const t of [-1,1])for(const k of [-1,1])tube(zinc,s*1.193,y+t*.092,z+k*.093,.014,.016,true)
   }
  }
  for(const z of [5.23,7.25,9.25]){
   strip(cream,s*1.32,1.47,z,.076,3.4,.086,.009,.59)
   strip(0xbcbab1,s*1.277,1.47,z,.022,3.38,.027,0,.59)
  }
  tube(ochre,s*1.156,1.14,7.25,.034,6.45)
  tube(zinc,s*1.156,.64,7.25,.026,6.45)
  strip(slate,s*1.19,.104,7.25,.049,.195,6.45,.008)
  strip(zinc,s*1.19,.203,7.25,.062,.012,6.45)
  strip(ochre,s*1.07,.017,7.24,.059,.014,6.44)
  strip(slate,s*1.19,2.72,7.25,.091,.105,6.45)
  for(let j=0;j<2;j++)tube(j?zinc:cream,s*(.91+j*.085),2.76,7.25,.026,6.45)
 }
 for(let i=0;i<17;i++){
  const x=(i-8)*.155
  strip(i%3?cream:0xceccbf,x,2.907,7.26,.154,.027,6.55)
  strip(zinc,x+.067,2.886,7.26,.016,.026,6.55)
 }
 for(let i=0;i<7;i++){
  strip(slate,0,2.843,4.06+i,2.61,.094,.052)
  strip(zinc,0,2.79,4.06+i,2.61,.013,.105)
  strip(zinc,0,.012,4.06+i*1.07,2.32,.009,.032)
 }
 for(const z of [5.55,7.55,9.55]){
  strip(slate,0,2.828,z,1.23,.117,.24,.026)
  strip(cream,0,2.767,z,1.17,.04,.209,.017)
  for(let i=-7;i<=7;i++)strip(zinc,i*.074,2.745,z,.007,.009,.21)
 }
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.16})
 metal.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 finishPt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfinishPt=position;')
  shader.fragmentShader='varying vec3 finishPt;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=finishPt;
   vec3 grain=fract(floor(p*360.)*vec3(.1031,.11369,.13787));
   grain+=dot(grain,grain.yzx+19.19);
   float wear=fract((grain.x+grain.y)*grain.z);
   float patina=.87+.24*wear+.05*sin(7.*p.z+sin(19.*p.y));
   float joint=abs(fract((p.z-4.25)*.5+.5)-.5);
   diffuseColor.rgb*=patina*(.56+.44*smoothstep(.02,.106,joint))*(.61+.39*smoothstep(.0,.44,p.y));
  `)
 }
 const fittings=new T.Mesh(mergeGeometries(parts),metal)
 fittings.castShadow=fittings.receiveShadow=true
 scene.add(fittings)
 const pixels=Uint8Array.from(atob(tile),c=>c.charCodeAt(0))
 const rgb=new Uint8Array(pixels.length*4)
 pixels.forEach((v,i)=>rgb.set([v,v,v,255],i*4))
 const map=new T.DataTexture(rgb,256,256)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.repeat.set(7,16)
 map.needsUpdate=true
 const deck=new T.Mesh(new T.PlaneGeometry(2.7,6.54),new T.MeshStandardMaterial({map,color:0x909997,roughness:.64,metalness:.24}))
 deck.rotation.x=-Math.PI/2
 deck.position.set(0,.006,7.3)
 deck.receiveShadow=true
 scene.add(deck)
}
