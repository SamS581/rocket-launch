import {whiteRoom} from './white_room.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'

// Original stage sets, with a deliberately compressed walkout.
export function interior({room,box,rod,solid,sign},pad){
 const paint=0xece8dc,steel=0x80878a,seal=0x303638,seat=0xbab4a4
 const floor=pad?0:.55,end=pad?-3:7.8,mid=end+3.5
 const half=pad?1.47:3
 box(0x676c6c,0,floor-.06,mid,half*2,.12,7.1)
 box(paint,0,floor+3.1,mid,half*2,.18,7.1)
 if(!pad)box(paint,0,floor+1.5,end+7,half*2,3,.13)
 for(let j=0;j<12;j++){
  const z=end+.3+j*.58
  box(steel,0,floor+2.995,z,half*2,.016,.022)
  for(let k=-Math.floor(half/.58);k<half/.58;k++)
   box((k+j)%2?0x999993:0x93938d,k*.58+.29,floor+.002,z,.576,.01,.576)
 }
 for(const s of [-1,1]){
  box(paint,s*half,floor+1.5,mid,.1,3,7)
  box(seal,s*(half-.057),floor+.09,mid,.04,.18,7)
  for(let i=0;i<7;i++){
   const z=end+.5+i
   box(steel,s*(half-.06),floor+1.52,z,.02,3,.018)
   if(!pad){
    box(0xd7d6ce,s*2.68,1.87,z,.55,2.5,.97,.02)
    box(seal,s*2.395,1.81,z+.33,.025,.21,.061)
    for(let n=0;n<5;n++)box(steel,s*2.396,2.83+n*.035,z,.02,.012,.37)
   }else if(i>=4){
    rod(steel,s*1.34,1.5,z,.04,3)
    for(const y of [.86,2.45])box(paint,s*1.28,y,z,.22,.14,.99,.04)
   }
  }
  if(!pad){
   box(paint,s*2.16,2.05,end,1.69,3,.14)
   box(steel,s*1.29,2.04,end,.09,3,.23)
   for(const z of [10,12.7]){
    const x=s*1.56
    box(seal,x,.68,z,.76,.22,.82,.05)
    box(seat,x,1,z,.84,.31,.91,.108)
    solid(new RoundedBoxGeometry(.82,1.13,.18,3,.072),seat,x,1.61,z+.49,-.24)
    box(paint,x,1.97,z+.56,.69,.38,.22,.1)
    for(const t of [-1,1]){
     rod(steel,x+t*.44,1,z,.029,.68)
     box(seat,x+t*.44,1.34,z,.15,.14,.86,.056)
    }
    box(seat,x,.94,z-.58,.75,.21,.39,.06)
   }
  }
 }
 for(const dz of [1.4,4.95]){
  const z=end+dz
  box(steel,0,floor+2.95,z,1.24,.09,1.84)
  for(let i=-2;i<=2;i++){
   const tube=new T.Mesh(new T.BoxGeometry(.135,.035,1.72),new T.MeshBasicMaterial({color:0xfff9df}))
   tube.position.set(.222*i,floor+2.89,z);room.add(tube)
  }
  const bulb=new T.PointLight(pad?0xffe3c0:0xfff8e6,pad?5.4:9,5)
  bulb.position.set(0,floor+2.71,z);room.add(bulb)
 }
 if(!pad){
  box(paint,0,3.31,end,2.6,.48,.16)
  sign('EXIT',.54,.17,0,3.27,end+.1)
  box(seal,0,.46,7.41,2.64,.17,.75)
  return
 }
 whiteRoom({room,box,rod,solid})
}
