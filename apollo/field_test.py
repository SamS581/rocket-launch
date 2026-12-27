"""Reach both new views from the portable Moon walk and inspect NASA scans."""
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':760})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
 p.goto('http://localhost:8158/Apollo11.html#moon',timeout=90000)
 p.wait_for_selector('body[data-ready=yes][data-grains=ready][data-blanket=ready]',timeout=90000)
 def shot(name):
  p.wait_for_timeout(740)
  print(name,p.locator('canvas').get_attribute('data-eye'),errors,flush=True)
  p.screenshot(path='evidence/'+name+'.jpg',quality=94)
  assert not errors,errors
 for i in range(5):p.keyboard.press('v')
 for n,start in [(5952,'-2.370'),(5953,'-5.780')]:
  p.wait_for_function('s=>document.querySelector("canvas").dataset.eye.startsWith(s)',arg=start)
  shot('field'+str(n))
  choose(p,'#surfaceFilm')
  p.wait_for_function('s=>negative.alt.endsWith(s)&&negative.complete&&negative.naturalWidth===4400',arg=str(n))
  p.keyboard.press('Escape')
  p.keyboard.down('w')
  p.wait_for_function('z=>Number(document.querySelector("canvas").dataset.eye.split(",")[2])<z',arg=8 if n==5952 else 7.9)
  p.keyboard.up('w')
  shot('near'+str(n))
  p.keyboard.press('v')
 p.wait_for_function("document.querySelector('canvas').dataset.eye.endsWith('6.350')")
 assert not errors,errors
