import * as T from 'three'

// Original costume study. All surfaces go into the existing body batch.
export function tailor(s,solid,seam,oval){
 const a=.383*s,ink=0x151721,welt=0xbdb8ad
 // An articulated, tapered finger follows its own resting curve.
 function digit(points,r){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  const mesh=new T.TubeGeometry(path,14,r,9)
  const p=mesh.attributes.position
  for(let i=0;i<=14;i++){
   const t=i/14,mid=path.getPointAt(t)
   const w=(1.1-.29*t+.066*Math.cos(t*14))*(1-.88*t**18)
   for(let j=0;j<=9;j++){
    const k=i*10+j
    const q=new T.Vector3().fromBufferAttribute(p,k).sub(mid).multiplyScalar(w).add(mid)
    p.setXYZ(k,q.x,q.y,q.z)
   }
  }
  mesh.computeVertexNormals()
  solid(mesh,ink,0,0,0)
 }
 oval(ink,a,1.466,.447,.065,.041,.093,.18)
 for(let j=0;j<4;j++){
  const u=a+s*(j-1.5)*.029
  const l=[.099,.111,.103,.077][j],fan=(j-1.4)*.009*s
  const h=1.461-.006*Math.abs(j-1)+.006*s
  const z=.489-.009*Math.abs(j-1)
  digit([[u,h,z],[u+fan*.46,h-.012,z+.37*l],
   [u+fan,h-.046,z+.69*l],[u+fan,h-.079+.004*j,z+.67*l+s*.009]],.015-j*.0008)
  seam([[a+(u-a)*.69,1.505,.422],[u,1.501,.459],[u,h+.017,z+.006]],.0016,0x535463)
 }
 digit([[a,1.46,.42],[a-s*.046,1.448,.449],[a-s*.071,1.419,.473],[a-s*.076,1.396,.506]],.019)
 // Gathered cuff, offset centre seam and a small turned hem.
 for(const [z,r,c] of [[.349,.082,welt],[.36,.081,s<0?0x763729:0x243652],[.374,.08,0xe6e2d6],[.391,.076,ink],[.403,.068,0x34303a]]){
  const ring=new T.CylinderGeometry(r,r*.99,.016,26).rotateX(Math.PI/2)
  solid(ring,c,a,1.486,z)
 }
 for(const d of [0])
  seam([[a+s*.04,1.549+d,.35],[a+s*.06,1.567+d,.243],[a+s*.068,1.569+d,.143],[a+s*.063,1.569+d,.079]],.0025,welt)
 // Draped lap pockets. The flap sits proud of the rumpled pouch.
 for(const flap of [false,true]){
  const mesh=new T.PlaneGeometry(1,1,18,14)
  const p=mesh.attributes.position
  function point(u,v){
   const t=flap?.28+.36*v:v
   const x=.164+.217*u+.019*t
   const z=.374+.245*t+.025*s*u
   const y=1.413-.054*t-.204*u*u-.013*Math.sin(11*u+3*t+s)*(.6+t)
    +.008*Math.cos(7*t+4*u)+(flap?.012:0)
   return [s*x,y,z]
  }
  for(let i=0;i<p.count;i++)p.setXYZ(i,...point(s*p.getX(i),-p.getY(i)))
  mesh.computeVertexNormals()
  solid(mesh,flap?0xeeeadd:0xdad6c9,0,0,0)
  // Roll each perimeter down into the cloth underneath. The corners
  // follow the same distortion as the top rather than a straight box.
  const rim=[],ids=[]
  for(let i=0;i<4;i++)for(let j=0;j<16;j++){
   const t=j/16-.5
   const [u,v]=[[t,-.5],[.5,t],[-t,.5],[-.5,-t]][i]
   const [x,y,z]=point(u,v)
   const n=rim.length/3,m=(n+2)%128
   rim.push(x,y,z,x-s*u*.043,y-(flap?.033:.102),z-v*.04)
   ids.push(n,n+1,m,m,n+1,m+1)
  }
  const skirt=new T.BufferGeometry()
  skirt.setAttribute('position',new T.Float32BufferAttribute(rim,3))
  skirt.setIndex(s<0?ids:ids.reverse())
  solid(skirt,flap?0xcac4b7:0xe0dace,0,0,0)
  for(const v of [-.5,.5])seam(Array.from({length:15},(_,i)=>point(i/14-.5,v)),.0035,welt)
  for(const u of [-.5,.5])seam(Array.from({length:12},(_,i)=>point(u,i/11-.5)),.004,0xe4dece)
 }
}
