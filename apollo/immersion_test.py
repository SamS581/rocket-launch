from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/Apollo11.html')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 def shot(name):
  p.screenshot(path='evidence/'+name+'.jpg',quality=92)
 def clear():
  p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='0'")
  assert p.evaluate("""()=>![...document.querySelectorAll('button')].some(b=>b.offsetWidth&&b.getBoundingClientRect().right>0)""")
 p.click('#menu');p.click('#jump')
 p.wait_for_function("getComputedStyle(document.getElementById('cue')).opacity==='1'")
 shot('cue')
 clear();shot('quiet')
 p.mouse.click(500,400);p.wait_for_selector('dialog[open]');shot('options')
 p.keyboard.press('Escape');clear()
 p.keyboard.press('v')
 p.wait_for_function("document.getElementById('title').textContent==='Eagle at rest'")
 p.keyboard.press('Space');p.wait_for_selector('#album',timeout=4000)
 p.set_viewport_size({'width':390,'height':844});p.click('#menu');p.click('#jump')
 clear();p.mouse.click(140,340);shot('phoneOptions')
 p.click('#resume');clear()
 assert not errors,errors
