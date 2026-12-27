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
 function press(x,z,a){
  const cx=1024+x*84,cy=1024-z*84,c=Math.cos(a),s=Math.sin(a)
  for(let y=Math.floor(cy)-18;y<=cy+18;y++)for(let u=Math.floor(cx)-18;u<=cx+18;u++){
   const w=(u-cx)*c-(y-cy)*s,t=(u-cx)*s+(y-cy)*c
   const edge=Math.hypot(Math.max(0,Math.abs(w)-2),Math.max(0,Math.abs(t)-8.7))-4.9+.8*(rnd()-.5)
   const k=y*n+u
   if(edge>2.4)continue
   if(edge>=0){
    h[k]+=Math.max(0,1-edge*.47)*(14+38*rnd())
   }else{
    const rib=Math.cos(2.29*t+.07*w)
    h[k]=Math.min(128,h[k])*.22+43+18*rib+10*rnd()
   }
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
