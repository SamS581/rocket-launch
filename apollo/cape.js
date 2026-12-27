import * as T from 'three'

// Compressed scenic painting after NASA S69-39961 and S69-39959.
// Canvas coordinates are in stage units, increasing towards the back of the lift.
export function cape(bank,rnd,slab){
 const map=document.createElement('canvas')
 map.width=map.height=2048
 const c=map.getContext('2d')
 c.translate(1024,1024);c.scale(4,4)
 c.fillStyle='#55573e';c.fillRect(-256,-256,512,512)
 function scatter(n,size){
  for(let i=0;i<n;i++){
   c.fillStyle=['#242c2577','#34342366','#8b875866','#aaa47b44'][i%4]
   c.beginPath();c.ellipse(rnd()*512-256,rnd()*512-256,size*rnd(),size*rnd()*.6,rnd()*3,0,7);c.fill()
  }
 }
 scatter(9500,9);scatter(95000,1.6)
 function stroke(path,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.stroke(path)
 }
 const channel=new Path2D('M55 -260 C140 -140 37 -43 78 31 S145 123 101 260 M-255 -32 Q-117 -105 -79 -55 T-126 50 T-163 260')
 stroke(channel,'#999169',43);stroke(channel,'#353e31',41)
 c.globalCompositeOperation='destination-out'
 stroke(channel,'black',38)
 // Break up the banks along the water edge, leaving a few sandy reveals.
 const mask=c.getImageData(0,0,2048,2048).data
 c.globalCompositeOperation='source-over'
 for(let y=4;y<2044;y+=2)for(let x=4;x<2044;x+=2){
  const k=(2048*y+x)*4+3
  if(mask[k]||!(mask[k-16]||mask[k+16]||mask[k-32768]||mask[k+32768]))continue
  c.fillStyle=rnd()<.5?'#343a28':'#464632'
  c.beginPath();c.ellipse(x/4-256,y/4-256,rnd()*2,rnd()*1.5,rnd()*3,0,7);c.fill()
 }
 c.globalCompositeOperation='destination-out'
 c.fillRect(162,-256,95,512)
 c.globalCompositeOperation='source-over'
 // Shell shoulders, paved lanes and a pale concrete forecourt.
 for(const path of [new Path2D('M-32 256 Q-20 90 -27 57 C-62 -25 -25 -61 8 -55 S47 -31 47 2 Q46 48 123 75 L152 88'),new Path2D('M-43 12 L12 12 Q24 12 24 -5 L24 -255')]){
  stroke(path,'#c2b69c',6);stroke(path,'#555452',4.8);stroke(path,'#bbb18f',.19)
 }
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
 // Ground shadows and shallow relief set the apparent height during ascent.
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(27+rnd()*7),z=21-i*13+rnd()*4,h=2.4+rnd()
   c.fillStyle='#242221ac';c.fillRect(x-10,z-2,12,6)
   slab(bank,0x898681,x,h/2,z,6,h,4)
   slab(bank,0xd4d1bf,x,h,z,6.3,.19,4.3)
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
 const ground=new T.Mesh(new T.PlaneGeometry(512,512),new T.MeshBasicMaterial({map:tex,alphaTest:.48}))
 ground.rotation.x=-Math.PI/2;ground.position.y=-.045;bank.add(ground)
}
