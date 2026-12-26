from controls import choose
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 p.on('console',lambda m:print(m.text[:280],flush=True))
 p.goto('http://localhost:8158/'+(sys.argv[1] if len(sys.argv)>1 else 'apollo/#moon'))
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 def shot(name):
  p.wait_for_timeout(600)
  assert not errors,errors
  p.screenshot(path='evidence/'+name+'.jpg',quality=92)
  print(name,flush=True)
 p.evaluate('window.ts=[];requestAnimationFrame(function tick(t){ts.push(t);requestAnimationFrame(tick)})')
 p.wait_for_timeout(3700);shot('flag')
 p.keyboard.down('d')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[0])>0.78",timeout=60000)
 p.keyboard.up('d')
 print('translated eye',p.locator('canvas').get_attribute('data-eye'))
 shot('translated')
 choose(p,'#reset');p.wait_for_timeout(3800);choose(p,'#next');shot('eagle')
 choose(p,'#next');shot('dust')
 choose(p,'#photo');shot('archive')
 choose(p,'#photo');choose(p,'#next');shot('return')
 choose(p,"#next");shot("visor")
 p.wait_for_function("Number(document.querySelector('canvas').dataset.pose)>.94");shot('gesture')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.pose)<.04");shot('lowered')
 print('draws',p.locator('canvas').get_attribute('data-frames'))
