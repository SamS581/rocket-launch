import * as T from 'three'
import {portrait} from './portrait.js'

// Anonymous passengers. Build directly in head space so cap edges,
// binding and eyes all follow the existing head turn.
export function hood(side,profile){
 function layer(g,color){
  const p=g.attributes.position,shades=[],c=new T.Color(color)
  if(!g.attributes.color){
   for(let i=0;i<p.count;i++){
    const a=.88+.085*Math.sin(231*p.getX(i)+91*p.getZ(i))*Math.sin(158*p.getY(i))
    shades.push(c.r*a,c.g*a,c.b*a)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(shades,3))
  }
  g.computeVertexNormals()
  profile.push(g)
 }
 function patch(color,x,y,z,w,h,d){
  layer(new T.SphereGeometry(1,16,10).scale(w,h,d).translate(x,y,z),color)
 }
 function seam(color,r,pts){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  layer(new T.TubeGeometry(path,17,r,6),color)
 }
 const graphite=0x242124, binding=0x453f3b
 layer(portrait(side,true),0xffffff)
 patch(side>0?0x925c45:0x684337,0,-.108,-.019,.063,.068,.055)
 const shell=new T.SphereGeometry(1,48,16,0,Math.PI*2,0,Math.PI/2)
 const p=shell.attributes.position
 function surface(a,u){
  const fall=T.MathUtils.smoothstep(Math.abs(a),.51,1.79)
  const angle=u*(1.09+1.39*fall+.024*Math.sin(7*a))
  const r=Math.sin(angle)*(.105+.0018*Math.sin(14*a+6*u)*u+.001*Math.cos(23*a-8*u))
  return [r*Math.sin(a),.14*Math.cos(angle),.003+r*1.28*Math.cos(a)]
 }
 const colors=[]
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),v=1-shell.attributes.uv.getY(i)
  const point=surface(a,v)
  p.setXYZ(i,...point)
  const shade=(.82+.085*Math.sin(14*a+6*v)*v)*(1-.74*T.MathUtils.smoothstep(Math.abs(point[0]),.063,.073))
  colors.push(shade,shade*.96,shade*.88)
 }
 shell.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 layer(shell,0xffffff)
 seam(binding,.003,Array.from({length:21},(_,i)=>surface((i-10)*.14,1)))
 for(const s of [-1,1]){
  patch(graphite,s*.089,-.009,-.021,.027,.095,.081)
  patch(0x38363a,s*.107,-.006,-.016,.014,.063,.052)
  seam(graphite,.009,[[s*.063,.084,.076],[s*.079,.035,.066],[s*.078,-.028,.06],[s*.061,-.086,.05],[s*.03,-.133,.032]])
  seam(graphite,.0026,[[s*.096,-.03,.028],[s*.083,-.064,.089],[s*.054,-.061,.131]])
  patch(graphite,s*.049,-.061,.131,.013,.008,.007)
 }
}
