import {offsets,stones} from './mare_data.js'
export const renewed=!new URLSearchParams(location.search).has('oldPlain')
const levels=new Int16Array(Uint8Array.from(atob(offsets),c=>c.charCodeAt(0)).buffer)
export function mantle(x,z){
 if(!renewed||Math.max(Math.abs(x),Math.abs(z))>=24)return 0
 const u=128+x*256/48,v=128+z*256/48
 const a=Math.floor(u),b=Math.floor(v),i=a+257*b
 const row=k=>levels[k]+(u-a)*(levels[k+1]-levels[k])
 return ((1-v+b)*row(i)+(v-b)*row(i+257))/10000
}
export function fans(place){
 if(!renewed)return
 for(const [x,z,r] of stones){
  if(Math.hypot(x-1.27,z-.54)<.63||Math.hypot(x+6,z-5.7)<1.2||Math.hypot(x+3.3,z-6.6)<.66)continue
  if(r<.033&&x*x+z*z>225)continue
  place(x,z,r,Math.abs(Math.sin(x*z))*.41,Math.abs(Math.sin(19*x+z))*6.28)
 }
}
