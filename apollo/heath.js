import * as T from 'three'

// One static draw for scattered thickets. The canvas mask keeps their
// roots out of open water, pavement and the unplanted central clearing.
export function heath(bank,data,rnd,ctx,roads,tex){
 const xyz=[],uv=[],colors=[],indices=[]
 const sample=(x,z)=>4*(Math.round(1024+x*4)+2048*Math.round(1024+z*4))
 const umber=new T.Color()
 const leaf=new T.Color()
 function crown(x,z,w,h){
  const start=xyz.length/3,phase=rnd()*6.28
  const stretch=.68+rnd()*.64
  const i=sample(x,z)
  if(!data[i+3]||data[i+1]<data[i]||data[i+2]>=data[i+1])return
  umber.setHex(rnd()<.31?0x665e39:0x405039)
  const value=.62+rnd()*.48
  // Vary the patch of the existing foliage plate sampled by each thicket.
  const tx=.50+.012*Math.sin(x+z),ty=.69+.037*Math.sin(z-x)
  // Consume the old base ring samples so removing its geometry does
  // not change the deterministic placement of later thickets.
  for(let j=0;j<3;j++)for(let k=0;k<7;k++){
   const a=phase+k*.897598+.18*rnd()
   const u=Math.cos(a),v=Math.sin(a)
   const r=w*[1,.87,.43][j]*(.78+.4*rnd())
   const y=j===0?-.13:j===1?-.07+.11*rnd():h*(.69+.36*rnd())
   if(j===0)continue
   xyz.push(x+r*u,y,z+r*v*stretch)
   uv.push(tx+(r*u+y*.33)*.009,ty+(r*v-y*.44)*.009)
   const sun=Math.max(0,u-.26*v)
   leaf.copy(umber).multiplyScalar(value*(.06+.27*j+sun*.78)*(.63+.63*rnd()))
   colors.push(leaf.r,leaf.g,leaf.b+.009)
   const n=start+7*(j-1)+k,b=start+7*(j-1)+(k+1)%7
   if(j===2)indices.push(n,b,b-7,n,b-7,n-7)
   if(j===2)indices.push(n,start+14,b)
  }
  xyz.push(x,h,z)
  uv.push(tx+h*.33*.009,ty-h*.44*.009)
  colors.push(umber.r*value,umber.g*value,umber.b*value)
  // Feather shadows into the underlying ground texture in world space.
  for(let d=0;d<h*3.9;d+=.46){
   ctx.fillStyle='rgba(12,22,24,.11)'
   ctx.beginPath();ctx.ellipse(x-d,z+d*.26,w,w*stretch,0,0,Math.PI*2);ctx.fill()
  }
 }
 ctx.save()
 ctx.globalCompositeOperation='source-atop'
 ctx.lineWidth=14
 for(let j=0;j<535;j++){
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
 ctx.restore()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const mat=new T.MeshBasicMaterial({vertexColors:true,map:tex})
 mat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   float fleck=texture2D(map,vMapUv).g;
   diffuseColor.rgb*=clamp(.32+6.2*fleck,.4,1.62);
  `)
 }
 bank.add(new T.Mesh(g,mat))
}
