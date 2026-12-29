// Bundle with esbuild --platform=node before running.
import assert from 'node:assert/strict'
import {knee} from './dusted_cloth.js'
for(const s of [-1,1]){
 let bounds
 knee(s,null,g=>{
  g.computeBoundingBox()
  bounds=g.boundingBox
 })
 assert.ok(bounds.min.y>.35 && bounds.max.y<.64,'gather must stay at knee height')
 assert.ok(bounds.max.y-bounds.min.y>.23,'gather collapsed')
 assert.ok(bounds.min.z>-.15 && bounds.max.z<.18,'gather escaped trouser leg')
 assert.ok(Math.abs(bounds.max.x+bounds.min.x-.26*s)<.04,'off center')
}
