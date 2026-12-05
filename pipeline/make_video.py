"""Script JSON -> finished Short (MP4) + playable HTML page.

python pipeline/make_video.py content/queue/001-xxx.json --out out/001
Steps: Kokoro voice per line -> timings -> page (engine/core.html + engine/cleantech.js) ->
headless Chrome renders every frame + the synthesized SFX -> ffmpeg mux, -14 LUFS.
"""
import argparse, base64, json, os, re, shutil, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FPS = 30


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


# ------------------------------------------------------------------ voice
def tts(spec, out_dir, models):
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro(str(Path(models) / 'kokoro-v1.0.onnx'), str(Path(models) / 'voices-v1.0.bin'))
    voice, speed = spec.get('voice', 'af_heart'), float(spec.get('speed', 1.05))
    sr, lead, gap = 24000, 0.30, 0.24
    pieces, lines, chunks, t = [np.zeros(int(lead * sr), np.float32)], [], [], lead
    for ln in spec['lines']:
        text = re.sub(r'\*', '', ln['text']).strip()
        a, sr = k.create(text, voice=voice, speed=speed, lang='en-us')
        a = np.asarray(a, np.float32)
        nz = np.where(np.abs(a) > 0.01)[0]  # trim silence at both ends
        if len(nz): a = a[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.06 * sr)]
        s, e = t, t + len(a) / sr
        lines.append({'s': round(s, 3), 'e': round(e, 3)})
        chunks += chunk_line(ln['text'], s, e)
        pieces += [a, np.zeros(int(gap * sr), np.float32)]
        t = e + gap
    D = round(lines[-1]['e'] + 1.0, 2)
    audio = np.concatenate(pieces)
    audio = np.concatenate([audio, np.zeros(max(0, int(D * sr) - len(audio)), np.float32)])
    sf.write(out_dir / 'vo.wav', audio, sr)
    return {'D': D, 'lines': lines, 'chunks': chunks}


def chunk_line(text, s, e):
    words, groups, cur = text.split(), [], []
    for w in words:
        cur.append(w)
        n = len(' '.join(cur).replace('*', ''))
        if len(cur) >= 4 or n >= 20 or re.search(r'[.,!?:;]$', w.replace('*', '')):
            groups.append(cur); cur = []
    if cur:
        if groups and len(cur) == 1 and len(' '.join(groups[-1] + cur)) < 28: groups[-1] += cur
        else: groups.append(cur)
    wt = [len(' '.join(g).replace('*', '')) + 2 for g in groups]
    tot, acc, out = sum(wt), 0, []
    for g, w in zip(groups, wt):
        a = s + (e - s) * acc / tot; acc += w; b = s + (e - s) * acc / tot
        out.append({'s': round(a, 3), 'e': round(b, 3), 'text': ' '.join(g)})
    return out


# ------------------------------------------------------------------ page
def build_page(spec, timing, out_dir, vo_mp3=None):
    core = (ROOT / 'engine/core.html').read_text(encoding='utf-8')
    js = (ROOT / 'engine/cleantech.js').read_text(encoding='utf-8')
    data = dict(spec, timing=timing)
    js = js.replace('/*SPEC_JSON*/null', json.dumps(data, ensure_ascii=False))
    if vo_mp3:
        js = js.replace('/*VO_URL*/null', json.dumps('data:audio/mpeg;base64,' + base64.b64encode(Path(vo_mp3).read_bytes()).decode()))
    html = core + '\n\n' + js + '\n</script>\n'
    p = out_dir / 'page.html'; p.write_text(html, encoding='utf-8'); return p


# ------------------------------------------------------------------ render
WAV_JS = r"""async () => {
  const r = await SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: true });
  const n = r.frames, buf = new ArrayBuffer(44 + n * 4), v = new DataView(buf), g = r.peak > 0.95 ? 0.95 / r.peak : 1;
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, 48000, true); v.setUint32(28, 48000 * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * 4, true);
  for (let i = 0; i < n * 2; i++) { const x = Math.max(-1, Math.min(1, r.inter[i] * g)); v.setInt16(44 + i * 2, x * 32767, true); }
  const u8 = new Uint8Array(buf); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(s);
}"""


