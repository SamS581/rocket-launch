from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.status) if r.status>=400 else None)
 p.goto(sys.argv[1] if len(sys.argv)>1 and sys.argv[1].startswith("file:") else 'http://localhost:8158/'+(sys.argv[1] if len(sys.argv)>1 else 'Apollo11.html'))
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 def shot(name):
  p.wait_for_timeout(350)
  p.screenshot(path='evidence/'+name+'.jpg',quality=91)
  assert not errors,errors
 def check(title):
  p.wait_for_function("([t])=>[...document.querySelectorAll('h1,h2')].some(e=>e.innerText===t && e.offsetHeight)",arg=[title],timeout=45000)
  print(title,flush=True)
 def nextpage(title):
  p.click('#forward');check(title)
 def still():
  p.wait_for_function("plate.complete&&plate.naturalWidth>0")
 check('Before dawn');still();shot('begin')
 nextpage('The walkout');still();shot('walkout')
 nextpage('The transfer van');shot('suitroom')
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<8.42");p.keyboard.up("w");shot("doorway")
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<4.92");p.keyboard.up("w");shot("van")
 p.keyboard.down('w');p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<-.42",timeout=50000)
 p.keyboard.up('w');shot('inside')
 nextpage('Pad 39A');still()
 nextpage("The White Room");shot("whiteRoom")
 p.keyboard.down("w");p.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<-.85");p.keyboard.up("w");shot("threshold")
 nextpage('Liftoff');still()
 old=p.locator('#plate').get_attribute('src')
 p.wait_for_timeout(1700)
 assert old!=p.locator('#plate').get_attribute('src')
 shot('launch')
 nextpage('Once around Earth');still()
 nextpage('Inside Columbia');still()
 nextpage('Columbia • Museum scan')
 p.wait_for_selector('body[data-museum=yes]')
 shot('columbia')
 p.click('#next');shot('columbiaLeft')
 p.mouse.move(520,310);p.mouse.down();p.mouse.move(620,340);p.mouse.up()
 shot('columbiaTurn')
 for name in ['A world in one frame','Inside Eagle','The far side']:
  nextpage(name);still()
 nextpage('Sea of Tranquility');p.wait_for_timeout(2500);shot('descent')
 check('Tranquility Base');still()
 nextpage('Down the ladder');still()
 nextpage('Flag and bootprints');shot('moon')
 p.click('#next');check('Eagle at rest')
 nextpage('Reunion');still();shot('reunion')
 nextpage('The voyage home');still()
 nextpage('Pacific splashdown');still();shot('splash')
 nextpage('Before dawn')
 p.set_viewport_size({'width':390,'height':844});shot('phone')
 p.click('#jump');check('Flag and bootprints');shot('phoneMoon')
 assert not errors,errors
