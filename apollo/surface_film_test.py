"""Inspect unmodified JSC frames from the actual walk and close studies."""
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/Apollo11.html#moon')
 p.wait_for_selector('body[data-ready=yes][data-grains=ready]',timeout=60000)
 for i,frame in enumerate([5875,5878,5903]):
  if i:
   choose(p,'#next');choose(p,'#next')
  choose(p,'#surfaceFilm')
  p.wait_for_selector('#film')
  p.wait_for_function('negative.complete&&negative.naturalWidth===4400')
  assert p.locator('#negative').get_attribute('alt')=='AS11-40-'+str(frame)
  p.wait_for_timeout(4300)
  p.screenshot(path='evidence/scan'+str(frame)+'.jpg',quality=92)
  p.keyboard.press('Escape')
  assert not p.is_visible('#film')
  print(frame,flush=True)
 assert not errors,errors
