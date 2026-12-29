#!/bin/sh
# app.js 만들기: three 0.180 과 esbuild 가 있는 곳에서 실행
cd "$(dirname "$0")" && npx esbuild src/main.js --bundle --minify --format=esm --target=es2020,safari15 --legal-comments=none --outfile=app.js
