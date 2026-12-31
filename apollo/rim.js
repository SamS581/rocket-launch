import * as T from 'three'
import {rimData} from './rim_data.js'
import {fragment} from './relief.js'

const shapes=[]
function decode(index){
 const [count,encoded]=rimData[index]
 const data=new DataView(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer)
 const xyz=[],uv=[],ids=[],tone=[]
 for(let i=0;i<count;i++){
  const read=k=>data.getInt16(i*7+k,true)/16000
  const x=read(0),y=read(2),z=read(4)
  xyz.push(x,y,z)
  uv.push(x+.44*y,z+.63*y)
  tone.push(data.getUint8(i*7+6)/240)
 }
 for(let j=count*7;j<data.byteLength;j+=2)ids.push(data.getUint16(j,true))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ids)
 g.computeVertexNormals()
 g.userData.tone=tone
 return g
}

export function outcrop(r,x,z){
 // Keep rounded, layered silhouettes where a small chip fills many pixels.
 const close=r>.015 && Math.abs(x)<3.7 && z>-.6 && z<7
 if((r<.053&&!close)||x*x+z*z>29*29||r<.135&&x*x+z*z>14*14)return fragment(r,x,z)
 const h=Math.abs(Math.floor(1394*x+391*z))
 const index=r>.175&&x*x+z*z<110?19+h%7:r>.11&&x*x+z*z<190?9+h%10:h%9
 const model=shapes[index]??=decode(index)
 const g=model.clone()
 if(close)g.userData.contactHeight=Math.min(.065,r*.6)
 const uv=g.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*r*2+x,uv.getY(j)*r*2+z)
 return g.scale(r,r,r)
}

// Irregular broken groups near the visitor's crater overlook. No surveyed positions.
export function rimScatter(place){
 let seed=5953
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(const [x,z,r] of [[-6.44,9.46,.29],[-7.12,9.92,.165],[-5.78,7.93,.146],
   [-8.44,7.13,.235],[-9.73,9.15,.18],[-3.99,10.24,.19],[2.83,1.86,.162],
   [-3.93,4.65,.137],[2.37,7.56,.148],[-5.2,2.85,.187]]){
  const a=6.28*rand()
  place(x,z,r,.32*rand(),a)
  for(let i=0;i<19;i++){
   const b=a+2.6*(rand()-.5),d=r*(1.37+rand()**2*4.5)
   place(x+Math.cos(b)*d,z+Math.sin(b)*d,r*(.058+.31*rand()**4),.54*rand(),6.28*rand())
  }
 }

 // Fractured patches, with short narrow tails of smaller fragments.
 // Independent seed keeps the established walking route unchanged.
 seed=5952
 for(let i=0;i<156;i++){
  const angle=rand()*Math.PI*2,range=3.5+rand()**1.3*29
  const x=Math.cos(angle)*range,z=Math.sin(angle)*range
  if(Math.hypot(x+7.72,z+2.65)<4.5||Math.hypot(x+3.3,z-6.6)<1.25||
     Math.hypot(x+6,z-5.7)<1.8||Math.hypot(x-1.27,z-.54)<1.2)continue
  const yaw=rand()*6.28,r=.038+.112*rand()**2+range*.002
  const count=range<14?10:5
  for(let j=0;j<count;j++){
   const t=j/count,u=t*(.37+7*r),v=(rand()-.5)*(.16+t*.67)
   const size=r*(1-.63*t)*(j===0?1:.17+.66*rand()**2)
   if(size<.018||range>14&&size<.042)continue
   place(x+u*Math.cos(yaw)-v*Math.sin(yaw),z+u*Math.sin(yaw)+v*Math.cos(yaw),
    size,.36*rand(),yaw+rand()*.85)
  }
 }
}
