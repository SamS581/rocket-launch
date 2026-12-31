import * as T from 'three'

// A static textile screen in the unused space behind the visitor.
// Two panels hang from fixed points. The folds relax toward the floor.
export function drape({box,solid,rod}){
 const rail=0x939793
 box(rail,0,3.017,14.449,1.98,.067,.194,.011)
 box(0x454843,0,2.985,14.442,1.94,.012,.036)
 for(const side of [-1,1]){
  function point(u,t){
   const wave=2*Math.PI*(5*u+.082*t*Math.sin(11*u+side)+.034*t*Math.sin(8*t+7*u))
   const fullness=.051+.018*Math.sin(8*u+side)*t+.006*Math.cos(11*t+5*u)
   const z=14.443+fullness*(Math.cos(wave)+.23*Math.sin(2*wave+u))
     +.012*Math.sin(18*u+side+3*t)*t+.004*Math.cos(57*t+wave)*t-side*.024
   const x=side*(.941-1.004*u+.018*t*Math.cos(6*u+side)*u+.012*t*Math.sin(4*t+side))
   const y=2.889-2.175*t-.019*(1-Math.cos(wave))*Math.exp(-6*t)
     +t*t*(.017*Math.sin(13*u+side)+.012*Math.cos(wave))
   return new T.Vector3(x,y,z)
  }
  for(let k=0;k<=10;k++){
   const p=point(k/10,0)
   rod(rail,p.x,2.93,p.z,.009,.114)
   box(0xcdc8b7,p.x,2.884,p.z,.032,.039,.012,.004)
  }
  for(const [a,b,color,rows] of [[0,.041,0xd1d1bf,3],[.041,.048,0x647a77,1],
   [.048,.92,0xa3b6af,43],[.92,.93,0x657975,1],[.93,.97,0xc4caba,3],[.97,1,0x889d98,3]]){
   const g=new T.PlaneGeometry(1,1,84,rows)
   const p=g.attributes.position
   for(let j=0;j<=rows;j++)for(let i=0;i<=84;i++){
    const v=point(side===-1?1-i/84:i/84,a+(b-a)*j/rows)
    p.setXYZ(j*85+i,v.x,v.y,v.z)
   }
   g.computeVertexNormals()
   solid(g,color,0,0,0)
  }
 }
}
