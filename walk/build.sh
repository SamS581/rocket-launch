#!/bin/sh
set -eu
./node_modules/.bin/esbuild world.js --bundle --minify --outfile=app.js
