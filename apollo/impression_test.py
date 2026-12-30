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
 for i in range(2):p.keyboard.press('v')
 shot('Trail')
 def read():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 start=read()
 p.keyboard.down('w')
 p.wait_for_function('Number(document.querySelector("canvas").dataset.eye.split(",")[2])<3.45')
 p.keyboard.up('w')
 end=read()
 print(start,end,1000*(end[1]-start[1])/(end[0]-start[0]),flush=True)
 shot('Step')
 p.mouse.move(420,110);p.mouse.down();p.mouse.move(420,375);p.mouse.up()
 shot('Boot')
 p.mouse.move(30,360);p.mouse.down();p.mouse.move(1077,260);p.mouse.up()
 shot('Back')
