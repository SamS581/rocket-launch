import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Scenic continuation of the deep shade and pale framing in S69-39956.
// The return wings and length of the drive are invented for oblique views.
export function court(room,courtyard){
 let seed=39956
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const parts=[]
 const tint=new T.Color()
 function slab(x,y,z,w,h,d,color,top=1){
  const g=new T.BoxGeometry(w,h,d)
  g.translate(x,y,z)
  const p=g.attributes.position,n=g.attributes.normal,c=[]
  tint.setHex(color)
  for(let j=0;j<p.count;j++){
   const v=.5+.5*Math.abs(n.getX(j))+.32*n.getY(j)
   const l=v*(p.getY(j)>y?top:.73)
   c.push(tint.r*l,tint.g*l,tint.b*l)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  parts.push(g)
 }
 for(const s of [-1,1]){
  slab(s*13.4,4.43,9.46,3.8,8.92,15.6,0x263448)
  for(let i=0;i<4;i++){
   const z=3.54+i*3.88
   slab(s*11.43,4.41,z-1.88,.47,8.92,.26,0x4e627a)
   for(const y of [2.1,5.96]){
    slab(s*11.43,y,z,.18,1.36,3.65,0x0c1522)
    for(let j=0;j<4;j++){
     const u=z+(j-1.5)*.883
     const glass=rand()<.09?0x514e4c:rand()<.43?0x101e31:0x1d3048
     slab(s*11.32,y,u,.044,1.26,.846,glass,1.24)
     // Recessed slats, with a different amount of glass left clear.
     const count=glass===0x101e31?0:glass===0x514e4c?10:3+j
     for(let k=0;k<count;k++){
      const blade=new T.PlaneGeometry(.824,.071)
      blade.rotateY(-s*Math.PI/2).translate(s*11.292,y+.564-k*.096,u)
      const tint=glass===0x514e4c?[.113,.097,.069]:[.028,.046,.073]
      blade.setAttribute('color',new T.Float32BufferAttribute([.51,.51,1,1].flatMap(f=>tint.map(c=>c*f)),3))
      parts.push(blade)
     }
     slab(s*11.29,y,u+.44,.106,1.32,.044,0x546273)
    }
    slab(s*11.29,y-.69,z,.32,.074,3.62,0x576477)
    slab(s*11.33,y+.86,z,.31,.37,3.62,0x303e53)
   }
  }
  slab(s*11.35,8.88,9.46,.88,.13,15.8,0x5a6576)
  // The two grass strips stop short of the standing visitors.
  const grass=[],rgb=[]
  const edges=[[1.47,3.19,3.45,6.4],[3.88,9.46,3.45,6.34]]
  for(const [a,b,c,d] of edges){
   // Low flush edging. Vary blade density, soil and corner shade together.
   slab(s*(a+b)/2,.055,c-.035,b-a,.046,.07,0x666c6c)
   slab(s*(a+.027),.055,(c+d)/2,.054,.046,d-c,0x636866)
   const turf=new T.PlaneGeometry(b-a,d-c,30,28)
   turf.rotateX(-Math.PI/2).translate(s*(a+b)/2,.055,(c+d)/2)
   const p=turf.attributes.position,colors=[]
   function ground(x,z){
    const edge=Math.min(Math.abs(x)-a,b-Math.abs(x),z-c,d-z)
    const shade=.22+.78*T.MathUtils.smoothstep(edge,0,.31)
    return shade*(.69+.19*Math.cos(12*x+Math.sin(9*z))+.13*Math.sin(19*z+7*x))
   }
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),l=ground(x,z)*(.36+.95*rand())
    p.setY(i,.048+.021*rand())
    colors.push(.032*l,.074*l,.052*l)
   }
   turf.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   parts.push(turf)
   for(let i=0;i<(b-a)*(d-c)*(a<2?260:32);i++){
    const x=s*(a+.045+rand()*(b-a-.07)),z=c+rand()*(d-c)
    const h=.022+.052*rand()**2
    const tone=ground(x,z)*(.71+rand()*.95)
    for(let j=0;j<5;j++){
     const u=rand()*6.28,dx=Math.cos(u),dz=Math.sin(u),r=.025+rand()*.087
     grass.push(x-.012*dz,.049,z+.012*dx,x+.012*dz,.049,z-.012*dx,x+r*dx,.058+h*rand(),z+r*dz)
     for(const f of [.21,.43,1])rgb.push(.057*tone*f,.118*tone*f,.077*tone*f)
    }
   }
  }
  const bank=new T.BufferGeometry()
  bank.setAttribute('position',new T.Float32BufferAttribute(grass,3))
  bank.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  const turfMesh=new T.Mesh(bank,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  courtyard.push(turfMesh);room.add(turfMesh)
  slab(s*12.96,.006,3.33,6.98,.07,4.18,0x454c55)
  slab(s*13,.04,1.44,7.96,.012,.25,0x927535)
  slab(s*23.4,-.133,-2.31,14,.25,7.02,0x303742)
 }
 const wing=new T.Mesh(mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true}))
 wing.renderOrder=2
 room.add(wing);courtyard.push(wing)
}
