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
 if(r<.053||x*x+z*z>29*29||r<.135&&x*x+z*z>14*14)return fragment(r,x,z)
 const h=Math.abs(Math.floor(1394*x+391*z))
 const index=r>.175&&x*x+z*z<110?19+h%7:r>.11&&x*x+z*z<190?9+h%10:h%9
 const model=shapes[index]??=decode(index)
 const g=model.clone()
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
}
