"""Measure scene renders during real input rather than idle animation callbacks."""
from playwright.sync_api import sync_playwright
import json,sys
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=browser.new_page(viewport={'width':1040,'height':800})
 page.goto('http://localhost:8158/'+sys.argv[1]+'#moon')
 page.wait_for_selector('body[data-ready=yes]',timeout=90000)
 page.wait_for_function('!!document.querySelector("canvas").dataset.eye')
 page.keyboard.down('d')
 result=page.evaluate('''async()=>{
  const c=document.querySelector("canvas")
  const tick=()=>new Promise(requestAnimationFrame)
  await tick();await tick()
  const start=performance.now(),a=Number(c.dataset.frames),eye=c.dataset.eye
  while(Number(c.dataset.frames)-a<14 && performance.now()-start<30000)await tick()
  const ms=performance.now()-start, frames=Number(c.dataset.frames)-a
  return {start:eye,end:c.dataset.eye,width:c.width,height:c.height,ms,frames,drawsPerSecond:1000*frames/ms}
 }''')
 page.keyboard.up('d')
 print(result)
 assert result['frames']>=14 and result['start']!=result['end']
 open('evidence/'+sys.argv[2]+'Motion.json','w').write(json.dumps(result,indent=2)+'\n')
