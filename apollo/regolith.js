import * as T from 'three'

// Horizontal projection keeps impressions attached across changes in elevation.
export function regolith(material,random){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=2048
 const ctx=sheet.getContext('2d')
 ctx.fillStyle='#808080';ctx.fillRect(0,0,2048,2048)
 ctx.translate(1024,1024);ctx.scale(84,-84)
 const map=new T.CanvasTexture(sheet)
 function stamp(x,z,a){
  ctx.save();ctx.translate(x,z);ctx.rotate(-a)
  ctx.fillStyle='rgba(44,44,44,.34)'
  ctx.beginPath();ctx.ellipse(0,0,.119,.206,0,0,Math.PI*2);ctx.fill()
  ctx.beginPath();ctx.roundRect(-.078,-.16,.156,.32,.056)
  ctx.fillStyle='#414141';ctx.fill()
  ctx.strokeStyle='#a9a9a9';ctx.lineWidth=.012;ctx.stroke();ctx.clip()
  for(let i=-4;i<=4;i++){
   ctx.fillStyle='#929292';ctx.fillRect(-.07,i*.032,.14,.013)
   ctx.fillStyle='#232323';ctx.fillRect(-.07,i*.032+.013,.14,.009)
  }
  ctx.restore()
  map.needsUpdate=true
 }
 for(let row=0;row<3;row++)for(let j=0;j<28;j++){
  const x=-6+j*.39+random()*.09,z=.54+row*1.56+Math.sin(j*.31+row)*.82+(j%2?.116:-.116)+.049*random()
  stamp(x,z,-1.57+.56*Math.cos(j*.31+row)+.52*(random()-.5))
 }
 const visible={value:1}
 material.onBeforeCompile=s=>{
  s.uniforms.tracks={value:map};s.uniforms.walked=visible
  s.fragmentShader='uniform sampler2D tracks; uniform float walked;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 p=vMapUv/.48;
   float streak=texture2D(map,mat2(.061,.049,-.049,.061)*p).g;
   float tread=texture2D(tracks,p*(84./2048.)+.5).r;
   diffuseColor.rgb*=clamp(.55+1.9*streak,.6,1.65)*mix(1.,1.992*tread,walked);
  `)
 }
 let lastX,lastZ,side=1
 return {
  chapter(fly){visible.value=fly?0:1;lastX=undefined},
  step(x,z,yaw){
   if(lastX!==undefined){
    const d=Math.hypot(x-lastX,z-lastZ)
    if(d<.48)return
    if(d<1 && Math.max(Math.abs(x),Math.abs(z))<11.8){
     side=-side
     stamp(x+.12*side*Math.cos(yaw),z-.12*side*Math.sin(yaw),yaw+.1*side)
    }
   }
   lastX=x;lastZ=z
  }
 }
}
