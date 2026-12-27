from controls import choose
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 errors=[]
 p.on("console",lambda msg: errors.append(msg.text[:400]) if msg.type=="error" else None)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.status) if r.status>=400 else None)
 target=next((arg for arg in sys.argv[1:] if arg!='--offline'),'Apollo11.html')
 p.goto(target if target.startswith('file:') else 'http://localhost:8158/'+target)
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 if '--offline' in sys.argv:
  # Drop connectivity after the portable document loads, before chapter one.
  p.on('requestfailed',lambda r:errors.append(r.url[:120]) if r.url.startswith(('http:','https:')) else None)
  p.context.set_offline(True)
  assert not p.evaluate('navigator.onLine')
  print('Offline after initial load',flush=True)
 def shot(name):
  if name in ['suitroom','whiteRoom','moon','phoneMoon','columbia','descent','roadStart']:
   p.wait_for_timeout(3900)
  p.wait_for_timeout(350)
  p.screenshot(path='evidence/'+name+'.jpg',quality=91)
  assert not errors,errors
 def check(title):
  p.wait_for_function("([t])=>[...document.querySelectorAll('h1,h2')].some(e=>e.textContent===t && (e.offsetHeight||e.id==='title'))",arg=[title],timeout=45000)
  print(title,flush=True)
 def nextpage(title):
  choose(p,'#forward');check(title)
 def still():
  p.wait_for_function("plate.complete&&plate.naturalWidth>0")
 check('Before dawn');still();shot('begin')
 nextpage('The walkout');still();shot('walkout')
 nextpage('The transfer van');shot('suitroom')
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<8.42");p.keyboard.up("w");shot("doorway")
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<4.92");p.keyboard.up("w");shot("van")
 p.keyboard.down('w');p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<-.42",timeout=50000)
 p.keyboard.up('w');shot('inside')
 nextpage('Across the Cape');shot('roadStart')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ride)>.39");shot('roadMid')
 p.mouse.move(600,400);p.mouse.down();p.mouse.move(720,415);p.mouse.up()
 p.wait_for_function("Number(document.querySelector('canvas').dataset.ride)>.77");shot('roadEnd')
 check('Pad 39A');still()
 nextpage("Above the Cape")
 for phase,name in [(.31,"rising"),(.49,"overlook"),(.884,"landing")]:
  p.wait_for_function("u=>Number(document.querySelector('canvas').dataset.ascent)>u",arg=phase)
  shot(name)
 check("The White Room");shot("openGate")
 for bound,name in [(8.8,"bridge"),(3.7,"whiteRoom")]:
  p.keyboard.down("w");p.wait_for_function("z=>Number(document.querySelector('canvas').dataset.eye.split(',')[2])<z",arg=bound);p.keyboard.up("w");shot(name)
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<-.85");p.keyboard.up("w");shot("threshold")
 nextpage('Boarding Columbia')
 p.wait_for_function("document.querySelector('canvas').dataset.board==='inside'")
 shot('entering')
 p.wait_for_timeout(4200);shot('aboard')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.passenger)>5",timeout=45000)
 shot('passengerPortable')
 p.wait_for_function("Number(document.querySelector('canvas').dataset.passenger)>17")
 shot('orbitPortable')
 check('Liftoff');still()
 old=p.locator('#plate').get_attribute('src')
 p.wait_for_timeout(1700)
 assert old!=p.locator('#plate').get_attribute('src')
 shot('launch')
 nextpage('Once around Earth');still()
 nextpage('Inside Columbia');still()
 nextpage('Columbia • Museum scan')
 p.wait_for_selector('body[data-museum=yes]')
 shot('columbia')
 choose(p,'#next');shot('columbiaLeft')
 p.mouse.move(520,310);p.mouse.down();p.mouse.move(620,340);p.mouse.up()
 shot('columbiaTurn')
 for name in ['A world in one frame','Inside Eagle','The far side']:
  nextpage(name);still()
 nextpage('Sea of Tranquility');p.wait_for_timeout(2500);shot('descent')
 check('Tranquility Base');still()
 nextpage('Down the ladder');still()
 nextpage('Flag and bootprints');shot('moon')
 choose(p,'#next');check('Eagle at rest')
 nextpage('Reunion');still();shot('reunion')
 nextpage('The voyage home');still()
 nextpage('Pacific splashdown');still();shot('splash')
 nextpage('Before dawn')
 p.set_viewport_size({'width':390,'height':844});shot('phone')
 choose(p,'#jump');check('Flag and bootprints');shot('phoneMoon')
 assert not errors,errors
