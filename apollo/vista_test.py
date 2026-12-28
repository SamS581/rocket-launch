"""Enter the cinematic chapter via Back from the existing Moon shortcut."""
from controls import choose
from pathlib import Path
import sys,subprocess
label=sys.argv[1]
import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 if label=='VistaBefore':
  data=subprocess.check_output(['git','show','b69475a:apollo/app.js'])
  p.route('**/app.js',lambda r:r.fulfill(body=data,content_type='application/javascript'))
 p.goto('http://localhost:8158/index.html#moon',timeout=90000)
 p.wait_for_selector('body[data-ready=yes]',timeout=90000)
 for i in range(3):choose(p,'#back')
 def phase(t,name):
  p.wait_for_function('v=>Number(document.querySelector("canvas").dataset.windowTime)>v',arg=t,timeout=45000)
  print(name,p.locator('canvas').get_attribute('data-window-time'),errors,flush=True)
  if name=='windowLow':
   # Capture the live WebGL frame before the browser advances to the still.
   p.wait_for_function("!!window.lowFrame")
   Path('evidence/'+label+'windowLow.jpg').write_bytes(base64.b64decode(p.evaluate('window.lowFrame').split(',')[1]))
  else:
   p.screenshot(path='evidence/'+label+name+'.jpg',quality=94)
   assert p.locator('#album').is_hidden()
  assert not errors,errors
 p.evaluate("""()=>{
  const c=document.querySelector('canvas')
  const observer=new MutationObserver(()=>{
   if(Number(c.dataset.windowTime)>.8){
    window.lowFrame=c.toDataURL('image/jpeg',.94)
    observer.disconnect()
   }
  })
  observer.observe(c,{attributes:true,attributeFilter:['data-window-time']})
 }""")
 phase(.19,'windowWide')
 p.keyboard.press('Escape')
 t=p.locator('canvas').get_attribute('data-window-time')
 p.wait_for_timeout(950)
 assert t==p.locator('canvas').get_attribute('data-window-time')
 p.keyboard.press('Escape')
 p.keyboard.down('d')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.lean)>.12")
 p.keyboard.up('d')
 phase(.39,'windowLean')
 p.keyboard.down('a')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.lean)<=0")
 p.keyboard.up('a')
 phase(.8,'windowLow')
 p.wait_for_function("headline.innerText==='Tranquility Base' && !album.hidden",timeout=30000)
 choose(p,'#forward');choose(p,'#forward')
 p.keyboard.down('d')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[0])>.6")
 p.keyboard.up('d')
 print('Walk',p.locator('canvas').get_attribute('data-eye'),flush=True)
 assert not errors,errors
 # Return via the same controls, look across the cabin and skip the scene.
 for i in range(3):choose(p,'#back')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.windowTime)<.4")
 p.mouse.move(320,400);p.mouse.down();p.mouse.move(560,505);p.mouse.up()
 phase(.2,'windowTurn')
 p.keyboard.press('Space')
 p.wait_for_function("headline.innerText==='Tranquility Base' && !album.hidden")
 assert not errors,errors
