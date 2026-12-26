from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1120,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/Apollo11.html')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for chapter in range(1,15):
  choose(p,'#forward')
  if not p.is_visible('#inspect'):continue
  f=p.locator('#inspect').get_attribute('data-frame')
  print(chapter,f,flush=True)
  p.click('#inspect')
  p.wait_for_function('negative.complete&&negative.naturalWidth===4400')
  p.wait_for_timeout(4200)
  p.screenshot(path='evidence/'+f+'-full.jpg',quality=93)
  for i in range(3):p.keyboard.press('=')
  p.mouse.move(560,400);p.mouse.down();p.mouse.move(525,390);p.mouse.up()
  assert p.locator('#negative').bounding_box()['width']>2000
  p.screenshot(path='evidence/'+f+'-zoom.jpg',quality=93)
  p.keyboard.press('Escape')
  assert not p.is_visible('#film')
 assert not errors,errors
