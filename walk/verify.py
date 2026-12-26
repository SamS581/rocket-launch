from playwright.sync_api import sync_playwright
from pathlib import Path
import time
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':960,'height':600})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('response',lambda r:print(r.status,r.url,flush=True) if r.status>=400 else None)
 page.on('console',lambda msg:print(msg.text[:150],flush=True) if msg.type=='error' else None)
 page.goto('http://localhost:8124/index.html')
 for i in range(4):
  page.click('#go');page.wait_for_timeout(300);print(page.locator('#title').inner_text(),errors,flush=True)
 assert page.locator('#title').inner_text()=='Going up'
 page.click('#spatial')
 page.wait_for_url('**/walk/')
 page.evaluate('''window.ticks=[];requestAnimationFrame(function frame(t){ticks.push(t);requestAnimationFrame(frame)})''')
 def capture(name):
  print(name,errors,page.locator('#phase').inner_text(),flush=True)
  page.screenshot(path='../evidence/'+name+'.jpg',quality=90)
 page.wait_for_timeout(1500)
 capture('walk')
 assert not errors,errors
 page.keyboard.down('d');page.wait_for_timeout(600);page.keyboard.up('d')
 page.keyboard.down('w');page.wait_for_timeout(1700);page.keyboard.up('w')
 capture('translated')
 page.click('#act')
 page.wait_for_function("phase.innerText.includes('WHITE')",timeout=60000)
 capture('hatch')
 page.click('#act')
 page.wait_for_function("phase.innerText.includes('SEAT')",timeout=70000)
 capture('seated')
 page.mouse.move(700,300);page.mouse.down();page.mouse.move(330,330);page.mouse.up()
 page.wait_for_timeout(650)
 capture('companion')
 assert not errors,errors

 page.mouse.move(330,330);page.mouse.down();page.mouse.move(700,300);page.mouse.up()
 page.click('#sound')
 assert page.locator('#sound').inner_text()=='Sound off'
 page.click('#sound')
 page.mouse.click(257,410)
 page.wait_for_function("phase.innerText.includes('COUNTDOWN')",timeout=9000)
 page.wait_for_function("phase.innerText.includes('LIFTOFF')",timeout=60000)
 capture('flight3d')
 page.wait_for_function("phase.innerText.includes('ORBIT')",timeout=120000)
 capture('orbit3d')
 page.click('#act')
 assert 'Control' in page.locator('#line').inner_text()
 print('Mean callbacks/s',page.evaluate('1000*(ticks.length-1)/(ticks.at(-1)-ticks[0])'))
 page.click('#act')
 page.wait_for_function("phase.innerText.includes('ACCESS')")
 assert not errors,errors
