"""Daily job: take today's script from content/daily (else content/queue), make the Short, schedule it on Buffer.
Without BUFFER_API_KEY it only builds the video (dry run)."""
import json, os, sys, datetime as dt
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'pipeline'))
from make_video import make, log
from post import post

cfg = json.loads((ROOT / 'config.json').read_text())
posted_file = ROOT / 'content/posted.json'
posted = json.loads(posted_file.read_text()) if posted_file.exists() else []
done = {p['file'] for p in posted}
spec_path = None
if os.environ.get('ANTHROPIC_API_KEY'):
    try:
        from write_script import write
        spec_path = write([p['title'] for p in posted])
    except Exception as e:
        print(f'::warning::Auto-writing failed ({e}); falling back to the queue.')
if spec_path is None:  # scripts written each day by the scheduled Claude task: newest unposted first
    fresh = sorted(p for p in (ROOT / 'content/daily').glob('*.json') if p.name not in done)
    if fresh:
        spec_path = fresh[-1]; log('today\'s script:', spec_path.name)
if spec_path is None:
    queue = sorted(p for p in (ROOT / 'content/queue').glob('*.json') if p.name not in done)
    if not queue:
        print('::error::No ANTHROPIC_API_KEY and no scripts left in content/queue.'); sys.exit(1)
    spec_path = queue[0]
    log('next queued script:', spec_path.name, f'({len(queue) - 1} more after this)')
out = ROOT / 'out'
video = make(spec_path, out, os.environ.get('MODELS_DIR', str(ROOT / 'models')))
key = os.environ.get('BUFFER_API_KEY')
if not key or os.environ.get('DRY_RUN') == '1':
    log('dry run: video built, not posted'); sys.exit(0)
spec = json.loads(spec_path.read_text())
res = post(spec, video, cfg, key)
posted.append({'file': spec_path.name, 'title': spec['title'], 'buffer_post_id': res['id'], 'due_at': res.get('dueAt'), 'made_at': dt.datetime.now(ZoneInfo('Asia/Kolkata')).isoformat(timespec='minutes')})
posted_file.write_text(json.dumps(posted, indent=1, ensure_ascii=False) + '\n')
log('recorded in content/posted.json')
