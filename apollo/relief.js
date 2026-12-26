import * as T from 'three'

// Seed deformation from position, so duplicated vertices always meet.
export function fragment(radius,x,z){
 const shape=new T.IcosahedronGeometry(1,radius>.047&&x*x+z*z<144?1:0)
 const p=shape.attributes.position
 const phase=x*5.15+z*18.21
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
  const n=1+.21*Math.sin(phase+3*a+5*c)*Math.cos(5*b-phase)+.16*Math.sin(7*b+2*a+phase)
  p.setXYZ(i,(a*n+b*.27)*radius*(1.27+.38*Math.cos(phase)),
   Math.min(.68+b*.19+a*.07,b*n)*radius*(.64+.22*Math.sin(phase)),c*n*radius)
 }
 shape.computeVertexNormals()
 return shape
}

// A small generated height field for cloth puckering and mineral grain.
export function texture(seed,cloth){
 const n=256,bytes=new Uint8Array(n*n)
 for(let i=0;i<bytes.length;i++){
  const u=(i%n)*Math.PI*2/n,v=(i>>8)*Math.PI*2/n
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const grain=seed/4294967296-.5
  const crease=Math.sin(8*u+3*Math.sin(3*v)+Math.cos(5*u-v))
  const weave=cloth?Math.sin(81*u)*Math.sin(94*v):Math.sin(17*u-3*Math.cos(12*v))
  bytes[i]=128+grain*(cloth?37:142)+49*crease+18*weave
 }
 const tex=new T.DataTexture(bytes,n,n,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}
