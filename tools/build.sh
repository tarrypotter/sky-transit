#!/bin/sh
# src/를 묶어 app.js를 만든다. three와 esbuild가 필요하다: npm i three@0.180 esbuild
cd "$(dirname "$0")/.." && N="${NODE_MODULES:-./node_modules}"
"$N/.bin/esbuild" src/main.js --bundle --minify --format=esm --target=es2020,safari15 --alias:three="$N/three/build/three.module.js" --alias:three/examples/jsm/utils/BufferGeometryUtils.js="$N/three/examples/jsm/utils/BufferGeometryUtils.js" --outfile=app.js --legal-comments=none
