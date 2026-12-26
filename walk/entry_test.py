"""Verify the public entry, media playback and fallback in both distributions."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
    for name in ['Kestrel-3D.html','index.html']:
        page=b.new_page(viewport={'width':800,'height':520})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("""const Original=window.Audio
          window.Audio=class extends Original{
            constructor(url){super(url); window.recentClip=this}
          }""")
        page.goto('http://localhost:8124/'+name,timeout=90000)
        if name=='index.html':
            page.wait_for_url('**/walk/')
            frame=page.main_frame
        else:
            page.wait_for_selector('iframe',timeout=90000)
            frame=page.frames[1]
        frame.wait_for_function("phase.innerText.includes('SPACE CENTER')",timeout=90000)
        frame.click('#act',timeout=60000)
        frame.wait_for_function('window.recentClip?.currentTime>0.12',timeout=30000)
        print(name,'radio time',frame.evaluate('recentClip.currentTime'),flush=True)
        frame.click('a')
        page.wait_for_function("location.hash==='#story' && document.querySelector('#go') && !document.querySelector('iframe')",timeout=60000)
        page.wait_for_function("typeof show === 'function' && document.querySelector('#go').textContent.includes('Begin')",timeout=60000)
        page.click('#go')
        assert page.locator('#title').inner_text()=='Walkout'
        assert not errors,errors
        print(name,'story fallback passed',flush=True)
        page.close()
