from controls import choose
from controls import choose
import sys
"""Return to the same downward view after walking to inspect new impressions."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=browser.new_page(viewport={'width':1040,'height':800})
 page.goto('http://localhost:8158/'+(sys.argv[1] if len(sys.argv)>1 else 'Apollo11.html')+'#moon')
 page.wait_for_selector('body[data-ready=yes][data-grains=ready][data-blanket=ready]',timeout=90000)
 for _ in range(22):page.keyboard.press('ArrowDown')
 def shot(label):
  page.wait_for_timeout(3950)
  eye=page.locator('canvas').get_attribute('data-eye')
  print(label,eye,flush=True)
  assert eye=='0.000,1.426,6.350'
  page.screenshot(path='evidence/Press'+label+'.jpg',quality=92)
 shot('clean')
 page.keyboard.down('w')
 page.wait_for_function("Number(document.querySelector('canvas').dataset.eye.split(',')[2])<4.7")
 page.keyboard.up('w')
 choose(page,'#reset')
 for _ in range(22):page.keyboard.press('ArrowDown')
 shot('walked')
