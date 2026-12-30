"""Witness the continuous shot, pause while moving, inspect final archive transition."""
from controls import choose
import sys,subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':720})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 if len(sys.argv)>1:
  bundle=subprocess.check_output(['git','show',sys.argv[1]+':apollo/app.js'])
  p.route('**/app.js',lambda route:route.fulfill(body=bundle,content_type='text/javascript'))
 p.goto('http://localhost:8158/')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 p.evaluate("""()=>{
  const c=document.querySelector('canvas')
  window.framesSeen=[]
  new MutationObserver(()=>{
   const t=Number(c.dataset.passenger)
   if(t>=11&&t<20)framesSeen.push([t,performance.now(),c.width,c.height])
  }).observe(c,{attributes:true,attributeFilter:['data-passenger']})
 }""")
 for _ in range(7):choose(p,'#forward')
 def phase(seconds,label):
  p.wait_for_function("n=>Number(document.querySelector('canvas').dataset.passenger)>n",arg=seconds,timeout=60000)
  print('actual',p.locator('canvas').get_attribute('data-passenger'))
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
 frames=p.evaluate('window.framesSeen')
 print(frames)
 assert len(frames)>1
 print('observed draws/s',1000*(len(frames)-1)/(frames[-1][1]-frames[0][1]))
 choose(p,"#restart")
 assert p.locator("#headline").inner_text()=="Before dawn"
 assert not errors,errors
