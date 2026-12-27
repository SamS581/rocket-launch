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
 for threshold,name in [(3.25,'Gallery'),(.33,'Room'),(-1.625,'Rim')]:
  p.keyboard.down('w')
  p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z",arg=threshold,timeout=75000)
  p.keyboard.up('w')
  shot(name)
  if name=='Room' and sys.argv[1] in ('newWhite','bayOld','bayNew'):
   for delta,label in [(-355,'Cabinet'),(620,'Stand'),(-265,None)]:
    # Drag from the same eye position. The three yaw changes cancel.
    p.mouse.move(410,350);p.mouse.down();p.mouse.move(410+delta,350);p.mouse.up()
    if label:shot(label)
 choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.board==='inside'",timeout=55000)
 p.wait_for_function("Number(document.querySelector('canvas').dataset.passenger)>3",timeout=50000)
 assert not errors,errors
 print('Inside and seated')
