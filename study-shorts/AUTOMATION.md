# Daily run: 3 Hindi exam-prep episodes at 2:00 PM IST (The Wheels of Creativity)

NEW FORMAT from 2026-12-21 (owner's order). The old board-student Hinglish shorts and topics.json are retired; do not use them.

The owner is Luckey. Any message to him must be short, plain Hindi (Devanagari). Use today's date in Asia/Kolkata. Everything must be scheduled before 14:00 IST.

## What we make
- Hindi-medium exam prep for Air Force Agniveer Vayu, UP Police Constable, UP SI, UPSSSC Lekhpal and similar exams: maths (प्रतिशत, लाभ-हानि ...), reasoning (रक्त संबंध, कोडिंग ...), GK (इतिहास, भूगोल, राजव्यवस्था, विज्ञान, स्टैटिक जीके), करंट अफेयर्स, English (Agniveer), सामान्य हिंदी.
- Every topic is a SERIES of parts (भाग 1, 2, 3 ...), usually 6-12 short parts: ONE small idea per part. If a planned part in series.json is too big for 45 s, split it into two parts (insert the new part and renumber the later ones). Daily 3 episodes from 3 DIFFERENT subjects, never two parts of one series on one day. Each part ends with a cliffhanger for the next part and a short follow ask: "अगला भाग देखने के लिए फॉलो कर लो" (owner, 2026-12-21).
- 40-45 s each (never over 45 s; owner, 2026-12-21), 9:16, Hindi voice (Speko), FULL Hindi captions + big Hindi key words. Speaking always Hindi; on screen, English letters only where the thing is naturally English (B.Ed, Mitochondria, English-lesson words), see TEACHING.md. Teaching method, PYQ rules and length: **TEACHING.md (read it every run)**.
- Made with the story-cinema skill (anthropic-skills:story-cinema) made Hindi-ready by engine/setup-hi.sh. If the skill cannot be loaded, tell the owner instead of using another style.

## Fixed facts
- Buffer organization `6b130227ac328e2006711183`: Instagram `6b1f8d57ce80d47a49ab225e` (thewheelsofcreativity), YouTube `6b1f8da9ce80d47a49ab2517` (Wheels Of Creativity). NEVER post to `6b15ceed5ead0a865d38b127` (Something Mysterious) and never touch the other automation's files, posts, Zapier or Metricool.
- Instagram gets all 3 (reels 14:00, 14:01, 14:02). YouTube: try all 3 (Shorts 14:00, 14:01, 14:02). On Buffer's Free plan only 1 YouTube post per channel per 24 h goes through; if Buffer refuses one for the limit, skip it, log it, and tell the owner (a paid Buffer plan raises the limit).
- Voice: Speko `audio_synthesize`, body `{"text": <Devanagari line without *>, "intent": {"language": "hi", "region": "IN"}, "voice": "cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5", "constraints": {"allowedProviders": {"tts": ["cartesia"]}}}`. About $0.06 per episode.
- Network: the shell cannot reach Speko download links or uploads.buffer.com. Speko clips land as `mcp-Speko-blob-<ms>-*.wav` in the harness tool-results folder; `engine/clips.sh N` prints the newest N in order. Buffer takes videos from raw GitHub URLs pinned to the full commit SHA.

## Steps
1. **Repo.** Attach `luckeychaudhary07/Learn-ai-` with push access (`add_repo`), clone it as the tool says, register it, `git pull`. Work in `study-shorts/`.
2. **Plan today.** Read `series.json` and `TEACHING.md`.
   - For each group A (गणित/रीज़निंग, slot 14:00), B (जीके/करंट अफेयर्स, 14:01), C (English/सामान्य हिंदी, 14:02): series = `rotation[g].rot[rotation[g].next % len]`; the episode is that series' first part whose status is not `posted` (B3 current affairs = a new standalone issue).
   - A part with status `ready` and a `file` is already made: just schedule it.
   - If a series has no parts left, first write the next series for that group from `backlog` (6-12 short parts with titles, plans, cliffhanger idea, look not used by the other active series), add it to `series` and `rot` in place of the finished one, commit, then use its part 1.
   - Research with WebSearch / the web-fetch agent: facts, and a REAL PYQ for the topic (TEACHING.md rules). Save each PYQ's exam, detail, answer and source URL into the part in series.json. Solve every question yourself.
3. **Script** (per episode, in a work dir like `/home/claude/w/e1`): `script.txt` in Devanagari, one phrase per line, `*word*` key words, `(2.5)` pause lines, structure from TEACHING.md, 40-45 s (10-13 lines). Parts 2+ begin with the previous part's practice answer (`practice_answer` in series.json) in one line. Save this part's practice answer into series.json. Speaking is always Hindi; where something should be WRITTEN in English (B.Ed, Mitochondria, English-lesson words), write `[Shown|बोला]` in script.txt, e.g. `*[B.Ed|बीएड]*` (TEACHING.md).
4. **Voice.** `python3 engine/tts_lines.py <workdir>` prints the Speko text of each spoken line (pause lines skipped, `*` removed, `[Shown|बोला]` → बोला). One Speko call per line, all calls of one episode in one parallel block. Then `python3 engine/vo.py <workdir> $(bash engine/clips.sh <number of spoken lines>)` → vo.wav + words.json; it prints line times and D. If D > 45, shorten or drop lines and redo. Check one clip with `audio_transcribe` (language `hi`).
5. **Animation.**
   - Load the skill `anthropic-skills:story-cinema` (read its SKILL.md and examples/demo.js), then `SK=/home/claude/w/sk bash engine/setup-hi.sh <skill base dir>` (Devanagari font, Hindi cues, Hindi captions).
   - Write `story.js` like `scripts/2026-12-21/1-rakt-sambandh-1/story.js`: cues with `at('हिंदी शब्द', a)`, helpers from engine/edu.js + engine/edu-hi.js (qCard, optGrid, countdown, pyq, node/link family trees, steps, paper, nextCard, withHUD('<सीरीज़> • भाग N')). Draw new props when a topic needs them (maps, number lines, tables). Use cast() characters for people. Keep content between y -80 and 1040 (captions at ~1180).
   - Each series keeps its own `look` from series.json, so the 3 daily videos differ.
   - `SK=/home/claude/w/sk bash engine/mk-hi.sh <workdir> "<ASCII title>" <look>` must print NO ERRORS (keep the same title and look on every rebuild).
   - `python3 $SK/scripts/page.py shots <workdir>/page.html s.jpg 4 <~12 times>`; LOOK at it with the Read tool; fix overlaps, cut-offs, unreadable text, empty frames; repeat.
   - Render in the background and poll: `python3 $SK/scripts/page.py render page.html v.mp4 && python3 $SK/scripts/page.py fx page.html fx.wav && bash $SK/scripts/mix.sh v.mp4 fx.wav final.mp4 vo.wav` (about 2 min for 45 s).
   - ffprobe: 1080x1920, 35-45 s. If the file is over 40 MB, re-encode: `ffmpeg -i final.mp4 -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart out.mp4`.
6. **Publish files.** `videos/<date>/<n>-<slug>.mp4`; `scripts/<date>/<n>-<slug>/` gets script.txt and story.js. Commit, `git -c push.negotiate=true push origin HEAD:main`, `SHA=$(git rev-parse HEAD)`, check `https://raw.githubusercontent.com/luckeychaudhary07/Learn-ai-/$SHA/study-shorts/videos/<date>/<file>` returns 200.
7. **Buffer.** `upload_asset` for each URL, then:
   - Instagram: `create_post` schedulingType automatic, mode customScheduled, dueAt `<date>T14:00:00+05:30` / 14:01 / 14:02, `metadata.instagram {type: "reel", shouldShareToFeed: true}`.
   - YouTube, same times: `metadata.youtube {type: "short", title: "<सीरीज़> भाग N: <hook> | <परीक्षा> #shorts" (max 100 chars), categoryId: "27", madeForKids: false, privacy: "public"}`.
   - Caption (Hindi): the hook question, 3-5 short lines of what is taught (with the PYQ source exam if verified), "💬 जवाब कमेंट में लिखो: <practice question>", "⏭️ अगला भाग: <teaser>", "➡️ अगला भाग देखने के लिए फॉलो करो", hashtags (#uppolice #upsi #agniveervayu #lekhpal #<subject> #hindimedium #reels on Instagram, #shorts on YouTube).
   - If it is already past 13:55, use now + 10 min. If Buffer refuses a post for a limit, skip it and tell the owner. Never delete or rename a video a scheduled post uses.
8. **Log.** In series.json set each part's `status: "posted"`, `file`, `date`, `pyq`, `practice_answer`; advance each group's `rotation.next` by 1 (and `current_affairs_issue` if used). Append to posted.json (date, series, part, title, look, file, Buffer post ids or null with a note, dueAt). Commit and push.
9. **Report.** End with a `SendUserMessage` to the owner in Hindi: the 3 episodes (सीरीज़, भाग, विषय), where and when each was scheduled, any problem (e.g. YouTube limit), what comes in the next parts, and the Speko balance (`credits_balance_get`). If one video fails, still schedule the others.
