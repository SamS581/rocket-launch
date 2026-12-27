import * as T from 'three'

// Match the projected circular inset to the live scan as its rim leaves the screen.
// This is a cinematic cut between two independent sets.
export function boarding(renderer,cam,room,museum,inset,lens,passenger){
 let entry,span,begin,turn,tilt,matched,cut
 function start(time,from){
  entry=from?cam.position.clone():new T.Vector3(0,1.59,-1.64)
  turn=from?Math.atan2(Math.sin(cam.rotation.y),Math.cos(cam.rotation.y)):0
  tilt=from?cam.rotation.x:0
  span=2300+Math.max(0,entry.z+1.64)*580
  begin=time;matched=false;cut=null
 }
 const smooth=T.MathUtils.smoothstep
 function frame(time,yaw,pitch){
  const elapsed=time-begin
  const radius=inset.geometry.parameters.radius
  const endDistance=Math.min(.43,radius/(Math.hypot(1,cam.aspect)*Math.tan(31*Math.PI/180))*.87)
  const destination=inset.position.clone()
  destination.z+=endDistance
  const t=smooth(elapsed,0,span)
  if(!matched){
   matched=t===1
   cam.position.lerpVectors(entry,destination,t)
   cam.rotation.set(tilt*(1-t),turn*(1-t),0,'YXZ')
   cam.fov=62
   cam.updateProjectionMatrix()
   renderer.render(room,cam)
   return 'approach'
  }
  if(cut===null)cut=time
  const seconds=(time-cut-5700)/1000
  if(seconds>=0){
   passenger.frame(seconds,cam,yaw,pitch)
   renderer.render(museum,cam)
   renderer.domElement.dataset.passenger=seconds.toFixed(3)
   return seconds>=20?'done':'seated'
  }
  const u=smooth(time-cut,0,5300)
  const fov=360/Math.PI*Math.atan(Math.tan(lens.fov*Math.PI/360)*Math.tan(31*Math.PI/180)*endDistance/radius)
  cam.fov=T.MathUtils.lerp(fov,83,u)
  cam.updateProjectionMatrix()
  cam.position.copy(lens.position).addScaledVector(new T.Vector3(-.11,.04,.15),u)
  cam.rotation.set(lens.rotation.x+u*(pitch+.08),lens.rotation.y+u*(yaw+.44),0,'YXZ')
  renderer.render(museum,cam)
  return 'inside'
 }
 return {start,frame}
}
