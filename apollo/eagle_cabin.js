import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {texture} from './relief.js'

// A gallery set suggested by AS11-36-5390. All markings are invented,
// fixed decoration. No interactions are attached to the props.
export function eagleCabin(){
 const set=new T.Scene(),groups=new Map()
 const paint=0x91988d,seal=0x222728,metal=0xadb4ad,canvas=0xcfc7ad,slate=0x545d5b
 function add(g,c,x,y,z,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
  if(!groups.has(c))groups.set(c,[])
  groups.get(c).push(g)
 }
 const box=(c,x,y,z,w,h,d,r=0,rx=0,ry=0)=>add(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry)
 const cap=(c,x,y,z,r,d)=>add(new T.CylinderGeometry(r,r,d,32),c,x,y,z,Math.PI/2)
 const cord=(c,r,pts)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),40,r,8),c,0,0,0)
 const wall=new T.Shape()
 wall.moveTo(-1.43,0);wall.lineTo(-1.43,2.29);wall.lineTo(1.43,2.29);wall.lineTo(1.43,0);wall.closePath()
 for(const s of [-1,1]){
  const points=[[1.133*s,1.62],[.303*s,1.967],[.283*s,.888]].map(([x,y])=>new T.Vector2(x,y))
  const corners=[]
  for(let j=0;j<3;j++){
   const p=points[j],a=p.clone().lerp(points[(j+2)%3],.105),b=p.clone().lerp(points[(j+1)%3],.105)
   corners.push(...new T.QuadraticBezierCurve(a,p,b).getPoints(8))
  }
  const hole=new T.Path(corners);hole.closePath();wall.holes.push(hole)
  for(const [r,z,c] of [[.055,.008,slate],[.041,.046,paint],[.016,.079,metal],[.045,-.043,seal],[.039,-.091,slate],[.037,-.117,seal]]){
   const path=new T.CurvePath()
   corners.forEach((p,i)=>{
    const q=corners[(i+1)%corners.length]
    path.add(new T.LineCurve3(new T.Vector3(p.x,p.y,z),new T.Vector3(q.x,q.y,z)))
   })
   add(new T.TubeGeometry(path,144,r,10,true),c,0,0,0)
  }
  for(let j=0;j<3;j++)for(let k=1;k<9;k++){
   const p=points[j].clone().lerp(points[(j+1)%3],k/9)
   cap(seal,p.x,p.y,.091,.008,.007)
   cap(metal,p.x,p.y,.095,.005,.004)
  }
  // Perimeter piping and folded joins under the window.
  cord(seal,.012,[[s*1.085,1.757,.058],[s*.898,1.853,.059],[s*.61,1.976,.063],[s*.303,2.057,.091]])
  for(let j=0;j<7;j++){
   const x=s*(.472+j*.088),y=1.011+j*.077
   cap(slate,x,y,.007,.012,.012)
   cap(metal,x,y,.014,.008,.005)
  }
  for(let j=0;j<3;j++){
   const z=.158+.025*j
   cord(j===0?slate:seal,.009,[[.195*s,.982,z],[.31*s,.751,z],[.445*s,.685,z],[.693*s,.732,z],[.902*s,.69,z],[1.042*s,.829,z]])
  }
  box(slate,1.39*s,1,.73,.15,2.5,1.7)
  box(paint,1.22*s,1.48,.378,.21,1.23,.743,.025,0,s*.19)
  for(let k=0;k<4;k++){
   const y=.924+k*.275
   box(slate,1.078*s,y,.357,.081,.258,.64,.012)
   for(let i=0;i<7;i++){
    box(seal,1.03*s,y,.123+i*.077,.021,.063,.048,.007)
    box(metal,1.012*s,y,.123+i*.077,.032,.021,.013,.005)
    box(canvas,1.035*s,y+.065,.123+i*.077,.012,.01,.052)
   }
  }
  for(let k=0;k<3;k++){
   const z=.18+k*.11
   cord(k===0?canvas:slate,.018,[[1.08*s,2,z],[.877*s,2.107,z],[.28*s,2.12,z],[.16*s,1.874,z-.1]])
   box(metal,.734*s,2.121,z,.035,.061,.06)
  }
  box(slate,.706*s,.53,.044,.916,.615,.203,.038)
  box(paint,.816*s,.924,.038,.656,.273,.142,.018)
  box(seal,.802*s,1.067,.122,.662,.026,.087,.011)
  for(let i=0;i<8;i++){
   const x=(.539+i*.077)*s
   box(canvas,x,1.011,.112,.048,.007,.006)
   cap(seal,x,.961,.121,.019,.026)
   cap(i===2?0x9c3d2d:metal,x,.96,.14,.009,.023)
  }
  // The projecting lamp and fabric edges are visual cues from AS11-36-5390.
  const lamp=s*.842
  box(slate,lamp,1.956,.058,.179,.127,.087,.016)
  cord(metal,.018,[[lamp,1.97,.069],[lamp,1.923,.147],[lamp,1.88,.165]])
  add(new T.CylinderGeometry(.035,.072,.145,28),metal,lamp,1.85,.166,.28,0,-s*.34)
  add(new T.CylinderGeometry(.064,.066,.012,28),canvas,lamp-.027*s,1.782,.148,.28,0,-s*.34)
  // Worn fabric below the sloping window sill.
  const liner=new RoundedBoxGeometry(.294,.148,.084,5,.028),w=liner.attributes.position
  for(let j=0;j<w.count;j++){
   const x=w.getX(j),y=w.getY(j)
   w.setZ(j,w.getZ(j)+.006*Math.sin(x*62+2*Math.sin(y*28))+.004*Math.sin(81*y+29*x))
  }
  liner.computeVertexNormals()
  add(liner,canvas,.867*s,1.166,.05)
  box(0x887f68,.867*s,1.195,.101,.289,.032,.012,.005)
  for(const x of [.753,.966]){
   box(metal,x*s,1.196,.111,.044,.043,.009,.003)
   box(seal,x*s,1.196,.118,.031,.024,.006)
  }
  for(let j=0;j<6;j++)box(slate,(.807+.023*j)*s,1.134,.102,.007,.051,.007)
  // Gathered stowage with webbing disappearing over the upper edge.
  const bag=new RoundedBoxGeometry(.65,.23,.45,7,.065),v=bag.attributes.position
  for(let i=0;i<v.count;i++){
   const x=v.getX(i),z=v.getZ(i)
   v.setY(i,v.getY(i)+.013*Math.sin(42*x+4*Math.cos(9*z))+.006*Math.sin(87*x-10*z))
  }
  bag.computeVertexNormals();add(bag,canvas,s*.511,2.111,.357)
  for(const x of [.347,.716]){
   box(0x93876c,s*x,1.982,.348,.043,.02,.38,.008)
   box(metal,s*x,1.977,.49,.057,.017,.048,.006)
  }
 }
 add(new T.ExtrudeGeometry(wall,{depth:.064,bevelEnabled:false}),paint,0,0,-.064)
 box(seal,0,1.23,.065,.487,1.89,.179,.021)
 box(paint,0,1.227,.16,.437,1.82,.039,.012)
 box(slate,0,2.26,.6,3,.122,1.7)
 box(slate,0,.03,.6,3,.122,1.7)
 // Layered, non-readable scenery with static dials and engraved strokes.
 for(let i=0;i<4;i++){
  const y=1.906-i*.354
  box(slate,0,y,.19,.411,.347,.049,.008)
  for(const s of [-1,1]){
   const x=.102*s
   for(const [r,z,c] of [[.084,.216,seal],[.074,.226,metal],[.065,.231,0x1c2424]])cap(c,x,y+.039,z,r,.013)
   for(let k=-6;k<=6;k++){
    const a=k*.37
    add(new T.BoxGeometry(.003,k%3?.008:.016,.003),canvas,x+.052*Math.sin(a),y+.039+.052*Math.cos(a),.239,0,0,-a)
   }
   add(new T.BoxGeometry(.004,.075,.003),i===1?0xcb7044:canvas,x,y+.04,.242,0,0,s*(.47+i*.82))
   cap(metal,x,y+.04,.243,.011,.01)
   for(const t of [-1,1]){
    cap(metal,s*.18,y+.15*t,.217,.006,.005)
    box(canvas,x+t*.039,y-.068,.216,.057,.005,.004)
    cap(seal,x+t*.039,y-.113,.22,.02,.021)
    cap(metal,x+t*.039,y-.113,.237,.009,.024)
   }
  }
 }
 for(const [c,list] of groups){
  const m=new T.MeshStandardMaterial({color:c,roughness:c===metal?.32:.81,metalness:c===metal?.51:.055})
  if(c===canvas||c===paint||c===slate){
   m.bumpMap=texture(c,c===canvas);m.bumpScale=c===canvas?.0008:.00019
  }
  const g=mergeGeometries(list)
  // Occlusion at inset seams, wear in a fixed local coordinate system.
  const p=g.attributes.position,colors=[]
  for(let i=0;i<p.count;i++){
   const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
   const depth=T.MathUtils.smoothstep(z,-.02,.11)
   const shade=(.73+.27*depth)*(.76+.24*T.MathUtils.smoothstep(Math.abs(x-.24),0,.093))
   colors.push(shade,shade,shade)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  m.vertexColors=true
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;')
   shader.fragmentShader='varying vec3 localPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 grit=fract(floor(localPos*680.)*.1031);
    grit+=dot(grit,grit.yzx+33.33);
    float chip=fract((grit.x+grit.y)*grit.z);
    diffuseColor.rgb*=.925+.15*chip-.19*step(.984,chip);
   `).replace('#include <opaque_fragment>',`
    float lip=smoothstep(-.12,.095,localPos.z);
    float flank=1.-smoothstep(.9,1.39,abs(localPos.x));
    float soft=clamp(.22+.48*lip+.14*flank,.22,.86);
    outgoingLight*=vec3(.84,.92,1.)*soft;
    #include <opaque_fragment>
   `)
  }
  set.add(new T.Mesh(g,m))
 }
 const sky=new T.HemisphereLight(0xb5cdde,0x655e52,.72)
 const bounce=new T.PointLight(0xffe3b7,.47,2.8)
 bounce.position.set(-.82,1.88,.58)
 const wash=new T.PointLight(0xe7f5ff,.58,2.8)
 wash.position.set(-.47,1.31,.28)
 set.add(sky,bounce,wash)
 return function draw(renderer,cam,u,yaw,pitch,lean){
  // Both sets use one projection. Only the cabin origin changes.
  cam.position.set(-.575+lean+.059*Math.sin(6*u),1.563-.039*u,.84-.32*T.MathUtils.smoothstep(u,.1,.84))
  cam.rotation.set(-.16+pitch-.096*Math.sin(u*Math.PI),yaw-.205*(1-T.MathUtils.smoothstep(u,.05,.35)),0,'YXZ')
  wash.intensity=.27+.22*u
  renderer.autoClear=false
  renderer.clearDepth()
  renderer.render(set,cam)
  renderer.autoClear=true
 }
}
