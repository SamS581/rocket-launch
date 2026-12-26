from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
packed = "--packed" in sys.argv
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':960,'height':600})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('response',lambda r:print(r.status,r.url,flush=True) if r.status>=400 else None)
 page.on('console',lambda msg:print(msg.text[:150],flush=True) if msg.type=='error' else None)
 page.goto('http://localhost:8124/'+('Kestrel-3D.html' if packed else 'index.html'))
 for i in range(4):
  page.click('#go');page.wait_for_timeout(300);print(page.locator('#title').inner_text(),errors,flush=True)
 assert page.locator('#title').inner_text()=='Going up'
 page.click('#spatial')
 if packed:
  page.wait_for_selector('iframe')
  game=page.frames[1]
  game.wait_for_selector('#act')
 else:
  page.wait_for_url('**/walk/')
  game=page.main_frame
 game.evaluate('''window.ticks=[];requestAnimationFrame(function frame(t){ticks.push(t);requestAnimationFrame(frame)})''')
 def capture(name):
  print(name,errors,game.locator('#phase').inner_text(),flush=True)
  page.screenshot(path='../evidence/'+name+'.jpg',quality=90)
 page.wait_for_timeout(1500)
 capture('walk')
 assert not errors,errors
 page.keyboard.down('d');page.wait_for_timeout(600);page.keyboard.up('d')
 page.keyboard.down('w');page.wait_for_timeout(1700);page.keyboard.up('w')
 capture('translated')
 game.click('#act')
 game.wait_for_function("phase.innerText.includes('WHITE')",timeout=60000)
 capture('hatch')
 game.click('#act')
 game.wait_for_function("phase.innerText.includes('SEAT')",timeout=70000)
 capture('seated')
 page.mouse.move(700,300);page.mouse.down();page.mouse.move(330,330);page.mouse.up()
 page.wait_for_timeout(650)
 capture('companion')
 assert not errors,errors

 page.mouse.move(330,330);page.mouse.down();page.mouse.move(700,300);page.mouse.up()
 page.mouse.move(880,300);page.mouse.down();page.mouse.move(95,300);page.mouse.up()
 page.wait_for_timeout(500)
 capture('closed')
 page.mouse.move(95,300);page.mouse.down();page.mouse.move(880,300);page.mouse.up()
 game.click('#sound')
 assert game.locator('#sound').inner_text()=='Sound off'
 game.click('#sound')
 page.mouse.click(257,410)
 game.wait_for_function("phase.innerText.includes('COUNTDOWN')",timeout=9000)
 game.wait_for_function("phase.innerText.includes('LIFTOFF')",timeout=60000)
 capture('flight3d')
 game.wait_for_function("phase.innerText.includes('ORBIT')",timeout=120000)
 capture('orbit3d')
 game.click('#act')
 assert 'Control' in game.locator('#line').inner_text()
 print('Buffer',game.evaluate('[document.querySelector("canvas").width,document.querySelector("canvas").height]'))
 print('Mean callbacks/s',game.evaluate('1000*(ticks.length-1)/(ticks.at(-1)-ticks[0])'))
 game.click('#act')
 game.wait_for_function("phase.innerText.includes('ACCESS')")
 assert not errors,errors
