"""Use ordinary keyboard navigation from the portable start page."""
from playwright.sync_api import sync_playwright
from controls import choose
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:500]) if m.type=='error' else None)
 p.goto('http://localhost:8158/'+(sys.argv[2] if len(sys.argv)>2 else 'Apollo11.html'),timeout=90000)
 p.wait_for_selector('body[data-ready=yes][data-museum=yes]',timeout=90000)
 for _ in range(6):choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.eye?.endsWith('11.930')",timeout=60000)
 def shot(name):
  p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='0'")
  p.wait_for_timeout(400)
  print(name,p.locator('canvas').get_attribute('data-eye'),flush=True)
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=95)
  assert not errors,errors
 import json
 shot("Gate")
 def read():
  return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 a=read()
 p.keyboard.down("w")
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<8.56",timeout=70000)
 p.keyboard.up("w")
 end=read()
 assert end[1]>a[1] and a[2]!=end[2]
 result=dict(start=a,end=end,drawsPerSecond=1000*(end[1]-a[1])/(end[0]-a[0]))
 print(result,flush=True)
 with open('evidence/'+sys.argv[1]+'.json','w') as out:json.dump(result,out,indent=2)
 shot("Walk")
 p.mouse.move(170,250);p.mouse.down();p.mouse.move(750,357);p.mouse.up()
 shot("Coast")
