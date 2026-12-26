"""Rebuild a revision in a temporary directory and inject camera poses for controls.
Run with the repository served on port 8124. Does not edit the game or its bundles."""
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
import json,subprocess,sys
root=Path(__file__).resolve().parent
ref=sys.argv[1] if len(sys.argv)>1 else 'working'
base=ref!='working'
dest=root.parent/'evidence'/'study'/('before' if base else 'after')
dest.mkdir(parents=True,exist_ok=True)
with TemporaryDirectory() as folder:
 tmp=Path(folder)
 (tmp/'node_modules').symlink_to(root/'node_modules',target_is_directory=True)
 for path in root.glob('*.js'):
  if path.name=='app.js':continue
  if base:
   result=subprocess.run(['git','show',ref+':walk/'+path.name],capture_output=True)
   if result.returncode:continue
   src=result.stdout.decode()
  else:src=path.read_text()
  if path.name=='world.js':
   src=src.replace('const software=info&&','const software=false&&')
   src=src.replace('function loop(now){','''window.pose=(n,X,Z,Y,P)=>{
     stage=n;x=X;z=Z;yaw=Y;pitch=P;t=4
     lift.position.y=0;rover.position.z=24;coast.position.y=0
     helmet.rotation.y=-1.12
     paint()
   }
   window.pose(0,0,7,0,-.08)
   function loop(now){''').replace('const dt=Math.min(.35,(now-prev)/1000)','const dt=0')
  (tmp/path.name).write_text(src)
 subprocess.run([root/'node_modules/.bin/esbuild','world.js','--bundle','--outfile=bench.js'],cwd=tmp,check=True)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
  page=browser.new_page(viewport={'width':960,'height':600})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda e:print(e.text[:280]) if e.type=='error' else None)
  page.route('**/walk/app.js',lambda route:route.fulfill(path=str(tmp/'bench.js'),content_type='application/javascript'))
  page.goto('http://localhost:8124/walk/')
  page.add_style_tag(content='header,footer{display:none}')
  cases={'bridge':[0,0,7,0,-.08],'approach':[0,.49,3,.13,-.1],'threshold':[1,-.18,1.43,-.12,-.18],'cabin':[3,.57,-1.87,.27,-.05],'crew':[3,.57,-1.87,1.42,-.08]}
  times={}
  for label,pose in cases.items():
   assert not errors,errors
   times[label]=round(page.evaluate('''async args=>{
    window.pose(...args)
    const frame=()=>new Promise(requestAnimationFrame)
    await frame();await frame()
    const start=await frame()
    for(let i=0;i<7;i++)await frame()
    return 8000/((await frame())-start)
   }''',pose),2)
   page.screenshot(path=dest/(label+'.jpg'),quality=94,timeout=90000)
   print(label,times[label],flush=True)
  assert not errors,errors
  (dest/'measurements.json').write_text(json.dumps(dict(revision=ref,poses=cases,callbacks_per_second=times),indent=2)+'\n')
