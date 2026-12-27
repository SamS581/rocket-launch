import sys
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 errors=[]
 p.on("console",lambda msg: errors.append(msg.text[:400]) if msg.type=="error" else None)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.clock.install()
 p.goto('http://localhost:8158/'+sys.argv[2])
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for i in range(2):choose(p,'#forward')
 # Freeze the browser clock just before entering the ride. Advance one
 # frame at each sample so software rendering speed cannot shift the view.
 from datetime import datetime,timezone
 p.clock.pause_at(datetime.fromtimestamp(p.evaluate('Date.now()')/1000+1.5,timezone.utc))
 p.keyboard.press('Space')
 p.clock.fast_forward(16)
 p.mouse.move(530,300);p.mouse.down();p.mouse.move(551,345);p.mouse.up()
 p.clock.fast_forward(16)
 p.clock.fast_forward(16)
 elapsed=48
 for u,name in [(.28,'Lagoon'),(.49,'Bank'),(.71,'Approach'),(.90,'Arrival')]:
  target=round(19000*u)
  p.clock.fast_forward(target-elapsed)
  elapsed=target
  actual=float(p.locator('canvas').get_attribute('data-ride'))
  print(name,actual,errors,flush=True)
  assert abs(actual-u)<.002
  if name=="Lagoon":
   p.wait_for_timeout(1600)
   assert p.locator("#cue").evaluate("e=>getComputedStyle(e).opacity")=="0"
  p.screenshot(path='evidence/'+sys.argv[1]+name+'.jpg',quality=94)
  assert not errors,errors
 p.clock.fast_forward(2400)
 assert p.locator('#headline').inner_text()=='Pad 39A'
 assert not errors,errors
