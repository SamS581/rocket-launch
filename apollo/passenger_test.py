"""Witness the continuous shot, pause while moving, inspect final archive transition."""
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':720})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for _ in range(7):choose(p,'#forward')
 def phase(seconds,label):
  p.wait_for_function("n=>Number(document.querySelector('canvas').dataset.passenger)>n",arg=seconds,timeout=60000)
  p.screenshot(path='evidence/'+label+'.jpg',quality=94)
  print(label,flush=True)
 phase(4,'seated')
 phase(7,'departure')
 p.keyboard.press('Escape')
 p.wait_for_selector('#options[open]')
 a=p.locator('canvas').get_attribute('data-passenger')
 p.wait_for_timeout(1350)
 assert p.locator('canvas').get_attribute('data-passenger')==a
 p.keyboard.press('Escape')
 phase(10,'daylight')
 phase(17,'earthWindow')
 p.wait_for_function("headline.innerText==='Liftoff' && !album.hidden")
 choose(p,"#restart")
 assert p.locator("#headline").inner_text()=="Before dawn"
 assert not errors,errors
