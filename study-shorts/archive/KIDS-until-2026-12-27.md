> **ARCHIVE, NOT IN FORCE since 2026-12-28.** The rules in force are in `../FORMAT.md`. Kept only for the history and the reference episodes.

# Kids shorts (The Wheels of Creativity): 3 maths + 1 rotating SERIES part, daily

**NEWEST owner's order, 2026-12-24 20:50 (this comes FIRST and wins over everything below; valid for the reels of 2026-12-26 and later. The four parts of 2026-12-25 were already scheduled and stay as they are):**

Why (analysis of all Instagram reels, numbers from Buffer and Instagram, 2026-12-24): the maths reel "500 की साइकिल 600 में बेची, लाभ कितने प्रतिशत?" (scripts/2026-12-24/1-labh-haani-2) reached about 10,000 views, 360 likes and 34 comments in under 7 hours. The two other reels of the same day, with the same template, voice, captions and time, got 5 and 13 likes, so the QUESTION made the difference. Views by type: maths 833 / 1,371 / ~10,000; English 128 / 1,266 / 3,097; study tricks 152 / 1,298 / 1,313 / 1,574; science 43 to 145, only the electric motor 1,201; GK, history, current affairs 37 to 439. One viral reel is not proof: keep the format, watch the numbers.

- **Daily 4 = 3 MATHS + 1 ROTATING.** Slot A 14:00, B 14:01, C 14:02 = one part each from three different maths series. Slot D 14:03 = by turns science, English trick, study trick (kids/series.json `slots.D` has the rule; 2026-12-26 is science).
- Series as before: 4-9 parts, one small idea per part. **Every part must be fully understandable alone.**
- **Maths part, 40-48 s, in this order:**
  1. Second 0-1: an everyday thing (साइकिल, मोबाइल, जूते, आम, घड़ी) AND the number or ₹ price are already on screen. Never an empty background, never text only.
  2. By about second 5: the full question and the 4 options are visible (they may appear before the voice has finished). One option is the **trap**: the answer people get from the usual mistake (`trap` in series.json).
  3. "तीन सेकंड सोचो" + `(2.0)` countdown.
  4. Intro at most 1-2 s ("चलो समझते हैं"). The HUD already shows the series and भाग N; do not spend 4 s saying them. Part 1 may say what the series teaches in the closing line.
  5. Solution: one screen = one tiny step, big letters, a picture for each (notes, fraction card, clock). Show briefly why the trap answer is wrong. Voice slow and clear, never sped up.
  6. Big answer stamp, then a one-line trick.
  7. "अब तुम्हारी बारी": a similar small question, "जवाब कमेंट में".
  8. Last 2 s only: what the next part teaches.
