from pathlib import Path
from base64 import b64encode
import json, gzip
files={}
for directory in ['archive','assets']:
 for path in sorted(Path(directory).glob('*')):
  if path.suffix not in ('.jpg','.glb'): continue
  if path.name=='grain.jpg': continue  # retired standalone soil normal map
  key=path.stem if directory=='archive' else path.name
  mime='image/jpeg' if path.suffix=='.jpg' else 'model/gltf-binary'
  raw=path.read_bytes()
  if path.suffix=='.glb':
   packed=gzip.compress(raw,compresslevel=9,mtime=0)
   assert gzip.decompress(packed)==raw
   files[key]=b64encode(packed).decode()
  else:
   files[key]='data:'+mime+';base64,'+b64encode(raw).decode()
data='window.assets='+json.dumps(files)+';\n'
notes=Path('THREE-LICENSE').read_text()+Path('ARCHIVE.md').read_text()+Path('README.md').read_text()
# Keep all image data untouched. Expand the museum models before startup.
data+="""
;(async function(){
 for(const key of Object.keys(window.assets)){
  if(!key.endsWith('.glb'))continue
  const binary=atob(window.assets[key])
  const packed=new Uint8Array(binary.length)
  for(let i=0;i<binary.length;i++)packed[i]=binary.charCodeAt(i)
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))
  window.assets[key]=URL.createObjectURL(await new Response(stream).blob())
 }
"""
code='/*\n'+notes.replace('*/','* /')+'\n*/\n'+data+Path('app.js').read_text()+'''
})().catch(error=>{document.querySelector('#hint').textContent='Unable to load this exhibit. Try a current browser with gzip support.';console.error(error)})
'''
Path('../Apollo11.html').write_text(Path('index.html').read_text().replace('<script src=app.js></script>','<script>'+code.replace('</script>','<\\/script>')+'</script>'))
