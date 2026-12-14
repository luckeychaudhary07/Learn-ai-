# Study Shorts · The Wheels of Creativity

Every day at **2:00 PM IST**, 3 new study shorts (40–45 s, 9:16, Hinglish voice) go up on both **Instagram** (thewheelsofcreativity) and **YouTube** (Wheels Of Creativity) through Buffer.

- **Audience:** board students (UP Board, CBSE, ICSE and others), roughly ages 10–18. Each short should be simple enough for a 10-year-old to follow.
- **Subjects:** science (physics, chemistry, biology), maths formulas and where they come from, English grammar rules and speaking, history memory tricks, and study and exam tips (Pomodoro, Feynman, active recall and similar).
- **Format:** a hook in the first 2 s ("agle 40 second mein..."), the explanation, a short memory trick, and a "comment karo" question at the end. There are **no captions**. Only the key words animate on screen.
- **Voice:** Speko TTS (Cartesia sonic-3.5, Hindi male voice `cb9c954d-bcaa-43ed-82bf-aeb5e88a3cb5`). It speaks one Devanagari line per script line. `engine/vo.py` joins the clips and works out the cue times.
- **Animation:** the story-cinema skill. In it, `engine/director-nocap.js` replaces `assets/director.js` so that no captions are drawn, and the shared props live in `engine/edu.js`. Each video uses a different look.
- **Hosting:** the MP4s are kept in `videos/YYYY-MM-DD/`. Buffer pulls them from their raw GitHub URL.
- **Topics:** `topics.json` is the backlog (`done` holds the date a topic was used). `posted.json` is the log of what has been posted.