- **Science part:** only something the child sees every day, asked as क्यों / कैसे (चीनी कहाँ गई, किशमिश क्यों फूलती है, पंखा, प्याज़). Give 3-4 options and the countdown here too, so the child guesses first. The term (Cell Membrane, diffusion) comes as the answer, never as the opening. No pure definition videos.
- **English trick / study trick:** first the child's problem or a wrong sentence ("Did you went?"), then 3 tiny steps worth saving, then a practice question. Grammar is active again, only here.
- **Never:** open with "यह सवाल ... में आया था", "पिछले भाग का जवाब" or "आज ... का भाग N है"; 50 s or longer; GK, history or current affairs; ask for follow / subscribe / like; name a class; call a question easy ("आसान").
- **Post caption:** the FIRST line is the same question as in the reel. "पिछले भाग का जवाब: ..." goes near the end, just before the hashtags. **At most 5 hashtags** (Instagram's limit since December 2025), all about the topic.
- Any part whose plan has no `hook` / `options` / `trap` yet: write them into series.json before making it, in the same style. Solve every question twice, also the trap and the practice question.
- **Weekly numbers:** on Thursdays (first 2026-12-31) add a short Hindi summary to the report (AUTOMATION.md step 9). Do not change the format without the owner's yes.

**Older order, 2026-12-24 about 20:40 (series plan; valid where the newest order above does not change it):**
- Everything we teach is a **SERIES**: one topic or chapter (लाभ प्रतिशत, नाव-धारा, कोशिका, mitochondria, मानव शरीर, पदार्थ, परमाणु, प्रभाजी आसवन, खेती और राइज़ोबियम, मोटर, इंजन ...) is split into **भाग 1, भाग 2, ...**, each part teaching only ONE small thing, so that after the whole series the child has learned the chapter. A series has **4 to 9 parts (never 10 or more)**; choose the number the chapter needs.
- Each part: Hook → Retention → Payoff (below), very good everyday examples, a practice question at the end that makes the child comment and like ("अब तुम बताओ ... जवाब कमेंट में"), and one line on the next part. Maths parts can carry the "अभ्यास प्रश्न" tag. The previous part's practice answer goes in the post caption (near the end), not in the voice.
- (Slots replaced by the newest order: 3 maths + 1 rotating.) Never two parts of one series on one day. When a series ends, its slot starts the next series from the queue. The plan, parts, looks and practice answers live in **kids/series.json** (kids/topics.json is only an idea list).
- First series (start 2026-12-25): कोशिका (7 भाग), पदार्थ (6), प्रतिशत से लाभ-हानि (now 5; छूट moved to its own series), घड़ी के सवाल (5); from 2026-12-26 also छूट के सवाल (6). Queue: science हमारा शरीर, मिश्रण अलग करने की विधियाँ, परमाणु और अणु, रासायनिक अभिक्रिया, खेती और फ़सल, बिजली-चुंबक-मोटर; maths जादुई फ़ॉर्मूले, नाव और धारा, औसत, साधारण ब्याज, चाल-समय-दूरी.
- Each series keeps its own look, colour and cast in all its parts; the 4 active series use 4 different looks. THUMB: `{ title: '<सीरीज़>', part: N, partWord: 'भाग', hook: '<छोटा हुक>', subject: 'SCIENCE' | 'MATHS', col, d: 0.3 }`; HUD `withHUD('<सीरीज़> • भाग N')`. Reference parts: scripts/2026-12-25/ (1-koshika-1, 2-padarth-1, 3-labh-haani-1, 4-ghadi-1).

**Older order, 2026-12-24 night (valid where not changed above; the 2 science + 2 maths split and the stop of English are replaced):**
- **Captions in Hindi (Devanagari), like the old videos.** On-screen words, cards and the thumbnail are Hindi in Devanagari too; science words, formulas and numbers stay in English/digits where that is natural (Xylem, Stomata, (a+b)², 20%). Post captions (Instagram + YouTube) and YouTube titles also in Hindi (Devanagari).
- **Science:** the "क्यों?" format, hook → retention → payoff, Hindi captions.
- **Maths:** the same slow, step-by-step way as the old लाभ-हानि video, with hook → retention → payoff: questions a child already half-knows and can answer in the comments. Topics: प्रतिशत, लाभ प्रतिशत, हानि प्रतिशत, छूट (discount), formulas like (a+b)², (a−b)², a²−b², नाव और धारा, घड़ी (clock angles), औसत, चाल-समय-दूरी, साधारण ब्याज, quick tricks (15% = 10% + 5%, 5 पर खत्म होने वाली संख्या का वर्ग) — the small questions that come in competitive exams and that a school child studies. Never claim an exam or year unless a web source proves it. Solve and check every answer yourself.

**Owner's order, 2026-12-24 evening (still valid where not changed above; TEACHING.md and series.json are retired and kept only as an archive):**
- No UP Police / Air Force / exam-prep series. Videos are for children of about class 5 to class 9. **Never say which class a question is from.** Keep questions easy.
- Science questions come from the NCERT Science books of class 6, 7, 8 and 9 plus creative "क्यों? / आख़िर ऐसा क्यों?" questions outside the book that a child loves: आसमान नीला क्यों, पत्तियाँ हरी क्यों, पेड़ पानी ऊपर कैसे ले जाता है, भैंस की आँत शेर की आँत से लंबी क्यों, कुत्ता जीभ बाहर क्यों निकालता है, कान कैसे सुनते हैं, जीभ स्वाद कैसे लेती है, कौन सा जानवर सबसे ज़्यादा गर्मी सहता है, सर्दियों में छिपकली और मच्छर क्यों नहीं दिखते, चलती साइकिल क्यों नहीं गिरती. Also basic concepts: mitochondria, cell, tissue, कौन सा organ क्या करता है, पंखा / motor कैसे चलती है, electricity, capacitor, पदार्थ, chemical reaction. Check facts in NCERT, Wikipedia or other reliable sources and save the URLs.
- Every video uses **Hook → Retention → Payoff**:
  - **Hook (first 2-5 s):** a surprising question or contradiction ("सूरज की रोशनी सफ़ेद है। फिर आसमान नीला क्यों?"; maths: the question on screen with options, then "तीन सेकंड सोचो" + `(2.0)`).
  - **Retention:** an open loop ("इसका राज़ ... में छुपा है") and then tiny steps, one small idea per line, each with its own big picture for 3-4 s.
  - **Payoff:** the full answer clicks ("इसलिए ...!" / answer stamp), confetti, one bonus wow-fact or small trick if it helps, then one small "अब तुम बताओ: ...? जवाब कमेंट में।" question on the same idea (maths: a similar easy question).
- Length **40-48 s** (never 50 s or more), 9:16, 12-14 short lines. Never speed up the voice; keep vo.py's 0.5 s pause. If D ≥ 50, cut content.
- **Voice:** simple Hindi / Hinglish (science words in English as people say them), Speko, voice `cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5`, text in Devanagari.
- **Script lines (Hindi captions):** plain Devanagari with `*key words*`, e.g. `फिर आसमान *नीला* क्यों दिखता है?`. Use `[shown|बोला]` only where the screen must show English or digits, e.g. `[इन्हें *Xylem* कहते हैं।|इन्हें ज़ाइलम कहते हैं।]`, `[*20%* छूट मिली।|बीस प्रतिशत छूट मिली।]`. Numbers in the spoken part are words. Do not use `[`, `]` or `|` inside a line. `at('...')` cues use the caption words.
- No "follow/subscribe" asks. Same template (story-cinema skill + this repo's engine).
- (Replaced by the series order above: videos are parts of series, not standalone.)

## Reference episodes
- Science: scripts/2026-12-24-kids/1-aasmaan-neela (softpop), 2-ped-paani (storybook), 3-kutta-jeebh (comic): copy their scene shape, but write the captions in Hindi now (their Roman captions are cancelled).
- Maths: scripts/2026-12-24/1-labh-haani-2 (the successful slow लाभ प्रतिशत style: qCard, optGrid, countdown, steps, stampT) and scripts/2026-12-22/1-pratishat-1. The 2026-12-24 one is the ~10,000-view reel and the main model: copy its method, never its question or pictures.
- Helpers: engine/edu-kids.js (wcard, beam, sunB, kan, drop, matka, magnifier, dogFace, bigTree, earIcon, eyeIcon, crossX, tick, RAIN7), engine/edu.js, engine/edu-hi.js (qCard, optGrid, countdown, steps, para). Build with `SK=/home/claude/w/sk bash engine/mk-kids.sh <dir> "<ASCII title>" <look>`.

## Looks
A series keeps its own look; the 4 videos of one day use 4 different looks: rotate desi, storybook, softpop, goldenfilm, comic, pastel (oldphoto and neon only when the topic asks for it). Never the same look twice on one day.
