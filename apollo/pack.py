from pathlib import Path
from base64 import b64encode
import json
files={}
for directory in ['archive','assets']:
 for path in sorted(Path(directory).glob('*')):
  if path.suffix not in ('.jpg','.glb'): continue
  key=path.stem if directory=='archive' else path.name
  mime='image/jpeg' if path.suffix=='.jpg' else 'model/gltf-binary'
  files[key]='data:'+mime+';base64,'+b64encode(path.read_bytes()).decode()
data='window.assets='+json.dumps(files)+';\n'
notes=Path('THREE-LICENSE').read_text()+Path('ARCHIVE.md').read_text()+Path('README.md').read_text()
code='/*\n'+notes.replace('*/','* /')+'\n*/\n'+data+Path('app.js').read_text()
Path('../Apollo11.html').write_text(Path('index.html').read_text().replace('<script src=app.js></script>','<script>'+code.replace('</script>','<\\/script>')+'</script>'))
