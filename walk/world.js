import {landscape} from './landscape.js'
import {seatedSuit,cabinProbe} from './suit.js'
import {outfit} from './outfitting.js'
import {campus} from './campus.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id)
const scene=new T.Scene(), cam=new T.PerspectiveCamera(68,1,.035,550)
const renderer=new T.WebGLRenderer({antialias:false})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.autoUpdate=false
const gl=renderer.getContext()
const info=gl.getExtension('WEBGL_debug_renderer_info')
const software=info&&/swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
renderer.shadowMap.type=T.BasicShadowMap
function resize(){
 renderer.setPixelRatio(Math.min(1,(software?600:1440)/innerWidth))
 renderer.setSize(innerWidth,innerHeight)
 cam.aspect=innerWidth/innerHeight
 cam.fov=cam.aspect<1?85:68
 cam.updateProjectionMatrix()
}
onresize=resize;resize()
const white=0xe0e6ea,steel=0x89959e,black=0x17232f,dark=0x344556,orange=0xf89332,ice=0x64e8ff
const sun=new T.DirectionalLight(0xffecd4,2.85)
sun.position.set(8,7,12);sun.target.position.set(0,0,6)
scene.add(sun,sun.target,new T.HemisphereLight(0xe8f4ff,0x8491a0,1.47))
Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.2,far:32})
sun.shadow.mapSize.setScalar(software?1024:2048);sun.shadow.normalBias=.007;sun.shadow.bias=-.00024
sun.castShadow=true;renderer.shadowMap.needsUpdate=true
scene.background=new T.Color(0xa9dbfb)
const parts=[],mat=software?new T.MeshLambertMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.69})
function solid(geo,c,x,y,z,rx=0,ry=0,rz=0){
 if(geo.index)geo=geo.toNonIndexed()
 geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
 const color=new T.Color(c),a=new Float32Array(geo.attributes.position.count*3)
 for(let i=0;i<a.length;i+=3)color.toArray(a,i)
 geo.setAttribute('color',new T.BufferAttribute(a,3));parts.push(geo)
}
function batch(){
 const mesh=new T.Mesh(mergeGeometries(parts.splice(0)),mat)
 mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);return mesh
}
function box(c,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0){
 solid(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
}
function oval(c,x,y,z,w,h,d,rx=0,ry=0){
 solid(new T.SphereGeometry(1,24,16).scale(w,h,d),c,x,y,z,rx,ry)
}
function ring(c,x,y,z,r,t,sy=1){
 solid(new T.TorusGeometry(r,t,12,64).scale(1,sy,1),c,x,y,z)
}
function print(text,x,y,z,w,h,bg='#183042',ink='#effaff'){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256
 const ctx=canvas.getContext('2d')
 ctx.fillStyle=bg;ctx.fillRect(0,0,1024,256)
 ctx.font='bold 136px sans-serif';ctx.textAlign='center';ctx.fillStyle=ink;ctx.fillText(text,512,175,945)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 mesh.position.set(x,y,z);scene.add(mesh);return mesh
}
// Walkway deck, expansion joints, braced bays and service conduits.
box(dark,0,-.12,8,3,.2,17)
for(let i=0;i<17;i++){
 box(0x98a5ad,0,-.02,i,2.65,.04,.99)
 for(const s of [-1,1]){
  box(orange,s*.91,.004,i,.036,.005,.99)
  for(const dx of [1.02,1.14,1.26])box(dark,s*dx,.005,i,.03,.01,.94)
 }
}
for(const s of [-1,1]){
 const x=s*1.34
 for(const y of [.15,2.67])box(white,x,y,8,.18,.3,17)
 for(const y of [.5,.98])box(steel,s*1.19,y,8,.067,.067,17,.03)
 for(let z=0;z<=16;z+=2){
  box(white,x,1.4,z,.16,2.8,.16)
  box(steel,x,1.4,z,.175,.42,.17)
  if(z<16)box(white,x,1.41,z+1,.14,3.02,.15,0,z%4?.72:-.72)
  for(const y of [.3,2.48])box(dark,x,y,z,.185,.16,.19)
 }
 for(let i=0;i<3;i++)box(i===1?steel:white,s*(.84+.11*i),2.61,8,.095,.095,17,.04)
}
for(let z=0;z<=16;z+=2){
 box(white,0,2.72,z,2.8,.2,.17)
 box(dark,0,2.61,z,.98,.06,.16)
 const lamp=new T.Mesh(new T.BoxGeometry(.9,.035,.12),new T.MeshBasicMaterial({color:0xf6ffff}))
 lamp.position.set(0,2.57,z);scene.add(lamp)
 box(0xc3d0db,0,2.86,z+1,2.8,.1,2)
}

// Flexible air duct and clipped cable bundle outside the cabin
for(let i=0;i<19;i++){
 const a=i*.07
 solid(new T.CylinderGeometry(.105,.105,.085,16),i%3===0?dark:0xf5ba4d,-1.14,2.35-.39*(1-Math.cos(a)),1.55-i*.073,Math.PI/2+.34*a)
}
for(let i=0;i<3;i++)box([orange,dark,steel][i],1.17-i*.05,2.46,.95,.027,.035,1.9)
const bridge=batch()
// A rounded pressure doorway cut through a single bulkhead.
const wall=new T.Shape()
wall.moveTo(-3,-1);wall.lineTo(-3,4);wall.lineTo(3,4);wall.lineTo(3,-1);wall.closePath()
const hole=new T.Path();hole.absellipse(0,1.18,.84,1.09,0,Math.PI*2,false)
wall.holes.push(hole)
solid(new T.ExtrudeGeometry(wall,{depth:.26,bevelEnabled:false}),white,0,0,-.26)
for(const z of [0,-.27]){
 ring(steel,0,1.18,z,.91,.1,1.28)
 ring(black,0,1.18,z+.025,.82,.04,1.29)
}
for(let i=0;i<24;i++){
 const a=i*Math.PI/12
 oval(dark,.93*Math.cos(a),1.18+1.16*Math.sin(a),.1,.026,.026,.013)
}
for(const s of [-1,1]){

 for(const y of [1.05,1.51])box(black,1.1*s,y,.06,.1,.08,.12)
}
print('KESTREL     /     01',0,2.51,.02,1.16,.2)
batch()
// A fictional sliding liner closes the view back into the bridge after boarding.
box(0xb1bcc4,0,1.2,-.4,1.94,2.44,.12,.055)
ring(steel,0,1.18,-.47,.7,.036,1.33)
box(dark,0,1.18,-.48,.54,.13,.065,.03)
for(const k of [-1,1])box(orange,.24*k,1.18,-.53,.05,.14,.04)
const liner=batch()
liner.visible=false
// Cabin liner, seat shells and restraint cushions
box(dark,0,-.1,-2.45,4.4,.2,4.5)
for(let i=0;i<6;i++){
 const z=-.6-.72*i
 box(white,0,2.68,z,3.4,.15,.71,.045)
 for(const s of [-1,1]){
  box(0xb0bcc7,s*1.95,1.25,z,.15,2.35,.71,.05)
  box(white,s*1.81,2.41,z,.19,.68,.71,.05,0,0,s*.72)
  box(steel,s*1.81,.28,z,.22,.7,.71,.05,0,0,-s*.72)
 }
}
for(const s of [-1,1]){
 const x=.57*s
 for(const side of [-1,1]){
  box(steel,x+side*.22,x<0?1.23:1,-1.37,.052,x<0?.85:.44,.051,.02,-.19)
  box(orange,x+side*.22,1.1,-1.32,.069,.11,.04,.014,-.19)
 }
 box(steel,x,.29,-1.8,.56,.52,.64,.08)
 box(black,x,.57,-1.94,.76,.19,.95,.08)
 box(dark,x,.7,-1.98,.66,.12,.88,.045)
 box(black,x,x<0?1.14:.91,-1.5,.77,x<0?1.31:.75,.18,.085,-.19)
 box(dark,x,x<0?1.19:.95,-1.61,.62,x<0?1.1:.66,.12,.056,-.19)
 for(const k of [-1,1])box(black,x+k*.36,.86,-1.94,.085,.13,.69,.036)
}
// Forward window has a real opening through the surrounding panels.
for(const s of [-1,1])box(white,s*1.68,1.34,-4.44,.82,2.72,.18,.08)
for(const side of [-1,1]){
 for(let j=0;j<4;j++){
  const z=-.83-j*.88
  box(dark,side*1.858,1.59,z,.052,.43,.66,.025)
  for(let i=0;i<8;i++)box(steel,side*1.83,1.45+.04*i,z,.025,.018,.56)
  box(steel,side*1.74,2.08,z,.048,.047,.62,.021)
  for(const k of [-1,1])box(black,side*1.8,2.08,z+.27*k,.14,.078,.062,.025)
 }
}
box(white,0,.68,-4.44,2.61,1.36,.2,.06)
box(white,0,2.53,-4.44,2.61,.36,.2,.06)
for(const y of [1.37,2.35])box(black,0,y,-4.34,2.65,.13,.21,.05)
for(const x of [-1.27,0,1.27])box(black,x,1.86,-4.34,.1,1,.19,.04)
box(black,0,1.08,-3.11,2.42,.66,.19,.065)
for(const x of [-.76,0,.76]){
 box(steel,x,1.1,-3,.74,.48,.05,.02)
 box(black,x,1.1,-2.97,.72,.46,.035,.016)
 for(let i=0;i<5;i++)box(i===1?ice:steel,x-.25+i*.12,.8,-2.99,.067,.022,.04)
}
// Three fictional seat-back displays. Selection is by raycast, not screen space.
const screens=[]
for(let i=0;i<3;i++){
 const canvas=document.createElement('canvas')
 canvas.width=640;canvas.height=384
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const screen=new T.Mesh(new T.PlaneGeometry(.69,.423),new T.MeshBasicMaterial({map}))
 screen.position.set((i-1)*.76,1.105,-2.946)
 scene.add(screen);screens.push(screen)
}
let selected=1
function paint(){
 screens.forEach((screen,i)=>{
  const map=screen.material.map,c=map.image.getContext('2d')
  const bg=c.createLinearGradient(0,0,640,384)
  bg.addColorStop(0,'#15314d');bg.addColorStop(1,'#071420')
  c.fillStyle=bg;c.fillRect(0,0,640,384)
  c.strokeStyle=selected===i?'#6beddd':'#2e5169';c.lineWidth=6;c.strokeRect(4,4,632,376)
  function label(txt,x,y,size=26,color='#ddf7ff'){
   c.fillStyle=color;c.font='bold '+size+'px monospace';c.fillText(txt,x,y)
  }
  label(['01   CREW LINK','02   KESTREL','03   WINDOW'][i],32,48,24,'#83ddfa')
  c.fillStyle='#61ffd0';c.fillRect(566,30,36,10)
  if(i===0){
   for(let j=0;j<42;j++){
    const h=8+Math.abs(Math.cos(j*1.32+t*3))*95*(voice&&!voice.paused&&!muted?1:.08)
    c.fillStyle='#6be6c9';c.fillRect(36+j*13,166-h/2,7,h)
   }
   label('MILO    +    YOU',36,270,40)
   label('TAP TO CALL',36,337)
  }else if(i===1){
   label(stage===4?'T – '+Math.max(0,Math.ceil(10-t)):['WELCOME','WELCOME','BOARDING','SEATED','','LIFTOFF','ASCENT','ORBIT','ORBIT'][stage],36,195,80)
   for(let j=0;j<8;j++){
    c.fillStyle=stage>j?'#82ecce':'#2e5169';c.fillRect(36+71*j,245,60,12)
   }
   label(stage===3?'TAP TO REPLY':'PASSENGER   /   04',36,337)
  }else{
   c.save();c.beginPath();c.arc(320,192,118,0,Math.PI*2);c.clip()
   const img=earth.material.map.image
   if(img)c.drawImage(img,120,68,400,268)
   c.restore()
   label('LOOK AHEAD',36,352)
  }
  map.needsUpdate=true
 })
}
const ray=new T.Raycaster()
function choose(e){
 if(stage<3)return
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 const hit=ray.intersectObjects(screens)[0]
 if(!hit)return
 selected=screens.indexOf(hit.object)
 if(selected===0){radio(stage>=7?'05':'03');yaw=1.43;pitch=-.08}
 if(selected===1&&stage===3)enter(4)
 if(selected===2){yaw=.18;pitch=.19}
 paint()
}
batch()
// Seated companion and first-person suit
for(const x of [.57]){
 for(const s of [-1,1]){
  oval(white,x+s*.15,.83,-2.18,.145,.145,.39)
  oval(white,x+s*.15,.57,-2.48,.136,.36,.13,-.25)
  oval(black,x+s*.15,.23,-2.63,.15,.13,.24)
  oval(black,x+s*.285,.94,-2.15,.099,.08,.17)
  oval(white,x+s*.28,.95,-1.94,.103,.105,.21)
 }
}
batch()
oval(white,0,0,0,.195,.21,.22)
oval(black,0,.008,-.092,.196,.152,.171)
oval(0x233749,0,.018,-.114,.181,.114,.148)


oval(steel,0,-.149,-.115,.094,.016,.043)
for(const s of [-1,1])oval(steel,s*.19,-.02,0,.025,.072,.072)
const helmet=batch();helmet.position.set(-.57,1.585,-1.84)
const cabin=new T.PointLight(0xe6f6ff,2.15,4.5)
cabin.position.set(.1,2.42,-2.45);scene.add(cabin)
const spill=new T.PointLight(0xfff4d9,2.25,4)
spill.position.set(-.9,1.94,-3.8);scene.add(spill)
const loader=new T.TextureLoader()
const trim=outfit(scene,loader,software)
function backdrop(file){
 const map=loader.load(file,()=>paint())
 map.colorSpace=T.SRGBColorSpace
 map.wrapS=T.MirroredRepeatWrapping;map.repeat.x=2
 const mesh=new T.Mesh(new T.CylinderGeometry(90,90,190,96,1,true),new T.MeshBasicMaterial({map,side:T.BackSide}))
 mesh.rotation.y=1.57;scene.add(mesh);return mesh
}
const coast=backdrop('coast.png'),earth=backdrop('earth.png')
earth.material.transparent=true;earth.material.opacity=0;earth.scale.setScalar(.98)
// Filtered noise for airflow and theatrical vibration. No vehicle model.
let audio,bus,noiseGain,low
function listen(){
 if(audio||!window.AudioContext)return
 audio=new AudioContext()
 bus=audio.createGain();bus.gain.value=muted?0:1;bus.connect(audio.destination)
 const buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
 const data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const src=audio.createBufferSource()
 src.buffer=buf;src.loop=true;low=audio.createBiquadFilter();low.frequency.value=480
 noiseGain=audio.createGain();noiseGain.gain.value=.08
 src.connect(low).connect(noiseGain).connect(bus);src.start()
}
addEventListener('pointerdown',listen)
addEventListener('keydown',listen)
function pulse(freq,amp){
 if(!audio)return
 const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime
 o.frequency.value=freq;g.gain.value=amp
 g.gain.exponentialRampToValueAtTime(.0001,at+.15)
 o.connect(g).connect(bus);o.start();o.stop(at+.16)
}
const keys=new Set(),clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp
let x=0,z=14,yaw=0,pitch=-.08,drag,auto=false,stage=0,t=0,muted=false,voice,steps=0
const captions=[["There she is. Looks a little bigger in person, huh?","Look down. You can see the whole coast from here.","Follow me across. Last walk in gravity.","I'm right beside you. How's your harness?","Feel that? We're off the ground!","Hey, look out your window. That's home."],["Kestrel crew, your ride is outside. Radio check.","Welcome to the pad. The elevator is waiting.","White room here. Your seat is on the right.","Kestrel, we hear you. Enjoy the ride.","First stage away. You're riding the second stage.","Kestrel, welcome to orbit. How's the view?"]]

function radio(id){
 voice?.pause();voice=new Audio(!window.packed?'../media/'+id+'.mp3':window.parent.embedded[id+'.mp3']);voice.muted=muted
 if(audio){
  const source=audio.createMediaElementSource(voice)
  const pan=audio.createStereoPanner()
  pan.pan.value=id[0]==='0'?-.32:.08
  source.connect(pan).connect(bus)
 }
 voice.play().catch(()=>{})
 $('line').textContent=(id[0]==='0'?'Milo   /   ':'Control   /   ')+captions[id[0]][id[1]]
}
$('sound').onclick=()=>{
 muted=!muted;if(bus)bus.gain.value=muted?0:1;if(voice)voice.muted=muted
 $('sound').textContent=muted?'Sound off':'Sound on'
}
function prompt(title,text,action){
 $('phase').textContent=title
 $('line').textContent=text
 $('act').hidden=!action
 $('act').textContent=action
}
const suit=seatedSuit(helmet)
suit.root.position.set(-.57,0,-1.81)
scene.add(suit.root)
const interiors=scene.children.filter(o=>o.isMesh&&o!==coast&&o!==earth&&o!==bridge&&o!==liner)
const port=campus({T,scene,box,solid,oval,batch,print,helmet,white,steel,black,dark,orange,ice})
const {rover,lift,head,ground}=port
const detail=landscape(port.site,loader,software,print)
const haze=new T.FogExp2(0xc0d3d9,.0092)
coast.material.fog=false;earth.material.fog=false
let shadowZone
function daylight(){
 const zone=stage>=0?0:stage===-1||z<43?18:z>113?139:78
 if(zone!==shadowZone){
  shadowZone=zone
  renderer.shadowMap.type=zone===0&&!software?T.PCFSoftShadowMap:T.BasicShadowMap
  const r=zone===0?11:zone===78?44:24
  const at=zone===0?6:zone
  const base=zone===0?0:ground
  sun.target.position.set(0,base,at)
  sun.position.set(64,base+56,at+48)
  const sc=sun.shadow.camera
  Object.assign(sc,{left:-r,right:r,bottom:-r,top:r,near:1,far:180})
  sc.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
 }
 scene.fog=stage<=0?haze:null
 detail(z)
 for(const mesh of interiors)mesh.visible=stage>=-1
 // At ground level, keep the tall silhouette but skip all outfitting above eye level.
 if(stage<0)lift.visible=z<65
 if(stage<0)rover.visible=lift.position.y<ground+12
 if(stage<0)bridge.visible=z<39
 if(stage===0)bridge.visible=true
}

 // Curved helmet reflections use the same original daylight environment as the windows.
 const environment=coast.material.map.clone()
 environment.mapping=T.EquirectangularReflectionMapping
 environment.repeat.set(1,1)
 const visorMaterial=new T.MeshBasicMaterial({color:0x122132,envMap:environment,combine:T.MixOperation,reflectivity:.24})
 const lens=new T.Mesh(new T.SphereGeometry(1,32,16),visorMaterial)
 lens.scale.set(.194,.134,.16);lens.position.set(0,.018,-.116)
 head.add(lens.clone())
 lens.material=visorMaterial.clone()
 lens.material.envMap=cabinProbe()
 lens.material.reflectivity=.76
 helmet.add(lens)
 function reflection(){
  if(!coast.material.map.image){requestAnimationFrame(reflection);return}
  environment.image=coast.material.map.image;environment.needsUpdate=true
 }
 reflection()
rover.position.z=132;lift.position.z=18
let startX=0,startZ=0,heard=false
function moveTo(n){
 startX=x;startZ=z;stage=n;t=0
 pulse(650,.035)
 if(n===-9){
  z=152;x=0
  prompt('KESTREL   /   SPACE CENTER','Drag to look around. Walk with WASD or join the crew.','Check in')
 }
 if(n===-8){prompt('DEPARTURES','','Walk out');radio('10')}
 if(n===-7)prompt('WALKOUT','Follow the blue runner to the shuttle.')
 if(n===-6)prompt('CREW SHUTTLE','Milo has the left seat.','Take my seat')
 if(n===-5)prompt('BOARDING','Stepping into the shuttle…')
 if(n===-4){prompt('CAUSEWAY','Drag to see the coast or turn toward Milo.','Talk to Milo')}
 if(n===-3){prompt('PIER 01','','Step outside');radio('11')}
 if(n===-2)prompt('LIFT LOBBY','Walking into the tower…')
 if(n===-1){prompt('TOWER LIFT','','');radio('01')}
 if(n===0){z=15.85;x=0;prompt('ACCESS ARM','WASD to walk　·　Drag to look','Join crew')}
}
function approach(dt){
 const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b)
 const steer=(target=0,up=-.08)=>{
  const k=1-Math.exp(-3*dt)
  yaw+=Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw))*k
  pitch=mix(pitch,up,k)
 }
 let h=1.59,foot=false
 if(stage<=-8){
  const f=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
  const l=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
  x=clamp(x+dt*1.7*(l*Math.cos(yaw)-f*Math.sin(yaw)),-.97,.97)
  z=clamp(z-dt*1.7*(f*Math.cos(yaw)+l*Math.sin(yaw)),stage===-9?144:135,154)
  foot=f||l
  if(z<=135)moveTo(-6)
 }else if(stage===-7){
  const distance=startZ-135,u=Math.min(1,t*1.95/Math.max(.01,distance))
  x=mix(startX,0,u);z=mix(startZ,135,u);foot=true
  if(u>=1)moveTo(-6)
 }else if(stage===-5){
  steer()
  x=mix(startX,0,ease(0,.55))+.62*ease(1.75,2.36)
  z=135-3.65*ease(.4,2.06)+.67*ease(2.11,3)
  h+=.35*ease(.48,1.01)-.19*ease(2,3)
  if(t>=3)moveTo(-4)
 }else if(stage===-4){
  h=1.75+.008*Math.sin(14*t)
  rover.position.z=mix(132,24,ease(.85,15))
  z=rover.position.z+.02
  head.rotation.y=mix(head.rotation.y,heard?-1.29:-.18,1-Math.exp(-dt*3))
  head.rotation.x=.024*Math.sin(3*t)+(heard&&voice&&!voice.paused?.049*Math.sin(6*t):0)
  if(t>7&&!heard){heard=true;radio('00');$('act').hidden=true}
  if(t>=15)moveTo(-3)
 }else if(stage===-3){
  h=1.75
  if(t<1.4)steer()
 }else if(stage===-2){
  if(t<1.65)steer()
  x=.62*(1-ease(.2,1.1))
  z=mix(24.02,18,ease(0,4.5))
  h+=.16+.19*ease(0,.85)-.35*ease(2.25,2.95)
  foot=true
  if(t>=4.5)moveTo(-1)
 }else if(stage===-1){
  lift.position.y=ground*(1-ease(1,9))
  z=18-2.15*ease(10,11.7)
  if(t>8.8)steer()
  if(t>=11.7)moveTo(0)
 }
 if(foot){
  if(Math.floor(steps/6)!==Math.floor((steps+dt*11)/6))pulse(76,.055)
  steps+=dt*11;h+=.022*Math.sin(steps)
 }
 const open=(arr,u)=>arr.forEach(fn=>fn(u))
 open(port.doors,T.MathUtils.smoothstep(146-z,0,2.6))
 open(port.rear,stage<-4?1:stage===-4?1-ease(0,.74):0)
 open(port.exit,stage<-3?0:stage===-3?ease(0,.85):1)
 open(port.back,stage<-1?1:stage===-1?1-ease(0,.82):0)
 open(port.gate,stage===0?1:stage===-1?ease(9,10):0)
 if(audio){
  noiseGain.gain.setTargetAtTime(stage===-4?.26:stage===-1?.14:.063,audio.currentTime,.18)
  low.frequency.value=stage===-4?260:500
 }
 coast.scale.setScalar(1+T.MathUtils.smoothstep(z,35,140));coast.position.z=z;coast.position.y=lift.position.y
 return h+lift.position.y
}
moveTo(-9)

