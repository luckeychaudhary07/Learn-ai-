# Daily run: 3 study shorts at 2:00 PM IST (The Wheels of Creativity)

The owner is Luckey. Any message to him must be short, plain Hindi (Devanagari). Use today's date in Asia/Kolkata. Everything must be scheduled before 14:00 IST.

## Fixed facts
- Buffer organization: `6b130227ac328e2006711183`
  - Instagram channel: `6b1f8d57ce80d47a49ab225e` (thewheelsofcreativity)
  - YouTube channel: `6b1f8da9ce80d47a49ab2517` (Wheels Of Creativity)
  - Never post to `6b15ceed5ead0a865d38b127` (Something Mysterious), which belongs to a different automation.
- Buffer allows at most **2 YouTube posts per day** on this channel, and the organization can hold at most 10 scheduled posts in total, shared with the other automation. Each day:
  - **Instagram** gets all 3 videos.
  - **YouTube** gets videos 1 and 2 only, the two academic topics.
- Voice: Speko `audio.synthesize`, Hindi, using this body: `{"text": <Devanagari line>, "intent": {"language": "hi", "region": "IN"}, "voice": "cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5", "constraints": {"allowedProviders": {"tts": ["cartesia"]}}}`. It costs about $0.04 per video.
- Network: the shell **cannot** reach `storage.googleapis.com` (Speko links) or `uploads.buffer.com` (Buffer PUT). Do not try them. Speko saves each clip to `/tmp/claude-tool-results/<session>/mcp-Speko-blob-<time>-*.wav`. Buffer gets each video from a **raw GitHub URL pinned to the full commit SHA**. The `main/...` raw URL returns 404 for several minutes after a push.

## Steps
1. **Repo.** Attach `luckeychaudhary07/Learn-ai-` with push access (`add_repo`), clone it exactly as the tool says, and register it. Work in `study-shorts/`.
2. **Topics.** Read `topics.json`. Pick the first 3 entries with `"done": null`:
   - Videos 1 and 2 must be academic (phy / chem / bio / math / eng / hist).
   - Video 3 should be `tips` when one is available.
   - If fewer than 6 entries are undone, first append 40 new topics (class 6–12 board level, all subjects plus study tips), with no repeats.
   - If a fact is uncertain, check it on the web.
3. **Scripts.** For each video, write `script.txt`: Roman Hinglish, **9–11 lines**, 95–115 words, one spoken phrase per line. `*word*` marks a key word.
   - Line 1 is a hook question.
   - Line 2 is the promise: "...40 second mein...".
   - Then the explanation, simple enough for a 10-year-old.
   - Then a memory trick line.
   - The last line is "Comment mein batao, ...?" with a question.
   - Also write the same lines in Devanagari for the voice; English terms may be spelt in Devanagari or kept Latin, such as "विटामिन K".
   - `at()` cues match the Roman words.
   - Target length is 38–45 s.
4. **Voice.** Make one Speko call per line, in order, and send the calls for a whole video in one parallel block. Then run:
   ```
   ls /tmp/claude-tool-results/*/mcp-Speko-blob-*.wav | sort   # take the newest N, in order
   python3 study-shorts/engine/vo.py <workdir> <clip1> ... <clipN>
   ```
   This writes `vo.wav` and `words.json` and prints the start time of each line. Check one clip with `audio.transcribe` (language `hi`).
5. **Animation.** Load the skill `anthropic-skills:story-cinema` and read its SKILL.md and `examples/demo.js`.
   - Copy the skill folder to `/home/claude/w/sk`, then copy `study-shorts/engine/director-nocap.js` over `sk/assets/director.js`. This turns captions off; the owner wants **no captions**.
   - Write `story.js` in the style of `study-shorts/scripts/2026-12-14/*/story.js`, using the helpers in `engine/edu.js`. Draw new props in `story.js` when a topic needs them.
   - Each shot must show the idea as a picture, with big keywords (`kw`, `tag`, `stampT`) appearing on the spoken word. Show a new picture every 2–5 s and keep something moving at all times.
   - Use a cartoon student (`cast`) for the hook and the final comment shot.
   - Use a different look for each of the 3 videos, and none of yesterday's looks (they are listed in `posted.json`). Choose from desi, storybook, softpop, goldenfilm, comic, pastel.
   - Commands:
     ```
     SK=/home/claude/w/sk bash study-shorts/engine/mk.sh <workdir> "<Title>" <look>   # must print NO ERRORS
     python3 $SK/scripts/page.py shots <workdir>/page.html s.jpg 5 <~15 times>          # Read it, fix overlaps/cut-offs, repeat
     python3 $SK/scripts/page.py render page.html v.mp4 ; python3 $SK/scripts/page.py fx page.html fx.wav ; bash $SK/scripts/mix.sh v.mp4 fx.wav final.mp4 vo.wav
     ```
     Run the render in the background with nohup and poll it. Each video takes about 1–2 minutes.
   - Verify each video with ffprobe: 1080x1920, length 33–46 s.
6. **Publish files.** Copy each video to `study-shorts/videos/<date>/<n>-<slug>.mp4`, and its `script.txt` and `story.js` to `study-shorts/scripts/<date>/<n>-<slug>/`.
   - Commit, then push with `git -c push.negotiate=true push origin HEAD:main`.
   - `SHA=$(git rev-parse HEAD)`.
   - Check that `https://raw.githubusercontent.com/luckeychaudhary07/Learn-ai-/$SHA/study-shorts/videos/<date>/<file>` returns HTTP 200.
7. **Buffer.** For each video, call `upload_asset` with that URL and `name`.
   - Instagram, 3 posts: `create_post` with `schedulingType automatic`, `mode customScheduled`, `dueAt` `<date>T14:00:00+05:30`, `14:01`, `14:02`, and `metadata.instagram {type: "reel", shouldShareToFeed: true}`.
   - YouTube, videos 1 and 2 only, at 14:00 and 14:01: `metadata.youtube {type: "short", title: "<Hinglish hook title> | <Subject> #shorts", categoryId: "27", madeForKids: false, privacy: "public"}`.
   - Caption text: the hook line, 3–5 short lines summing up the idea, "💬 Comment mein batao ...?", then hashtags (subject, class, #cbse #upboard #icse, #shorts on YouTube, #reels on Instagram).
   - If it is already past 13:55, use now + 10 min.
   - If Buffer refuses a post because of a limit, skip it and tell the owner.
   - Never delete or rename a video that a scheduled post uses.
8. **Log.**
   - Set `"done": "<date>"` on the 3 topics in `topics.json`.
   - Append to `posted.json` (date, title, look, video file, Buffer post ids, dueAt).
   - Commit and push.
9. **Report.** Finish with a `SendUserMessage` to the owner in Hindi: the 3 topics, which platforms each went to, the posting times, any problem, and the Speko balance (`credits.balance.get`). If a video fails, still schedule the others.
