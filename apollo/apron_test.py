import sys
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/'+sys.argv[2]+'#moon',timeout=90000)
 p.wait_for_selector('body[data-ready=yes][data-grains=ready][data-blanket=ready]',timeout=90000)
 def shot(name):
  p.wait_for_timeout(4100)
  print(name,p.locator('canvas').get_attribute('data-eye'),errors,flush=True)
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=94)
  assert not errors,errors
 shot('Flag')
 for i in range(5):p.keyboard.press('v')
 for _ in range(5):p.keyboard.press('ArrowUp')
 shot('Field')
 p.mouse.move(550,300);p.mouse.down();p.mouse.move(150,300);p.mouse.up()
 shot('Plain')
 def read():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 start=read()
 p.keyboard.down('w')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[0])<-4.18")
 p.keyboard.up('w')
 end=read()
 print(start,end,1000*(end[1]-start[1])/(end[0]-start[0]),flush=True)
 shot('Near')
 for _ in range(8):p.keyboard.press('ArrowDown')
 shot('Low')
 # Continue past the transition between unchanged exhibit floor and outer mantle.
 for _ in range(11):p.keyboard.press('ArrowUp')
 p.keyboard.down('w')
 try:
  p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[0])<-9.3",timeout=60000)
 finally:
  p.keyboard.up('w')
 shot('Lip')
