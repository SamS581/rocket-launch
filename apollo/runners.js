import * as T from 'three'

// A folded linen laid over an empty chair arm. Sections follow the
// cushion, roll over the crown and relax into flutes below the edge.
export function runner(solid,x,z,side,width,drop){
 const arm=x+.414*side
 const section=new T.CatmullRomCurve3([
  [-.256,1.157],[-.153,1.168],[-.112,1.254],[-.101,1.37],
  [-.055,1.418],[.047,1.421],[.101,1.38],[.111,1.27],
  [.134,1.12],[.16,drop]
 ].map(([a,b])=>new T.Vector3(a,b,0)))
 const sample=(u,v)=>{
  const a=section.getPointAt(v)
  const t=u*.5*width,z0=t+.12
  const fall=T.MathUtils.smoothstep(v,.59,.98)
  const roll=Math.sin(11*u+x)+.42*Math.sin(23*u+5*v)
  const crease=Math.exp(-((u+.31-.14*v)**2)*320)
  const along=z0+.025*Math.sin(4*v+x)+.026*fall*u
  const local=(along-.032)/.475
  const curl=.057*local*local-.051*local
  const height=a.y+(curl+.007*roll+.013*crease)*Math.sin(v*Math.PI)
   +fall*(.025*Math.sin(u*3+x)+.014*roll+.042*u*u)
  const dx=a.x+(.004+.018*fall)*roll-.013*fall*crease
  return new T.Vector3(arm+side*dx,height,z+along)
 }
 const positions=[],indices=[],n=46,m=34
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  positions.push(...sample(2*i/n-1,j/m).toArray())
  const a=j*(n+1)+i,b=a+n+1
  if(i<n&&j<m)indices.push(a,b,a+1,b,b+1,a+1)
 }
 const sheet=new T.BufferGeometry()
 sheet.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 sheet.setIndex(side>0?indices.reverse():indices)
 sheet.computeVertexNormals()
 // Separate underside keeps the fold readable when looking under the arm.
 const lining=sheet.clone()
 const p=lining.attributes.position
 const normal=lining.attributes.normal
 for(let i=0;i<p.count;i++){
  const a=new T.Vector3().fromBufferAttribute(p,i)
  a.addScaledVector(new T.Vector3().fromBufferAttribute(normal,i),-.002)
  p.setXYZ(i,a.x,a.y,a.z)
 }
 lining.index.array.reverse()
 lining.computeVertexNormals()
 solid(sheet,0xe8e8df,0,0,0)
 solid(lining,0xd6d4c9,0,0,0)
 for(const v of [.942,.969,.999]){
  const path=new T.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>sample(2*i/n-1,v)))
  solid(new T.TubeGeometry(path,n,.0026,5),v===.999?0xd1cebc:0x788d92,0,0,0)
 }
}
