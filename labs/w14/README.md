# Week 14: Interview prep

Run everything from the repo root (`~/code/ai-from-zero-labs`). Most files here are plain Python with no model
calls, so they are instant and free. All data is fake. The tools come from the "Set up your Mac" lesson; two
lessons also need a library from an earlier section:

```zsh
uv add temporalio               # w14d3's pay_step.py (w09d5 added it already)
brew install ffmpeg             # w14d6: decodes recordings (as in w11d6)
uv add mlx-whisper              # w14d6: speech to text on the Apple GPU (as in w11d6)
```

| Lesson | Files | Commands |
|---|---|---|
| w14d1 How AI interviews run | `loop_check.py`, `loop.json`, `loop_bigtech.json`, `prep_split.py` | `uv run python w14/loop_check.py w14/loop.json`<br>`uv run python w14/loop_check.py w14/loop.json --email \| pbcopy`<br>`uv run python w14/loop_check.py w14/loop.json --evidence`<br>`uv run python w14/prep_split.py w14/loop.json w14/loop_bigtech.json` |
| w14d2 System design: RAG chatbot | `timebox.py`, `capacity.py`, `filter_demo.py`, `cache_trap.py`, `guard_cost.py`, `case_compare.py`, `design_checklist.json` | `uv run python w14/timebox.py sketch-rag` (10 minutes)<br>`uv run python w14/capacity.py --conversations 20000 --kb-tokens 150000`<br>`uv run python w14/case_compare.py w14/designs/sketch-rag.md` |
| w14d3 System design: agent platform | `timebox.py`, `agent_tokens.py`, `pay_step.py`, `agent_budget.py`, `case_compare.py`, plus `w10/rule_of_two.py` | `uv run python w14/timebox.py sketch-agent`<br>`uv run python w14/pay_step.py`<br>`uv run python w14/agent_budget.py --cap 0.25`<br>`uv run python w14/case_compare.py w14/designs/sketch-agent.md` |
| w14d4 Concept drill | `quiz.py`, `flashcards.json` (all 250 course flashcards), `drill_cards.json` | `uv run python w14/quiz.py --n 8`<br>`uv run python w14/quiz.py --deck drill --grep temperature`<br>`uv run python w14/quiz.py --misses` |
| w14d5 Coding drill | `coding_drill.py`, `drills/` (four starters, `test_drills.py`, `conftest.py`), `solutions/`, `agent_fix.py`, `agent_fix_tries.py`, `stale_import.py`, `ledger.py` | `uv run pytest w14/drills -q`<br>`uv run python w14/coding_drill.py retry` (or `rag`, `loop`, `eval`)<br>`DRILL=solutions uv run pytest w14/drills -q`<br>`uv run python w14/agent_fix.py --bug` (local model, free)<br>`uv run python w14/stale_import.py` |
| w14d6 Talking about your project | `fillers.py`, `sample_story.txt`, `story_card.py`, `sample_capstone/` | `ffmpeg -f avfoundation -i ":0" -t 120 w14/story.m4a`<br>`uv run python w14/fillers.py w14/story.m4a`<br>`uv run python w14/story_card.py --root w14/sample_capstone` |
| w14d7 Final mock | `mock.py`, `interviewer.py`, `sim_users.py` | `uv run python w14/mock.py --plan`<br>`uv run python w14/mock.py`<br>`uv run python w14/interviewer.py story`<br>`uv run python w14/mock.py --report` |

- Every timer takes `--speed 60` (one minute passes in one second) to preview it, and `--quiet` to stop
  macOS's `say` voice. Ctrl+C ends a phase early.
- `w14/drills/` holds the files you edit. `w14/solutions/` holds model answers: open them only after a timed try.
  `DRILL=solutions` runs the same tests on the model answers.
- `w14/flashcards.json` is a snapshot of every course flashcard. Add your own cards in the same shape
  (`id`, `week`, `front`, `back`).
- Logs you create here are yours and fake-data only: `quiz_log.jsonl`, `drill_log.jsonl`, `mock_log.jsonl`,
  `designs/*.md`, and the recordings and transcripts from w14d6. Keep recordings out of git if you like:
  `echo 'w14/*.m4a' >> .gitignore`.
- `story_card.py` reads your capstone: `helper/FAILURES.md`, `helper/SCOPE.md` and the newest run in
  `evals/helper_results/` (from `uv run python -m evals.run_helper --trials 3`). `w14/sample_capstone/` is a fake
  stand-in with the same layout, so you can see the output before your own numbers exist.
- Commit at the end of each lesson: `git add -A && git commit -m "w14d1"`.
