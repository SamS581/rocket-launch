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
 if label in ['VistaBefore','CabinBase']:
  data=subprocess.check_output(['git','show',('9537318' if label=='CabinBase' else 'b69475a')+':apollo/app.js'])
  p.route('**/app.js',lambda r:r.fulfill(body=data,content_type='application/javascript'))
 p.goto('http://localhost:8158/index.html#moon',timeout=90000)
 p.wait_for_selector('body[data-ready=yes]',timeout=90000)
 p.evaluate("""()=>{
  const c=document.querySelector('canvas')
  window.stills=[]
  window.count=0
  const obs=new MutationObserver(()=>{
   const t=Number(c.dataset.windowTime)
   if(!(t>0))return
   window.count++
   if(t>=[.24,.54,.82][stills.length]){
    stills.push([t,c.dataset.lean,count,performance.now(),c.toDataURL('image/jpeg',.95)])
    if(stills.length===3)obs.disconnect()
   }
  })
  obs.observe(c,{attributes:true,attributeFilter:['data-window-time']})
 }""")
 for i in range(3):choose(p,'#back')
 p.wait_for_function('window.stills.length>=1',timeout=60000)
 p.keyboard.down('d')
 p.wait_for_function('window.stills.length>=2')
 p.keyboard.up('d')
 p.keyboard.down('a')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.lean)<=0")
 p.keyboard.up('a')
 p.wait_for_function('window.stills.length===3')
 frames=p.evaluate('window.stills')
 for name,(t,lean,n,ms,data) in zip(['Wide','Lean','Low'],frames):
  print(label,name,t,lean,n,ms,flush=True)
  Path('evidence/'+label+name+'.jpg').write_bytes(base64.b64decode(data.split(',')[1]))
 print('updates/s',1000*(frames[-1][2]-frames[0][2])/(frames[-1][3]-frames[0][3]),flush=True)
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
 p.wait_for_function("Number(document.querySelector('canvas').dataset.windowTime)>.2")
 p.screenshot(path='evidence/'+label+'Turn.jpg',quality=94)
 p.keyboard.press('Space')
 p.wait_for_function("headline.innerText==='Tranquility Base' && !album.hidden")
 assert not errors,errors
