import * as T from 'three'

// The gathered door curtain is visible in NASA S69-39956. The cabin
// fabrics, upholstery and fittings are original interpretive scenery.
export function coach({room,solid,rod,box,ride}){
 const satin=0xb8ae96,steel=0x89949c,leather=0x76513c,welt=0xa67b54
 function curtain(x,y,z,w,h,angle,folds,phase){
  const g=new T.PlaneGeometry(1,1,folds*10,20)
  const p=g.attributes.position,colors=[]
  for(let i=0;i<p.count;i++){
   const u=g.attributes.uv.getX(i),v=g.attributes.uv.getY(i)
   const a=u*folds*6.283+.43*Math.sin(13*u+phase)+.36*Math.cos(6*v+phase+u*7)
   const crease=Math.cos(a)+.19*Math.sin(a*2+v)
   const tuck=.968+.032*Math.cos(6.28*v)
   const hem=v<.051||v>.949
   p.setXYZ(i,(u-.5)*w*tuck+.012*Math.sin(4*v+phase)*Math.sin(v*Math.PI),
    (v-.5)*h+.008*Math.sin(17*u+phase)*(1-v),.022*crease+.008*Math.cos(8*u+v*4)+(hem?.004:0))
   const shade=(.74+.22*crease)*(hem?.78:1)
   colors.push(shade,shade,shade)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  solid(g,satin,x,y,z,0,angle)
 }
 function bolster(s,z,back){
  const w=back?.155:.58,h=back?.56:.152,d=1.37
  const g=new T.BoxGeometry(w,h,d,back?5:12,back?12:5,88)
  const p=g.attributes.position,limit=new T.Vector3(w/2-.051,h/2-.051,d/2-.051)
  const min=limit.clone().negate(),v=new T.Vector3(),q=v.clone(),colors=[]
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);q.copy(v).clamp(min,limit)
   v.sub(q).setLength(.051).add(q)
   const t=back?v.y/h:v.x/w,face=back?-s*v.x/w:v.y/h
   const u=v.z/.18,groove=Math.exp(-10*Math.sin(Math.PI*u)**2)
   const tuck=Math.exp(-48*t*t-14*Math.sin(Math.PI*u)**2)
   const depth=(.022-.021*groove-.009*tuck+.002*Math.cos(u*16+7*t))*
    T.MathUtils.smoothstep(face,.18,.5)*(1-4*t*t)
   if(back)v.x-=s*(depth-.071*v.y)
   else v.y+=depth
   p.setXYZ(i,v.x,v.y,v.z)
   const shade=(.96-.21*groove-.32*tuck)*(back?.71+.28*(t+.5):.93-.34*s*t)
   colors.push(shade,shade,shade)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  solid(g,leather,s*(back?1.058:.84),back?1.436:1.114,z)
 }
 for(const s of [-1,1]){
  curtain(s*.56,1.99,-4.412,1.10,.74,0,12,s)
  if(!ride){
   curtain(s*1.61,2.025,.82,.345,.88,-s*.22,6,s)
   box(steel,s*1.81,2.482,.811,.89,.026,.033,.01,-s*.22)
   box(steel,s*1.81,1.564,.81,.89,.017,.022,.006,-s*.22)
  }else curtain(s*.625,1.96,.184,1.11,.78,Math.PI,12,s)
  for(let j=0;j<3;j++){
   const z=-.49-1.43*j
   for(const k of [-1,1])curtain(s*.971,2.04,z+k*.53,.228,.646,-s*Math.PI/2,4,k+j)
   bolster(s,z,true);bolster(s,z,false)
   rod(welt,s*.557,1.158,z,.008,1.284,Math.PI/2)
   rod(welt,s*1.018,1.702,z,.008,1.28,Math.PI/2)
  }
 }
 // Frosted diffusers under brushed metal surrounds.
 for(const z of [-.41,-1.91,-3.41]){
  box(steel,0,2.527,z,.28,.058,1.11,.022)
  const lens=new T.Mesh(new T.BoxGeometry(.217,.024,1.025),new T.MeshBasicMaterial({color:0xfff5d7}))
  lens.position.set(0,2.489,z);room.add(lens)
  for(const t of [-1,1])box(steel,0,2.48,z+t*.484,.238,.024,.024,.005)
 }
 const bounce=new T.PointLight(0xffeacf,2.9,3.6)
 bounce.position.set(0,2.22,-3.53);room.add(bounce)
}
