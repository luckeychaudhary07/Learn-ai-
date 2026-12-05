"""Auto-writer: asks Claude for brand-new Short scripts so the queue never runs out.
Needs env ANTHROPIC_API_KEY. Never repeats a topic: it is shown every title already posted or queued."""
import json, os, re, sys, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODEL = os.environ.get('SCRIPT_MODEL', 'claude-sonnet-5-5')
SCENES = {'hook', 'robot', 'chat', 'prompt', 'steps', 'compare', 'stat', 'tools', 'person', 'cta'}
ICONS = ['bolt', 'brain', 'bulb', 'chat', 'check', 'clock', 'code', 'cross', 'doc', 'image', 'lock', 'mail',
         'mic', 'money', 'music', 'rocket', 'search', 'video']

GUIDE = f"""You write scripts for "Learn AI", a faceless YouTube Shorts channel that teaches beginners (students, young
adults, small-business owners, mostly in India) practical AI skills in simple English. A friendly robot called Byte
is the mascot. Each Short is 30-40 seconds: one concrete, useful, TRUE idea the viewer can try today.

Topic mix to rotate through: prompt techniques, free AI tools and what each is good for, study hacks, writing and
email, side-income skills (honest, no get-rich-quick), productivity, coding for beginners, AI safety and privacy,
spotting AI mistakes and fake content, career skills, image/video/audio AI basics, myths vs facts, how AI works in
plain words. Every script must be factual, specific, and different from all earlier ones. No hype, no income
promises, no medical/legal/financial advice, no real people's names, no brand-bashing. Keep tool claims general
unless you are sure they are current.

Output ONLY one JSON object, no markdown fences:
{{"title": str (<=90 chars, ends with " #shorts"), "description": str (2-3 sentences + "\\n\\nFollow Learn AI for one new AI trick every day.\\n\\n#ai #learnai #shorts" plus 2 topic hashtags),
 "tags": [4-6 lowercase strings], "voice": "af_heart", "speed": 1.05, "seed": int 0-9,
 "lines": [ ... 5-7 scene objects ... ]}}

Each line has "text" (what Byte says aloud: 8-28 words, simple spoken English, wrap 1-2 key words in *asterisks*)
plus fields for its "scene". First scene MUST be "hook", last MUST be "cta". Scenes and fields:
- hook: big (<=26 chars, CAPS), sub (short, may use *emphasis*), icons (6 names from the icon list)
- robot: say (<=60 chars), pose ("wave"|"point"|"cheer"), mood ("happy"|"wow"), icon
- chat: label (<=24 chars CAPS), user (<=70 chars), ai (<=140 chars)
- prompt: label (<=24 chars CAPS), lines (2-4 lines, each <=45 chars)
- steps: title (<=18 chars CAPS), items (3-4 strings, each <=38 chars)
- compare: badLabel, bad (<=70 chars), goodLabel, good (<=70 chars)
- stat: num (number), prefix, suffix, label (<=40 chars)   [only for a number you are certain is correct]
- tools: title (<=18 chars CAPS), items (4-6 objects {{"name": <=14 chars, "icon": icon name}})
- person: mood ("confused"|"happy"|"wow"), say (<=50 chars)
- cta: l1 (<=22 chars CAPS), l2 (<=18 chars CAPS)
Icon names allowed: {', '.join(ICONS)}.
Use a different scene mix each time (not always hook-steps-compare-cta). Total spoken words about 70-100."""


