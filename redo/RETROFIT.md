# Redo tracker: everything to fix after the last lesson is live

The owner: "Anything that needs to be redone keep a track of it. Can be done once all are completed".

- This file is the one list. Week sessions do not change live lessons. They send each item to the parent session, which adds it here.
- Nothing here is done until every unfinished lesson is live (owner's order: unfinished lessons first, from the start of the course; then this list).
- Each item says what to change, and whether it needs a new take, a new render or only a rebuild.

## How to run the retrofit, one lesson at a time

Every lesson is live, so this list is now open. Each lesson gets every item that touches it in one pass: one round of takes and one render per video. When a lesson is done and checked, send "LID retrofit ready: SHA" to the parent; there is no hold now, so each one goes live after its precheck.

Start each lesson from the current main tip (`refs/heads/redo/w01d4-sample`): take its lesson files and the pipeline from there (the pipeline fixes below are in main), and the live `vvoice/music.json` and `vvoice/score/` files too.

For each lesson, in this order:
1. Read every line of this file that names the lesson, its week, or "all live lessons", and run `python3 redo/pipeline/coursetime.py LID` and `python3 redo/pipeline/lint.py LID` (lint now also scans the on-screen strings in the video files).
2. Page text: course-time words, and "Week N" or "Day N" become the lesson name (section 5, owner's decision); a section name only where the text means the whole section. No new take.
3. Listen and tour: the same fixes in the spoken lines, plus every take item for the lesson (section 3). Before each new take, check the line for "Here is" and "There is". For a take that this file names for a bad cut, delete its meta json in `.work/LID/segs/VOICE/` so align cuts it again with the new rules (2f2e9443), then listen.
4. Videos: week and day words, spoken and on screen (2a); the cohesion close (5a: each close names what the next video covers, and no video opens on a reference that nothing set up); the section 3 items (takes, bar tags `pct: true`, dashes, "Rag", pronouns, Llama 3.1 8B).
5. Re-pace every video that still has the old pauses (median gap of 0.95 s or more between consecutive lines inside one scene; leave out the gaps between scenes, which are 1.0 s under the new rules too): assemble its timeline again from the segments, and render House 3D and Manim where a Manim file exists. No new take is needed for that part.
6. Checks: lint 0 errors; `joincheck.py` on the lesson (confirm each CHECK by ear, then cut again or voice again); the loud-last-80 ms scan of every take; segaudit; both speech models on the changed lines; mp4, mp3 and timeline durations agree; look at the end frame of every scene.
7. Commit only that lesson's files, and send "LID retrofit ready: SHA" with the changed takes and videos named.

Who does which weeks:
- Week 5 session: w02, w05
- Week 6 session: w00, w00s, w01, w03
- Week 7 session: w04, w07
- Week 8 session: w06, w08, w10, w13
- Week 9 session: w09, w11, w12, w14

Shared rules: renders only at 8 GB or more free; never push a week branch; never delete live files, except an old video file that a newer version of the same video replaces (section 6); mark nothing done in this file (the parent does that at go-live).

## 1. Diagram kinds

Retrofit the live lessons with the newer diagram kinds (iso first: usually at most 1 flat or 2.5D step in a tour of up to 7 steps; see ROLLOUT.md "Diagram kinds"). These are done on week branches and wait here. None of them is live.

| Lesson | Commit | Change | Verdict |
|---|---|---|---|
| w05d1 | 83ebf3a | step 2 Sequence (step 5 back to iso) | within the limit |
| w05d2 | 55919d9 | step 4 Flowchart with dims (step 6 back to iso) | within the limit |
| w06d1 | 2b584a8 | step 6 Sequence (Postgres runs the whole query) | within the limit |
| w06d2 | 51b781b | step 3 Sequence (6 messages, 2 phases) | within the limit |
| w06d8 | 7bb97f2 | step 6 Flowchart (3 answers) | within the limit; its branch lacks the re-voice 725acf9 |
| w06d9 | d85c875 | step 3 Stack (iso) | within the limit |

Done (205c5755): the six scene files are in main, checked in light and dark; they go live with the next rebuild.

The w05 commits are on `claude/redo-week-05-404c83`; Week 5 checked that only the kept flat step differs from the live scene file. The Week 6 commits are on `claude/week-06-retrofit`.

w05d3 (a0b4656 put step 6 back to iso, the same as live), w06d3, w06d4, w06d6 and w06d7: checked, no step needs another kind.

## 2. Course-time words, and week or day numbers in speech

Live pages and scripts still say "yesterday", "tomorrow", "next week", "the last lesson" or "Lesson 7". A reader who does not go one lesson a day gets lost. The fix: on the page, the lesson id (w08d7); in anything spoken and in videos, the lesson name ("In Building a test set, ..."), as the owner asked: "If you have to reference a previous lesson just mention the lesson name". `python3 redo/pipeline/coursetime.py` lists every break per lesson (59 of the 68 live lessons, after w09d2 went live). Run it again at the start of the retrofit.

- Page text: a text change and a rebuild, no new take.
- narration, tour and video: a new take for each changed line, then the low-heard check and both ASR models.
- Before a new take, check the new line for "Here is" and "There is" (the Male voice contracts them). Lines already voiced with "here's" stay.
- Listen and tour lines that say a week or day number ("Week eight, Day eight", "In Week 5"): 31 live lessons (w00, w00s, w01d1, w01d3, w01d5, w01d7, w01d8, w02d4, w02d5, w02d6, w02d8, w02d9, w03d2, w03d4, w04d6, w04d7, w05d4, w05d5, w05d6, w05d7, w05d9, w06d1, w06d2, w06d4, w06d6, w06d7, w06d9, w07d7, w08d4, w08d8, w08d9). The scan reports them as "narration-weekday" and "tour-weekday". (w09d1, w09d2 and w09d4 were done in 84e04fce.) w00 and w00s describe the course map, so their week numbers may stay: ask the owner.
- w00 (reported by Week 6): the Listen says week numbers ("Week one is a quick tour", "interview prep in week fourteen", "the first lesson of week one"), and the tour says "The setup ran yesterday". Name the parts by topic or lesson title, and drop "yesterday". The scan's other two w00 hits stay: "a new teammate on day one" (everyday speech) and "The last lesson is w14d7" (a lesson id on the page).
- Done (84e04fce): w09d4 went live with "tomorrow" on the page and in the Listen track, and "the next lesson" in the Listen track.
- w05d4's page says "Last lesson, w05d3, turned each chunk into 768 numbers. Today we store...". Use the lesson id only, and drop "Today". (`coursetime.py` matches "Last lesson" without "the", and "the last two weeks", since Week 9 found both slip through.) Its other new page hits stay: "the next 14 weeks" in w00 and w01d1 (the course plan) and "the next 2 days" in w04d7 (example data).
- Known from the week sessions: w07d7 says "next week" on the page and twice in the narration; w08d8 says "Lesson seven" in the narration, the tour and 8 page mentions; w08d3 to w08d7 use "Today", "the last lesson" and "earlier this week".

### 2a. Week and day numbers in videos

The owner's rule: "Don't mention Week # or Day # in the videos". It covers spoken lines and on-screen text. Name the idea instead, or cut the reference. `coursetime.py` reports these as "video-weekday". 11 live lessons break the rule (w09d1 and w09d2 were done in 84e04fce):

- Spoken and on screen: w00s, w01d3, w02d6, w02d8, w06d9, w08d8.
- Spoken only: w05d7, w06d1, w06d2, w06d4.
- On screen only: w08d9 ("Your Week 8 loop", and one more).

- w01d3 (reported by Week 5): the first video, w01d3-local, says "A hosted A P I in week three", and shows "Week 1: learn the request and the reply" and "Hosted API: Week 3" (House 3D) and "a hosted API, Week 3" (Manim). Name the lesson or cut the reference.
- Week 2 first videos (reported by Week 5): w02d6-shortlist says "That comes in week ten." and shows "week 10" twice (name "PII and privacy"); w02d8-made says "We build it in week five." and shows "Week 5" twice, and its tour says Week 5 too (name "Why RAG"); w02d7's review video says "this week" and "Next week, you call a model from your own code." (name "Setup and first API call"); w02d4-training says "Attention, in the next lesson" (name "Attention (intuition only)").
- Week 5 first videos (reported by Week 5): w05d7-answer says "Week six checks citations properly." and "the evals of week seven" (name scene), and "You built that in the last lesson." (ask scene): name the lesson titles. w05d5-sign says "The numpy code from last week." (ask scene): name the lesson, or drop "from last week". w05d2-look says "This week's docs are short markdown files." (name scene): say "These docs". w05d6-ingest says "Today's bot has three files" and "Today's twenty-seven chunks": say "This bot" and "These twenty-seven chunks". Each is a new take and a new render. `coursetime.py` does not match "this week's" or "today's", so add both to its pattern at the retrofit.
- Week 6 first videos (reported by Week 5): w06d1-slip says "your Week five bot"; w06d2-rough says "lost in the middle, from Week two"; w06d4-ids says "Your week five bot"; w06d8-parts says "You cooked this meal from scratch last week"; w06d9-sql says "Your bot from Week five" and shows a "Week 5 bot" pill. Name the lesson or the idea instead ("your help bot", "the lost-in-the-middle effect"). Each spoken fix is a new take and a new render; the pill is a render only.

An on-screen fix needs a new render only. A spoken fix needs a new take and a new render. w08d2's "day one" is everyday speech ("A new teammate joins on day one"), not a course reference, so it stays.

## 3. Other fixes

- Done (b4ad5db7, the builder fix shows the code box in all 234 try-it tasks that have one): w07d1 has no try-box code: Week 6 found that `tryit()` in build_page.py ignores `try.code`. Check the builder; then it is a rebuild only.
- All live lessons: scan every voiced take for a loud last 80 ms (above about -30 dB; a clean take fades to -35 dB or lower), and listen to each hit. The align check passes a take that stops mid-word: Week 7 found "judge" cut off in w07d5 and a tight cut through "limits" in w07d4, before either went live. A hit needs a new take and a new render. (Reported by Week 7.)
- Week 7 calls one bot by two names: "the bill-pay bot" and "Acme BillPay". Pick one; the spoken lines need new takes.
- Pronouns for named people in speech (reported by Week 5): w04d2-test says "He says that three to five can overfit, and he wants...", w05d4-pgvector says "So his point is simple.", and w06d5-hops says "...and he also called the evidence just vibes". Use the person's name or "they". Each is a new take and a new render.
- w07d2 speech says "Hamel Husain describes them in his field guide". Say "the field guide of Hamel Husain". A new take and a new render. (The w07d5 and w07d6 lesson text was fixed before go-live.)
- w07d3-case (first video): the voice drops "AutoPay" in "One account is on AutoPay." It stops after "on" at 89.0 s, then silence to 89.7 s; the caption is right. Re-voice that line and re-render the video (House 3D and Manim).
- Done (6248f218; the Ollama call in labs/lg/graph.py keeps 1024, because its thinking is off): max_tokens default too low for Haiku 5.5 (reported by Week 14): Haiku 5.5 thinks by default and thinking counts toward max_tokens, so a 1024 default can cut long replies. Raise it to 4096 with a one-line comment in labs/llm.py chat() (the code shown in w03d1), labs/fw/li_rag.py, labs/helper/agent.py and labs/lg/graph.py (two places), and in the w03d1 lesson text that shows llm.py. The w14d5 and w14d7 scripts already pass 4096. Code and page text only; no new voice.
- Done (84e04fce): w09d1 (reported by Week 9): tour take T_w09d1_1 (step 2, beat 4). The voice reads "the question of the user" as "the user's question". Voice the take again; a clean take is on Mac 2 in `.work/w09d1`.
- Done (84e04fce): w09d2 (reported by Week 9): Listen take P_w09d2_02_00. "error" lands after the cut. Reword "...and get an error: module not found." to "...and the import fails with a module-not-found error." (the diff is `w09d2-narration-retrofit.diff` in Week 9's notes); a clean take is on Mac 2.
- Done (84e04fce): w09d2 (reported by Week 9): video take V_w09d2-tools_05 (both styles share the voice). "class" in "M C P Server is the class." lands after the cut, at the start of the next sentence, and the cut after "Fast M C P." falls inside the "P". Reword so that no sentence ends in a spelled name (for example "In version one, the class had the name Fast M C P, and now it has a new name."), then voice it again and render again. The aligner cuts in the silent closure of a final spelled K, D or P.
- "Rag" for RAG: six video and Listen scripts write "Rag" (w00-map, w00-ragtune, w01d1-ads, w01d9-fix, and the w00 and w01d9 narration), so the captions show "Rag", and the w00-ragtune Manim shows it on screen too. Everywhere else, and in every House 3D video, it is "RAG". `voice.py` already says RAG as "rag", so write "RAG" in the scripts: then it is a rebuild for the captions, plus a Manim render for w00-ragtune, and no new take.
- w09d6 (reported by Week 9): in V_w09d6-buys_06, the cut after "bare try and except." falls in the stop closure, so the quiet "t" burst (about -42 dB) opens the next segment. No word moves; listen at the retrofit.
- Done (2f2e9443 for the stop release: a faint release before a longer pause stays with its word. The comma-pause case is not changed; joincheck.py finds it): Pipeline (reported by Week 9): `align.py` can cut inside the stop closure of a final spelled letter, in tour text too ("MCP."), and can cut at a comma pause inside a sentence. Until it is fixed, check every take whose sentence ends in a spelled name.
- All live lessons: run `redo/pipeline/joincheck.py` on every lesson. Week 11 showed that the bad cuts are common and that both the 80 ms screen and ASR in context miss them: "a practice | pile now", "the label with | thinking on", "the first | three in", "the G P | U on a Mac" (the word moves across the set pause). Confirm each CHECK by ear, then cut the take again at the right place or voice it again; a video needs a new render.
- Week 2 cut takes (reported by Week 5): w02d2 temperature video #54 "So lost goes before the roll." and #62 "reject these dials." (the next word bleeds in); w02d3 overflow video #36 ("suitcase" sounds like "suit"); w02d4 training video #39 "One point confuses many people." Voice each again, then render again.
- w03d7 (reported by Week 5): w03d7-loop, the live first video, #37 "Real apps summarize the old turns, or pin the key facts." The last 80 ms is at -22.4 dB and ASR hears "key factor": the next sound bleeds into "facts". Listen; if the cut is real, voice the take again and render again. The next sentence, "That comes next week.", breaks the course-time rule: name the lesson instead, in the same new take.
- w04d1 (reported by Week 5): w04d1-parts, the live first video, "A model almost never does." ends clipped (ASR hears "d-"). Voice the take again and render again.
- w04d3 (found at go-live): w04d3-tokens, the live first video, V_w04d3-tokens_04_04_0 "...plus thirty." The voice runs "thirty" almost into "Seven", so the cut leaves about 100 ms of the fading "y" (about -30 dB) at the start of "Seven hundred ninety." No word moves, and both models hear every number. Listen at the retrofit; if the tail is audible, cut the take again in the gap or voice it again.
- w04d2 (reported by Week 5): w04d2-shot, the live first video, segment V_w04d2-shot_04_04_1 "Oakridge Gas, gas." The take stops inside the second "gas": the last 80 ms is a vowel at -20 dB (no "s"), then digital silence, and small.en hears "Gas Gap". Voice the take again and render again.
- w11d8 (found at go-live): in w11d8-phases, "The party is prefill." and "One plate per trip is decode." are heard as "pre-filled" and "decoded" by small.en and medium.en. The cut edges are quiet (-53 to -66 dB), so no word moved; the models may only prefer the grammar. Listen; if the voice says "-ed", reword ("Prefill is the party.", "Decode is one plate per trip.") and voice the take again, then render again.
- w02d2 to w02d9 Listen tracks say "the last lesson", "yesterday" and week numbers, and the w02d7 page says "lesson N" (reported by Week 5; `coursetime.py` lists them).
- Done (89eeb952, the owner said "fix it now"): w14d2 no longer names the payments company. The page text, the reference title, the `expect` line, the case list and one Listen paragraph say "a large payments company"; only the source URL keeps the name, as in w02d6.
- Bar charts drop their value tags (reported by Week 8 extras): the shared `bars()` helper passes `pct:false` to `D.Odds`, so the value written for each bar ("about 15x", "66.1%") never shows. 14 live videos: w07d1-kinds, w07d1-trials, w07d2-cadence, w07d3-size, w07d4-check, w07d4-reference, w07d5-calibrate, w07d5-correct, w07d5-pairwise, w07d6-faithful, w07d6-threshold, w07d7-adapter, w07d7-ci and w08d1-wire. Set `pct` to true in each iso.js, render House 3D again (no new voice), and check stills for tags that collide (bars are 56 px apart, so shorten long values). w08d2 onward already show the tags.
- Done (ab670608 for tours; a video gets it when it is rendered again, as every older video is in 5a): library.js Form (reported by Week 14): with a title it keeps 4 rows at y = 18.9 + 6.6k, so the 4th checkbox spans 36.1 to 40.5 while the paper ends at 39 (5 untitled rows overflow the same way). Any titled Form with 4 rows shows its last box on the wood edge, in live tours and videos. Suggested fix: a row step of 6.0 with a title and 6.2 without (the last box then ends at 38.7 and 38.1). Then rebuild the live pages for the tours, and render again each live video whose Form has 4 or more rows. w14d4 to w14d7 dropped those titles instead.
- Done (2f2e9443: the meta json stores the sentence ids, and the clips must add up to the take): Pipeline (reported by Week 14): `align.py` keeps stale sentence clips when sentence ids shift after an edit, so a changed line can play an old take. Details in the shared note week-14-stale-segs.md. Fix it before the voice-again items above.
- Done (66ead6f4, lesson.py check names the scene): Pipeline (reported by Week 12): `assemble.py` line 68 reads `sc["beat"]` with no default, so a video script without a beat on a scene fails with a bare KeyError after the whole TTS run; `lesson.py check` does not test for the field. Give a clear error in `lesson.py check`. No live script lacks the field.
- Done (main, lesson.py `--styles=iso` and `--only=SLUG,...`): Pipeline (reported by Week 12): `lesson.py render` always renders both House 3D and Manim. Add a style option, so a one-style fix does not hold the shared render lock for both.
- Done (7dc3b7da): lint.py (reported by Week 12), three false or noisy checks: the sentence splitter merges two sentences when the second starts in lower case after a period ("p50 is the median."); `\b(would|could|might|should)\b` matches the eval tag "should-not"; and line 59 notes "symbol in spoken text" on every tour caption that has its own `say` line (103 live tour files), which hides real notes.
- Done (7dc3b7da; it found the two dash items below and one example-output line in w09d9, now marked): lint.py (reported by Week 12): it reads only the lesson JSON files, never the on-screen text in `redo/videos/*.iso.js` and `*.manim.py`, so modals, contractions and dashes on screen pass. Add those files to the scan. A scan of the live tip found the two dash items below and no modals or contractions.
- w05d8 (found by the Week 12 scan): the House 3D video w05d8-rescore shows en dashes in two pills, "3,072 numbers: 76–77% kept" and "512 numbers: 53–55% kept" (w05d8-rescore.iso.js lines 174 and 175). Write "76 to 77% kept" and "53 to 55% kept". House 3D render again; the voice does not change.
- w04d3 (found by the Week 12 scan): the House 3D video w04d3-effort shows an em dash as the receipt total while the answer is cut off (w04d3-effort.iso.js line 80, `total: cap ? '—' : '$790.00'`). Show a word such as "none". House 3D render again.

- Bar charts (found by main at the w12d6 and w01d4 prechecks): two House 3D charts show falling values on a base that runs up-right, so each later bar starts higher and the drop is hard to see. The heights are right and the labels give the numbers. w12d6-scorecard scene "Three in a row" (90, 81, 73%) and w01d4-wrong scene "Measured fixes" (failures before, minus 35%, minus 49%). Run the base down-right (U) for a falling series. More found at the w10d5, w10d9, w11d4 and w11d9 prechecks: w10d5-route scenes "Price the mix" ($1,500, $360) and "Add the cache" ($1,500, $360, $197); w10d9-gate scene "A drop above the bar" (95%, 85%: the drop is what the scene is about); w11d9-kappa scene "Some of it is luck" (80%, 50%); w11d4-qlora scene "Always QLoRA?" (memory 21.33, 14.18 GB). At the next scan, check every falling bar series in the House 3D videos, not only these. Week 6 adds w01d2-vary (next-token odds 60, 30, 1: every odds scene), w01d5-workflow ("1 step 90%, 5 steps 59%"), w01d6-grading (pass^k 75, 56, 42; the rising pass@k stays) and w01d6-errors ("A coach and the goal videos" 5, 3, 1; "Make a guess" 3, 1). The fix: library.js D.Odds now takes axis 'U' (V stays the default, so no live video changed). Give each falling chart axis: 'U' (and G.odds(x, y, k, gap, 'U') where a link meets it), then render House 3D again with no new voice. Odds rows of next-token odds, likeliest first, are falling series too: check every D.Odds in redo/videos.
- Llama 3 8B and 128k (found by main at the w14d4 precheck): Llama 3 8B has an 8k context; Llama 3.1 8B has 128k (Meta model cards: meta-llama/llama3 MODEL_CARD.md, llama-models/models/llama3_1/MODEL_CARD.md). Both have 32 layers, 8 KV heads and head size 128, so 128 KiB per token stays right. Where a 128k-token request goes with "Llama 3 8B", name Llama 3.1 8B: w11d7 text ("one 128k request holds 16 GiB"), w11d10 text ("16 GiB for one request at 128k tokens"), w11d11 text and table (the 128k column, "At 128k tokens, Llama 3 8B needs 16,384 MiB"). Check each lesson's Listen and tour for the same pair. (w14d4 text, Listen and its second video were fixed before that video went live.)
- Owner's listening list (Week 9 retrofit, reported by Week 5; live since 84e04fce, so the owner can listen on the site): w09d6 P/buys_06 "except." whose "t" release lands 30 to 40 ms into the next segment at -42 dB (about 22 dB under speech); T_w09d1_1 "The client in the host", which both ASR models hear as "The client and the host" (the live take has the same reduction).

## 4. Not to redo (owner's decisions)

- Lines already voiced where the Male voice says "here's" or "there's" stay as they are.
- Dated facts (API versions, model releases, example data such as `pay_date`) stay; the site has no course dates.

## 5. Owner's calls (decided)

- Lesson pages name other lessons. The owner: "Ok" to showing the name instead of the id (w07d3). Make the one change in the builder, then read every page and fix the sentences that read badly ("the Agentic RAG: your RAG bot becomes an agent agent").
- w00 and w00s audio. The owner: "No", their audio may not keep the week numbers. Say the section or lesson names instead, in the Listen tracks and the tours, with new takes.
- "Week N" in lesson texts (473 in 75 lessons; 86 spoken in 32 Listen tracks, 43 in 15 tours). The owner: "You can probably mention the lesson name instead of Week N". Name the lesson, as the videos do (a section name only where the text means the whole section); not "section N+1". The spoken ones need new takes.

## 5a. Video pacing and score (owner's decision, after the Week 4 videos went live)

The owner found the Week 1 videos choppy, could not hear the score, and found that the videos of one lesson did not hang together. The owner approved a pilot now, ahead of this list.

- Done in the pipeline: 5d531a82 (video-only pauses in voice.py and assemble.py; the score at 22 dB under the voice with a 300 ms release) and 8adf6212 (`golive.sh --rebuild`). Every live score was re-mixed at the new level with `--rebuild`, and that needs no new render.
- The score is now a track of its own (232d4451): the page played the voice track sentence by sentence, so a score mixed into it was heard only under speech. music.py writes vvoice/score/<slug>.mp3 at 19 dB under the voice and keeps the voice tracks clean; the page plays the score whole, dips it under each sentence, and the Style menu has Score (On, Off) and Score level. A new render or a new take needs nothing extra: golive makes the score.
- Pilot: Week 6 rewrites the four w01d1 videos as one story, voices them again and renders House 3D. Its four Manim files go away until the Manim phase. The owner reviews it, then the rest of Week 1 follows the same way. The pilot's new scripts and timing do not match the old Manim videos, so the four w01d1 Manim files (mp4, jpg and .manim.py) are removed: in the Manim phase, write them fresh from the new scripts.
- Every other live video still has the old pauses (median 1.0 to 1.2 s). Each one needs its timeline assembled again from its segments, and a new render (House 3D, and Manim where one exists). No new take is needed, so fold this into the other fixes per lesson. Videos made after 5d531a82 already have the new pauses.
- Cohesion: check each lesson's videos in play order. Each close must name what the next video covers, and no video may open on a reference that nothing before it set up.
  - Week 5 (reported by Week 5): five live first videos end with no bridge line to the next video: w05d3-contract, w05d4-pgvector, w05d5-sign, w05d6-ingest and w05d7-answer. Each needs a new last line, a new take for that line, and a new render. The extra videos of Week 5 already open where these end.
  - Week 6 (reported by Week 5): six live first videos end with no bridge line: w06d3-standalone ("...And log both versions."), w06d4-ids, w06d5-stage, w06d6-pipeline, w06d8-parts and w06d9-sql. w06d1-slip ends by naming the merge, but its next video is BM25; the bm25 opening covers the gap, so fix the close to name BM25. The extra videos of Week 6 open where these end.
  - Week 7 (reported by Week 5): four live first videos need a new close. w07d2-look ends "Next, those notes become test cases." and w07d3-case ends "Next, code checks score every answer against these cases.": both name the next lesson, but an extra video of the same lesson now follows, so name that video. w07d6-halves ("Two halves, two scores. Then you fix the half that broke.") and w07d7-suite ("And the gate says no for you, on every pull request.") end with no bridge line. w07d7-suite's moral also says "This week you built five pieces": say "You built five pieces" or name the lessons. Each is a new last line, a new take and a new render. (w07d1-vibe "the questions from last week" is time inside the story, not course time: keep it.)
  - Week 11 (checked by main at the w11d1 extras): the live first video w11d1-weights ends "The download gives you the cake. The label tells you what you may do with it." with no bridge line. Its next video (gap) opens on the label, so the jump is small, but the close must name the gap. A new last line, a new take and a new render; keep its old pauses, or rebuild it with the new ones, as the Week 1 pilot did. The Week 11 extras session checked the rest (notes in week-11-videos.md): w11d2-weights, w11d3-changes, w11d8-phases and w11d9-good also end with no bridge line; w11d6-patches previews the next topic but does not hand off to the next video. w11d4 and w11d5 are fine. The same fix for each.
  - Week 11 (reported by Week 7 at the end of the Week 11 extras): live first videos that end without leading into the extra that now follows them. w11d2-weights ends "...so test the file that you plan to ship." before "Will it fit? Part two: the KV cache". w11d3-changes ends "Measure first, and train only for the gap that you found." before "Fine-tune or not? The order of steps". w11d8-phases ends "Before you buy more math, count the bytes." before "Latency, goodput, and pricing a GPU". w11d9-good ends "Count the wordings and the right labels before you count the rows." before "Data from logs, and labelers who agree". w11d6-patches previews "Sending an image, and checking what comes back" but does not hand off to it. (w11d1-weights is already in 5a; w11d4-memory and w11d5-train already bridge.) Each needs a last line that leads into its extra.
  - Week 12 (checked by main at the w12d2, w12d4 and w12d6 extras): the live first video w12d6-tasks ends "...And grade what happened, not the path." with no bridge line, and the new w12d6-scorecard ends without naming the next lesson. Each needs a new last line. w12d2-arch, w12d3-skeleton and w12d4-cite end by naming the next lesson, and their new second videos open with "Before ..." to bridge back; those three can stay, or get a close that names the second video.
  - Week 14 (reported by Week 6 at the start of the Week 14 extras): the live first videos w14d1-loop, w14d3-workflow and w14d4-answer end "Next, the lesson called ..." and name the next lesson, but a new extra now follows each one on the page. Each new extra opens with a line that bridges back, so the order still reads. The clean fix: give each first video a last line that leads into its extra. Also w14d2-math (reported by Week 7 at the w14d2 extras): it ends by naming the next lesson, System design: agent platform, but the new w14d2-path follows it on the page; its close must lead into the path video.
  - Week 0 (reported by Week 0, checked by main): the three new videos (w00-rag, w00-beyond, w00-ragtune) end with a bridge line, but none of the six older ones does: w00-map, w00-tokens, w00-forget, w00-evals, w00-agents and w00-prod each end on their moral. Each needs a new last line, a new take and a new render. Also listen to two live takes with tight cuts: V_w00-agents_04_00_0 (40 ms) and V_w00-agents_05_02_0 (80 ms). The pipeline now uses shorter pauses, and the six older videos keep their old timelines and voice tracks: do not run `lesson.py w00 audio` again without then running `python3 redo/pipeline/keepold.py` from the repo root, or those six go out of sync.

## 6. Later phases (after this list)

- The other videos of each lesson (this phase made the first one only), in House 3D.
- Dropped by the owner (2026-12-09): "Drop the plan for more manim and female voice." Make no new Manim videos. The Manim videos that are live stay, and a retrofit that changes the timeline of one renders its Manim file again (step 5 of the brief), so it stays in sync with the voice. Videos with no Manim file play House 3D. The owner added (same day): "Have the Manim video option still on the style, but don't create any new Manim videos for now", and "don't need to keep older versions of video once a newer version is available". So the Style menu keeps the Manim choice, and a video file goes only when a newer version of the same video replaces it; a video with no newer version stays.
- Dropped by the owner (same message): the Female voice for the Listen tracks, tours and videos. Algieba stays the only voice.
- Before public or paid use: check whether the voice-clone terms allow it.
- Merge the week branches into main, only with the owner's OK.

## 7. Colour themes (owner's request, now in progress)

The owner asked for these after the callout card redesign (e3a67376). The owner moved them forward on 2026-12-09: "You can update the plan to do the color themes now in a separate sub-agent." A sub-agent builds the group colours and the theme cut as a patch, and shows the new soft theme candidates to the owner first.

- Done (64c62b21): Theory, Practice, and Recap and resources cards (the stage groups in "On this page" and on the page): their background colours can follow the theme colours, but the three must stay distinct from each other in every theme, light and dark.
- Done (64c62b21): Bold themes: remove all of them except Midnight (remove Sepia, Ember, Notepad, Matcha, Lagoon, Dusk and Plum). Keep Midnight as one more theme in the list. Remove the Soft and Bold group labels from the menu.
- Done (with the Voice row cut, below): the owner said "Add all eight": Poppy, Lemon, Sky, Iris, Petal, Apricot, Harbor and Melon join the list (21 themes). Soft themes: try better variations and combinations of soft colours, such as red, yellow, blue, purple, pink and orange. Show the owner the candidates, light and dark, before they replace the current soft themes. Every new theme must keep WCAG AA contrast for text and for the callout cards.
- Done (64c62b21, tested again with the eight): A visitor whose saved theme is removed must fall back to Paper without an error (style.js already does this for an unknown id; check it).
- Done (with the eight themes): the Style menu has no Voice row now (the female voice is dropped), so the disabled "Female voice: coming soon" button is gone; a saved female voice plays the male voice.
- Open (found by the theme check): the "On this page" numbers outside the trays use --muted-2 (ds.css), 3.0 to 3.4 to 1 on light themes, under the AA 4.5 for small text. The house style wants grey numbers; a grey at 4.5 to 1 still reads as grey. Ask the owner.

## How to take a diagram retrofit live

Take only the scene file from the commit, never the whole lesson: `golive.sh` copies every lesson file that the week branch changed, and an older branch can bring back older media (w06d8 is one).

1. `git checkout SHA -- redo/site/scenes/LID.js`
2. `$PY redo/pipeline/lesson.py LID build stage` and look at the changed steps, light and dark.
3. Commit, then publish with the next go-live (every live page is rebuilt there).
