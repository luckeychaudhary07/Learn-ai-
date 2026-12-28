# FORMAT (in force since 2026-12-28): 4 videos a day for viewers aged 13 and older

**Owner's order, 2026-12-28 04:14. This file comes first and wins over AUTOMATION.md, archive/ and TEACHING.md.**
He wants the YouTube channel to pass the monetization review. So: (1) the channel is really made for 13+, not only labelled so; (2) still 4 videos a day, but at four different times; (3) the four videos of a day are built in four different ways.
Never change the format, the number of videos or the audience without his yes.

## 1. Audience: 13 and older (the content decides, not the label)
- For whom: students of about class 9 to 12, people preparing for competitive exams, and adults who want to refresh maths, science or English. Hindi medium.
- **Level:** every question must make a 15-year-old or an exam candidate think for a moment. If the plan of a part in `kids/series.json` is only a primary-school definition ("what is an average?"), raise it before making the part: a real situation, a common mistake of grown-ups, or the kind of question asked in competitive exams. Every part still teaches ONE small idea and is clear to a beginner.
- **Situations:** shop, market, EMI, salary, mobile, recharge, petrol, train, job form, exam hall, sport, news-type numbers. **People on screen:** teenagers and adults only. No small children as heroes, no toys, no nursery look, no baby talk, no "बच्चों", "छोटे दोस्तो".
- Language: simple Hindi, spoken to one person as "तुम", the way a good older friend explains.
- `madeForKids: false` is correct only as long as this section is followed. **If a part turns out to be for children under 13, do not post it: remake it.** Never hide a children's video behind the label.
- Still never: name a class, call a question easy ("आसान"), claim an exam or a year unless a web source proves it, do a UP Police / Air Force exam series, GK, history or current affairs.

## 2. Four times a day (Instagram and YouTube at the same minute)
| Slot | Time IST | Content |
|---|---|---|
| A | **14:00** | maths |
| B | **16:30** | maths |
| C | **19:00** | maths |
| D | **21:00** | by turns science, English trick, study trick (rule in kids/series.json) |

Never two videos closer than 2 hours. All older videos went out between 14:00 and 14:03, so nobody knows yet which time is best: the Thursday report compares the four times (AUTOMATION.md step 9).

## 3. Four formats, one of each per day
`formats = [SAWAAL, GALTI, KAHANI, KARKE]`; slot number s: A 0, B 1, C 2, D 3; k = days since 2026-12-28. **Format of a slot = formats[(s + k) mod 4].** So every day has all four and every slot gets every format in turn. (28 Dec: A SAWAAL, B GALTI, C KAHANI, D KARKE.) If a format does not suit the part of its slot at all, swap the formats of two slots of the same day; all four must still be there.

What stays the same in all four, because the ~17,000-view reel "500 की साइकिल 600 में" had it: in second 0-1 an everyday thing AND its number or price are on screen (never an empty background, never text only); one tiny step per screen with a picture; one small idea; 40-48 s; the viewer can join in.

1. **SAWAAL (the question).** Full question and 4 options by about second 5, one option is the usual mistake; "तीन सेकंड सोचो" + `(2.0)` countdown; solution in tiny steps, why the tempting answer is wrong; big answer; one-line trick; close with a similar question.
2. **GALTI (catch the mistake).** Somebody's finished, wrong solution or bill or sentence is on screen at once, in 3 numbered lines. "कौन सी line ग़लत है?" (1, 2 or 3). No 4 options, no countdown clock. Red circle on the wrong line, why nearly everybody writes it, the corrected line, then a second short wrong example that is solved in 5 seconds. Close: "ऐसी ग़लती तुमसे कब हुई?" or a wrong line to correct in the comments.
3. **KAHANI (a small scene).** Two people with a real problem (customer and shopkeeper, two friends sharing a bill, a passenger at the station). They talk, one is sure and wrong, the other works it out on paper, the calculation decides how the scene ends. The usual voice tells it and speaks one person; the other person gets a second natural Hindi Speko voice (find one with `voices_search`, write its id here and keep it: `KAHANI_VOICE_2 = 6b02ffe5-e3cb-48c0-a023-c72f85953375` (Sneha, cartesia, female)). If no good one is found, the usual voice speaks both; never delay the day because of it. No options, no countdown, no "छोटी ट्रिक" card. Close with the consequence ("₹120 बच गए") and one open question.
4. **KARKE (try it).** The viewer first guesses what will happen, then it happens on screen: folding paper, a glass of water, a coin, a phone calculator, a clock, measuring with a hand span. The rule comes only AFTER the demonstration. Close: "अभी करके देखो, क्या निकला?" Only things that are safe to do at home without fire, chemicals, sharp tools or electricity.

- Change also the closing words, the order of the screens and the camera; never copy a story.js and swap only the numbers. Before rendering, lay the contact sheets of the 4 videos of today and the 4 of yesterday side by side: if two could be mistaken for each other, rebuild one.
- YouTube titles: at most one of the four in the pattern "<question> कितना? #shorts". Others: the mistake ("99% लोग..." is forbidden, no invented numbers), the scene, the surprise.
- Every description is written new for its own video (AUTOMATION.md step 7): what exactly is worked out here. No text block that is the same on every video, except the hashtags.

## 4. Unchanged
- 3 maths + 1 rotating part; every topic is a SERIES of 4 to 9 parts (भाग 1, 2 ...), each fully understandable alone; never two parts of one series on one day; each series keeps its own look, colour and cast; the 4 videos of a day use 4 looks (desi, storybook, softpop, goldenfilm, comic, pastel).
- Science: only things people see every day, as क्यों / कैसे, the science word comes as the answer. Facts from NCERT, Wikipedia or another reliable page; save the URLs. English and study: first the problem or the wrong sentence, then 3 tiny steps worth saving; study tricks only from a reliable source, never promise marks.
- Every maths question, its trap and its practice question are solved twice, in two ways.
- Hook, retention, payoff; 40-48 s, never 50 s or more; the voice is never sped up; Hindi (Devanagari) captions, on-screen words, titles and post captions; script rules `*key words*` and `[shown|बोला]` as in archive/KIDS-until-2026-12-27.md, "Script lines".
- Never open with "यह सवाल ... में आया था", "पिछले भाग का जवाब" or "आज ... का भाग N है". Never ask for follow, subscribe or like. At most 5 hashtags.
- Sounds only made by the engine's own code, no downloaded music.
- Good examples for drawing and pace: scripts/2026-12-24/1-labh-haani-2 (SAWAAL), scripts/2026-12-24-kids/* (science scenes).
- "kids" in the names `kids/series.json`, `engine/edu-kids.js`, `engine/mk-kids.sh` is only an old file name.
