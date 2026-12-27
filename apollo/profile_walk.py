"""Isolate the cost of drawing each lunar layer at the flag viewpoint.
Only the test page sees this temporary bundle. Run in apollo with server on 8158.
"""
from pathlib import Path
import subprocess, os
from playwright.sync_api import sync_playwright

hook="""
window.bench=k=>{
 // Request a redraw without translating the camera.
 keys.add("ShiftLeft")
 scene.traverse(o=>{
  if(o.isMesh)o.visible=k!=="empty"&&!(k==="terrain"&&o.material===soil||k==="stones"&&stone.includes(o.material))
 })
 eagle.visible=k!=="eagle"
 suit.visible=k!=="suit"
}
"""
source=Path('main.js').read_text()
start=source.rindex('requestAnimationFrame(loop)')
bundle=subprocess.check_output(['../walk/node_modules/.bin/esbuild','--bundle'],
 input=(source[:start]+hook+source[start:]).encode(),env=dict(os.environ,NODE_PATH='../walk/node_modules'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 p.route('**/app.js',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
 p.goto('http://localhost:8158/apollo/#moon')
 p.wait_for_function("!!window.bench && document.body.dataset.grains==='ready' && document.body.dataset.ready==='yes'")
 p.wait_for_timeout(3000)
 for key in ['all','terrain','eagle','stones','suit','empty','all']:
  print(key,p.evaluate('''async key=>{
   const c=document.querySelector('canvas')
   const tick=()=>new Promise(requestAnimationFrame)
   bench(key);await tick();await tick();await tick()
   let t=performance.now()
   for(let i=0;i<10;i++)await tick()
   return [(performance.now()-t)/10,c.dataset.triangles]
  }''',key),flush=True)
