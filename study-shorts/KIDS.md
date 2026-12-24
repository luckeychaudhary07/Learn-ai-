# Kids shorts (The Wheels of Creativity): 2 science "क्यों?" + 2 maths, daily

**NEWEST owner's order, 2026-12-24 night (this comes FIRST; it changes the evening order below):**
- Daily **4 videos = 2 science + 2 maths**. English grammar is stopped (topics kept in kids/topics.json as `paused`).
- **Captions in Hindi (Devanagari), like the old videos.** On-screen words, cards and the thumbnail are Hindi in Devanagari too; science words, formulas and numbers stay in English/digits where that is natural (Xylem, Stomata, (a+b)², 20%). Post captions (Instagram + YouTube) and YouTube titles also in Hindi (Devanagari).
- Why: the old लाभ प्रतिशत reel with Hindi captions did very well on Instagram (about 300 likes, 8,500 views, 60 new followers in one day), so maths + Hindi captions get real support.
- **Science:** same as today's videos (the "क्यों?" format, hook → retention → payoff, 40-50 s), only the captions change to Hindi.
- **Maths:** the same slow, step-by-step way as the old लाभ-हानि video, with hook → retention → payoff: questions a child already half-knows and can answer in the comments. Topics: प्रतिशत, लाभ प्रतिशत, हानि प्रतिशत, छूट (discount), formulas like (a+b)², (a−b)², a²−b², नाव और धारा, घड़ी (clock angles), औसत, चाल-समय-दूरी, साधारण ब्याज, quick tricks (15% = 10% + 5%, 5 पर खत्म होने वाली संख्या का वर्ग) — the small questions that come in competitive exams and that a school child studies. Never claim an exam or year unless a web source proves it. Solve and check every answer yourself.
- Start from 2026-12-25 (do not post anything more on 2026-12-24). Slots: 14:00 and 14:01 science, 14:02 and 14:03 maths, on Instagram (Buffer) and YouTube (Zernio).

**Owner's order, 2026-12-24 evening (still valid where not changed above; TEACHING.md and series.json are retired and kept only as an archive):**
- No UP Police / Air Force / exam-prep series. Videos are for children of about class 5 to class 9. **Never say which class a question is from.** Keep questions easy.
- Science questions come from the NCERT Science books of class 6, 7, 8 and 9 plus creative "क्यों? / आख़िर ऐसा क्यों?" questions outside the book that a child loves: आसमान नीला क्यों, पत्तियाँ हरी क्यों, पेड़ पानी ऊपर कैसे ले जाता है, भैंस की आँत शेर की आँत से लंबी क्यों, कुत्ता जीभ बाहर क्यों निकालता है, कान कैसे सुनते हैं, जीभ स्वाद कैसे लेती है, कौन सा जानवर सबसे ज़्यादा गर्मी सहता है, सर्दियों में छिपकली और मच्छर क्यों नहीं दिखते, चलती साइकिल क्यों नहीं गिरती. Also basic concepts: mitochondria, cell, tissue, कौन सा organ क्या करता है, पंखा / motor कैसे चलती है, electricity, capacitor, पदार्थ, chemical reaction. Check facts in NCERT, Wikipedia or other reliable sources and save the URLs.
- Every video uses **Hook → Retention → Payoff**:
  - **Hook (first 2-5 s):** a surprising question or contradiction ("सूरज की रोशनी सफ़ेद है। फिर आसमान नीला क्यों?"; maths: the question on screen with options, then "तीन सेकंड सोचो" + `(2.0)`).
  - **Retention:** an open loop ("इसका राज़ ... में छुपा है") and then tiny steps, one small idea per line, each with its own big picture for 3-4 s.
  - **Payoff:** the full answer clicks ("इसलिए ...!" / answer stamp), confetti, one bonus wow-fact or small trick if it helps, then one small "अब तुम बताओ: ...? जवाब कमेंट में।" question on the same idea (maths: a similar easy question).
- Length **40-50 s** (never 50 s or more), 9:16, 12-14 short lines. Never speed up the voice; keep vo.py's 0.5 s pause. If D ≥ 50, cut content.
- **Voice:** simple Hindi / Hinglish (science words in English as people say them), Speko, voice `cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5`, text in Devanagari.
- **Script lines (Hindi captions):** plain Devanagari with `*key words*`, e.g. `फिर आसमान *नीला* क्यों दिखता है?`. Use `[shown|बोला]` only where the screen must show English or digits, e.g. `[इन्हें *Xylem* कहते हैं।|इन्हें ज़ाइलम कहते हैं।]`, `[*20%* छूट मिली।|बीस प्रतिशत छूट मिली।]`. Numbers in the spoken part are words. Do not use `[`, `]` or `|` inside a line. `at('...')` cues use the caption words.
- No "follow/subscribe" asks. Same template (story-cinema skill + this repo's engine).
- Each video is standalone (no भाग/parts). Thumbnail card 0.3 s: `THUMB = { title: '<हिंदी सवाल>', part: '', partWord: 'SCIENCE' | 'MATHS', hook: '<छोटा हुक>', subject: 'क्यों?' | 'ट्रिक', col: '<colour>', d: 0.3 }`. HUD: `withHUD('साइंस • क्यों?')` or `withHUD('मैथ्स • ट्रिक')`.

## Reference episodes
- Science: scripts/2026-12-24-kids/1-aasmaan-neela (softpop), 2-ped-paani (storybook), 3-kutta-jeebh (comic): copy their scene shape, but write the captions in Hindi now (their Roman captions are cancelled).
- Maths: scripts/2026-12-24/1-labh-haani-2 (the successful slow लाभ प्रतिशत style: qCard, optGrid, countdown, steps, stampT) and scripts/2026-12-22/1-pratishat-1; use hook → retention → payoff and no भाग / series line.
- Helpers: engine/edu-kids.js (wcard, beam, sunB, kan, drop, matka, magnifier, dogFace, bigTree, earIcon, eyeIcon, crossX, tick, RAIN7), engine/edu.js, engine/edu-hi.js (qCard, optGrid, countdown, steps, para). Build with `SK=/home/claude/w/sk bash engine/mk-kids.sh <dir> "<ASCII title>" <look>`.

## Looks
Each of the 4 daily videos uses a different look: rotate desi, storybook, softpop, goldenfilm, comic, pastel (oldphoto and neon only when the topic asks for it). Never the same look twice on one day.
