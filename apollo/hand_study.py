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
 for i in range(4):p.keyboard.press('v')
 shot('Suit')
 def read():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 start=read()
 p.keyboard.down('w')
 p.wait_for_function('Number(document.querySelector("canvas").dataset.eye.split(",")[2])<1.27')
 p.keyboard.up('w')
 end=read()
 import json
 assert end[1]>start[1] and end[2]!=start[2]
 with open("evidence/"+sys.argv[1]+".json","w") as f:json.dump(dict(start=start,end=end,drawsPerSecond=1000*(end[1]-start[1])/(end[0]-start[0])),f,indent=2)
 shot('Near')
 for _ in range(4):p.keyboard.press('ArrowUp')
 shot('Glass')
 for _ in range(10):p.keyboard.press('ArrowDown')
 shot('Hands')
 for _ in range(7):p.keyboard.press('ArrowDown')
 shot('Rest')
