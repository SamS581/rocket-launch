"""Serve repo on 8158. Optionally supply a baseline HTML file and label."""
from playwright.sync_api import sync_playwright
import sys,json
from pathlib import Path
label=sys.argv[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 p.goto("http://localhost:8158/"+(sys.argv[2] if len(sys.argv)>2 else "Apollo11.html")+"#moon",timeout=90000)
 p.wait_for_selector('body[data-ready=yes][data-grains=ready]',timeout=90000)
 p.wait_for_timeout(4000)
 def shot(name):
  p.screenshot(path='evidence/'+label+name+'.png')
 shot('Forward')
 results=[]
 for _ in range(2):
  p.keyboard.down('d')
  result=p.evaluate('''async()=>{
   const c=document.querySelector("canvas")
   const tick=()=>new Promise(requestAnimationFrame)
   await tick();await tick()
   const start=performance.now(),a=Number(c.dataset.frames),eye=c.dataset.eye
   while(Number(c.dataset.frames)-a<14 && performance.now()-start<30000)await tick()
   const ms=performance.now()-start, frames=Number(c.dataset.frames)-a
   return {start:eye,end:c.dataset.eye,width:c.width,height:c.height,ms,frames,drawsPerSecond:1000*frames/ms}
  }''')
  p.keyboard.up('d')
  print(result)
  assert result['frames']>=14 and result['start']!=result['end']
  results.append(result)
  p.keyboard.press('Escape');p.click('#reset')
  p.wait_for_timeout(1000)
 Path('evidence/'+label+'.json').write_text(json.dumps(results,indent=2)+'\n')
 p.keyboard.press('v');p.keyboard.press('v')
 p.wait_for_timeout(4300)
 shot('Ground')
 p.keyboard.press('Escape')
 dialog=p.get_by_role('dialog',name='Journey options')
 dialog.wait_for()
 assert p.evaluate("document.activeElement.id==='resume'")
 p.keyboard.press('Tab')
 assert p.evaluate("document.activeElement.id==='sound'")
 p.keyboard.press('Escape')
 dialog.wait_for(state='hidden')
