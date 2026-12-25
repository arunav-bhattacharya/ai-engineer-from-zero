# Maintenance (task 7.11)

**December 2026:** the short videos, their scores (`music.py`) and their voice files are gone from the site. The measures below that name House 3D, Manim or a score are the record of that time. `mediacheck.py` now checks the one lesson video of each lesson and the Listen track.

Status: quiz batches PASS, media checks PASS, bounds PASS, costs MEASURED, storage pilot PROPOSED (owner approval needed), tool guides: no gap shown.

Measured on Mac 1 at d382059f (main), live site at the same state. The numbers are from this Mac and this network; run the commands again to compare.

## 1. Quiz batches

Command: `python3 redo/pipeline/quizcheck.py [LID ...] --list`.

- Core and appendix lessons (133 lessons, 543 items): uniquely longest 0, tied longest 15, over 10% 0, 1.25x mean 14. This is the baseline in `redo/pipeline/quiz_baseline.json`. Invalid items: 0 (exit 0).
- Position bias: the guess key sat at position 2 in 52 of 133 lessons (39%) and at position 1 in 19 (14%). The plan's target is 20% to 30% for each position. 25 guess items now have their key in another place. Only the order of two choices and the answer index changed; the text and the explanation are the same. No guess choice is spoken in a tour or Listen, and the page does not save quiz picks, so nothing else moves.
  - Guess, before -> after: 19 / 52 / 40 / 22 -> 33 / 33 / 34 / 33.
  - All items: 134 / 164 / 129 / 116 -> 148 / 145 / 123 / 127 (each 22.7% to 27.3%). Check items: 115 / 112 / 89 / 94 (21.7% to 28.0%), unchanged.
  - Lessons (one commit each, lint 0 errors): pyd5 w01d5 w02d3 w02d7 w02d9 w03d2 w03d6 w04d7 w05d1 w05d6 w05d9 w06d5 w06d9 w07d2 w08d2 w08d8 w09d1 w09d11 w09d7 w10d1 w10d9 w11d8 w13d6 w14d5 w14d6.
- Optional lessons E1 to E9 (w13d9, w09d12, w09d13, w10d11, w10d12, w10d13, w13d11, w14d8, w14d9; 36 items): at d382059f all 34 uniquely-longest items of the course were here, so `quizcheck.py` warned (34 above the baseline 0). The parent session owns these lessons and fixed them on its branch: plausible distractors of similar length, keys 9 / 9 / 9 / 9 by position, and quizcheck back at the baseline (unique longest 0, over 10% 0). This task did not touch them.

## 2. Media checks

Command: `python3 redo/pipeline/mediacheck.py` (new). It measures each file with ffprobe; a listed duration alone never counts.

- 141 live lessons, 141 with media, 375 videos: 0 failures.
- Per video: House 3D mp4, Manim mp4, voice mp3 (Algieba), score mp3, timeline and media.json agree within 0.1 s. Largest difference: Manim 0.036 s (w02d5-cost), score 0.022 s, voice 0.022 s, House 3D 0.017 s.
- Captions: each WebVTT track has the media.json cues (count, times within 0.01 s, text), in order, ending inside the video.
- Listen: 141 of 141 lessons have the Algieba file named in listen.json, with its measured length within 0.5 s of the listed one.
- The mp4 files have no audio stream on purpose: the page plays the voice mp3 and the score beside the video. The check fails an mp4 with audio (it would play twice).
- Negative control: a copy of w02d7 with a cut House 3D file, one shifted cue and no voice mp3 gives 4 failures and exit 1.
- Not covered here: speech against captions by ear, and iOS full screen (RELEASE_CHECKLIST, owner on a phone).

Bounds (RETROFIT 9.3): `bounds.js` on the 62 lessons of the symmetry batch d0b7954f, against the live site (`CHECK_BASE=https://ai-engineer-from-zero.ai-arunav.workers.dev`): 62 of 62 lessons "all inside" (every beat of every step at 1400 px; 4 min 41 s with 6 Chrome workers). Chrome launched every time. 0 failures, so the Status line of RETROFIT 9.3 can drop "ran only in part". The library outlines listed there stay open.

## 3. Costs

### Repository

| Measure | Value |
|---|---|
| `.git` on disk (all branches and worktrees) | 18 GB; packs 14.74 GiB, loose 3.12 GiB |
| History of main, by blob type (on disk) | 19.0 GB: mp4 12.07 GB (1,337 blobs), mp3 5.94 GB (3,219), html 0.71 GB (22,146), jpg 0.16 GB, json 0.12 GB, code under 0.02 GB |
| Media share of history | 95% (mp4 and mp3) |
| Working tree | 12,705 tracked files, about 19 GB; web/ 9.4 GB (mp4 7.15 GB in 750 files, mp3 2.67 GB in 1,728 files, jpg 0.10 GB) |
| Old media versions kept only in history | about 8 GB (18.0 GB in history minus 9.8 GB in the tree) |
| Commits on main | 993 |
| Local clone of main, no network (`git clone --no-local --single-branch`) | 7 min 9 s in all: 6 min 5 s to copy and index the objects (17 GB .git; 1,017 s of CPU on several cores), then 64 s to check out. The new folder needs 36 GB of disk |

A clone from GitHub sends the same 17 GB over the network before that work; at 100 Mbit/s that is about 23 minutes more. No download was made for this report.

