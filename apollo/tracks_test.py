from controls import choose
"""Return to the same downward view after walking to inspect new impressions."""
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=browser.new_page(viewport={'width':1040,'height':800})
 page.goto('http://localhost:8158/Apollo11.html#moon')
 page.wait_for_selector('body[data-ready=yes]',timeout=90000)
 page.mouse.move(450,160)
 page.mouse.down()
 page.mouse.move(450,590)
 page.mouse.up()
 def shot(label):
  page.wait_for_timeout(3950)
  page.screenshot(path='evidence/'+label+'.jpg',quality=92)
 shot('clean')
 page.keyboard.down('w')
 page.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<4.7")
 page.keyboard.up('w')
 choose(page,'#reset')
 page.mouse.move(450,160)
 page.mouse.down()
 page.mouse.move(450,590)
 page.mouse.up()
 shot('walked')
