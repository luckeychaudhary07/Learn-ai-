#!/usr/bin/env python3
"""tts_lines.py dir : prints the Speko text of every spoken line of dir/script.txt, numbered, as JSON strings
(pause lines skipped, * removed, [Shown|बोला] -> बोला). Copy each string into one audio_synthesize call, in order."""
import sys,re,json
for i,l in enumerate([l.strip() for l in open(sys.argv[1]+'/script.txt',encoding='utf8') if l.strip() and not re.match(r'^\(\d+(\.\d+)?\)$',l.strip())],1):
    print(i,json.dumps(re.sub(r'\[([^|\]]+)\|([^\]]+)\]',r'\2',l).replace('*',''),ensure_ascii=False))
