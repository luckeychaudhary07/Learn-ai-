#!/usr/bin/env python3
"""blobs.py ID1 ID2 ... : when a Speko audio_synthesize result was too big and got saved as
mcp-Speko-audio_synthesize-<ID>.txt in the harness tool-results folder, print the wav each one points to,
in the order given (use the call order, which is safer than clips.sh's newest-N for parallel calls).
Also prints synthesis_id and balance to stderr."""
import json,re,sys,glob
for i in sys.argv[1:]:
    f=sorted(glob.glob('/root/.claude/projects/*/*/tool-results/mcp-Speko-audio_synthesize-'+i+'.txt')+glob.glob('/tmp/claude-tool-results/*/mcp-Speko-audio_synthesize-'+i+'.txt'))[-1]
    d=json.load(open(f)); print(re.search(r'saved to (\S+\.wav)',d[0]['text']).group(1))
    try: j=json.loads(d[1]['text']); print(j.get('synthesis_id'),j.get('balance_after_usd'),file=sys.stderr)
    except Exception: pass
