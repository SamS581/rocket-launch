import * as T from 'three'
import {count,packed} from './attendant_data.js'

// Keep the baked color and shared normals on a single indexed mesh.
export function figure(count,packed){
 const data=new DataView(Uint8Array.from(atob(packed),c=>c.charCodeAt(0)).buffer)
 const xyz=new Float32Array(3*count),rgb=new Float32Array(3*count)
 const faces=new Uint16Array((data.byteLength-9*count)/2)
 const linear=Array.from({length:256},(_,n)=>new T.Color().setScalar(n/255).convertSRGBToLinear().r)
 for(let i=0;i<count;i++){
  for(let j=0;j<3;j++){
   xyz[i*3+j]=data.getInt16(9*i+2*j,true)/16000
   rgb[i*3+j]=linear[data.getUint8(i*9+6+j)]
  }
 }
 for(let i=0;i<faces.length;i++)faces[i]=data.getUint16(9*count+2*i,true)
 const g=new T.BufferGeometry()
 g.setIndex(new T.BufferAttribute(faces,1))
 g.setAttribute('position',new T.BufferAttribute(xyz,3))
 g.setAttribute('color',new T.BufferAttribute(rgb,3))
 const uv=new Float32Array(count*2)
 for(let i=0;i<count;i++){
  uv[2*i]=2.4*xyz[3*i]+1.37*xyz[3*i+2]
  uv[2*i+1]=2.4*xyz[3*i+1]+.53*xyz[3*i+2]
 }
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.computeVertexNormals()
 return g
}

export function attendant(solid){
 solid(figure(count,packed),0xfffffd,-2.05,.036,1.87,0,-.14)
}
