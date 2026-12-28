import * as T from 'three'

// Static White Room only. Sample triangle surfaces into a small volume
// so nearby geometry can darken corners without screen-space halos.
export function roomLight(parts){
 const n=96,d=192,plane=n*n
 let field=new Float32Array(plane*d),tmp=new Float32Array(field.length)
 const a=new T.Vector3(),b=a.clone(),c=a.clone()
 function vertex(v,p,i){
  v.fromBufferAttribute(p,i).multiplyScalar(24)
  v.x+=48;v.y+=12;v.z+=84
 }
 for(const list of parts.values())for(const g of list){
  const p=g.attributes.position,index=g.index.array
  for(let i=0;i<index.length;i+=3){
   vertex(a,p,index[i]);vertex(b,p,index[i+1]);vertex(c,p,index[i+2])
   const steps=Math.max(1,Math.ceil(1.45*Math.max(a.distanceTo(b),a.distanceTo(c),b.distanceTo(c))))
   b.sub(a).divideScalar(steps);c.sub(a).divideScalar(steps)
   for(let u=0;u<=steps;u++)for(let v=0;v<=steps-u;v++){
    const x=Math.floor(a.x+u*b.x+v*c.x),y=Math.floor(a.y+u*b.y+v*c.y),z=Math.floor(a.z+u*b.z+v*c.z)
    if(x>=0&&x<n&&y>=0&&y<n&&z>=0&&z<d)field[x+n*y+plane*z]=1
   }
  }
 }
 // The margins around the room keep the filter footprint away from
 // neighbouring rows. Two widths separate contact from broader falloff.
 function blur(radius){
  for(const stride of [1,n,plane]){
   const span=stride*radius
   for(let i=span;i<field.length-span;i++){
    let sum=field[i]
    for(let j=stride;j<=span;j+=stride)sum+=field[i-j]+field[i+j]
    tmp[i]=sum/(2*radius+1)
   }
   const swap=tmp;tmp=field;field=swap
  }
 }
 blur(1);blur(1)
 const bytes=new Uint8Array(field.length*2)
 for(let i=0;i<field.length;i++)bytes[i*2]=Math.round(255*field[i])
 blur(3);blur(3)
 for(let i=0;i<field.length;i++)bytes[i*2+1]=Math.round(255*field[i])
 const map=new T.Data3DTexture(bytes,n,n,d)
 map.format=T.RGFormat
 map.magFilter=map.minFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}
