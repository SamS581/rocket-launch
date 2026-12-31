import * as T from 'three'

// An inferred writing bay. The desk faces the panel wall, away from the aisle.
export function worktable({solid,box,rod}){
 const chrome=0x9fa9b1,ink=0x282328,rim=0x494746,ivory=0xf1ede1
 function bend(points,r,c=chrome){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  solid(new T.TubeGeometry(path,24,r,8),c,0,0,0)
 }
 // Rolled laminate lip, recessed steel apron and tubular corner posts.
 const z=12.94
 box(rim,1.83,1.287,z,.806,.049,1.736,.015)
 box(chrome,1.83,1.295,z,.81,.022,1.74,.009)
 box(ivory,1.83,1.313,z,.808,.014,1.738,.006)
 // Subdivide the worktop for the baked shadows cast by small objects.
 const top=new T.PlaneGeometry(.793,1.721,58,124)
 solid(top,ivory,1.83,1.321,z,-Math.PI/2)
 for(const s of [-1,1]){
  const end=z+s*.77
  box(0x828884,1.83,1.22,end,.61,.09,.028,.006)
  box(0x828884,1.83+s*.308,1.22,z,.028,.09,1.54,.006)
  for(const x of [1.52,2.14]){
   rod(chrome,x,.925,end,.022,.684)
   rod(ink,x,.574,end,.026,.034)
   rod(rim,x,1.242,end,.028,.042)
  }
 }
 // A dark compound-curved shell with a flared top and rolled front.
 const section=new T.CatmullRomCurve3([[.24,1.004],[.18,1.034],[-.06,1.001],[-.16,1.025],
  [-.195,1.18],[-.216,1.347],[-.254,1.414]].map(([x,y])=>new T.Vector3(x,y,0)))
 const chair=(x,y,w)=>[1.327+.982*x+.189*w,y,12.82-.189*x+.982*w]
 const skin=(u,v,offset)=>{
  const q=section.getPointAt(v),n=section.getTangentAt(v)
  const h=T.MathUtils.smoothstep(v,.37,.76)
  const width=.232-.037*Math.sin(v*Math.PI)**6-.038*Math.abs(2*v-1)**16
  const roll=.041*u*u+offset
  return chair(q.x+n.y*roll,q.y-n.x*roll-.056*u*u*h*v**6,u*width)
 }
 for(const face of [-1,1]){
  const g=new T.PlaneGeometry(2,1,26,42),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...skin(-face*p.getX(i),p.getY(i)+.5,face*.006))
  g.computeVertexNormals()
  solid(g,ink,0,0,0)
  bend(Array.from({length:33},(_,i)=>skin(face,i/32,0)),.007,rim)
  bend(Array.from({length:17},(_,i)=>skin(i/8-1,(face+1)/2,0)),.007,rim)
  const w=face*.152
  bend([chair(-.214,.575,w*1.26),chair(-.132,.933,w),chair(-.09,1.01,w),
   chair(.118,1.032,w),chair(.146,.951,w),chair(.205,.575,w*1.24)],.012)
  for(const x of [-.214,.205])rod(ink,...chair(x,.57,w*1.25),.018,.026)
 }
 // Loose papers, a clothbound ledger and a dark pencil.
 box(0x4b6664,1.68,1.335,12.83,.33,.028,.459,.006,-.11)
 for(const s of [-1,1]){
  box(0xd5cbb3,1.68+s*.022,1.356,12.83+s*.109,.294,.014,.21,.004,-.11)
  for(let i=0;i<12;i++)box(0xafa99a,1.68+s*.022,1.364,12.83+s*.109+(i-6)*.013,.237,.001,.001,0,-.11)
 }
 rod(0x393739,1.597,1.37,12.824,.005,.165,Math.PI/2)
 for(let i=0;i<3;i++)box(i===0?0xb18d61:ivory,1.74,1.327+i*.009,13.49,.33,.01,.244,.002,.08-i*.079)
 // Unequal clothbound volumes in bent metal bookends against the wall.
 for(const side of [-1,1]){
  const c=13.45+side*.167
  box(rim,2.076,1.43,c,.194,.215,.005,.002)
  box(rim,2.076,1.324,c-side*.064,.194,.005,.132)
 }
 let edge=13.287
 for(const [w,h,c] of [[.042,.282,0x574339],[.028,.256,0x6b7c78],[.062,.306,0x445457],[.059,.304,0x47595a],[.037,.23,0x82644e],[.037,.229,0x75513f],[.058,.299,0x303b48]]){
  const a=edge+w/2,y=1.327+h/2,x=2.162-h*.71
  box(c,x+.11,y,a,.22,h,w,.005)
  box(0xd5cbb3,x+.115,y,a,.204,h+.001,w-.009)
  box(0xd5cbb3,x,y+.18*h,a,.004,.041,w*.72,.001)
  box(0xb99865,x,y-.33*h,a,.004,.003,w*.87)
  edge+=w
 }
 // Ringed porcelain, inspired by the separate breakfast photograph.
 const x=1.784,b=12.342
 const profile=[[0,0],[.061,0],[.083,.012],[.083,.016],[.04,.009],[.031,.009],
  [.03,.017],[.044,.071],[.044,.08],[.04,.08],[.036,.051],[0,.051]]
 solid(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),36),ivory,x,1.322,b)
 rod(0x493226,x,1.376,b,.036,.005)
 solid(new T.TorusGeometry(.044,.0018,6,36),0x4e655d,x,1.396,b,Math.PI/2)
 bend([[x,1.388,b+.041],[x,1.385,b+.067],[x,1.363,b+.061],[x,1.352,b+.033]],.005,ivory)
}
