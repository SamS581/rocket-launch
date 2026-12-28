set -eu
out=$(mktemp -d)
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild fitting_export.js --bundle --platform=node --outfile="$out/pose.cjs"
node "$out/pose.cjs" > "$out/pose.json"
blender -b -t 4 --python-exit-code 1 -P fitting_bake.py -- "$out/pose.json" fitting_light.js
