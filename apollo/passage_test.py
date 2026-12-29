"""Check the passenger camera and timed handoff through the served site."""
import sys
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':760})
 errors=[]
 p.on('pageerror',lambda error:errors.append(str(error)))
 p.on('console',lambda msg:errors.append(msg.text[:200]) if msg.type=='error' else None)
 p.goto('http://localhost:8158/'+sys.argv[2])
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for _ in range(5):choose(p,'#forward')
 def phase():return float(p.locator('canvas').get_attribute('data-ascent'))
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ascent)>.24")
 p.keyboard.press('Escape')
 p.wait_for_selector('dialog[open]')
 a=phase()
 p.wait_for_timeout(1100)
 assert phase()==a
 p.keyboard.press('Escape')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ascent)>.43")
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ascent)===1")
 p.wait_for_function("document.getElementById('title').textContent==='The White Room'")
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])>11")
 print('landing eye',p.locator('canvas').get_attribute('data-eye'))
 p.wait_for_timeout(3900)
 p.screenshot(path="evidence/"+sys.argv[1]+"Landing.jpg",quality=94)
 def read():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height,Number(c.dataset.triangles)]")
 start=read()
 p.keyboard.down('w')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<9.5")
 p.keyboard.up('w')
 print('walk eye',p.locator('canvas').get_attribute('data-eye'))
 end=read()
 print(start,end,1000*(end[1]-start[1])/(end[0]-start[0]))
 def view(name):
  p.wait_for_timeout(850)
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=94)
  assert not errors,errors
 p.wait_for_timeout(3600)
 view('Ahead')
 def drag(x,y):
  p.mouse.move(50,80);p.mouse.down();p.mouse.move(50+x,80+y);p.mouse.up()
 drag(440,155)
 view('Coast')
 p.mouse.move(980,250);p.mouse.down();p.mouse.move(100,250);p.mouse.up()
 view('Inland')
