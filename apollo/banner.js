import * as T from 'three'

// A static sculpt based on the silhouette in NASA JSC AS11-40-5875.
export function foldedFlag(mesh,fx,fz){
 const banner=document.createElement('canvas');banner.width=950;banner.height=500
 const ctx=banner.getContext('2d')
 for(let i=0;i<13;i++){ctx.fillStyle=i%2?'#f9f5eb':'#b94345';ctx.fillRect(0,i*500/13,950,40)}
 ctx.fillStyle='#26375a';ctx.fillRect(570,0,380,270)
 ctx.fillStyle='white'
 for(let row=0;row<9;row++)for(let j=0;j<6-row%2;j++){
  const cx=601+j*63+(row%2)*31.5,cy=26+row*27
  ctx.beginPath()
  for(let k=0;k<10;k++){
   const a=k*Math.PI/5-Math.PI/2,r=k%2?5:13
   ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)
  }
  ctx.closePath();ctx.fill()
 }
 // Double hems, stitched color boundaries and thread variation. The cloth
 // stays fixed, so folds and edge shadows hold their position while walking.
 ctx.fillStyle='rgba(240,231,210,.65)'
 ctx.fillRect(938,0,12,500)
 ctx.fillStyle='rgba(52,38,34,.18)'
 ctx.fillRect(0,0,950,12);ctx.fillRect(0,489,950,11)
 function stitch(x,y,w,h){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y+h)
  ctx.setLineDash([]);ctx.strokeStyle='#20191652';ctx.lineWidth=2;ctx.stroke()
  ctx.setLineDash([3,2]);ctx.strokeStyle='#fff8e899';ctx.lineWidth=1
  ctx.translate(1,-1);ctx.stroke();ctx.translate(-1,1)
 }
 for(const y of [6,13,489,496])stitch(0,y,950,0)
 for(const x of [5,12,937,946])stitch(x,0,0,500)
 for(let i=1;i<13;i++)stitch(0,i*500/13,i<7?570:950,0)
 stitch(570,0,0,270)
 let seed=5875
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<145000;j++){
  ctx.fillStyle=j%2?'#fef4dc14':'#24191a1f'
  ctx.fillRect(noise()*950,noise()*500,1+noise()*4,1)
 }
 const flag=new T.PlaneGeometry(1,1,138,94)
 const {position:p,uv}=flag.attributes,colors=[]
 const bell=t=>Math.exp(-t*t)
 for(let i=0;i<p.count;i++){
  const u=uv.getX(i),v=uv.getY(i),t=1-v
  const attach=T.MathUtils.smoothstep(t,0,.19)
  const free=attach*(1-T.MathUtils.smoothstep(u,.92,1))
  // Fold back the lower fly, then gather the stripes around a vertical pleat.
  const tip=bell((t-.81)*8)*bell(u*7)
  const fold=u-.34+.115*t+.012*Math.sin(t*9)
  const pleat=bell(fold*14)
  const diagonal=t-.18-(1-u)*1.14
  const crease=bell(29*diagonal)
  const hem=bell((t-.021)*112)+bell((t-.98)*180)
  const sag=.018*bell((u-.19)*10)-.031*bell((u-.51)*5)
  const x=fx-.014-(1-u)*1.081+free*(.151*t**5*bell(u*6)+.056*Math.sin(5*t)*bell(u*8)-.036*tip-.039*pleat)
  const y=2.205-.18*(1-u)-t*(.876-.165*(1-u))+free*(
    -.011*Math.sin(8*u)-sag*t-.033*pleat+.019*crease+.037*tip+.011*Math.sin(11*t+u*9))
  const wrinkle=.005*Math.sin(69*u+19*t+3*Math.sin(7*t))+.004*Math.sin(72*t+6*u+5*Math.cos(11*u))
  const z=fz+.003*hem+free*(.084*pleat-.069*bell((fold-.116)*11)
   +.052*Math.sin(9*u+t*2)-.111*tip+.024*crease
   +.038*bell((u-.78)*10)*Math.sin(31*t+12*u)+.022*bell((t-.42+.21*u)*32)*bell((u-.29)*3)+wrinkle)
  p.setXYZ(i,x,y,z)
  const shade=.95-.22*bell((fold-.075)*23)*free-.16*crease*free-.09*hem
  colors.push(shade,shade,shade)
 }
 flag.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 flag.computeVertexNormals()
 const map=new T.CanvasTexture(banner)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 // A small fabric-coloured fill approximates light through thin cloth.
 const cloth=new T.MeshStandardMaterial({map,side:T.DoubleSide,vertexColors:true,
  roughness:.96,emissiveMap:map,emissive:0xffeee2,emissiveIntensity:.23})
 mesh(flag,cloth)
}
