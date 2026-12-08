# Retrofits waiting for the retrofit phase

The owner's order: finish every unfinished lesson first, then retrofit the live lessons with the newer diagram kinds (iso first: usually at most 1 flat or 2.5D step in a tour of up to 7 steps; see ROLLOUT.md "Diagram kinds").

These retrofits are done on week branches and wait here. Nothing in this list is live.

| Lesson | Commit | Change | Verdict |
|---|---|---|---|
| w05d1 | 83ebf3a | step 2 Sequence (step 5 back to iso) | within the limit |
| w05d2 | 55919d9 | step 4 Flowchart with dims (step 6 back to iso) | within the limit |
| w06d1 | 2b584a8 | step 6 Sequence (Postgres runs the whole query) | within the limit |
| w06d2 | 51b781b | step 3 Sequence (6 messages, 2 phases) | within the limit |
| w06d8 | 7bb97f2 | step 6 Flowchart (3 answers) | within the limit; its branch lacks the re-voice 725acf9 |
| w06d9 | d85c875 | step 3 Stack (iso) | within the limit |

The w05 commits are on `claude/redo-week-05-404c83`; Week 5 checked that only the kept flat step differs from the live scene file. The Week 6 commits are on `claude/week-06-retrofit`.

w05d3 (a0b4656 put step 6 back to iso, the same as live), w06d3, w06d4, w06d6 and w06d7: checked, no step needs another kind.

## Course-time words

Live pages and scripts still say "yesterday", "tomorrow", "next week", "the last lesson" or "Lesson 7". A reader who does not go one lesson a day gets lost. The fix: on the page, the lesson id (w08d7); in anything spoken and in videos, the lesson name ("In Building a test set, ..."), as the owner asked: "If you have to reference a previous lesson just mention the lesson name". `python3 redo/pipeline/coursetime.py` lists them per lesson: 47 of the 66 live lessons, after w08d9 went live.

- Page text: a text change and a rebuild, no new take.
- narration, tour and video: a new take for each changed line, then the low-heard check and both ASR models.
- Before a new take, check the new line for "Here is" and "There is" (the Male voice contracts them). Lines already voiced with "here's" stay.
- Listen and tour lines that say a week or day number ("Week eight, Day eight", "In Week 5"): 34 live lessons (w00, w00s, w01d1, w01d3, w01d5, w01d7, w01d8, w02d4, w02d5, w02d6, w02d8, w02d9, w03d2, w03d4, w04d6, w04d7, w05d4, w05d5, w05d6, w05d7, w05d9, w06d1, w06d2, w06d4, w06d6, w06d7, w06d9, w07d7, w08d4, w08d8, w08d9, w09d1, w09d2, w09d4). The scan reports them as "narration-weekday" and "tour-weekday". w00 and w00s describe the course map, so their week numbers may stay: ask the owner.
- w09d4 went live with "tomorrow" on the page and in the Listen track, and "the next lesson" in the Listen track.
- Known from the week sessions: w07d7 says "next week" on the page and twice in the narration; w08d8 says "Lesson seven" in the narration, the tour and 8 page mentions; w08d3 to w08d7 use "Today", "the last lesson" and "earlier this week".

### Week and day numbers in videos

The owner's rule: "Don't mention Week # or Day # in the videos". It covers spoken lines and on-screen text. Name the idea instead, or cut the reference. `coursetime.py` reports these as "video-weekday". 13 live lessons break the rule:

- Spoken and on screen: w00s, w01d3, w02d6, w02d8, w06d9, w08d8, w09d2.
- Spoken only: w05d7, w06d1, w06d2, w06d4, w09d1. w09d1 also has one on-screen "Week 8".
- On screen only: w08d9 ("Your Week 8 loop", and one more).

An on-screen fix needs a new render only. A spoken fix needs a new take and a new render. w08d2's "day one" is everyday speech ("A new teammate joins on day one"), not a course reference, so it stays.

## How to take a retrofit live

Take only the scene file from the commit, never the whole lesson: `golive.sh` copies every lesson file that the week branch changed, and an older branch can bring back older media (w06d8 is one).

1. `git checkout SHA -- redo/site/scenes/LID.js`
2. `$PY redo/pipeline/lesson.py LID build stage` and look at the changed steps, light and dark.
3. Commit, then publish with the next go-live (every live page is rebuilt there).
