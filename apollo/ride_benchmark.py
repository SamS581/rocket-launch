from controls import choose
"""Count actual changes of cinematic progress while riding without screenshots."""
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1200,'height':800})
 p.goto('http://localhost:8158/')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 for i in range(2):choose(p,'#forward')
 p.evaluate("""()=>{
  window.times=[]
  const c=document.querySelector('canvas')
  new MutationObserver(()=>times.push(performance.now())).observe(c,{attributes:true,attributeFilter:['data-ride']})
 }""")
 choose(p,'#forward')
 p.wait_for_function("document.querySelector('#headline').innerText==='Pad 39A'",timeout=60000)
 data=p.evaluate("""()=>{
  const c=document.querySelector('canvas')
  const ms=times.at(-1)-times[0]
  return {width:c.width,height:c.height,submissions:times.length,elapsedMs:ms,intervalsPerSecond:1000*(times.length-1)/ms}
 }""")
 print(data)
 assert data['submissions']>2 and data['elapsedMs']>15000
 open('evidence/ride.json','w').write(json.dumps(data,indent=2)+'\n')
