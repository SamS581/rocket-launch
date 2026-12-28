"""Run from apollo with the repository served on port 8158."""
from controls import choose
from playwright.sync_api import sync_playwright
import sys
label=sys.argv[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:1400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/'+(sys.argv[2] if len(sys.argv)>2 else 'Apollo11.html'),timeout=90000)
 p.wait_for_selector('body[data-ready=yes]',timeout=90000)
 for i in range(2):choose(p,'#forward')
 p.wait_for_function("!!document.querySelector('canvas').dataset.eye",timeout=60000)
 assert not errors,errors
 def shot(name):
  p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='0'")
  p.wait_for_timeout(450)
  print(name,p.locator('canvas').get_attribute('data-eye'),flush=True)
  p.screenshot(path='evidence/'+label+name+'.jpg',quality=95)
  assert not errors,errors
 def read():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height,Number(c.dataset.triangles)]")
 for threshold,name in [(7.5,'Steps'),(4.85,'Pavement'),(2.85,'Entry'),(-.8,'Aisle')]:
  start=read()
  p.keyboard.down('w')
  if name=="Aisle":
   p.wait_for_function("()=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<.9")
   moving=read()
  p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z",arg=threshold,timeout=65000)
  p.keyboard.up('w')
  p.wait_for_function("w=>document.querySelector('canvas').width===w",arg=start[3])
  if name=="Aisle":
   import json
   end=read()
   with open("evidence/"+label+".json","w") as out:
    json.dump(dict(start=start,moving=moving,end=end,drawsPerSecond=1000*(end[1]-start[1])/(end[0]-start[0])),out,indent=2)
  shot(name)
 p.mouse.move(250,230);p.mouse.down();p.mouse.move(589,351);p.mouse.up()
 shot('Bench')
 p.mouse.move(589,351);p.mouse.down();p.mouse.move(250,230);p.mouse.up()
 p.keyboard.down('w')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2]) < -1.92",timeout=65000)
 p.keyboard.up('w')
 p.mouse.move(360,280);p.mouse.down();p.mouse.move(526,407);p.mouse.up()
 shot('Across')
 # Look back through the open doors to verify courtyard visibility.
 p.mouse.move(80,407);p.mouse.down();p.mouse.move(960,280);p.mouse.up()
 shot('Behind')
 choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.ride>0",timeout=30000)
 shot('Ride')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ride)>.45",timeout=30000)
 shot('Glance')
