import * as T from 'three'

// Decorative layered mouldings for the walkout. Shared material batches.
export function surround(s,solid,box){
 const angle=-s*.22,steel=0x89949c,rubber=0x171c21
 function profile(w,h,r,depth,color,bead){
  const path=new T.Path()
  for(const [x,y,a] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){
   path.absarc(x*(w/2-r),y*(h/2-r),r,a*Math.PI/2,(a+1)*Math.PI/2)
  }
  const edge=path.getPoints(5)
  const shape=new T.Shape(edge)
  const g=bead?new T.TubeGeometry(new T.CatmullRomCurve3(edge.slice(0,-1).map(p=>new T.Vector3(p.x,p.y,0)),true,'centripetal'),100,bead,6,true):new T.ShapeGeometry(shape)
  solid(g,color,s*1.798+Math.sin(angle)*depth,2.028,.705+Math.cos(angle)*depth,0,angle)
 }
 profile(.866,.907,.115,.041,rubber)
 profile(.856,.898,.111,.046,steel,.009)
 profile(.812,.858,.095,.052,rubber,.023)
 profile(.776,.824,.081,.059,steel,.007)
 profile(.758,.804,.076,.06,0x172637)
 for(const t of [-1,1]){
  box(rubber,s*1.795,1.997+t*.012,.778,.768,.01,.012,.004,angle)
 }
 box(steel,s*1.795,1.997,.783,.77,.016,.013,.005,angle)
 // Curved pull with recessed dark backing.
 const grip=new T.CatmullRomCurve3([-.119,-.105,-.073,.072,.103,.119].map(u=>
  new T.Vector3(s*(2.104+u),1.42,.82+.224*u+(Math.abs(u)<.11?.054:0))))
 solid(new T.TubeGeometry(grip,20,.016,10),steel,0,0,0)
}
