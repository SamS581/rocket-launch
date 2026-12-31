#!/bin/sh
set -eu
d=$(mktemp -d)
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild ground.js --bundle --platform=node --outfile="$d/ground.cjs"
node - "$d" <<'JS'
global.location={search:''}
const dir=process.argv[2]
let seed=19690720
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const {position}=require(dir+'/ground.cjs').buildGround(rand,true)
require('fs').writeFileSync(dir+'/field.bin',Buffer.from(position.array.buffer))
JS
blender -b -t 2 --python-exit-code 1 -P sunlight_bake.py -- "${1:-inner}" "$d"
python - "${1:-inner}" "$d" <<'PY'
from PIL import Image
import sys
from pathlib import Path
im=Image.frombytes('L',(1536,1536),(Path(sys.argv[-1])/'sun.raw').read_bytes())
im.transpose(Image.Transpose.FLIP_TOP_BOTTOM).save('assets/farplain.jpg' if sys.argv[1]=='--outer' else 'assets/sunlit.jpg',quality=95,optimize=True)
PY
