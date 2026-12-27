// Original scans in a full-viewport light table. Only the viewing transform changes.
export function film(asset){
 const ids={'0-13':'5292','0-15':'5390','0-12':'5298','0-17':'5355','0-20':'5405'}
 const box=document.getElementById('film'),img=document.getElementById('negative')
 const inspect=document.getElementById('inspect'),note=document.getElementById('filmCredit')
 const touches=new Map()
 let pinch=0
 let factor=1,x=0,y=0,drag
 function paint(){
  const fit=Math.min(innerWidth/4400,innerHeight/4600)
  const w=4400*fit*factor,h=4600*fit*factor
  const limit=(n,max)=>Math.sign(n)*Math.min(Math.abs(n),Math.max(0,max))
  x=limit(x,(w-innerWidth)/2);y=limit(y,(h-innerHeight)/2)
  img.style.width=w+'px';img.style.height=h+'px'
  img.style.transform='translate('+((innerWidth-w)/2+x)+'px,'+((innerHeight-h)/2+y)+'px)'
 }
 function zoom(n,px=0,py=0){
  const next=Math.min(8,Math.max(1,n))
  x=px-(px-x)*next/factor;y=py-(py-y)*next/factor
  factor=next;paint()
 }
 inspect.onclick=()=>{
  x=y=0;factor=1
  box.querySelector("p").textContent=inspect.dataset.frame+" · NASA JSC · Pinch or scroll · Tap to return"
  img.src=asset(inspect.dataset.frame);img.alt=inspect.dataset.frame
  box.showModal();paint()
  box.querySelector('p').getAnimations().forEach(a=>{a.cancel();a.play()})
 }
 box.onwheel=e=>{e.preventDefault();zoom(factor*Math.exp(-.0018*e.deltaY),e.clientX-innerWidth/2,e.clientY-innerHeight/2)}
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId)
  touches.set(e.pointerId,e)
  if(touches.size>1){drag=null;pinch=0;return}
  drag=[e.clientX,e.clientY,x,y]}
 box.onpointermove=e=>{
  if(!touches.has(e.pointerId))return
  touches.set(e.pointerId,e)
  if(touches.size===2){
   const [a,b]=touches.values()
   const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
   if(pinch)zoom(factor*d/pinch,(a.clientX+b.clientX-innerWidth)/2,(a.clientY+b.clientY-innerHeight)/2)
   pinch=d;return
  }
  if(!drag)return
  x=drag[2]+e.clientX-drag[0];y=drag[3]+e.clientY-drag[1];paint()
 }
 box.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6)box.close()
  drag=null
 }
 box.onlostpointercapture=e=>{touches.delete(e.pointerId);drag=null}
 box.onclose=()=>{box.blur();touches.clear();drag=null}
 box.onkeydown=e=>{
  if(!box.open)return
  e.stopPropagation()
  if(e.key==='Escape')return
  if(e.key==='Enter'){box.close();return}
  if(['+','='].includes(e.key))zoom(factor*1.5)
  if(e.key==='-')zoom(factor/1.5)
  if(e.key==='ArrowRight')x-=66
  if(e.key==='ArrowLeft')x+=66
  if(e.key==='ArrowUp')y+=66
  if(e.key==='ArrowDown')y-=66
  paint()
 }
 addEventListener('resize',()=>{if(box.open)paint()})
 return id=>{
  inspect.hidden=note.hidden=!ids[id]
  if(!ids[id])return
  inspect.dataset.frame='AS11-36-'+ids[id]
 }
}
