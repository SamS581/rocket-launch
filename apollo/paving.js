import * as T from 'three'

// Interpret the separate slab edges and painted strip seen in S69-39956.
// Keep the apron at the established walking height.
export function apron(box){
 box(0x545660,0,-.13,0,33,.25,32)
 box(0x373937,0,.002,4.72,19,.018,7)
 for(let j=-6;j<6;j++){
  const left=Math.max(-9.5,j*1.8),right=Math.min(9.5,(j+1)*1.8)
  for(const [a,b] of [[1.22,3.32],[3.32,5.42],[5.42,8.22]])
   box(0xb4b2aa,(left+right)/2,.011,(a+b)/2,right-left-.009,.05,b-a-.009,.006)
 }
}

// Rob Tuytel, Poly Haven CC0. Match the 2 m concrete and 3 m asphalt scans.
export function paving(mesh,concrete){
 const name=concrete?'concrete_floor_02':'asphalt_02'
 const load=suffix=>{
  const file=name+'_'+suffix+'.jpg'
  const map=new T.TextureLoader().load(window.assets?.[file]||'assets/'+file)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=suffix==='diff'?2:1
  return map
 }
 const {position:p,uv}=mesh.geometry.attributes
 const size=concrete?2:3
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  // Offset adjacent pours so wear does not continue across the joint.
  const col=concrete?Math.floor(x/1.8):0,row=concrete?Math.min(2,Math.floor((z-1.22)/2.1)):0
  uv.setXY(i,x/size+.37*row+.13*col,-z/size+.29*col+.14*row)
 }
 const m=mesh.material
 m.map=load('diff')
 m.map.colorSpace=T.SRGBColorSpace
 m.normalMap=load('nor_gl')
 m.normalScale.setScalar(concrete?.52:.75)
 m.roughnessMap=load('arm')
 m.customProgramCacheKey=()=>name
}
