// Original sound design. No recordings, music or operational cues.
export function ambience(toggle){
 let ac,output,buffer,muted=false,paused=false,mode='',last,walk=0
 const buses=[]
 // Low room resonance, rolling noise, air, close suit air, surf.
 const spaces={
  hall:[.042,0,.018,0,0],road:[.12,.126,.014,0,0],
  lift:[.10,.054,.033,0,0],room:[.046,.005,.035,0,0],
  launch:[.25,.19,.068,0,0],cabin:[.061,.008,.016,.014,0],
  suit:[.017,0,0,.038,0],water:[.017,0,.017,0,.11]
 }
 function update(){
  if(!ac)return
  const space=mode==='3-8'?'water':['surface','2-4'].includes(mode)?'suit':
   ['0-3','0-4','van','1-21'].includes(mode)?'hall':mode in spaces?mode:'cabin'
  buses.forEach((bus,i)=>bus.gain.setTargetAtTime(spaces[space][i],ac.currentTime,.31))
  output.gain.setTargetAtTime(muted||paused||document.hidden?0:1.85,ac.currentTime,.045)
 }
 function noise(frequency,q,target,offset){
  const source=ac.createBufferSource(),filter=ac.createBiquadFilter()
  source.buffer=buffer;source.loop=true;filter.type='bandpass'
  filter.frequency.value=frequency;filter.Q.value=q
  source.connect(filter).connect(target)
  source.start(0,offset)
  return source
 }
 function start(){
  if(muted||!window.AudioContext)return
  if(!ac){
   ac=new AudioContext()
   output=ac.createGain();output.gain.value=0;output.connect(ac.destination)
   buffer=ac.createBuffer(2,ac.sampleRate*8,ac.sampleRate)
   let seed=19690716
   for(let channel=0;channel<2;channel++){
    const a=buffer.getChannelData(channel)
    for(let i=0;i<a.length;i++){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0
     a[i]=seed/2147483648-1
    }
   }
   for(const [freq,q,rate,depth] of [[92,2,.13,.14],[237,.84,3.7,.11],[1090,.62,.18,.11],[1630,1,.244,.53],[498,.46,.115,.69]]){
    const bus=ac.createGain(),swell=ac.createGain()
    bus.gain.value=0;bus.connect(swell).connect(output);buses.push(bus)
    noise(freq,q,bus,buses.length*1.17)
    const wave=ac.createOscillator(),level=ac.createGain()
    wave.frequency.value=rate;level.gain.value=depth
    wave.connect(level).connect(swell.gain);wave.start()
   }
   update()
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }
 function step(x,z){
  if(!ac||muted||paused)return
  if(last){
   const d=Math.hypot(x-last.x,z-last.z)
   walk=d<.55?walk+d:0
   if(walk>.6){
    walk=0
    const t=ac.currentTime,inside=mode==='surface',env=ac.createGain()
    env.connect(output)
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(inside?.044:.22,t+.014)
    env.gain.exponentialRampToValueAtTime(.0001,t+.235)
    // On the Moon only close cloth movement is heard.
    const src=noise(inside?1340:175,inside?.52:1.6,env,t%7)
    src.stop(t+.26);src.onended=()=>env.disconnect()
   }
  }
  last={x,z}
 }
 toggle.hidden=!window.AudioContext
 toggle.onclick=()=>{
  muted=!muted
  toggle.textContent=muted?'Enable sound':'Mute sound'
  if(!muted)start()
  update()
 }
 document.addEventListener('pointerdown',start)
 document.addEventListener('keydown',start)
 document.addEventListener('visibilitychange',update)
 return {step,chapter(id){mode=id;walk=0;last=null;update()},pause(value){paused=value;update()}}
}
