> **RETIRED 2026-12-24 evening (owner's order):** exam-prep videos are stopped. The channel now makes kids "Kyun?" science + English grammar shorts: read **KIDS.md** and AUTOMATION.md. This file and series.json are kept only as an archive.

# How every episode teaches (The Wheels of Creativity: Hindi exam prep)

Audience: Hindi-medium students preparing for Air Force Agniveer Vayu, UP Police Constable, UP SI, UPSSSC Lekhpal and similar exams (age about 17-28). Owner's goal (2026-12-21): the viewer should feel "I really learned something", so they follow by themselves. Never ask them to follow or subscribe.

**Owner's order, 2026-12-24 (second, after seeing the demo; this comes FIRST):**
- The first 40 s demo taught too fast and too much. Teach as if the viewer is a 10-15 year old child: LESS content, explained SLOWLY, so the viewer feels "मज़ा आ रहा है, समझ में आ रहा है".
- Length 40-50 s (never 50 s or more). Do NOT speed up the voice (no engine/tempo.sh above 1.0); keep the 0.5 s pause after every line (vo.py GAP default). If D > 50, cut content, not speed.
- Shape (about 12-14 short lines, one small idea per line): the exam question (say which exam it came from when verified) + options → "तीन सेकंड सोचो" + `(2.0)` → "आज <सीरीज़> का भाग N है, चलो आराम से समझते हैं" → ONE small concept, broken into tiny steps, each step its own big picture on screen for 3-4 s → the answer → a small trick at the end (only if it helps), explained simply → a small easy question for the viewer ("जवाब कमेंट में") → one-line next part.
- The previous part's practice answer goes in the post caption (first line), not in the voice, to keep the video light.
- Part count is free (no 4-part limit any more), but each part teaches only one small thing.
- Cover card is 0.3 s now (THUMB.d default 0.3; Buffer thumbnailOffset 100).
- Reference: scripts/2026-12-24/3-sandhi-2-dheere (the slow demo).

**Earlier order, 2026-12-24 morning (replaces the 1-minute length; follow this first):**
- Each episode is about **40 seconds** (35-45 s, never 50 s or more).
- A series has **at most 4 parts** (भाग 1-4). Never more parts for one topic.
- Focus on the exams coming soon: **UP Police Constable and Air Force Agniveer Vayu** (and similar small exams). Pick **easy, single-step questions** that a viewer can solve and feel "मैं कर सकता हूँ" (motivation, likes). The opening question and the "अब तुम्हारी बारी" question are both easy and are fully explained. Prefer real UP Police Constable / Agniveer Vayu questions (verified, as below); otherwise an easy अभ्यास प्रश्न.
- Never say on screen or in the voice that a question is easy ("यह बहुत आसान है" etc.). Just give it and teach it.
- Shape of a 40 s episode (9-10 script lines, about 90-100 Hindi words): easy question (+ options) → "तीन सेकंड रुककर सोचो" + `(2.0)` → previous part's answer + "आज <सीरीज़> का भाग N है" (part 1: one line on what the series teaches) → ONE rule drawn as a picture → solve in 1-2 lines with the answer stamp → named trick in one line → "अब तुम्हारी बारी" easy question + "जवाब कमेंट में" → next part in one line.

**Earlier order (2026-12-21, evening; replaces the 40-45 s idea, which is cancelled):**
- Keep the method of the first day's episodes (screens, teaching flow, story-cinema look, voice).
- ~~Each episode is about 1 minute~~ (replaced 2026-12-24: about 40 s, see above).
- **Captions in Hindi (Devanagari)** (owner, 2026-12-22: "कैप्शंस को हिंदी में ही रहने दो"; this replaces the Hinglish-caption idea of 2026-12-21). **The voice explains in Hindi** (Devanagari text to Speko).
- Every topic is a series: भाग 1, 2, 3 ... Part 1 of a series opens the series by saying what the viewer will learn in it ("इस सीरीज़ में तुम ... सीखोगे"), e.g. English, Geography, History, Reasoning, Maths.

## The method (from research on how the best teachers make things stick)
Sources: learningscientists.org six strategies (spaced practice, retrieval practice, elaboration, interleaving, concrete examples, dual coding); worked-example effect (Wikipedia: "Worked examples improve learning by reducing cognitive load during skill acquisition").

1. **Open with a real exam question** (first 3 s). Say which exam it came from, but ONLY if verified (see PYQ rules). Let the viewer try: "तीन सेकंड रुककर सोचो" + a `(2.5)` pause line + `countdown()` on screen. Trying first makes the answer stick.
2. **Name the series and part**: "आज रक्त संबंध का भाग एक है". In **part 1**, add one line on what the whole series will teach ("इस सीरीज़ में तुम रिश्तों वाले हर सवाल को पेड़ से हल करना सीखोगे").
3. **Parts 2+**: first give the answer to the previous part's practice question, then a one-line recap. This links the parts and is retrieval practice.
4. **Concrete before abstract**: a desi everyday picture (दुकान, परिवार, रेल, खेत) before the rule.
5. **At most 2 rules (in 40 s usually 1)**, each drawn as a picture while it is spoken (dual coding). Numbered badges.
6. **Worked example step by step**: every step appears on screen as it is said; then the answer stamp.
7. **A named trick** ("काटो ट्रिक", "सीढ़ी ट्रिक") the viewer can repeat in one line.
8. **"अब तुम्हारी बारी"**: one practice question, "जवाब कमेंट में लिखो". The answer comes at the start of the next part.
9. **Cliffhanger, last 5-6 s**: what the NEXT part will let them do, ideally with its real PYQ, then "भाग N+1 में मिलते हैं". The final part of a series teases the next series. No follow/subscribe request.

## Language and screen
- SPEAKING is always simple Hindi, short sentences, "तुम". Never expand or translate things into English speech (do NOT say "PYQ यानी Previous Year Question").
- CAPTIONS are Hindi in Devanagari (owner, 2026-12-22), exactly what the voice says, e.g. "आज *रक्त संबंध* का भाग एक है". Things that are naturally English stay in normal English spelling on screen: abbreviations and full forms (B.Ed, MLA, SSC CGL), scientific/technical names (Mitochondria, Cost Price), and the words and sentences of English lessons; write those lines as `[English shown|हिंदी बोली]` so the voice still says them in Hindi.
- Big key words and cards on screen (`kw`, `tag`, `stampT`, `qCard`, options, THUMB title and hook) follow the captions: Hindi in Devanagari (numbers and English terms as above).
- How: write each spoken line of script.txt in plain Devanagari, with `*` key words, e.g. `आज *अठारह सौ सत्तावन की क्रांति* का भाग एक है।` Only where the screen must show English or digits, use `[shown|बोला]` for that phrase or line, e.g.
  `[यह सवाल *SSC CGL 2019* में आया था।|यह सवाल एसएससी सीजीएल दो हज़ार उन्नीस में आया था।]`
  engine/tts_lines.py gives Speko the spoken (Devanagari) part; vo.py makes the captions from the shown part. `at('...')` cues in story.js use the caption words. Pause lines like `(2.5)` stay bare. Do not use `[`, `]` or `|` inside a line.
- Write numbers in the Devanagari part as words (अठारह सौ सत्तावन, दस मई) so the voice reads them right.
- Keep scene content between y -80 and y 1040; captions live at y about 1180.

## PYQ and fact rules (never break)
- Call something a PYQ, or name an exam/year, ONLY when a web source shows that exact question from that paper (Testbook "previously asked in" lines, Adda247/PW/answer-key pages of the paper). Save the URL in series.json. If sources disagree on the shift, give only the exam and date or year.
- If no verified PYQ is found, say the topic is in the syllabus of these exams (verified: UP Police Constable has Numerical & Mental Ability and Reasoning sections; UP SI has Hindi, Law/Constitution/GK, Numerical & Mental Ability, Reasoning; Lekhpal has Hindi, GK, maths, data interpretation, computer, UP GK; Agniveer Vayu non-science has English and Reasoning & General Awareness) and label the question "abhyas prashn" (अभ्यास प्रश्न). Never invent a paper, year or statistic.
- Solve every question yourself and check the answer before it goes in a script.
- Current affairs: each item checked with WebSearch on two reliable sources, dated, from the last 7 days.

## Shape and length
- About 40 s (35-45 s; if vo.py prints D > 45, cut lines or speed the clips with engine/tempo.sh 1.03-1.12 and redo), 9-10 script lines, about 90-100 Hindi words, one spoken phrase per line, `(2.0)` for the thinking pause, countdown of 2 s.
- The video opens with a 0.6 s thumbnail card (THUMB in story.js: series title, BHAAG N, short hook, subject, exams) so Instagram uses it as the cover; then the opening exam question.
- A new picture every 3-5 s; something always moves; family trees, number lines, maps, tables and option grids drawn with edu-hi.js helpers.
- Reference episodes for the 40 s format: scripts/2026-12-24/ (1-labh-haani-2, 2-1857-kranti-2, 3-sandhi-2). Older: scripts/2026-12-21/ (1-rakt-sambandh-1, 2-1857-kranti-1, 3-a-ya-an-1, Devanagari captions, about 85-89 s) for captions and on-screen text; scripts/2026-12-22/ for the 60 s length and the THUMB cover (their captions were Hinglish, which the owner then cancelled).
