import * as T from 'three'

// One static draw for scattered thickets. The canvas mask keeps their
// roots out of open water, pavement and the unplanted central clearing.
export function heath(bank,data,rnd,ctx,roads){
 const xyz=[],uv=[],colors=[],indices=[]
 const sample=(x,z)=>4*(Math.round(1024+x*4)+2048*Math.round(1024+z*4))
 // Sixteen original silhouettes. Paint overlapping sprays from shaded
 // lower branches up to small, broken sunlit edges.
 const atlas=document.createElement('canvas')
 atlas.width=atlas.height=512
 const brush=atlas.getContext('2d')
 for(let tile=0;tile<16;tile++){
  const ox=128*(tile%4)+64,oy=128*(tile>>2)+64
  const sprays=[]
  for(let j=0;j<47;j++){
   const a=rnd()*Math.PI*2,r=42*Math.sqrt(rnd())
   sprays.push([r*Math.cos(a),r*Math.sin(a),8+9*rnd()])
  }
  sprays.sort((a,b)=>b[1]-a[1])
  for(const [x,y,w] of sprays){
   const base=89-y*.85+rnd()*40
   for(let i=0;i<66;i++){
    const a=rnd()*6.283,r=w*Math.sqrt(rnd())
    const dx=r*Math.cos(a),dy=r*Math.sin(a)
    const l=base-3*dy+40*rnd()
    brush.fillStyle='rgb('+l+','+l+','+l+')'
    brush.beginPath()
    brush.ellipse(ox+x+dx,oy+y+dy,2+rnd()*3,1+rnd()*3,a,0,Math.PI*2)
    brush.fill()
   }
  }
 }
 const tex=new T.CanvasTexture(atlas)
 const leaf=new T.Color()
 // Independent stream keeps the original thicket locations and distant cards.
 let seed=39961
 const pick=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function mound(x,z,w,h,phase,tile,gain){
  const base=xyz.length/3
  const vertex=(a,b,y,light)=>{
   xyz.push(x+w*a,h*y,z+w*b)
   uv.push((tile%4+.5+.43*a)/4,((tile>>2)+.5-.43*b)/4)
   colors.push(leaf.r*gain*light,leaf.g*gain*light,leaf.b*gain*light+.008)
  }
  vertex(pick()*.36-.18,pick()*.36-.18,1,1.13+.35*pick())
  for(let k=0;k<8;k++){
   const theta=phase+(k+.34*pick())*Math.PI/4
   const r=.72+.37*pick()
   const a=r*Math.cos(theta),b=r*Math.sin(theta)
   vertex(a,b,-.14+.47*pick(),Math.max(.07,.24+.53*a-.17*b+.13*pick()))
   indices.push(base,base+1+(k+1)%8,base+1+k)
  }
 }
 function crown(x,z,w,h){
  const i=sample(x,z)
  if(!data[i+3]||data[i+1]<data[i]||data[i+2]>=data[i+1])return
  const phase=rnd()*Math.PI,stretch=.76+.49*rnd()
  w*=1.36
  h=Math.min(h*1.25,w*1.32)
  leaf.setHex(rnd()<.26?0x969044:0x64813e).multiplyScalar(.65+.68*rnd())
  if(x*x+z*z<86*86){
   const tiles=[rnd(),rnd(),rnd()].map(t=>Math.floor(16*t))
   const lean=phase*2
   const size=.82+.42*pick()
   leaf.multiplyScalar(.84)
   mound(x,z,w*size,h*(.76+.42*pick()),lean,tiles[0],1)
   for(let k=1;k<=2;k++){
    const a=lean+k*2.2+pick(),r=w*(.49+.43*pick())
    mound(x+r*Math.cos(a),z+r*Math.sin(a),w*(.37+.4*pick()),h*(.29+.49*pick()),a,tiles[k],.62+.53*pick())
   }
  }else{
  // Three differently inclined sheets overlap at each root, including
  // a shallow crown visible from the elevated walk.
  for(let j=0;j<3;j++){
   const a=phase+j*1.047,u=Math.cos(a),v=Math.sin(a)
   const tile=Math.floor(16*rnd()),start=xyz.length/3
   for(const t of [-1,1])for(const s of [-1,0,1]){
    const side=(j===2?.81:.24)*t*w
    const dx=u*s*w-v*side,dz=(v*s*w+u*side)*stretch
    const y=h*((j===2?.68+.19*t:.39+.69*t)-.21*s*s)
    xyz.push(x+dx,y,z+dz)
    uv.push((tile%4+.5+.48*s)/4,((tile>>2)+.5+.48*t)/4)
    const gain=Math.max(.09,.31+.85*y/h+.66*(dx-.26*dz)/w)
    colors.push(leaf.r*gain,leaf.g*gain,leaf.b*gain+.009)
   }
   for(const n of [start,start+1])indices.push(n,n+1,n+3,n+3,n+1,n+4)
  }
  }
  // Feather shadows into the underlying ground texture in world space.
  for(let d=0;d<h*3.5;d+=.46){
   ctx.fillStyle='rgba(12,22,24,.078)'
   ctx.beginPath();ctx.ellipse(x-d,z+d*.26,w,w*stretch,0,0,Math.PI*2);ctx.fill()
  }
 }
 ctx.save()
 ctx.globalCompositeOperation='source-atop'
 ctx.lineWidth=14
 for(let j=0;j<860;j++){
  const x=(rnd()-.5)*303,z=(rnd()-.5)*253
  if(Math.hypot(x,z)>148)continue
  const size=.62+rnd()*1.12
  for(let k=0;k<11;k++){
   const a=x+size*(rnd()-.5)*12,b=z+size*(rnd()-.5)*7
   if(Math.abs(a)<38&&Math.abs(b)<35)continue
   if(roads.some(path=>ctx.isPointInStroke(path,a*4+1024,b*4+1024)))continue
   crown(a,b,size*(.48+rnd()*.66),size*(.53+.99*rnd()))
  }
 }
 // Low colonies along the near grass verge, clear of the paved forecourt.
 ctx.lineWidth=9.6
 for(const side of [-1,1])for(let j=0;j<94;j++){
  const x=side*(35.5+pick()*15),z=pick()*62-31
  if(Math.sin(z*.49+x*.38)<-.25)continue
  for(let k=0;k<7;k++){
   const a=x+pick()*3-1.5,b=z+pick()*4-2
   if(Math.abs(a)<35||roads.some(path=>ctx.isPointInStroke(path,a*4+1024,b*4+1024)))continue
   crown(a,b,.39+.55*pick(),.32+.61*pick())
  }
 }
 ctx.restore()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const mat=new T.MeshBasicMaterial({vertexColors:true,map:tex,side:T.DoubleSide,alphaTest:.39})
 bank.add(new T.Mesh(g,mat))
}
