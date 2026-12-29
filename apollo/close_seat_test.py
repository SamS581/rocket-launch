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
 p.on('console',lambda m:errors.append(m.text[:200]) if m.type=='error' else None)
 p.goto('http://localhost:8158/'+(sys.argv[2] if len(sys.argv)>2 else 'Apollo11.html'),timeout=90000)
 p.wait_for_selector('body[data-ready=yes]',timeout=90000)
 for i in range(2):choose(p,'#forward')
 def shot(name):
  p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='0'")
  p.wait_for_timeout(450)
  print(name,p.locator('canvas').get_attribute('data-eye'),flush=True)
  p.screenshot(path='evidence/'+label+name+'.jpg',quality=95)
  assert not errors,errors
 shot('Start')
 def drag(dx,dy):
  p.mouse.move(550,320);p.mouse.down();p.mouse.move(550+dx,320+dy);p.mouse.up()
 drag(-331,132)
 shot('Chair')
 drag(331,-132)
 def sample():return p.locator("canvas").evaluate("c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]")
 start=sample()
 p.keyboard.down('w')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<11.9")
 p.keyboard.up('w')
 end=sample()
 print(start,end,1000*(end[1]-start[1])/(end[0]-start[0]),flush=True)
 drag(-269,109)
 shot('Second')
 drag(269,-109)
 shot('Door')
 p.keyboard.down('w')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<11.08")
 p.keyboard.up('w')
 p.keyboard.down('a')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[0])<-.57")
 p.keyboard.up('a')
 drag(-224,61)
 shot('Seated')
 drag(0,134)
 shot('Sleeve')
