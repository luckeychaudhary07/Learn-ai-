#!/bin/bash
# mk-kids.sh <work dir with story.js + words.json> "<Title>" <look>  -> page.html + error check (kids format: edu.js + edu-hi.js + edu-kids.js)
E=$(dirname "$0"); d=$1; cat $E/edu.js $E/edu-hi.js $E/edu-kids.js $d/story.js > $d/full.js
python3 $SK/scripts/build.py $d/full.js $d/words.json $d/page.html --format 9:16 --title "$2" --look $3 && python3 $SK/scripts/page.py check $d/page.html
