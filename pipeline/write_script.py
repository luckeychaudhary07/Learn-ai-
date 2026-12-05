"""Writes a fresh, original Short script every day with the Anthropic API (+ web search for real news).
Needs env ANTHROPIC_API_KEY. Returns a path to content/generated/<date>-<slug>.json (same format as content/queue)."""
import json, os, re, sys, urllib.request, datetime as dt
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
MODEL = os.environ.get('SCRIPT_MODEL', 'claude-sonnet-5-5')
SCENES = {'hook', 'robot', 'chat', 'prompt', 'steps', 'compare', 'stat', 'tools', 'person', 'cta'}

# 7-day rotation of content pillars
PILLARS = [
    ('AI NEWS', 'ONE real, recent AI news item from the last 3 days (new model, product launch, feature, research result). Search the web first and use only facts you found. Explain what it is and why a normal person should care.'),
    ('AI TOOL', 'ONE useful AI tool or feature that a beginner can use today for free or cheap (study, editing, coding, design, productivity). Search to confirm it exists and what it costs now. Show exactly how to use it in 3 steps.'),
    ('AI IN GAMES', 'ONE real, recent news item about AI in video games (AI NPCs, AI-made game tools, studio announcements, Roblox/Unity/Unreal/Steam AI features). Search first; use only facts you found.'),
    ('MAKE A GAME WITH AI', 'A practical way to make a simple game with AI as a beginner (for example a prompt that makes a playable browser game, a free engine plus an AI coding assistant, AI-made art or sound). Give a copy-able prompt or clear steps. Search to confirm the tools named still exist.'),
    ('PROMPT TRICK', 'ONE specific prompt technique with a before/after example that shows a clearly better answer.'),
    ('AI SKILL TO EARN', 'ONE realistic way a student can use AI skills to earn (freelancing, content, small services). Be honest: no get-rich claims, no income numbers you cannot source.'),
    ('AI MYTH OR SAFETY', 'ONE common AI myth, mistake or safety tip (hallucinations, privacy, scams with AI, checking AI answers). Practical and calm.'),
]

SCHEMA = """Return ONLY one JSON object (no markdown fences, no commentary) with this shape:
{
 "title": "<=95 chars, curiosity-driven, ends with ' #shorts'",
 "description": "2-4 short lines for YouTube + a blank line + 5 hashtags (include #ai #learnai)",
 "tags": ["5-8 lowercase keywords"],
 "voice": "af_heart", "speed": 1.05, "seed": <integer 0-9>,
 "lines": [ ...6 to 8 scene objects... ]
}
Each line = {"scene": <kind>, "text": "<spoken narration for this scene>", ...kind fields}. Kinds and fields:
- hook:    big (<=24 chars, CAPS), sub (<=40 chars), icons (6 of: chat bolt doc brain spark code image mail mic money music rocket search video lock clock bulb)
- person:  say (<=60 chars), mood ("confused"|"happy"|"worried")
- robot:   say (<=60 chars), pose ("cheer"|"point"|"idle"), mood ("happy"), icon (one icon name)
- chat:    label, user (<=80 chars), ai (<=140 chars)
- prompt:  label ("COPY THIS PROMPT"), lines (2-4 short strings)
- steps:   title (<=20 chars CAPS), items (3-4 strings <=36 chars)
- compare: badLabel, bad, goodLabel, good (each text <=80 chars)
- stat:    num (integer), suffix (string, may be ""), label (<=40 chars)
- tools:   title (<=20 chars CAPS), items (3-4 of {"name": <=14 chars, "icon": icon name})
- cta:     l1, l2 (CAPS, <=22 chars each)  e.g. "FOLLOW FOR DAILY" / "AI + GAMES"
In every "text" and display string wrap 1-2 emphasis words in *asterisks*.
Rules: first line is a hook, last line is a cta (it must say to follow Learn AI). Total narration 52-68 words (about 35 seconds, hard maximum 80).
Plain simple English, short sentences, spoken style, no emojis, no URLs, no hashtags inside narration. Numbers in narration written as words."""

def call(messages):
    body = {'model': MODEL, 'max_tokens': 6000, 'messages': messages,
            'system': 'You write scripts for "Learn AI", a faceless animated YouTube Shorts channel that teaches beginners (students in India and worldwide) about AI, AI in games and making games with AI. Be accurate, never invent facts, never claim guaranteed income, never imitate a real person.',
            'tools': [{'type': 'web_search_20250305', 'name': 'web_search', 'max_uses': 5}]}
    req = urllib.request.Request('https://api.anthropic.com/v1/messages', json.dumps(body).encode(),
        {'x-api-key': os.environ['ANTHROPIC_API_KEY'], 'anthropic-version': '2023-06-01', 'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=300) as r: return json.load(r)

def extract(resp):
    text = ''.join(b.get('text', '') for b in resp['content'] if b['type'] == 'text')
    m = re.search(r'\{.*\}', text, re.S)
    if not m: raise ValueError('no JSON in reply')
    return json.loads(m.group(0))

def validate(s):
    assert isinstance(s.get('title'), str) and 10 < len(s['title']) <= 100, 'title length'
    assert s.get('description') and isinstance(s.get('tags'), list), 'description/tags'
    L = s['lines']; assert 5 <= len(L) <= 9, 'line count'
    assert L[0]['scene'] == 'hook' and L[-1]['scene'] == 'cta', 'hook first, cta last'
    for l in L: assert l['scene'] in SCENES and l.get('text'), f"bad scene {l.get('scene')}"
    words = sum(len(l['text'].split()) for l in L); assert 40 <= words <= 82, f'{words} words'
    s.setdefault('voice', 'af_heart'); s.setdefault('speed', 1.05); s.setdefault('seed', 0)

def write(posted_titles):
    today = dt.datetime.now(ZoneInfo('Asia/Kolkata')).date()
    name, brief = PILLARS[today.toordinal() % len(PILLARS)]
    recent = '\n'.join('- ' + t for t in posted_titles[-40:]) or '(none yet)'
    prompt = (f"Today is {today.isoformat()}. Today's pillar: {name}.\nBrief: {brief}\n\n"
              f"Do NOT repeat these recent topics:\n{recent}\n\n{SCHEMA}")
    msgs = [{'role': 'user', 'content': prompt}]; err = ''
    for attempt in range(3):
        try:
            resp = call(msgs)
            while resp.get('stop_reason') == 'pause_turn':
                msgs = msgs + [{'role': 'assistant', 'content': resp['content']}]; resp = call(msgs)
            spec = extract(resp); validate(spec)
            out = ROOT / 'content/generated'; out.mkdir(parents=True, exist_ok=True)
            slug = re.sub(r'[^a-z0-9]+', '-', spec['title'].lower().replace('#shorts', ''))[:40].strip('-')
            p = out / f'{today.isoformat()}-{slug}.json'
            p.write_text(json.dumps(spec, indent=1, ensure_ascii=False) + '\n'); print('script written:', p.name, f'[{name}]'); return p
        except Exception as e:
            err = str(e); print(f'script attempt {attempt + 1} failed: {err}', file=sys.stderr)
            msgs = [{'role': 'user', 'content': prompt + f'\n\nYour previous attempt failed validation ({err}). Fix it and return only the JSON.'}]
    raise RuntimeError('could not write a valid script: ' + err)
