import * as T from 'three'
// Procedural crinkling for a display surface, using a seeded triangular height field.
export function crinkles(){
 const c=document.createElement('canvas')
 c.width=c.height=512
 const ctx=c.getContext('2d')
 let seed=11374
 const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 ctx.fillStyle='#888';ctx.fillRect(0,0,512,512)
 for(let size of [64,26,8,3]){
  ctx.globalAlpha=size===64?.83:.36
  for(let i=0;i<Math.floor(800000/(size*size));i++){
   const x=random()*512,y=random()*512
   const a=random()*Math.PI*2
   const v=40+Math.round(random()*198)
   ctx.fillStyle='rgb('+v+','+v+','+v+')'
   ctx.beginPath();ctx.moveTo(x,y)
   ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a))
   ctx.lineTo(x-size*.69*Math.sin(a),y+size*.63*Math.cos(a))
   ctx.fill()
  }
 }
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(4,4)
 return map
}
