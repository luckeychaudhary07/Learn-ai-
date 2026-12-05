# Learn AI · daily Shorts robot

Every day at **6:00 PM IST** a new faceless Short goes up on the Learn AI YouTube channel, by itself.

How it works (GitHub Actions, `.github/workflows/daily-short.yml`, runs at 4:37 PM IST):

1. Takes the next script from `content/queue/` (one JSON file = one video).
2. Makes the English voiceover with **Kokoro** (open model, Apache-2.0, runs on the free GitHub runner).
3. Animates it in the **Clean Tech 2.5D** style (`engine/`): flat 2D art on depth layers, a moving 3D camera, Byte the robot, phones, laptops, cards and word-by-word captions. Sound effects are synthesized, so there are no copyright claims.
4. Uploads the MP4 to **Buffer** and schedules it for 6:00 PM IST on the YouTube channel.
5. Writes the result to `content/posted.json`.

## One-time setup
- Buffer → Settings → API → create a personal API key with the `posts:write` and `assets:write` scopes.
- GitHub repo → Settings → Secrets and variables → Actions → **New repository secret** → name `BUFFER_API_KEY`, value = the key.
- Never paste the key into code or chat. This repo is public.

## Adding videos
Add files like `content/queue/002-something.json` (see `001-role-task-format.json`). Scenes: `hook`, `robot`, `chat`, `prompt`, `steps`, `compare`, `stat`, `tools`, `person`, `cta`. Wrap a word in `*stars*` to highlight it.

## Run it by hand
Actions → Daily Short → Run workflow (tick *dry run* to only build the video; it is saved as a run artifact for 7 days).

Local: `pip install -r requirements.txt`, download the two Kokoro files into `models/`, then
`python pipeline/make_video.py content/queue/001-role-task-format.json --out out`.
