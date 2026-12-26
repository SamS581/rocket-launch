const lines=[["There she is. Looks a little bigger in person, huh?","Look down. You can see the whole coast from here.","Follow me across. Last walk in gravity.","I'm right beside you. How's your harness?","Feel that? We're off the ground!","Hey, look out your window. That's home."],["Kestrel crew, your ride is outside. Radio check.","Welcome to the pad. The elevator is waiting.","White room here. Your seat is on the right.","Kestrel, we hear you. Enjoy the ride.","First stage away. You're riding the second stage.","Kestrel, welcome to orbit. How's the view?"]]
const $=id=>document.getElementById(id)
const steps=[
 [0,'Space center','First flight',null,'Begin journey'],
 [0,'Crew departure','Walkout','10','Loud and clear'],
 [1,'Crew transport','The causeway','00','I see it. Let’s go'],
 [2,'Launch complex','At the pad','11','Enter elevator'],
 [3,'Service tower','Going up','01','Step out'],
 [4,'Crew access arm','Across the bridge','02','Follow the crew'],
 [5,'White Room','The hatch','12','Climb aboard'],
 [6,'Kestrel • Seat 04','Strapped in','03','Snug. I’m ready'],
 [6,'Kestrel • Seat 04','Countdown','13'],
 [6,'Kestrel • Seat 04','Liftoff','04'],
 [6,'Kestrel • Seat 04','Ascent','14'],
 [7,'Low Earth orbit','Weightless','05','Open radio'],
 [7,'Low Earth orbit','First orbit','15','It’s beautiful'],
 [7,'Low Earth orbit','Home',null,'Fly again']
]
let index=0,paused=false,muted=false,elapsed=0,last=performance.now(),context,master,filter,level,voice
const media=name=>window.embedded?.[name]||'media/'+name
const clips={}
let pan=0,drag=null
const view=$('view')
view.onpointerdown=e=>{
 view.setPointerCapture(e.pointerId)
 drag=[e.clientX,pan]
}
view.onpointermove=e=>{
 if(!drag)return
 const edge=Math.max(0,($('photo').offsetWidth-innerWidth)/2-3)
 pan=Math.min(edge,Math.max(-edge,drag[1]+e.clientX-drag[0]))
}
view.onlostpointercapture=()=>drag=null
window.onresize=()=>pan=0

for(const [, , ,id] of steps) if(id)clips[id]=new Audio(media(id+'.mp3'))
const plates=['ground','flight'].map(name=>{
 const img=new Image();img.src=media(name+'.png');return img
})
function startAudio(){
 context=new AudioContext()
 master=context.createGain()
 master.connect(context.destination)
 const buffer=context.createBuffer(1,context.sampleRate*4,context.sampleRate)
 const data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const source=context.createBufferSource()
 source.buffer=buffer;source.loop=true
 filter=context.createBiquadFilter();level=context.createGain()
 source.connect(filter).connect(level).connect(master)
 source.start()
 for(const clip of Object.values(clips))context.createMediaElementSource(clip).connect(master)
}
function cue(){
 if(!context)return
 const t=context.currentTime
 master.gain.value=muted?0:1
 const tone=context.createOscillator(),gain=context.createGain()
 tone.frequency.value=index===9?80:920
 gain.gain.setValueAtTime(.045,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.15)
 tone.connect(gain).connect(master);tone.start();tone.stop(t+.16)
}
function show(n){
 $('spatial').hidden=(!!window.embedded && !window.cabin) || ![0,4,5].includes(n)
 if(steps[index][0]!==steps[n][0]){
  pan=0
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('photo').animate([{opacity:.15},{opacity:1}],{duration:320})
 }
 index=n;elapsed=0
 const [frame,place,title,id,action]=steps[n]
 const pic=$('photo')
 pic.style.backgroundImage='url('+plates[+(frame>=4)].src+')'
 pic.style.backgroundPosition=(frame%2*100)+'% '+(frame%4>=2?100:0)+'%'
 $('place').textContent=place
 $('title').textContent=title
 $('who').textContent=id?(id[0]==='0'?'Milo  /  Crewmate':n===6?'Ground crew':'Mission control'):n?'You  /  Seat 04':'Civilian astronaut experience'
 $('speech').textContent=id?lines[id[0]][id[1]]:n?'It’s beautiful. I can see the whole coast.':'From the space center to Earth orbit. Drag to look around.'
 $('go').hidden=!action
 $('go').textContent=action||''
 $('hold').hidden=!n
 $('clock').textContent=''
 $('track').innerHTML=steps.slice(1,-1).map((_,i)=>'<i class="'+(i<n?'active':'')+'"></i>').join('')
 if(voice)voice.pause()
 voice=clips[id]
 if(voice){voice.currentTime=0;voice.play().catch(()=>{})}
 cue()
}
$('go').onclick=()=>{
 if(!context&&window.AudioContext)startAudio()
 context?.resume()
 show((index+1)%steps.length)
}
$('mute').onclick=()=>{
 muted=!muted
 $('mute').textContent=muted?'Sound off':'Sound on'
 if(master)master.gain.value=muted?0:1
}
$('hold').onclick=()=>{
 paused=!paused
 $('hold').textContent=paused?'Resume':'Pause'
 $('go').disabled=paused
 if(paused)context?.suspend()
 else context?.resume()
}
let tick=0
function render(now){
 const dt=Math.min(.15,(now-last)/1000)
 last=now
 requestAnimationFrame(render)
 if(paused)return
 elapsed+=dt
 const flight=index===9||index===10
 if(index===8){
  const left=10-Math.floor(elapsed)
  $('clock').textContent='T − '+String(left).padStart(2,'0')
  if(left!==tick){tick=left;cue()}
  if(!left)show(9)
 }else if(flight){
  $('clock').textContent='T + '+String(Math.floor(elapsed)+(index===10?9:0)).padStart(2,'0')
  if(elapsed>=9)show(index+1)
 }
 if(level){
  level.gain.setTargetAtTime(index===9?2:index===10?.95:index===2?.22:index?.065:0,context.currentTime,.2)
  filter.frequency.value=flight?148+Math.random()*65:index===2?300:750
 }
 const sky=$('sky')
 sky.hidden=!flight
 if(flight){
  const progress=Math.min(1,(elapsed+(index===10?9:0))/18)
  sky.style.opacity=Math.min(1,progress*3)
  sky.style.backgroundPosition='center '+(58-progress*21)+'%'
 }
 const shake=flight&&!matchMedia('(prefers-reduced-motion: reduce)').matches?(index===9?6:2):0
 const jitter=()=>shake*(Math.random()-.5)
 $('photo').style.transform='translate('+(pan+jitter())+'px,'+jitter()+'px)'
}
show(0)
requestAnimationFrame(render)
$('spatial').onclick=()=>{
 if(!window.cabin){location.href='walk/';return}
 paused=true
 context?.suspend()
 const frame=document.createElement('iframe')
 frame.title='Kestrel 3D'
 frame.style='position:fixed;inset:0;border:0;width:100%;height:100%'
 frame.srcdoc=window.cabin
 document.body.append(frame)
 frame.focus()
}
// Prefer the physical route when the host offers WebGL 2. Keep story mode independent.
if(location.hash!=='#story' && (window.cabin||!window.embedded)){
 const check=document.createElement('canvas').getContext('webgl2')
 if(check){
  check.getExtension('WEBGL_lose_context')?.loseContext()
  $('spatial').click()
 }else{
  $('spatial').hidden=true
  $('speech').textContent='WebGL 2 unavailable. Continue in illustrated story mode.'
 }
}
