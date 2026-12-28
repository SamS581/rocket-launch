import * as T from 'three'
import {studioSet} from './studio_set.js'
import {writeFileSync} from 'node:fs'
globalThis.location={search:''}
globalThis.matchMedia=()=>({matches:true})
globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})}
const room=new T.Scene(),pieces=studioSet(room),data=[]
const write=a=>data.push(Buffer.from(a.buffer))
for(const g of pieces.concat(room.children.filter(m=>m.isMesh&&!m.material.transparent).map(m=>m.geometry.clone().translate(...m.position.toArray())))){
 const p=g.attributes.position,n=g.attributes.normal
 console.error(p.count,g.index.count)
 write(new Uint32Array([p.count,g.index.count]))
 write(p.array);write(n.array);write(new Uint32Array(g.index.array))
}
writeFileSync(process.argv[2],Buffer.concat(data))
