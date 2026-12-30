"""Run from apollo with the repository served on port 8158."""
from controls import choose
from playwright.sync_api import sync_playwright
import sys
label=sys.argv[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 p.set_default_timeout(150000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:1400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/'+(sys.argv[2] if len(sys.argv)>2 else 'Apollo11.html'),timeout=90000)
 p.wait_for_selector('body[data-ready=yes]',timeout=90000)
 for i in range(2):choose(p,'#forward')
 p.wait_for_function("!!document.querySelector('canvas').dataset.eye",timeout=60000)
 assert not errors,errors
 def shot(name):
  p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='0'")
  p.wait_for_timeout(450)
  print(name,p.locator('canvas').get_attribute('data-eye'),flush=True)
  p.screenshot(path='evidence/'+label+name+'.jpg',quality=95)
  assert not errors,errors
 import json
 def walk(z):
  if z>0:
   # Release W at the first eligible rendered position without a browser round trip.
   z=7.4 if z>6 else 4.70 if z>4 else z
   p.evaluate("""limit=>{
    const canvas=document.querySelector('canvas')
    const stop=new MutationObserver(()=>{
     if(Number(canvas.dataset.eye.split(',')[2])<limit){
      window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',key:'w'}))
      stop.disconnect()
     }
    })
    stop.observe(canvas,{attributes:true,attributeFilter:['data-eye']})
   }""",z)
  p.keyboard.down('w')
  p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z+1.7",arg=z)
  width=p.locator("canvas").evaluate("c=>c.width")
  p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z",arg=z,timeout=65000)
  p.keyboard.up('w')
  p.wait_for_function("w=>document.querySelector('canvas').width===w",arg=initial)
  return width
 initial=p.locator("canvas").evaluate("c=>c.width")
 walk(7.5)
 def turn(dx,dy=0):
  p.mouse.move(550-dx/2,330);p.mouse.down()
  p.mouse.move(550+dx/2,330+dy);p.mouse.up()
 shot('Steps')
 turn(-386,18);shot('Across');turn(386,-18)
 def read():
  return p.locator('canvas').evaluate('c=>[performance.now(),Number(c.dataset.frames),c.dataset.eye,c.width,c.height]')
 a=read()
 moving=walk(4.85)
 end=read()
 result=dict(start=a,movingWidth=moving,end=end,drawsPerSecond=1000*(end[1]-a[1])/(end[0]-a[0]))
 print(result,flush=True)
 assert end[1]>a[1] and a[2]!=end[2]
 with open('evidence/'+label+'.json','w') as out:json.dump(result,out,indent=2)
 shot('Pavement')
 turn(465,0);shot('East');turn(-465,0)
 turn(-524,-47);shot("Gallery");turn(524,47)
 walk(2.6)
 turn(-386,18);shot('West')
 turn(-138,-65);shot("Lobby");turn(1048,0);shot("Opposite");turn(-910,65)
 turn(-306,39);shot('Verge')
 turn(-355,-112);shot('Return')
