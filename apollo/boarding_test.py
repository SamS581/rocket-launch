"""Collect the adjacent rendered frames at the set change via the real entry page."""
from controls import choose
from playwright.sync_api import sync_playwright
from pathlib import Path
import base64
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1040,'height':800})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://localhost:8158/')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for _ in range(6):choose(p,'#forward')
 p.wait_for_function("document.querySelector('canvas').dataset.eye?.endsWith('11.930')")
 p.evaluate("""()=>{
   const c=document.querySelector('canvas')
   window.samples={}
   const capture=new MutationObserver(()=>{
    const state=c.dataset.board
    if(state==='approach'||state==='inside')samples[state]=c.toDataURL('image/jpeg',.94)
    if(state==='inside')capture.disconnect()
   })
   capture.observe(c,{attributes:true,attributeFilter:['data-board']})
 }""")
 choose(p,'#forward')
 p.wait_for_function("samples.inside!==undefined",timeout=55000)
 for state,data in p.evaluate("samples").items():
  Path('evidence',state+'Cut.jpg').write_bytes(base64.b64decode(data.split(',')[1]))
 assert not errors,errors
 assert p.evaluate("Object.keys(samples).length")==2
