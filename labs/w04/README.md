# Week 4: Prompts and context

Run everything from the repo root (`~/code/ai-from-zero-labs`). Every script uses `llm.py` from lesson w03d1 and the local Ollama model `qwen3.5:4b` unless it says otherwise. Start the Ollama app first. Setup is in lesson w00s.

| Lesson | Files | Main command |
|---|---|---|
| w04d1 Anatomy of a good prompt | `w04/prompt_anatomy.py`; tries: `tags_test.py`, `rule_compare.py`, `samples.py`, `prefill.py`; test: `tests/test_prompt_shape.py` | `uv run python w04/prompt_anatomy.py` |
| w04d2 Few-shot examples | `w04/commit_examples.py`, `w04/few_shot_billers.py`, `w04/ten_tickets.py`; try: `example_cost.py` | `uv run python w04/few_shot_billers.py` |
| w04d3 Reasoning and chain of thought | `w04/cot_compare.py`, `w04/effort_compare.py`, `w04/test_time_compute.py`, `w04/tot_cost.py` (no model needed); tries: `show_thinking.py`, `planted_hint.py`, `vote_steps.py` (no model needed; test: `tests/test_vote_steps.py`); test: `tests/test_votes.py` | `uv run python w04/cot_compare.py` |
| w04d4 Context engineering | `w04/context_builder.py`; tries: `share_steps.py` (no model needed; test: `tests/test_share_steps.py`), `distractors.py`, `cache_breaker.py`, `notes_demo.py`, `ctx_cut.py` | `uv run python w04/context_builder.py` |
| w04d5 Prompt templates and versions | `prompts/ticket_summary.py` (repo root), `w04/summarize.py`, `w04/golden_check.py`; tries: `try_builder.py`, `fill_template.py` | `uv run python w04/golden_check.py` |
| w04d6 Cutting hallucination | `w04/grounded_answer.py`; tries: `catch_hallucination.py`, `wrong_answer_cost.py`, `try_verify.py`, `enum_guard.py` | `uv run python w04/grounded_answer.py` |
| w04d7 Build: ticket classifier | `w04/classifier/` (`tickets.py`, `ticket_prompts.py`, `classify.py`); `w04/ticket_luck.py` (no model needed; test: `tests/test_ticket_luck.py`); tries: `check_data.py`, `tricky.py`, `try_parse.py`, `noise.py`, `schema_labels.py` | `uv run python w04/classifier/classify.py` |

## Notes

- Switch provider for one run: `LLM_PROVIDER=claude uv run python w04/classifier/classify.py`. A paid API is your choice: `llm.py` reads a key from your shell session, or asks for it with hidden input. No file holds a key, and no script prints one.
- Paid calls in this section are optional and tiny: a few Claude Haiku 5.5 calls, a few cents at most at example prices.
- `w04/ctx_cut.py` shows a silent cut: the embedding model reads 2,048 tokens of a longer page, with no error. With `truncate=False`, Ollama gives an error.
- `w04/effort_compare.py` sends `thinking` and `output_config.effort` to the Messages API of the local model, with no key. `LLM_PROVIDER=claude` sends the same requests to the paid API.
- Logs (`w04/calls.jsonl`, `w04/classifier/results_*.jsonl`, `w04/notes.md`) are written next to the scripts. They hold fake data only.
- Commit at the end of each lesson: `git add -A && git commit -m "w04d1"`.
