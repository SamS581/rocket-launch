// A field study from NASA AS11-40-5952 and 5953. Positions are invented.
// Keep the original exhibit seed and the rest of the visitor path intact.
export function plain(){
 let seed=5952
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pockets=[]
 for(let i=0;i<218;i++){
  const a=random()*6.283,d=2+random()**1.3*26
  const x=d*Math.cos(a),z=d*Math.sin(a)
  if(Math.hypot(x+7.72,z+2.65)<4.4||Math.hypot(x+3.3,z-6.6)<1.1||
   Math.hypot(x+6,z-5.7)<1.7||Math.hypot(x-1.27,z-.54)<1)continue
  const r=.29+random()**2*(.7+d*.045)
  pockets.push({x,z,r,aspect:.71+.64*random(),tilt:random()-.5,depth:.07+.104*random()})
 }
 function relief(x,z,noise){
  let h=0
  for(const p of pockets){
   const dx=x-p.x,dz=z-p.z
   if(Math.abs(dx)>p.r*1.85||Math.abs(dz)>p.r*1.85)continue
   const u=dx/p.r,v=dz/p.r
   const d=Math.hypot(u+p.tilt*v,v*p.aspect)*(1+.22*noise)
   if(d>1.6)continue
   const rim=.044*Math.exp(-((d-.91)**2)*16)*(1+p.tilt*u+.58*noise)
   h+=p.r*(rim-p.depth*Math.max(0,1-d*d)**2)
  }
  return h
 }
 // Spatially correlated rubble. Short fans leave quieter areas between them.
 function scatter(place){
  for(const p of pockets){
   const a=random()*6.283
   for(let j=0;j<13;j++){
    const b=a+(random()-.5)*2.8,d=p.r*(.69+random()**2*1.25)
    const x=p.x+d*Math.cos(b),z=p.z+d*Math.sin(b)
    const r=Math.min(.19,p.r*(j===0?.077+random()*.066:.008+.045*random()**3))
    if(r>.013)place(x,z,r,random()*.41,random()*6.283)
   }
  }
 }
 return {relief,scatter}
}

// Interpolate the actual rendered triangles, including fine displacement.
// Analytic terrain alone can leave small stones hovering or buried.
export function groundSampler(p,n){
 const stride=n+1
 function bracket(x,step){
  let l=0,r=n
  while(r-l>1){
   const m=(l+r)>>1
   if((step===1?p.getX(m):p.getZ(m*step))<=x)l=m
   else r=m
  }
  return l
 }
 return (x,z)=>{
  const k=bracket(x,1)+stride*bracket(z,stride)
  const u=(x-p.getX(k))/(p.getX(k+1)-p.getX(k))
  const v=(z-p.getZ(k))/(p.getZ(k+stride)-p.getZ(k))
  const b=p.getY(k+1),c=p.getY(k+stride)
  return u+v<=1?p.getY(k)*(1-u-v)+b*u+c*v:
   p.getY(k+stride+1)*(u+v-1)+b*(1-v)+c*(1-u)
 }
}