def api(system, user, key, max_tokens=2500):
    body = json.dumps({'model': MODEL, 'max_tokens': max_tokens, 'system': system,
                       'messages': [{'role': 'user', 'content': user}]}).encode()
    req = urllib.request.Request('https://api.anthropic.com/v1/messages', body, {
        'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            d = json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'Anthropic API {e.code}: {e.read().decode()[:300]}')
    return ''.join(b.get('text', '') for b in d['content'] if b.get('type') == 'text')


def validate(s):
    """Raise ValueError when a script would break the renderer or the channel rules."""
    for k in ('title', 'description', 'tags', 'lines'):
        if k not in s: raise ValueError(f'missing {k}')
    if len(s['title']) > 100: raise ValueError('title too long')
    L = s['lines']
    if not 4 <= len(L) <= 8: raise ValueError('need 4-8 lines')
    if L[0].get('scene') != 'hook' or L[-1].get('scene') != 'cta': raise ValueError('hook first, cta last')
    words = 0
    for ln in L:
        sc = ln.get('scene')
        if sc not in SCENES: raise ValueError(f'bad scene {sc}')
        t = ln.get('text', '')
        n = len(re.sub(r'\*', '', t).split())
        if not 5 <= n <= 34: raise ValueError(f'line length {n} words')
        words += n
        for key in ('icon',):
            if key in ln and ln[key] not in ICONS: raise ValueError('bad icon')
        for ic in ln.get('icons', []):
            if ic not in ICONS: raise ValueError('bad icon')
        for it in ln.get('items', []):
            if isinstance(it, dict) and it.get('icon') not in ICONS: raise ValueError('bad icon')
        need = {'hook': ['big'], 'chat': ['user', 'ai'], 'prompt': ['lines'], 'steps': ['items'],
                'compare': ['bad', 'good'], 'stat': ['num', 'label'], 'tools': ['items'], 'cta': ['l1', 'l2']}
        for f in need.get(sc, []):
            if not ln.get(f): raise ValueError(f'{sc} needs {f}')
    if not 55 <= words <= 125: raise ValueError(f'{words} words total')
    s.setdefault('voice', 'af_heart'); s.setdefault('speed', 1.05); s.setdefault('seed', 0)
    return s


def existing_titles():
    titles = []
    for p in sorted((ROOT / 'content/queue').glob('*.json')):
        try: titles.append(json.loads(p.read_text())['title'])
        except Exception: pass
    pf = ROOT / 'content/posted.json'
    if pf.exists():
        titles += [x['title'] for x in json.loads(pf.read_text()) if x.get('title')]
    return list(dict.fromkeys(titles))


def next_number():
    nums = [int(m.group(1)) for p in (ROOT / 'content/queue').glob('*.json') if (m := re.match(r'(\d+)-', p.name))]
    pf = ROOT / 'content/posted.json'
    if pf.exists():
        nums += [int(m.group(1)) for x in json.loads(pf.read_text()) if (m := re.match(r'(\d+)-', x['file']))]
    return max(nums, default=0) + 1


def generate(key, tries=4):
    seen = existing_titles()
    ask = ('Titles already used (do NOT repeat or closely resemble any):\n' + '\n'.join('- ' + t for t in seen[-400:'' if False else None])
           + '\n\nWrite one new script on a fresh topic.')
    err = ''
    for a in range(tries):
        txt = api(GUIDE, ask + (f'\n\nYour previous attempt was rejected: {err}. Fix it.' if err else ''), key)
        m = re.search(r'\{.*\}', txt, re.S)
        try:
            return validate(json.loads(m.group(0)))
        except Exception as e:
            err = str(e); print(f'attempt {a + 1} rejected: {err}', file=sys.stderr)
    raise RuntimeError('could not get a valid script: ' + err)


def refill(min_ahead, key):
    """Top the queue up to `min_ahead` unposted scripts. Returns how many were written."""
    pf = ROOT / 'content/posted.json'
    done = {p['file'] for p in json.loads(pf.read_text())} if pf.exists() else set()
    n_ahead = len([p for p in (ROOT / 'content/queue').glob('*.json') if p.name not in done])
    made = 0
    while n_ahead < min_ahead:
        s = generate(key)
        slug = re.sub(r'[^a-z0-9]+', '-', re.sub(r'#\w+', '', s['title']).lower()).strip('-')[:40]
        path = ROOT / 'content/queue' / f'{next_number():03d}-{slug}.json'
        path.write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n')
        print('wrote', path.name); n_ahead += 1; made += 1
    return made


if __name__ == '__main__':
    k = os.environ.get('ANTHROPIC_API_KEY')
    if not k: sys.exit('ANTHROPIC_API_KEY not set')
    refill(int(sys.argv[1]) if len(sys.argv) > 1 else 1, k)
