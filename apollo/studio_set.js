import {worktable} from './worktable.js'
import {drape} from './drape.js'
import {linenRoom} from './linen_room.js'
import {runner} from './runners.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {preparation} from './preparation.js'
import {trim} from './trim.js'

// Shared geometry for the interactive room and offline light transport.
export function studioSet(room){
 const groups=[[],[]]
 function solid(g,c,x,y,z,rx=0,ry=0,rz=0){
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  g.deleteAttribute('uv')
  if(!g.index)g=mergeVertices(g,.00001)
  const tone=new T.Color(c),p=g.attributes.position
  // Back cushions arrive in room coordinates. Keep the fabric fixed
  // to the panel as its corners curl away from the viewer.
  const relief=new Float32Array(p.count*2)
  if(c===0xe6dfcc&&x===0&&z===0){
   g.computeBoundingBox()
   const high=g.boundingBox.min.y>1.65
   const right=p.getX(0)>0
   const near=p.getZ(0)>11
   for(let i=0;i<p.count;i++){
    const u=(p.getX(i)-(right?1.56:-1.56))/(high?.936:.736)
    const v=(p.getY(i)-(high?1.987:1.464))/(high?.584:.616)
    relief[i*2]=.5*((right?1:0)+.5+T.MathUtils.clamp(u,-.48,.48))
    relief[i*2+1]=.5*((high!==near?1:0)+.5+T.MathUtils.clamp(v,-.48,.48))
   }
  }
  g.setAttribute('gather',new T.BufferAttribute(relief,2))
  // Keep the finish independent of the baked light level.
  const finish=c===0xa5978c||c===0xcebfab?1:c===0xe6dfcc?2:
   [0x89949c,0x9fa9b1,0x979fa2,0xc5cdcb].includes(c)?3:0
  g.setAttribute('finishId',new T.BufferAttribute(new Uint8Array(p.count).fill(finish),1))
  const colors=new Float32Array(p.count*3)
  for(let j=0;j<p.count;j++)tone.toArray(colors,j*3)
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  groups[+(p.getX(0)>0)].push(g)
 }
 function box(c,x,y,z,w,h,d,r=0,ry=0){
  const soft=c===0xa5978c||c===0xe6dfcc
  const g=r?new RoundedBoxGeometry(w,h,d,soft?4:2,r):new T.BoxGeometry(w,h,d)
  if(soft&&r){
   // Ease the long flat upholstered faces and gather at the corners.
   const p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),v=p.getZ(i),u=2*v/d
    const bend=(1-u*u)*(.008+.003*Math.sin(16*u+8*x))
    p.setXYZ(i,a+bend*a/w,b+.012*b/h*(1-u*u),v+.003*Math.cos(32*b+21*a))
   }
   g.computeVertexNormals()
  }
  solid(g,c,x,y,z,0,ry)
 }
 function rod(c,x,y,z,r,h,rx=0,rz=0){
  solid(new T.CylinderGeometry(r,r,h,16),c,x,y,z,rx,0,rz)
 }
 const api={room,solid,box,rod}
 preparation(api,true)
 // Keep the occupied chair fixed. Give each empty back a distinct
 // recline around the same seat crease, including its welt and piping.
 for(const g of groups.flat()){
  g.computeBoundingBox()
  const b=g.boundingBox,center=b.getCenter(new T.Vector3())
  const z=center.z>11?12.7:10
  if(center.x<0&&z===10)continue
  if(Math.abs(center.x)>2.04||b.max.y<1.72||center.z>z-.19)continue
  const angle=center.x<0?-.131:z===10?-.238:-.045
  g.translate(0,-1.14,.25-z).rotateX(angle).translate(0,1.14,z-.25)
 }
 runner(solid,-1.56,12.7,1,.387,.851)
 runner(solid,1.56,10,-1,.48,1.003)
 trim(api,false,true)
 linenRoom(api)
 worktable(api)
 drape(api)
 for(const x of [-1.56,1.56])for(const z of [10,12.7]){
  if(x>0&&z>12)continue
  // Binding around the turned-under front pad.
  for(const h of [.834,1.018]){
   const path=new T.CatmullRomCurve3([[-.372,.014],[-.367,.073],[-.321,.099],[0,.099],[.321,.099],[.367,.073],[.372,.014]]
    .map(([a,b])=>new T.Vector3(x+a,h,z+.51+b-.234*(h-.924)+.003*Math.cos(32*(h-.924)+21*a))))
   solid(new T.TubeGeometry(path,30,.004,6),0x887968,0,0,0)
  }
 }
 return groups.map(group=>mergeGeometries(group))
}
