"""Witness the continuous shot, pause while moving, inspect final archive transition."""
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':720})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 import sys
 # Hold requestAnimationFrame timestamps at selected beats. No changes
 # to the bundled scene, camera, exposure or image output.
 p.evaluate("""()=>{
  const raf=requestAnimationFrame
  window.beat=null
  window.requestAnimationFrame=fn=>raf(t=>{
   const canvas=document.querySelector('canvas')
   const prior=Number(canvas?.dataset.passenger)
   if(Number.isFinite(prior)&&window.beat!==null){
    t=window.previousTime+1000*(window.beat-prior)
   }
   fn(t)
   if(canvas?.dataset.passenger!==undefined)window.previousTime=t
  })
 }""")
 for _ in range(7):choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.passenger!==undefined",timeout=90000)
 def capture(t,name):
  p.evaluate("t=>window.beat=t",t)
  p.wait_for_function("t=>Math.abs(Number(document.querySelector('canvas').dataset.passenger)-t)<.002",arg=t)
  p.wait_for_timeout(600)
  print(name,p.locator('canvas').get_attribute('data-passenger'),errors,flush=True)
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=96)
  assert not errors
 capture(3.6,'Turn')
 capture(10.8,'Open')
 capture(15,'Fade')
 capture(18,'Earth')
 p.mouse.move(540,340);p.mouse.down();p.mouse.move(468,364);p.mouse.up()
 capture(18.5,'Side')
