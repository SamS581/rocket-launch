"""Sample the final Web Audio mix in Chromium without changing its destination."""
from playwright.sync_api import sync_playwright
from controls import choose
import sys
from pathlib import Path
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':720})
 p.add_init_script("""const connect=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(dest,...rest){
  if(dest===this.context.destination){
   const a=this.context.createAnalyser();a.fftSize=8192
   connect.call(this,a)
   window.level=()=>{const x=new Float32Array(a.fftSize);a.getFloatTimeDomainData(x)
    return Math.sqrt(x.reduce((s,n)=>s+n*n,0)/x.length)}
  }
  return connect.call(this,dest,...rest)
 }""")
 p.goto('http://localhost:8158/Apollo11.html')
 p.wait_for_selector('body[data-ready=yes]',timeout=60000)
 readings={}
 def sample(label,on=True):
  p.wait_for_timeout(1100)
  value=p.evaluate('window.level()')
  print(label,value,flush=True)
  readings[label]=value
  assert .0001<value<.35 if on else value<.00001
 if '--seat' in sys.argv:
  for _ in range(7):choose(p,'#forward')
  for t,name in [(1,'cabin'),(6,'departure'),(15,'earth')]:
   p.wait_for_function("n=>Number(document.querySelector('canvas').dataset.passenger)>n",arg=t,timeout=65000)
   sample(name)
  assert readings['departure']>readings['cabin'] and readings['departure']>readings['earth']
  Path('evidence/passengerAudio.json').write_text(json.dumps(readings,indent=2)+'\n')
  sys.exit(0)
 choose(p,'#forward');sample('hall')
 choose(p,'#forward');choose(p,'#forward');sample('road')
 p.keyboard.press('Escape');sample('pause',False)
 p.click('#sound');sample('muted',False)
 choose(p,'#sound');sample('restored')
 choose(p,'#jump');sample('suit')
 Path('evidence/audio.json').write_text(json.dumps(readings,indent=2)+'\n')
