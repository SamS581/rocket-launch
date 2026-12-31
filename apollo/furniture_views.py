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
 def turn(dx,dy):
  p.mouse.move(550-dx/2,340);p.mouse.down();p.mouse.move(550+dx/2,340+dy);p.mouse.up()
 def look(dx,dy,name):
  turn(dx,dy);shot(name);turn(-dx,-dy)
 def read():
  return p.locator('canvas').evaluate('c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]')
 def walk(limit):
  a=read()
  p.keyboard.down('w')
  p.wait_for_function("limit=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<limit",arg=limit,timeout=90000)
  p.keyboard.up('w')
  end=read()
  print(a,end,1000*(end[1]-a[1])/(end[0]-a[0]),flush=True)
  assert a[2]!=end[2]
 shot('Start')
 look(320,110,'Approach')
 look(-315,122,'Seat')
 walk(12.5)
 look(-302,91,'Row')
 walk(10.95)
 look(1047,45,'Counter')
 walk(8.62)
 look(1047,0,'Return')
