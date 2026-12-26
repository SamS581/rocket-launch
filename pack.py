"""Build one offline HTML file from the tested entry point."""
from pathlib import Path
from base64 import b64encode
import json

assets = {p.name: 'data:' + ('audio/mpeg' if p.suffix == '.mp3' else 'image/png') +
          ';base64,' + b64encode(p.read_bytes()).decode()
          for p in sorted(Path('media').iterdir()) if p.suffix in ('.png', '.mp3')}
html = Path('index.html').read_text()
script = 'window.embedded=' + json.dumps(assets) + ';\n' + Path('journey.js').read_text()
Path('Kestrel.html').write_text(html.replace('<script src=journey.js></script>', '<script>'+script+'</script>'))
