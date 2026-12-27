"""Emulate touch and reduced motion in Chromium. This does not measure a phone."""
from controls import choose
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/Apollo11.html')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for _ in range(9):choose(p,'#forward')
 p.tap('#inspect')
 p.wait_for_function('negative.naturalWidth===4400')
 c=p.context.new_cdp_session(p)
 def touch(kind,r):
  points=[dict(x=195+sign*r,y=417,id=i) for i,sign in enumerate([-1,1])] if r else []
  c.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
 touch('touchStart',42)
 for r in [52,70,94,127,149]:touch('touchMove',r)
 touch('touchEnd',0)
 width=p.locator('#negative').bounding_box()['width']
 print('magnified width',width,flush=True)
 assert width>700
 p.touchscreen.tap(200,422)
 p.wait_for_selector('dialog#film',state='hidden')
 p.tap('#menu');p.tap('#jump')
 p.wait_for_function("document.querySelector('canvas').dataset.pose==='0.000'")
 for _ in range(4):p.keyboard.press('v')
 p.wait_for_function("document.getElementById('title').textContent==='Surface suit study'")
 p.wait_for_timeout(4400)
 assert p.locator('canvas').get_attribute('data-pose')=='0.000'
 assert not errors,errors
