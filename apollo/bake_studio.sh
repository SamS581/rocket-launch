#!/bin/sh
set -eu
tmp=$(mktemp -d)
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild studio_export.js --bundle --platform=node --outfile="$tmp/set.cjs"
node "$tmp/set.cjs" "$tmp/set.bin"
blender -b -t 4 --python-exit-code 1 -P studio_bake.py -- "$tmp/set.bin" studio_light.js
