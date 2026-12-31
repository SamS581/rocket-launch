import sys
import subprocess
from pathlib import Path
for name in ['Flag','Soil','Crossing','Close','Look']:
 if Path('evidence',sys.argv[1]+name+'.jpg').exists():
  raise SystemExit('Choose a fresh capture prefix')
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 # Fixed frame increments for matched stills only. Keep real input and renderer.
 if '--match' in sys.argv:
  p.add_init_script("""{
   const frame=window.requestAnimationFrame.bind(window)
   let prior=-1,clock=0
   window.requestAnimationFrame=callback=>frame(t=>{
    if(t!==prior){prior=t;clock+=125}
    callback(clock)
   })
  }""")
 if '--prior' in sys.argv:
  source=subprocess.check_output(['git','show','eb81478:apollo/app.js'])
  p.route('**/apollo/app.js',lambda r:r.fulfill(body=source,content_type='application/javascript'))
 p.goto('http://localhost:8158/'+sys.argv[2]+'#moon',timeout=90000)
 p.wait_for_selector('body[data-ready=yes][data-grains=ready][data-blanket=ready]',timeout=90000)
 def shot(name):
  p.wait_for_timeout(4100)
  print(name,p.locator('canvas').get_attribute('data-eye'),errors,flush=True)
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=94)
  assert not errors,errors
 def tilt(d):
  p.mouse.move(550,200);p.mouse.down();p.mouse.move(550,200+d);p.mouse.up()
 def walk(target):
  p.evaluate("""target=>{
   const c=document.querySelector('canvas')
   const stop=new MutationObserver(()=>{
    if(+c.dataset.eye.split(',')[2]<target){
     window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',key:'w'}))
     stop.disconnect()
    }
   })
   stop.observe(c,{attributes:true,attributeFilter:['data-eye']})
  }""",target)
  def read():return p.locator('canvas').evaluate("c=>[performance.now(),+c.dataset.frames,c.dataset.eye]")
  a=read()
  p.keyboard.down('w')
  p.wait_for_function("z=>+document.querySelector('canvas').dataset.eye.split(',')[2]<z",arg=target,timeout=60000)
  p.keyboard.up('w')
  b=read()
  print(a,b,1000*(b[1]-a[1])/(b[0]-a[0]))
 shot('Flag')
 tilt(152);shot('Soil')
 walk(5.1);shot('Crossing')
 walk(3.6);shot('Close')
 tilt(-152);shot('Look')
