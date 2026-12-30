import * as T from 'three'

// Interpretive open partition in the compressed passage to the steps.
export function portal(room,box){
 const enamel=0x9caeaa,edge=0x596469,satin=0x89949c,rubber=0x303638
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='rgba(181,206,211,.16)'
 ctx.fillRect(0,0,128,128)
 ctx.strokeStyle='rgba(37,45,48,.52)'
 ctx.lineWidth=3
 ctx.strokeRect(0,0,128,128)
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(34,45)
 map.colorSpace=T.SRGBColorSpace
 const glass=new T.MeshPhongMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,shininess:64,specular:0x888888})
 for(const side of [-1,1]){
  const angle=side===1?.07:.025
  const point=(u,y,n)=>[side*1.235+Math.sin(angle)*u-side*n*Math.cos(angle),y,8.055+Math.cos(angle)*u+side*n*Math.sin(angle)]
  const slab=(c,u,y,n,w,h,d,r=0)=>box(c,...point(u,y,n),d,h,w,r,angle)
  // Narrow stiles, flush lower panel and a recessed borrowed-light pane.
  for(const u of [.083,1.143])slab(enamel,u,1.775,0,.166,2.39,.058,.006)
  slab(enamel,.613,1.046,0,.898,.932,.058,.004)
  slab(enamel,.613,2.858,0,.898,.224,.058,.004)
  slab(satin,.613,.735,.032,1.19,.274,.008,.003)
  slab(rubber,.613,.586,0,1.2,.027,.05)
  for(const u of [.18,1.046]){
   slab(satin,u,2.129,0,.034,1.24,.072)
   slab(rubber,u,2.129,0,.045,1.19,.035)
  }
  for(const y of [1.528,2.73]){
   slab(satin,.613,y,0,.84,.036,.072)
   slab(rubber,.613,y,0,.84,.054,.035)
  }
  const pane=new T.Mesh(new T.PlaneGeometry(.84,1.17),glass)
  pane.rotation.y=angle+Math.PI/2
  pane.position.set(...point(.613,2.13,0))
  room.add(pane)
  for(const y of [.81,1.76,2.73])slab(satin,.006,y,0,.056,.145,.078,.014)
  for(const u of [.12,1.103]){
   slab(edge,u,1.415,.034,.085,.125,.014,.006)
   slab(satin,u,1.415,.069,.05,.059,.078,.01)
  }
  slab(satin,.613,1.415,.108,1.059,.049,.042,.018)
  slab(edge,.613,1.393,.109,.98,.009,.032)
 }
}
