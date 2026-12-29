import {attendant,figure} from './attendant.js'
import {figures} from './crowd_data.js'

// Visitor-facing tableau, with a clear passage between the group and van.
const group=[
 // x, z, turn, width, height, depth, half stance, fore/aft offset
 [-3.12,2.61,1.12,1.04,.962,1,.117,.058],
 [-2.84,1.84,.82,.973,.986,1,.198,-.091],
 [-3.67,1.965,1.14,.955,1.035,.94,.135,.078]
]
export function witnesses(solid){
 attendant(solid)
 group.forEach(([x,z,yaw,w,h,d],i)=>{
  solid(figure(...figures[i]).scale(w,h,d),0xfffffd,x,.036,z,0,yaw)
 })
}

// Keep ambient grounding aligned with each pair of shoes.
export const shoeShade=group.map(([x,z,yaw,w,h,d,half,step])=>{
 const c=Math.cos(yaw).toFixed(5),s=Math.sin(yaw).toFixed(5)
 return `{
  vec2 foot=mat2(${c},${s},-${s},${c})*(pavement-vec2(${x},${z}));
  foot.y-=.046+${step<0?'-':''}${Math.abs(step)*d}*sign(foot.x);
  foot.x=abs(foot.x)-${half*w};
  diffuseColor.rgb*=mix(.21,1.,smoothstep(.019,.146,length(foot*vec2(1.,.51))));
 }`
}).join('\n')
