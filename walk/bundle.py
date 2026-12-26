"""Build the shared offline edition. Run after sh build.sh from walk/."""
from pathlib import Path
import base64
import json

def encode(path, mime):
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()

media = {p.name: encode(p, 'audio/mpeg' if p.suffix == '.mp3' else 'image/png')
         for p in sorted(Path('../media').iterdir()) if p.suffix in ['.mp3','.png']}
world = Path('index.html').read_text().replace('href="../story.html#story"', 'href="#" onclick="parent.location.hash=&quot;story&quot;;parent.location.reload();return false"')
code = Path('app.js').read_text()
for name in ['coast.png','earth.png']:
    code = code.replace('"'+name+'"', '"'+encode(Path(name),'image/png')+'"')
for name in ['materials/scrub.png','materials/palm.png']:
    code = code.replace('"'+name+'"','"'+encode(Path(name),'image/png')+'"')
for path in sorted(Path('materials').glob('*.jpg')):
    code = code.replace('"'+str(path)+'"', '"'+encode(path,'image/jpeg')+'"')
world = world.replace('<script src=app.js></script>', '<script>window.packed=true;/*'+Path('THREE-LICENSE').read_text()+'*/\n'+code+'</script>')
story = Path('../story.html').read_text()
source = Path('../journey.js').read_text()
script = 'window.embedded='+json.dumps(media)+';\n'
script += 'window.cabin='+json.dumps(world).replace('</','<\\/')+';\n'+source
Path('../Kestrel-3D.html').write_text(story.replace('<script src=journey.js></script>', '<script>'+script+'</script>'))
