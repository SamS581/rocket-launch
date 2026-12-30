import * as T from 'three'
import {layers} from './apron_data.js'
import {renewed,mantle} from './mare.js'
import {plain} from './plain.js'

// Single mesh definition for both Blender visibility and the live walk.
export function buildGround(rand,dressed){
const craters=[]
for(let i=0;i<155;i++){
 const a=rand()*Math.PI*2,r=4+rand()**1.7*66
 craters.push([r*Math.cos(a),r*Math.sin(a),Math.min(r*.12,.24+rand()**2*5)])
}
// Continuous, non-periodic relief sampled once per vertex. Use the same
// field for foot height and fragment placement without changing the seed.
function reliefAt(x,z){
 const i=Math.floor(x),j=Math.floor(z)
 const u=T.MathUtils.smoothstep(x-i,0,1),v=T.MathUtils.smoothstep(z-j,0,1)
 const h=(a,b)=>{
  let k=Math.imul(a,18739)^Math.imul(b,287117)
  k=Math.imul(k^(k>>>16),0x45d9f3b)
  return ((k^(k>>>16))>>>0)/4294967296-.5
 }
 return T.MathUtils.lerp(T.MathUtils.lerp(h(i,j),h(i+1,j),u),T.MathUtils.lerp(h(i,j+1),h(i+1,j+1),u),v)
}
// Broad worn bowls in the middle distance. Keep this stream separate
// from nearby stone placement and avoid scanning all bowls per vertex.
const cells=new Map()
let state=5875
const rollDice=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
const key=(i,j)=>i*128+j
for(let i=0;i<128;i++){
 const a=rollDice()*Math.PI*2,d=14+rollDice()**1.45*49
 const x=d*Math.cos(a),z=d*Math.sin(a),r=1.1+d*.108*rollDice()**2
 const bowl={x,z,r,shear:.54*(rollDice()-.5),depth:.038+.081*rollDice(),wear:rollDice()}
 for(let u=Math.floor((x-2*r)/8);u<=Math.floor((x+2*r)/8);u++)
  for(let v=Math.floor((z-2*r)/8);v<=Math.floor((z+2*r)/8);v++){
   const id=key(u,v)
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push(bowl)
  }
}
function basin(x,z){
 const group=cells.get(key(Math.floor(x/8),Math.floor(z/8)))
 if(!group)return 0
 let relief=0
 for(const b of group){
  const u=(x-b.x)/b.r,v=(z-b.z)/b.r
  const radius=Math.hypot(u+b.shear*v,v)
  if(radius>1.65)continue
  const t=radius*(1+.18*reliefAt(.65*x,.65*z))
  const rim=Math.exp(-18*(t-1)**2)*Math.max(0,.68+.29*u-.36*v+.66*reliefAt(x,z))
  relief+=b.r*b.depth*(rim*(.15+.24*b.wear)-Math.max(0,1-t*t)**1.6)
 }
 return relief
}
const terrain=plain()
// Contact marks under the four low spots of the static museum mesh.
const groundMarks=[[-5.54,.56],[-10.86,-.38],[-9.98,-5.8],[-4.51,-4.82]]
function height(x,z){
 const dist=Math.hypot(x,z)
 const fan=Math.min(1,dist*.057)
 let h=fan*(1.06*reliefAt(.081*x,.081*z)+.44*reliefAt(.265*x,.265*z))
 const broken=reliefAt(1.17*x,1.17*z)
 h+=(.053+.092*fan)*broken+.032*reliefAt(2.76*x,2.76*z)
 for(const [u,v,r] of craters){
  if(Math.abs(x-u)>r*1.45||Math.abs(z-v)>r*1.45)continue
  const d=Math.hypot(x-u,z-v)/r*(1+.15*broken)
  h+=r*(.048*Math.exp(-((d-1)**2)*19)-.18*Math.max(0,1-d*d))
 }
 h+=mantle(x,z)+terrain.relief(x,z,broken)-Math.max(0,dist-65)*.017
 // Fade the original high, periodic relief into low, broad mare swells.
 // Keep the visitor route and object contacts at their existing elevations.
 if(renewed&&dressed&&dist>10.25){
  // The nearest lip used to stand out like an escarpment at eye height.
  // Broaden the transition to a quiet, shallow distant plain.
  const far=T.MathUtils.smoothstep(dist,10.25,16.5)
  const roll=.34*reliefAt(.029*x+15,.029*z-7)+.12*reliefAt(.117*x,.117*z)
  // A low dust plain interspersed with exposed islands. Suppress
  // overlapping ridges without shaving down every partial crater rim.
  const bank=T.MathUtils.smoothstep(reliefAt(.092*x+3,.092*z),-.28,.32)
  const shelf=T.MathUtils.smoothstep(dist,10.25,12.9)
  const local=h*(1-shelf*(.69-.31*bank))
  const remote=.16*h+roll*.62+basin(x,z)*(.53+.52*bank)
  h=T.MathUtils.lerp(local,remote-.005*Math.max(0,dist-52),far)
 }else if(dressed&&dist>32){
  const bearing=Math.atan2(z,x)
  h+=T.MathUtils.smoothstep(dist,32,72)*(.42*Math.cos(bearing*9)+.31*Math.sin(bearing*13)+.84*reliefAt(x*.044,z*.044))
 }
 for(const [u,v] of groundMarks){
  const d=(x-u)**2+(z-v)**2
  if(d<1.44)return T.MathUtils.lerp(-.035+.009*broken,h,T.MathUtils.smoothstep(d,.34,1.44))
 }
 return h
}
const ground=new T.PlaneGeometry(2,2,256,256).rotateX(-Math.PI/2)
const {position,uv}=ground.attributes,colors=[]
const apron=new Int16Array(Uint8Array.from(atob(layers),c=>c.charCodeAt(0)).buffer)
function expand(u){return u*19+u**3*28+u**15*97}
for(let i=0;i<position.count;i++){
 const x=expand(position.getX(i)),z=expand(position.getZ(i))
 const h=height(x,z),fine=(rand()-.5)*.017
 position.setXYZ(i,x,h+fine+(renewed?apron[2*i]*.001:0),z);uv.setXY(i,x*.48,z*.48)
 const gray=(renewed?apron[2*i+1]*.001:1)*(.70+.28*reliefAt(.46*x,.46*z)+.18*rand()+.18*reliefAt(2.1*x,2.1*z))
 const drift=T.MathUtils.smoothstep(.19*reliefAt(x*.28,z*.28)+reliefAt(.14*x+12,.14*z),-.26,.32)
 const tint=renewed?T.MathUtils.lerp(.76,gray,.4+.47*drift):gray
 colors.push(.975*tint,tint,tint*1.04)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
return {ground,position,height,groundMarks,reliefAt,terrain}
}