function enter(n){
 stage=n;t=0;auto=false
 pulse(840,.035)
 if(audio){
  const loud=n===5||n===6
  noiseGain.gain.setTargetAtTime(loud?(n===5?1.7:.85):.055,audio.currentTime,.28)
  low.frequency.value=loud?180:540
 }
 if(n===4){yaw=.23;pitch=.02}
 if(n===1){prompt('WHITE ROOM','','Climb aboard');radio('12')}
 if(n===2)prompt('BOARDING','Moving into the right seat…')
 if(n===3){prompt('SEAT 04','','Snug. I’m ready');radio('03')}
 if(n===4){prompt('COUNTDOWN','','');radio('13')}
 if(n===5){prompt('LIFTOFF','','');radio('04')}
 if(n===6){prompt('ASCENT','','');radio('14')}
 if(n===7){prompt('ORBIT','','Call control');radio('05')}
 if(n===8){prompt('ORBIT','','Fly again');radio('15')}
}
$('act').onclick=()=>{
 if(stage===-4){heard=true;radio('00');$('act').hidden=true;return}
 if(stage<0){moveTo(stage+1);return}
 if(stage===0){
  auto=!auto
  $('act').textContent=auto?'Stop walking':'Continue'
  if(auto)radio('02')
 }else if(stage===8)location.reload()
 else enter(stage+1)
}
onkeydown=e=>{
 keys.add(e.code)
 if(e.code==='KeyE'&&!e.repeat&&!$('act').hidden)$('act').click()
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>keys.clear()
const canvas=renderer.domElement
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
canvas.onpointermove=e=>{
 if(!drag)return
 yaw-=(e.clientX-drag[0])*.004
 pitch=clamp(pitch-(e.clientY-drag[1])*.004,-1.28,1.25)
 drag=[e.clientX,e.clientY]
}
canvas.onlostpointercapture=()=>drag=null
let down
canvas.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY])
canvas.addEventListener('pointerup',e=>{
 if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)choose(e)
})
let tick=-1,lastDraw=-1000
let prev=performance.now()
function loop(now){
 const dt=Math.min(.35,(now-prev)/1000);prev=now;t+=dt
 if(stage>=2&&now-lastDraw>250){paint();lastDraw=now}
 let y=1.59
 if(stage<0)y=approach(dt)
 else if(stage===0){
  const f=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
  const l=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
  const v=dt*1.62/Math.max(1,Math.hypot(f,l))
  x=clamp(x+v*(l*Math.cos(yaw)-f*Math.sin(yaw)),-.91,.91)
  z=clamp(z-v*(auto?1:f*Math.cos(yaw)+l*Math.sin(yaw)),.98,15.9)
  if(f||l||auto){if(Math.floor(steps/6)!==Math.floor((steps+dt*11)/6))pulse(76,.055);steps+=dt*11;y+=.024*Math.sin(steps)}
  if(z<=1)enter(1)
 }else if(stage===2){
  const smooth=(a,b)=>T.MathUtils.smoothstep(t,a,b)
  x=mix(x,0,smooth(0,1))+.57*smooth(2.65,3.7)
  z=.98-3.19*smooth(.4,3)+.34*smooth(3.3,4.45)
  y=1.59-.33*smooth(.1,1.25)+.46*smooth(1.45,2.8)-.18*smooth(3.45,4.45)
  yaw*=Math.exp(-dt*5);pitch=mix(pitch,-.15,dt*4)
  if(t>=4.45)enter(3)
 }else if(stage>=3){
  x=.57;y=1.54;z=-1.87
  liner.visible=true
  liner.position.x=stage===3?2.05*(1-T.MathUtils.smoothstep(t,0,1.6)):0
  bridge.visible=liner.position.x>0
  helmet.rotation.y=mix(helmet.rotation.y,stage===3||selected===0?-1.12:-.12,dt*3)
  if(stage===4){
   if(tick!==Math.floor(t)){tick=Math.floor(t);pulse(690,.03)}
   $('phase').textContent='COUNTDOWN    /    '+Math.ceil(10-t)
   if(t>=10)enter(5)
  }else if(stage===5||stage===6){
   const u=(t+(stage===6?9:0))/18
   coast.position.y=-48*u
   earth.material.opacity=T.MathUtils.smoothstep(u,.42,.99)
   y+=Math.sin(t*49)*.006
   if(t>=9)enter(stage+1)
  }
 }
 if(stage>=0){
  coast.position.z=z
  port.site.visible=stage<3
  lift.visible=stage<3;rover.visible=false
 }
 const visible=stage>=-1
 if(trim.group.visible!==visible||trim.deck.visible!==bridge.visible)renderer.shadowMap.needsUpdate=true
 suit.root.visible=visible
 const breath=Math.sin(t*1.55)
 suit.chest.scale.y=1+.003*breath
 helmet.position.y=1.589+.004*breath
 helmet.rotation.x=.027*breath+(stage===3&&t<3?.06*Math.sin(t*5):0)
 trim.group.visible=visible
 trim.deck.visible=bridge.visible
 daylight()
 cam.position.set(x,y,z)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 renderer.render(scene,cam)
 requestAnimationFrame(loop)
}
paint()
requestAnimationFrame(loop)
