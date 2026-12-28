"""From apollo/ with the repository served on localhost:8158."""
import subprocess,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
with tempfile.TemporaryDirectory() as d, sync_playwright() as pw:
    js=Path(d)/'app.js'
    data=Path(d)/'mesh.json'
    code=Path('main.js').read_text().replace('let poseTime=', 'window.figure=suit;let poseTime=')
    code=code.replace('import lunarLight from "./lunar_light.js"', "const lunarLight=''").replace("\nshadeFigure()","")
    subprocess.run(['../walk/node_modules/.bin/esbuild','--bundle','--outfile='+str(js)],input=code.encode(),check=True)
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.on("pageerror",lambda e:print(e,flush=True))
    page.route('**/app.js',lambda r:r.fulfill(path=js))
    page.goto('http://localhost:8158/index.html#moon')
    page.wait_for_function('!!window.figure')
    data.write_text(page.evaluate("""()=>{
      const result=[]
      figure.updateMatrixWorld(true)
      figure.traverse(o=>{
        if(!o.isMesh)return
        const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
        const arr=a=>Array.from(a.array,x=>+x.toFixed(5))
        result.push([arr(g.attributes.position),arr(g.attributes.normal),
          g.index?arr(g.index):Array.from({length:g.attributes.position.count},(_,i)=>i)])
      })
      return JSON.stringify(result)
    }"""))
    browser.close()
    subprocess.run(['blender','-b','-t','4','--python-exit-code','1','-P','fitting_bake.py','--',data,'lunar_light.js'],check=True)
