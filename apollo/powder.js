// Local dust relief. Model the raised edges and shadow seen in NASA AS11-40-5878.
// Artistic heights, in fractions of a map texel. No surveyed tracks.
export function powder(){
 const n=2048,h=new Uint8ClampedArray(n*n).fill(128)
 let seed=5878
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 // Soft bowls, irregular rims and small clods at scales below the ground mesh.
 for(let i=0;i<14300;i++){
  const cx=40+rnd()*1968,cy=40+rnd()*1968,r=1.4+Math.pow(rnd(),4)*13
  const squash=.76+.46*rnd(),depth=(rnd()<.27?-1:1)*(.11+.24*rnd())*r*24
  for(let y=Math.floor(cy-1.65*r);y<=cy+1.65*r;y++)
   for(let x=Math.floor(cx-1.4*r);x<=cx+1.4*r;x++){
    const d=((x-cx)**2+((y-cy)*squash)**2)/(r*r)
    if(d>1.75)continue
    const v=Math.max(0,1-d)
    h[y*n+x]+=depth*(.22*Math.max(0,1-2*Math.abs(d-.91))-v*v)*(.8+.4*rnd())
   }
 }
 // One signed footprint for contact tone, surface slopes and shadows.
 // Invert the ground projection once. Canvas Y runs opposite world Z.
 function press(x,z,a,tone){
  const cx=n/2+x*84,cy=n/2-z*84,c=Math.cos(a),s=Math.sin(a)
  const pressure=.68+.32*rnd(),lean=.36*(rnd()-.5),twist=rnd()-.5
  const drag=rnd()**3,phase=6.28*rnd()
  for(let y=Math.floor(cy)-20;y<=cy+20;y++)for(let u=Math.floor(cx)-20;u<=cx+20;u++){
   if(y<0||y>=n||u<0||u>=n)continue
   const dx=u+.5-cx,dy=y+.5-cy
   const w=dx*c+dy*s,t=dx*s-dy*c
   const toe=Math.min(1,Math.max(0,(t+7)/13))
   const across=w-.42*Math.sin(t*.26+phase)
   const end=Math.max(0,Math.abs(t)-8.35)
   const edge=Math.hypot(Math.max(0,Math.abs(across)-1.4),end)-4.86-.92*toe
   if(edge>4)continue
   const k=y*n+u
   const q=edge+.84*(rnd()-.5)+.28*Math.sin(1.52*t+phase)
   const force=Math.min(1,pressure+lean*w*.13+twist*t*.045)
   const scuff=drag*toe*toe
   const rim=Math.max(0,1-Math.abs(q-.65)/2.25)
   const pushed=rim*force*(.28+.95*rnd())*(1+scuff)
   const inside=Math.max(0,Math.min(1,.48-q))
   const rib=Math.cos(2.12*(t+.052*w+.17*Math.sin(.56*w+phase)))
   const relief=rib*(1-scuff)*Math.min(1,Math.max(0,-q-.28))
   const depth=force*(46-23*relief+12*rnd())
   h[k]+=pushed*47-inside*(depth+.62*(h[k]-128))
   const compact=103+65*relief+16*rnd()
   tone[k]+=inside*force*(compact-tone[k])+pushed*38
  }
 }
 function pack(dst,j,x,y){
  if(x<17||x>=n-17||y<3||y>=n-3){dst[j+1]=dst[j+2]=128;dst[j+3]=255;return}
  const k=y*n+x
  // Light comes from -X and slightly +Z. Project rim occlusion once per
  // upload and reuse it while the visitor walks, including at lower mip levels.
  dst[j+1]=128+(h[k+1]-h[k-1])*.49
  dst[j+2]=128+(h[k-n]-h[k+n])*.49
  let block=0
  for(let i=1;i<=16;i++)block=Math.max(block,h[k-i-Math.round(i*.116)*n]-h[k]-i*7)
  dst[j+3]=255-Math.min(208,block*4.6)
 }
 return {press,pack}
}
