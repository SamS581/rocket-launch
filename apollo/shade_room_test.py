"""Use ordinary keyboard navigation from the portable start page."""
from playwright.sync_api import sync_playwright
from controls import choose
import sys,json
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
 def read():
  return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 for threshold,name in [(3.25,'Gallery'),(.33,'Room'),(-1.625,'Rim')]:
  a=read()
  p.keyboard.down('w')
  if name=="Room":
   p.wait_for_timeout(600)
   moving=read()
   print("Moving width",moving[3])
  p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z",arg=threshold,timeout=75000)
  p.keyboard.up('w')
  p.wait_for_function("w=>document.querySelector('canvas').width===w",arg=a[3])
  end=read()
  if name=='Room':
   result=dict(start=a,moving=moving,end=end,drawsPerSecond=1000*(end[1]-a[1])/(end[0]-a[0]))
   print(result,flush=True)
   assert end[1]>a[1] and a[2]!=end[2]
   with open('evidence/'+sys.argv[1]+'.json','w') as out:json.dump(result,out,indent=2)
  shot(name)
  if name=='Room':
   for delta,label in [(-355,'Cabinet'),(620,'Stand'),(-265,None)]:
    # Drag from the same eye position. The three yaw changes cancel.
    p.mouse.move(410,350);p.mouse.down();p.mouse.move(410+delta,350);p.mouse.up()
    if label:shot(label)
 choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.board==='inside'",timeout=55000)
 p.wait_for_function("Number(document.querySelector('canvas').dataset.passenger)>3",timeout=50000)
 assert not errors,errors
 print('Inside and seated')