def chrome_path():
    for p in [os.environ.get('CHROME_PATH'), '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser']:
        if p and os.path.exists(p): return p
    return None


def render(page, out_dir, frames=None):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=chrome_path(), args=['--autoplay-policy=no-user-gesture-required', '--disable-gpu'])
        pg = b.new_page(viewport={'width': 900, 'height': 1500})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(page.resolve().as_uri()); pg.wait_for_function('window.__ready === true', timeout=60000)
        if errs: raise RuntimeError('page error: ' + errs[0])
        D = pg.evaluate('window.DURATION')
        grab = "t => { window.seek(t); return document.getElementById('stage').toDataURL('image/jpeg', 0.93); }"
        if frames:  # test stills
            for t in frames:
                (out_dir / f'still_{t:05.2f}.jpg').write_bytes(base64.b64decode(pg.evaluate(grab, t).split(',', 1)[1]))
            b.close(); return D
        n = int(round(D * FPS))
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-vf', 'scale=1080:1920:flags=lanczos', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p',
                               str(out_dir / 'video.mp4')], stdin=subprocess.PIPE)
        t0 = time.time()
        for i in range(n):
            ff.stdin.write(base64.b64decode(pg.evaluate(grab, i / FPS).split(',', 1)[1]))
            if i % 150 == 0: log(f'frame {i}/{n}  {time.time() - t0:.0f}s')
        ff.stdin.close(); ff.wait()
        if errs: raise RuntimeError('page error: ' + errs[0])
        log('rendering sound effects')
        (out_dir / 'fx.wav').write_bytes(base64.b64decode(pg.evaluate(WAV_JS)))
        b.close(); return D


def mux(out_dir, D, name):
    out = out_dir / name
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(out_dir / 'video.mp4'), '-i', str(out_dir / 'vo.wav'), '-i', str(out_dir / 'fx.wav'), '-filter_complex',
                    f'[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={D}[v];[2:a]volume=0.6[f];'
                    f'[v][f]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={D - 0.5}:d=0.5[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(D), '-movflags', '+faststart', str(out)], check=True)
    return out


def make(spec_path, out_dir, models, stills=None, page_vo=True):
    spec = json.loads(Path(spec_path).read_text(encoding='utf-8'))
    out_dir = Path(out_dir); out_dir.mkdir(parents=True, exist_ok=True)
    log('voice:', spec.get('voice', 'af_heart'), '|', len(spec['lines']), 'lines')
    timing = tts(spec, out_dir, models)
    (out_dir / 'timing.json').write_text(json.dumps(timing, indent=1))
    log('duration', timing['D'])
    page = build_page(spec, timing, out_dir)
    if stills is not None:
        render(page, out_dir, frames=stills or [round(timing['D'] * k / 10, 2) for k in range(10)]); return out_dir
    D = render(page, out_dir)
    final = mux(out_dir, D, 'short.mp4')
    if page_vo:  # playable page with the voice embedded (for review)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(out_dir / 'vo.wav'), '-b:a', '64k', str(out_dir / 'vo.mp3')], check=True)
        build_page(spec, timing, out_dir, out_dir / 'vo.mp3').rename(out_dir / 'player.html')
    log('done', final, f'{final.stat().st_size / 1e6:.1f} MB')
    return final


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('spec'); ap.add_argument('--out', default='out'); ap.add_argument('--models', default=str(ROOT / 'models'))
    ap.add_argument('--stills', default=None, help='comma list of seconds, or "auto" for 10 test frames')
    a = ap.parse_args()
    st = None if a.stills is None else ([] if a.stills == 'auto' else [float(x) for x in a.stills.split(',')])
    make(a.spec, a.out, a.models, stills=st)
