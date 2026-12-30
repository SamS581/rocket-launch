set -eu
tmp=$(mktemp -d)
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild wax_export.js --bundle --platform=node --outfile="$tmp/wax.cjs"
node "$tmp/wax.cjs" "$tmp/layers"
python - "$tmp/layers" <<'PY'
from PIL import Image, ImageFilter
import base64,io,sys,pathlib
src=Image.frombytes('L',(192,256*18),pathlib.Path(sys.argv[1]).read_bytes())
atlas=Image.new('L',(576,1536))
for j in range(18):
    tile=src.crop((0,j*256,192,(j+1)*256)).filter(ImageFilter.GaussianBlur(2.35+.4*j))
    atlas.paste(tile,(192*(j%3),256*(j//3)))
out=io.BytesIO()
atlas.save(out,'PNG',optimize=True)
pathlib.Path('wax_map.js').write_text('export default "data:image/png;base64,'+base64.b64encode(out.getvalue()).decode()+'"\n')
PY