### Build

| Measure | Value |
|---|---|
| `lesson.py LID preview` (page with no media) | 1.07 s (w00), 1.12 s (w11d7), 1.01 s (w13d7) |
| `lesson.py LID build` | 0.98 s, 0.93 s, 1.00 s |
| `lesson.py LID publish` (rsync into web/) | 0.15 s, 0.57 s, 0.52 s |
| Full rebuild: build and publish of every live lesson, then live_index, landing, search_index and sitepages | 169 s for 141 lessons (166 s build and publish, 3 s indexes), about 1.2 s a lesson |
| A rebuild changes the files in git? | Only where sources are ahead of web/: at d382059f, 10 pages, the landing page and search.json changed, all from committed but unbuilt sources (the w13d4 and w13d10 optional design case task, 1d5d5fe9, and the E9 entry in the extras list). They go live with the next go-live. The other 131 pages came out byte-equal |
| Git cost of one go-live that rebuilds every page | e776eba2 (Go live: w14d8): 297 files, 232 MB of new blobs, 3.1 MB as a thin pack. 6b1944be (rebuild, titles): 271 files, 211 MB, 3.0 MB |

`golive.sh --dry` was not timed: it must run in the main checkout, and it takes lesson files into it and runs music.py there, so it is not safe while the parent session owns the go-live queue. The full rebuild above is the same loop in a worktree, without music.py (which remakes only the scores that changed) and without the commit, push and deploy.

So the page rebuilds are cheap in git (about 3 MB a go-live). The cost of the repository is the media: every new render of a video adds its full mp4 again, because compressed video does not delta.

### Page transfer (live site, fresh Chrome with no cache, 1400 x 900)

| Page | Bytes on the wire | Requests | Largest items |
|---|---|---|---|
| `/` (landing) | 201 KB | 4 | page 128.5 KB, Inter font 71.3 KB |
| `/redo/w02d7/` | 586 KB | 13 | House 3D poster jpg 274 KB, page 182 KB, fonts 124 KB, captions 5 KB |
| `/redo/w11d7/` | 546 KB | 13 | poster jpg 234 KB, page 183 KB, fonts 124 KB, captions 4 KB |

- No video or audio loads before the reader presses play. A play of the w02d7 video then streams the House 3D mp4 (14.6 MB, or Manim 6.9 MB) with the voice and score mp3 (2.8 MB each); Listen is 6.5 MB.
- Each lesson page carries about 620 KB of shared code inline (w02d7: 443 KB JS, 176 KB CSS of 738 KB; 178 KB gzipped). The UPGRADE_PLAN line "Move about 392 KB of shared code out of each page into versioned files" is not done. Moving it would cut a second lesson visit by about 150 KB and the git size of each rebuild a little more. It touches build_page.py and redo/site, so it is a separate change.
- The poster jpg is the largest item on a first visit (234 to 274 KB at 1400 px).
- The live mp4 answers a Range request with 206 and a byte range, and a conditional request (If-None-Match) with 304. Cache-Control is public, max-age 604800.

## 4. Storage pilot (proposed, not started)

Owner approval is needed before any step. Nothing moves, and the original media and history stay, until the owner says so.

Goal: stop adding about 15 to 20 MB to git for each re-rendered video, and keep a clean checkout small, with no change for a learner.

1. Pick 3 lessons with both video styles and Listen (for example w02d7, w11d7, w00).
2. Upload their mp4, mp3 and jpg files to an R2 bucket under content-hash names (`media/SHA256.mp4`). Write `redo/media-manifest.json`: version, and for each served path its hash, size and content type.
3. The Worker serves `/redo/LID/video/...` from R2 by the manifest, with Range (206), If-None-Match (304), Cache-Control as now, and 404 for a path that is not in the manifest.
4. Compare, for the 3 lessons: rebuilt pages are byte-equal; checksums of the served files match git; seeking in both video styles, Listen and the score; partial and conditional responses; a missing file gives 404; rollback is one deploy of the previous Worker version with the git media still in place.
5. Only after a pass and a second owner yes: stop committing new media for those lessons, keep the manifest in git, and measure the clone again.

Costs to weigh: R2 storage for about 10 GB of current media; a second place to back up; mediacheck.py and golive.sh read the manifest. History rewrite to drop old media is a separate decision (see the 2026-12-10 rewrite) and is not part of the pilot.

## 5. Tool guides

No gap shown. Evidence: the public labs repo has 0 issues and no discussion posts; the setup test and the 12 steps of `rc_check.sh` pass (RETROFIT 10.14); no sibling session note reports a learner-facing tool failure. A new guide waits for a concrete failure.

## 6. Changes needed in redo/course.json

None from this task.

## Commands

```bash
python3 redo/pipeline/quizcheck.py --list
python3 redo/pipeline/mediacheck.py --json /tmp/media.json
PPTR=.tools/node_modules/puppeteer-core CHECK_BASE=https://ai-engineer-from-zero.ai-arunav.workers.dev node redo/pipeline/bounds.js LID ...
git rev-list --objects main | git cat-file --batch-check='%(objecttype) %(objectsize:disk) %(rest)'
printf '%s\n^%s^\n' SHA SHA | git pack-objects --revs --thin --stdout -q | wc -c
```
