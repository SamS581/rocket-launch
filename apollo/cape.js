import {heath} from './heath.js'
import * as T from 'three'

// Compressed scenic painting after NASA S69-39961 and S69-39959.
// Canvas coordinates are in stage units, increasing towards the back of the lift.
export function cape(bank,rnd,slab){
 const map=document.createElement('canvas')
 map.width=map.height=2048
 const c=map.getContext('2d')
 c.translate(1024,1024);c.scale(4,4)
 function stroke(path,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.stroke(path)
 }
 // Shell shoulders, paved lanes and a pale concrete forecourt.
 const roads=[new Path2D('M-32 256 Q-20 90 -27 57 C-62 -25 -25 -61 8 -55 S47 -31 47 2 Q46 59 41 94 L43 256'),new Path2D('M-43 12 L12 12 Q24 12 24 -5 L24 -255')]
 for(const path of roads){
  // Feather sun-bleached grass into the scrub around the scenic pavement.
  for(let width=17;width>8;width--)stroke(path,'#88845824',width)
  stroke(path,'#53563399',9.8)
  stroke(path,'#93895d',8.3)
  stroke(path,'#c6b48e',5.9)
 }
 for(const path of roads){
  stroke(path,'#777268',4.95)
  stroke(path,'#5d5b55',4.5)
  stroke(path,'#68655e',3.72)
  stroke(path,'#5f5c56',2.1)
  stroke(path,'#c4b892',.14)
 }
 c.fillStyle='#655f58';c.fillRect(-42.4,9.65,5.6,4.7)
 c.fillStyle='#beb6a6';c.fillRect(-23,-27,45,51)
 c.fillStyle='#756e61'
 for(let i=-24;i<24;i+=3){
  c.fillRect(-23,i,45,.08)
  if(i>-23)c.fillRect(i,-27,.08,51)
 }
 for(let i=0;i<17000;i++){
  c.fillStyle=i%2?'#342f2116':'#ffffdf1a'
  c.fillRect(-23+45*rnd(),-27+51*rnd(),rnd()*1.2,.35)
 }
 c.lineWidth=15
 // Ground shadows and shallow relief set the apparent height during ascent.
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(27+rnd()*7),z=21-i*13+rnd()*4,h=2.4+rnd()
   if(roads.some(path=>c.isPointInStroke(path,x*4+1024,z*4+1024)))continue
   c.fillStyle='#958f7c';c.fillRect(x-4,z-3,8,6)
   c.fillStyle='#242221ac';c.fillRect(x-10,z-2,12,6)
   slab(bank,0x898681,x,h/2,z,6,h,4)
   slab(bank,0xd4d1bf,x,h,z,6.3,.19,4.3)
   for(let k=-4;k<=4;k++)slab(bank,0xa6a598,x+k*.66,h+.103,z,.039,.036,4.23)
   for(const t of [-1,1]){
    slab(bank,0x484542,x+3.01*t,h*.48,z, .04,h*.82,1.91)
    slab(bank,0xbeb9a6,x+3.36*t,h*.91,z,.84,.093,2.39)
   }
   slab(bank,0x646460,x+1,h+.32,z,1.6,.55,1)
   slab(bank,0xccc8bb,x+1,h+.61,z,1.7,.1,1.1)
   for(let j=-2;j<=2;j++)slab(bank,0x383833,x+j,h*.68,z+2.02,.73,.72,.06)
  }
  for(let i=0;i<10;i++){
   const x=s*20,z=21-i*5
   slab(bank,0x555756,x,2,z,.1,4,.1)
   slab(bank,0xe9e4ce,x,4,z,.58,.23,.35)
   c.fillStyle='#312c2580';c.fillRect(x-8,z,.95,.48);c.fillRect(x-7,z,7,.15)
  }
 }
 const tex=new T.CanvasTexture(map)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const surface=new T.PlaneGeometry(512,512,144,112)
 const ground=new T.Mesh(surface,new T.MeshBasicMaterial({map:tex,alphaTest:.48}))
 // Composite behind the scenic roads. The blue separation in the bake
 // marks open water, which has its own sky and sun reflection.
 const wetland=new Image()
 wetland.onload=()=>{
  c.save()
  c.resetTransform()
  c.globalCompositeOperation='destination-over'
  c.drawImage(wetland,0,0,2048,2048)
  c.restore()
  const frame=c.getImageData(0,0,2048,2048),data=frame.data
  // A separate seed keeps the original building and tree placements stable.
  let seed=39959
  for(let i=0;i<data.length;i+=4){
   if(data[i]>data[i+2]+3 && data[i]>=data[i+1]){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const d=((seed>>>24)-128)*(data[i]-data[i+2]>24?.13:.05)
    for(let k=i;k<i+3;k++)data[k]+=d
   }
   if(data[i+2]>data[i+1]+45)data[i+3]=0
   else if(data[i+1]>data[i]+3){
    data[i]+=7;data[i+2]=Math.max(0,data[i+2]-9)
   }
   else if(data[i+2]>data[i+1]){
    data[i]=116;data[i+1]=110;data[i+2]=86
   }
  }
  // Keep every triangle touching a painted lane level, including the verge.
  c.lineWidth=20
  const p=surface.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=-p.getY(i)
   if(Math.abs(x)<40&&Math.abs(z)<37)continue
   if(roads.some(path=>c.isPointInStroke(path,x*4+1024,z*4+1024)))continue
   const index=4*(Math.min(2047,Math.round(x*4+1024))+2048*Math.min(2047,Math.round(z*4+1024)))
   if(data[index+3]&&data[index+1]>data[index+2]+6)
    p.setZ(i,.013*Math.max(0,102-data[index+1]))
   const strand=117+8*Math.sin(.023*z)-x
   if(data[index+3]&&strand>0&&strand<10)
    p.setZ(i,.77*Math.exp(-(((strand-5.7)/2.5)**2))*(.82+.18*Math.sin(z*.33)))
  }
  p.needsUpdate=true
  c.putImageData(frame,0,0)
  heath(bank,data,rnd,c,roads)
  tex.needsUpdate=true
 }
 wetland.src=window.assets?.['estuary.jpg']||'assets/estuary.jpg'
 ground.rotation.x=-Math.PI/2;ground.position.y=-.045;bank.add(ground)
}
