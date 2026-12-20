#!/bin/bash
# setup-hi.sh <story-cinema skill dir> [SK=/home/claude/w/sk]
# Copies the skill to $SK and makes it Hindi-ready: Devanagari font (Baloo 2 ExtraBold) folded into the
# "Archivo Black" and "Nunito" families via unicode-range, player waits for it, director-hi.js (Hindi cues + Hindi captions).
set -e
SRC=$1; SK=${SK:-/home/claude/w/sk}; E=$(cd "$(dirname "$0")" && pwd)
rm -rf "$SK"; mkdir -p "$(dirname "$SK")"; cp -r "$SRC" "$SK"
B64=$(base64 -w0 "$E/fonts/baloo2-deva-800.woff2")
UR='U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF'
for FAM in "Archivo Black" "Nunito"; do
  printf '@font-face{font-family:"%s";font-weight:100 900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}\n' "$FAM" "$B64" "$UR" >> "$SK/assets/fonts.css"
done
python3 - "$SK/assets/player.js" <<'PY'
import sys;p=sys.argv[1];s=open(p,encoding='utf8').read()
assert "'AaZz09'" in s; s=s.replace("'AaZz09'","'AaZz09अआकक्षज्ञ₹'");open(p,'w',encoding='utf8').write(s)
PY
cp "$E/director-hi.js" "$SK/assets/director.js"
echo "Hindi-ready skill at $SK"
