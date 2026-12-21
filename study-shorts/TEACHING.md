# How every episode teaches (The Wheels of Creativity: Hindi exam prep)

Audience: Hindi-medium students preparing for Air Force Agniveer Vayu, UP Police Constable, UP SI, UPSSSC Lekhpal and similar exams (age about 17-28). Owner's goal (2026-12-21): the viewer should feel "I really learned something", and want the next part.

**LENGTH CHANGE (owner, 2026-12-21, after the first day):** every episode is now SHORT: 40-45 s (aim 40, hard limit 45 s). The 85 s reference episode is too long; keep its look, captions and teaching flow, but teach ONE small idea per part and split a topic into more parts (भाग 1, 2, 3 ...). End every episode with a short follow ask: "अगला भाग देखने के लिए फॉलो कर लो" (one line, last 2-3 s, after the cliffhanger).

## The method (from research on how the best teachers make things stick)
Sources: learningscientists.org six strategies (spaced practice, retrieval practice, elaboration, interleaving, concrete examples, dual coding); worked-example effect (Wikipedia: "Worked examples improve learning by reducing cognitive load during skill acquisition").

Each episode is 40-45 s, so do these in this order, each in 1-2 short lines:
1. **Open with a real exam question** (first 3 s). Say which exam it came from, but ONLY if verified (see PYQ rules). Let the viewer try: "दो सेकंड सोचो" + a `(1.5)` pause line + `countdown(..., 2)` on screen.
2. **Name the series and part** in one line: "रक्त संबंध, भाग एक".
3. **Parts 2+**: one line with the answer to the previous part's practice question (no long recap).
4. **ONE rule or idea only**, drawn as a picture while it is spoken (dual coding), with a quick desi example if it fits.
5. **Quick worked solution** of the opening question in 2-3 steps on screen, then the answer stamp.
6. **A named trick** in one line ("काटो ट्रिक", "B-M-D ट्रिक").
7. **"अब तुम्हारी बारी"**: one short practice question, "जवाब कमेंट में". The answer comes at the start of the next part.
8. **Cliffhanger + follow**, last 5-6 s: one line on what the NEXT part unlocks, then "अगला भाग देखने के लिए फॉलो कर लो". The final part of a series teases the next series.

## Language and screen
- Spoken and on screen: simple Hindi in Devanagari, short sentences, "तुम". Common exam words may stay as they are said in coaching (ट्रिक, विकल्प, कमेंट).
- SPEAKING is always Hindi. Never expand or translate things into English speech (do NOT say "PYQ यानी Previous Year Question").
- WRITING on screen (captions, key words, cards) may use English letters where the thing is naturally English (owner, 2026-12-21, clarified):
  - Abbreviations and full-form questions: if a question asks "बीएड की फुल फॉर्म क्या है?", write **B.Ed** (and the answer Bachelor of Education) in English, not बीएड in Devanagari.
  - Scientific and technical names: "Mitochondria क्या है?" → write **Mitochondria** in English; the same for DNA, Cost Price, Error Spotting and similar terms when that is how students see them.
  - English lessons: the words and sentences being taught are written in English, but the explanation is spoken in Hindi.
  - Use your judgment for anything else where English writing reads better; everything else stays Devanagari.
- How: in script.txt write `[Shown|बोला]`, e.g. `*[B.Ed|बीएड]*`, `[Mitochondria|माइटोकॉन्ड्रिया]`. Captions show the first part, the Hindi voice says the second (engine/tts_lines.py makes the Speko texts; vo.py makes the captions).
- Full Hindi captions come automatically (director-hi.js). Key words also appear big with `kw`, `tag`, `stampT`. Keep scene content between y -80 and y 1040; captions live at y about 1180.

## PYQ and fact rules (never break)
- Call something a PYQ, or name an exam/year, ONLY when a web source shows that exact question from that paper (Testbook "previously asked in" lines, Adda247/PW/answer-key pages of the paper). Save the URL in series.json. If sources disagree on the shift, give only the exam and date or year.
- If no verified PYQ is found, say the topic is in the syllabus of these exams (verified: UP Police Constable has Numerical & Mental Ability and Reasoning sections; UP SI has Hindi, Law/Constitution/GK, Numerical & Mental Ability, Reasoning; Lekhpal has Hindi, GK, maths, data interpretation, computer, UP GK; Agniveer Vayu non-science has English and Reasoning & General Awareness) and label the question "अभ्यास प्रश्न". Never invent a paper, year or statistic.
- Solve every question yourself and check the answer before it goes in a script.
- Current affairs: each item checked with WebSearch on two reliable sources, dated, from the last 7 days.

## Shape and length
- 40-45 s (hard limit 45 s; if vo.py prints D > 45, cut lines and redo), 10-13 script lines, about 100-120 Hindi words, one spoken phrase per line, `*word*` for coloured key words, `(1.5)` for a thinking pause.
- A new picture every 3-5 s; something always moves; family trees, number lines, maps, tables and option grids drawn with edu-hi.js helpers.
- Reference episode: scripts/2026-12-21/1-rakt-sambandh-1/ (script.txt + story.js). The owner approved its screens, caption style and teaching flow (2026-12-21), then asked for SHORTER episodes (40-45 s, more parts, follow ask at the end). Keep its look, but use about half its lines and scenes (8-10 scenes).
