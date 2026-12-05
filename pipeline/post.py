"""Upload a finished Short to Buffer and schedule it on the YouTube channel.
Needs the BUFFER_API_KEY environment variable (a Buffer personal API key, kept in GitHub Secrets)."""
import base64, json, os, sys, time, datetime as dt
from pathlib import Path
from zoneinfo import ZoneInfo
import urllib.request, urllib.error

API, UPLOADS = 'https://api.buffer.com', 'https://uploads.buffer.com/uploads'


def _req(url, data, headers, method='POST'):
    r = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(r, timeout=600) as f:
            return f.status, f.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()


def gql(key, query, variables):
    st, body = _req(API, json.dumps({'query': query, 'variables': variables}).encode(), {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key})
    if st != 200: raise RuntimeError(f'Buffer API HTTP {st}: {body[:500]}')
    out = json.loads(body)
    if out.get('errors'): raise RuntimeError('Buffer API error: ' + json.dumps(out['errors'])[:800])
    return out['data']


def upload(key, org, path):
    data = Path(path).read_bytes()
    meta = ','.join(f'{k} {base64.b64encode(v.encode()).decode()}' for k, v in [('filename', Path(path).name), ('organizationId', org)])
    st, body = _req(UPLOADS, data, {'Authorization': 'Bearer ' + key, 'Tus-Resumable': '1.0.0', 'Content-Type': 'application/offset+octet-stream', 'Upload-Length': str(len(data)), 'Upload-Metadata': meta})
    if st not in (200, 201): raise RuntimeError(f'upload failed HTTP {st}: {body[:500]}')
    j = json.loads(body); print('uploaded asset', j.get('id'), j.get('status'), flush=True); return j['id']


CREATE = """mutation Create($input: CreatePostInput!) {
  createPost(input: $input) {
    __typename
    ... on PostActionSuccess { post { id status dueAt } }
    ... on MutationError { message }
  }
}"""


def due_time(cfg, now=None):
    tz = ZoneInfo(cfg.get('timezone', 'Asia/Kolkata')); now = now or dt.datetime.now(tz)
    hh, mm = map(int, cfg.get('post_time', '18:00').split(':'))
    due = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
    return None if due - now < dt.timedelta(minutes=8) else due  # too late today -> post right away


def post(spec, video, cfg, key, video_url=None):
    org, ch = cfg['buffer_organization_id'], cfg['buffer_channel_id']
    asset = {'video': {'url': video_url}} if video_url else {'video': {'id': upload(key, org, video)}}
    due = due_time(cfg)
    inp = {'channelId': ch, 'schedulingType': 'automatic', 'text': spec.get('description', ''), 'assets': [asset],
           'metadata': {'youtube': {'type': 'short', 'title': spec['title'][:100], 'categoryId': cfg.get('youtube_category_id', '28'),
                                    'privacy': cfg.get('privacy', 'public'), 'madeForKids': False, 'notifySubscribers': True}}}
    if due: inp.update(mode='customScheduled', dueAt=due.isoformat())
    else: inp.update(mode='shareNow')
    for attempt in range(6):
        res = gql(key, CREATE, {'input': inp})['createPost']
        if res['__typename'] == 'PostActionSuccess':
            print('scheduled', res['post'], flush=True); return res['post']
        msg = res.get('message', res['__typename'])
        if 'process' in msg.lower() and attempt < 5:  # asset still processing
            print('waiting for Buffer to process the video:', msg, flush=True); time.sleep(30); continue
        raise RuntimeError('createPost failed: ' + msg)


if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    spec = json.loads(Path(sys.argv[1]).read_text()); video = sys.argv[2]
    cfg = json.loads((root / 'config.json').read_text())
    print(post(spec, video, cfg, os.environ['BUFFER_API_KEY']))
