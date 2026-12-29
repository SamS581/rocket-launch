"""Compare warmed side steps after loading the soil and exterior textures."""
import json,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
    for tag in ['Current','Earlier']:
        bundle=subprocess.check_output(['git','show','999024d:apollo/app.js']) if tag=='Earlier' else Path('app.js').read_bytes()
        page=browser.new_page(viewport={'width':1040,'height':800})
        page.route('**/app.js*',lambda route:route.fulfill(body=bundle,content_type='application/javascript'))
        page.goto('http://localhost:8158/index.html#moon',timeout=90000)
        page.wait_for_selector('body[data-ready=yes][data-grains=ready][data-blanket=ready]',timeout=90000)
        page.wait_for_timeout(5500)
        samples=[]
        for key in 'dada':
            page.keyboard.down(key)
            result=page.evaluate("""async()=>{
              const c=document.querySelector('canvas')
              const tick=()=>new Promise(requestAnimationFrame)
              await tick();await tick()
              const start=performance.now(),a=Number(c.dataset.frames),eye=c.dataset.eye
              while(Number(c.dataset.frames)-a<12 && performance.now()-start<30000)await tick()
              const ms=performance.now()-start, frames=Number(c.dataset.frames)-a
              return {start:eye,end:c.dataset.eye,width:c.width,height:c.height,ms,frames,drawsPerSecond:1000*frames/ms}
            }""")
            page.keyboard.up(key)
            assert result['frames']>=12 and result['start']!=result['end']
            print(tag,result,flush=True)
            samples.append(result)
            page.wait_for_timeout(900)
        Path('evidence/Shards'+tag+'Warm.json').write_text(json.dumps(samples,indent=2)+'\n')
        page.close()
