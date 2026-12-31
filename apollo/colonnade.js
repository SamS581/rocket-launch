import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Rehearsal photograph KSC-69P-558. The second return, spacing and
// shadow colors are interpretive. Batch the inclined fins with the reveals.
export function colonnade(room,courtyard){
 const pieces=[]
 function panel(side,x,y,z,w,h,d,angle,color,light=1){
  const g=new T.BoxGeometry(w,h,d,1,h>1?8:1,d>2?24:1)
  g.rotateZ(side*angle).translate(side*x,y,z)
  const {position:p,normal:n}=g.attributes
  const c=new T.Color(color),rgb=[]
  for(let i=0;i<p.count;i++){
   const u=p.getZ(i),v=p.getY(i)
   const shade=.47+.53*T.MathUtils.smoothstep(v,.12,.92)
   const exposure=.59+.41*T.MathUtils.smoothstep(6.4-u,0,2.73)
   const tilt=.61+.37*n.getY(i)-.24*side*n.getX(i)
   // Recessed edges under the overlapping blades receive little sky.
   const depth=side*p.getX(i)-x
   const overlap=angle===.61?Math.exp(-17*(depth+.073)):1
   const hood=.38+.62*T.MathUtils.smoothstep(2.46-v,0,.39)
   const direct=angle===.62?1:hood
   const f=light*shade*exposure*tilt*overlap*direct*.69
   // Cool open sky at the apron, diffuse light spilling from the doorway.
   const lip=Math.abs((u-3.45)/.94-Math.round((u-3.45)/.94))
   const contact=d>2&&v<2.46?1-.62*Math.exp(-lip*13):1
   const warm=Math.exp(-.65*(u-5.68)**2-.53*(v-1.82)**2)
   const sky=Math.exp(-.84*(u-3.42)**2)
   const gain=f*contact
   rgb.push(c.r*gain*(.38+.55*sky+1.04*warm),
            c.g*gain*(.56+.71*sky+.74*warm),
            c.b*gain*(.84+sky+.37*warm))
  }
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  pieces.push(g)
 }
 for(const s of [-1,1]){
  const put=(...args)=>panel(s,...args)
  const rim=0x74808a,shadow=0x101923
  put(3.18,1.37,4.86,.018,2.24,2.89,0,shadow)
  for(const y of [.274,2.47]){
   put(3.075,y,4.86,.242,.089,2.94,0,rim)
   put(2.945,y-.019,4.86,.022,.037,2.95,0,0x394555)
  }
  for(let j=0;j<4;j++){
   const z=3.45+j*.94
   put(3.065,1.37,z,.219,2.16,.054,0,0x364455)
   put(2.95,1.37,z,.024,2.18,.049,0,rim)
  }
  for(let j=0;j<18;j++){
   const y=.38+j*.118
   put(3.064,y,4.86,.155,.011,2.817,.61,0x7a858b,.84+.1*Math.sin(j*19))
   put(3.001,y-.052,4.86,.014,.018,2.818,0,0x475365)
  }
  // Folded blade noses catch a narrow line of skylight.
  for(let j=0;j<18;j++)
   put(2.991,.337+j*.118,4.86,.009,.006,2.817,0,0x94a5b9,.92)
  // Folded hood with standing seams and a dark drip edge.
  put(3.045,2.627,4.86,.421,.035,2.964,.62,rim)
  put(2.874,2.468,4.86,.034,.084,2.97,0,0x404e5d)
  for(let j=0;j<=8;j++)put(3.037,2.651,3.41+j*.362,.435,.019,.021,.62,0x99a1a1)
 }
 const assembly=new T.Mesh(mergeGeometries(pieces),new T.MeshBasicMaterial({vertexColors:true}))
 courtyard.push(assembly)
 room.add(assembly)
}
