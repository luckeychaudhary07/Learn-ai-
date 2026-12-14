#!/bin/bash
# mk.sh <work dir with story.js + words.json> "<Title>" <look>   -> page.html + error check
# SK = a copy of the story-cinema skill folder with engine/director-nocap.js copied over assets/director.js
E=$(dirname "$0"); d=$1; cat $E/edu.js $d/story.js > $d/full.js
python3 $SK/scripts/build.py $d/full.js $d/words.json $d/page.html --format 9:16 --title "$2" --look $3 && python3 $SK/scripts/page.py check $d/page.html
