from playwright.sync_api import sync_playwright
from pathlib import Path
import time
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1280,'height':800})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://localhost:8123/index.html')
 page.evaluate("Promise.all(plates.map(i=>i.decode()))")
 def shot(name):
  page.wait_for_timeout(450)
  page.screenshot(path='evidence/'+name+'.jpg',quality=87)
 shot('start')
 for n in range(1,9):
  page.click('#go')
  page.wait_for_timeout(300)
  assert page.evaluate('index')==n
  print(n,page.evaluate('[voice.currentTime,context.state]'),flush=True)
  if n in (2,3,5,7):shot(str(n))
 page.click('#hold')
 page.click('#mute')
 page.wait_for_timeout(1100)
 assert page.evaluate('paused && muted && elapsed<1')
 page.click('#hold')
 page.click('#mute')
 page.evaluate('window.samples=[];function sample(t){samples.push(t);if(index<11)requestAnimationFrame(sample)}requestAnimationFrame(sample)')
 page.wait_for_function('index===9',timeout=18000)
 shot('launch')
 page.wait_for_function('index===11',timeout=29000)
 shot('orbit')
 print('fps',page.evaluate('1000*(samples.length-1)/(samples.at(-1)-samples[0])'))
 for i in range(3):page.click('#go')
 assert page.evaluate('index===0')
 page.set_viewport_size({'width':390,'height':844})
 shot('phone')
 assert not errors,errors
 browser.close()
