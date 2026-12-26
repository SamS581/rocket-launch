#!/bin/sh
set -eu
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild main.js --minify --bundle --outfile=app.js
