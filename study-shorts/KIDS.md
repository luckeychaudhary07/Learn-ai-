# "Kyun?" kids shorts (The Wheels of Creativity) — the format from 2026-12-24 evening

**Owner's order, 2026-12-24 evening (this replaces the exam-prep format; TEACHING.md and series.json are retired and kept only as an archive):**
- Stop the UP Police / Air Force / exam videos. Make interesting videos for children of about class 5 to class 9.
- Two main subjects: **Science** (biology, physics, chemistry) and **English grammar**. Maths only when there is a really creative "why" question; otherwise no maths.
- Daily: **4 videos = 3 science + 1 English grammar** (owner's choice, 2026-12-24). The 3 science videos come from different areas where possible (for example 1 biology, 1 physics, 1 chemistry/body/nature).
- Questions come from the NCERT Science books of class 6, 7, 8 and 9 (and NCERT-level English grammar of class 6-9), plus creative "why" questions outside the book that a child loves. Check facts in NCERT, Wikipedia or other reliable sources. **Never say which class a question is from.** Keep questions easy.
- Best questions are **"Kyun? / Aakhir aisa kyun?"** questions, e.g. aasmaan neela kyun, pattiyan hari kyun, ped paani upar kaise le jaate hain, bhains ki aant sher ki aant se lambi kyun, kutta jeebh bahar kyun nikaalta hai, hamare kaan kaise sunte hain, jeebh swaad kaise leti hai, kaun sa jaanwar sabse zyada garmi sehta hai, sardiyon mein chhipkali aur machhar kyun nahi dikhte, cycle chalte waqt hum girte nahi par khadi cycle gir jaati hai. Also basic concept questions: mitochondria kya hai, cell kya hai, tissue kya hai, kaun sa organ kya kaam karta hai, pankha / motor kaise kaam karti hai, electricity kya hai, capacitor kya hai, padarth kya hai, chemical reaction kya hai.
- English grammar: small, creative questions a child enjoys (e.g. "an hour" par "a university" kyun).
- Every video uses **Hook → Retention → Payoff**:
  - **Hook (first 2-5 s):** a surprising question or contradiction that makes the child ask "kyun?" (e.g. "Sooraj ki roshni safed hai. Phir aasmaan neela kyun?").
  - **Retention:** an open loop ("iska raaz ... mein chhupa hai") and then tiny steps, one small idea per line, each with its own big picture for 3-4 s.
  - **Payoff:** the full answer clicks ("Isliye ... !"), stamp + confetti, one bonus wow-fact if it helps, then one small "Ab tum batao: ...? Jawaab comment mein." question linked to the same idea.
- Length **40-50 s** (never 50 s or more), 9:16, 12-14 short lines. Never speed up the voice; keep vo.py's 0.5 s pause. If D > 50, cut content.
- **Voice: Hinglish** (Hindi sentences, science words in English), Speko, voice `cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5`, text in Devanagari so the voice reads it well.
- **Captions and on-screen words: Hinglish in Roman letters** (owner, 2026-12-24). Each script line is `[Roman Hinglish caption|देवनागरी बोला]`, e.g. `[Phir aasmaan *neela* kyun dikhta hai?|फिर आसमान नीला क्यों दिखता है?]`. Do not use `[`, `]` or `|` inside a line.
- Post captions (Instagram/YouTube) in Hinglish (Roman). No "follow/subscribe" asks. Same template (story-cinema skill + this repo's engine).
- Each video is standalone (no भाग/parts). Thumbnail card 0.3 s: `THUMB = { title: '<question>', part: '', partWord: 'SCIENCE' | 'GRAMMAR', hook: '<short hook>', subject: 'KYUN?' | 'ENGLISH', col: '<colour>', d: 0.3 }`. HUD: `withHUD('Science • Kyun?')` or `withHUD('English • Kyun?')`.
- Never invent a fact or number; solve and check every answer; save the source URL for each topic in kids/topics.json.

## Reference episodes (2026-12-24)
scripts/2026-12-24-kids/ (videos/2026-12-24/kids-N-*.mp4): 1-aasmaan-neela (softpop), 2-ped-paani (storybook), 3-kutta-jeebh (comic), 4-an-hour (pastel). Copy their script.txt / story.js shape. Helpers: engine/edu-kids.js (wcard, beam, sunB, kan, drop, matka, magnifier, dogFace, bigTree, earIcon, eyeIcon, crossX, tick, RAIN7), plus edu.js and edu-hi.js. Build with `SK=/home/claude/w/sk bash engine/mk-kids.sh <dir> "<ASCII title>" <look>`.

## Looks
Each of the 4 daily videos uses a different look: rotate desi, storybook, softpop, goldenfilm, comic, pastel (oldphoto and neon only when the topic asks for it). Never the same look twice on one day.
