from controls import choose
"""Verify passenger movement, looking, replay and skipping on the portable route."""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 errors=[]
 p.on("console",lambda msg: errors.append(msg.text[:400]) if msg.type=="error" else None)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/Apollo11.html')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for i in range(3):choose(p,'#forward')
 def progress(value):
  p.wait_for_function("u=>Number(document.querySelector('canvas').dataset.ride)>u",arg=value)
 def shot(name):
  p.screenshot(path='evidence/'+name+'.jpg',quality=94)
 progress(.22);shot('window')
 p.mouse.move(600,400);p.mouse.down();p.mouse.move(260,443);p.mouse.up()
 progress(.24);shot('aisle')
 choose(p,'#forward')
 assert p.locator('#headline').inner_text()=='Pad 39A'
 choose(p,'#back')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ride)<.2")
 choose(p,'#forward');choose(p,'#forward')
 choose(p,"#forward")
 assert p.locator('#title').inner_text()=='The White Room'
 assert not errors,errors
