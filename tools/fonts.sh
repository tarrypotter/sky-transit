#!/bin/sh
# 쓰는 글자만 남긴 글꼴을 만든다: pip install fonttools brotli, npm i pretendard @fontsource/barlow-semi-condensed
cd "$(dirname "$0")/.." && N="${NODE_MODULES:-./node_modules}"
python3 - > /tmp/glyphs.txt <<'P'
import glob
s=set(chr(c) for c in range(32,127))|set('·−…“”‘’°→←')
for f in glob.glob('src/*.js')+['index.html']:
    s|=set(open(f,encoding='utf8').read())
print(''.join(sorted(c for c in s if c>=' ')),end='')
P
pyftsubset "$N/pretendard/dist/web/variable/woff2/PretendardVariable.woff2" --text-file=/tmp/glyphs.txt --flavor=woff2 --layout-features='kern,tnum,ccmp' --output-file=fonts/text.woff2
