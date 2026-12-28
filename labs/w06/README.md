# Week 6: Better RAG

Run everything from the repo root (`~/code/ai-from-zero-labs`). This section grows the shared `rag/` bot, and starts `fw/` and `rag_sql/`. The `w06/` scripts are the small try-it boxes at the end of each lesson part.

Before you start: the bot from the RAG basics section works (`uv run python -m rag.smoke`), Ollama is running, and `make up` has started Postgres.

| Lesson | Files | Main commands |
|---|---|---|
| w06d1 Hybrid search | `w06/hybrid_steps.py`, `rag/more_docs.py`, `rag/hybrid.py`, `w06/hybrid.sql`, `w06/idf_peek.py`, `w06/three_way.py` | `uv run python w06/hybrid_steps.py`<br>`uv run python -m rag.more_docs && uv run python -m rag.ingest`<br>`uv run python -m rag.hybrid "What does return code R03 mean?"`<br>`uv run python w06/three_way.py`<br>`docker compose exec -T postgres psql -U course -d course < w06/hybrid.sql` |
| w06d2 Reranking | `rag/rerank.py`, `w06/emma_pool.py`, `w06/one_number.py`, `w06/pool_peek.py`, `w06/cross_peek.py`, `w06/rerank_cost.py`, `w06/llm_rerank_fallback.py`, `w06/pool_sweep.py` | `uv add "sentence-transformers>=6.2"` (once)<br>`uv run python w06/emma_pool.py --llm`<br>`uv run python -m rag.rerank "Can I get my money back if a payment fails?"`<br>`uv run python w06/pool_sweep.py` |
| w06d3 Query rewriting | `rag/rewrite.py`, `w06/rewrite_check.py`, `w06/self_query.py` | `uv run python -m rag.rewrite`<br>`uv run python w06/rewrite_check.py`<br>`uv run python w06/self_query.py 'bills from last March over $200'` |
| w06d4 Citations and grounding | `rag/grounded.py`, `rag/quote_check.py`, `rag/claude_cite.py` (optional, needs a Claude key), `w06/show_prompt.py`, `w06/gate_scan.py`, `w06/cite_check.py`, `w06/peek_search_results.py`; test: `tests/test_citations.py` | `uv run python -m rag.grounded`<br>`uv run python -m rag.quote_check`<br>`uv run python w06/cite_check.py` |
| w06d5 Where RAG breaks | `rag/diagnose.py`, `rag/acl.py`, `w06/chunk_peek.py` | `uv run python -m rag.diagnose`<br>`uv run python -m rag.acl` |
| w06d6 Build: improve your bot | `rag/ask.py` (the upgraded bot), `rag/ask_v1.py` (the first bot, from w05d7), `rag/compare.py`, `w06/log_peek.py` | `uv run python -m rag.ask`<br>`uv run python -m rag.compare --rerank`<br>`uv run python -m rag.smoke` |
| w06d7 Review | `w06/check_mini_rag.py`, `w06/mini_rag_ref.py` (write your own `w06/mini_rag.py`) | `uv run python w06/check_mini_rag.py` |
| w06d8 Frameworks | `fw/setup_envs.sh`, `fw/lc_rag.py`, `fw/li_rag.py`, `fw/compare.py`, `w06/li_defaults.py` | `zsh fw/setup_envs.sh` (once: creates `envs/langchain` and `envs/llamaindex`)<br>`uv run --project envs/langchain python -m fw.lc_rag "When does AutoPay run?"`<br>`uv run --project envs/llamaindex python -m fw.li_rag "When does AutoPay run?"`<br>`uv run python -m fw.compare` |
| w06d9 RAG beyond text | `rag_sql/make_db.py`, `rag_sql/guard.py`, `rag_sql/ask_sql.py`, `rag_sql/gold.jsonl`, `rag_sql/eval_sql.py`, `w06/topk_total.py`, `w06/wall_test.py`, `w06/table_chunks.py`, `w06/caption.py` | `uv add sqlglot` (once)<br>`uv run python -m rag_sql.make_db`<br>`uv run python -m rag_sql.eval_sql`<br>`uv run python w06/wall_test.py` |
| w06d10 Fresh answers | `rag/fresh_events.jsonl`, `rag/ingest_events.py`, `rag/acl_search.py`, `rag/cache_starter.py`, `rag/cache_probe.py`, `w06/threshold_sweep.py` | `uv run python -m rag.ingest_events`<br>`uv run python -m rag.cache_probe rag.cache_starter` (the starter leaks)<br>`uv run python -m rag.cache_probe`<br>`uv run python w06/threshold_sweep.py`<br>No model and no network: toy embeddings by default |
| w06d11 Ingest with a queue (optional) | `rag/pg_queue.py`, `rag/pg_worker.py`, `w06/two_workers.py`, `w06/crash_twice.py`, `w06/bad_file.py`, `w06/near_copies.py`; test: `tests/test_pg_queue.py` | `uv run python -m rag.pg_worker`<br>`uv run python w06/two_workers.py`<br>`uv run python w06/crash_twice.py`<br>`uv run python w06/bad_file.py`<br>`uv run python w06/near_copies.py` |
| w06d12 Graph search (optional) | `w06/walk_steps.py` (the rounds by hand, no database), `rag/graph_facts.py`, `rag/graph_store.py`, `rag/graph_search.py`, `rag/graph_extract.py`, `w06/two_hop_answers.py`, `w06/hub_cost.py`, `w06/fact_change.py`, `w06/code_graph.py`; test: `tests/test_graph.py` | `uv run python w06/walk_steps.py`<br>`uv run python -m rag.graph_search`<br>`uv run python w06/two_hop_answers.py`<br>`uv run python -m rag.graph_extract`<br>`uv run python w06/hub_cost.py`<br>`uv run python w06/fact_change.py`<br>`uv run python w06/code_graph.py llm.chat` |

Notes:

- Paid calls are optional. Everything runs on local Ollama models (`qwen3.5:4b`, `nomic-embed-text`). `LLM_PROVIDER=claude` switches the chat model where a lesson offers it.
- The two optional lessons write to their own Postgres schemas, `ingest_lab` and `graph_lab`. To remove them: `DROP SCHEMA ingest_lab, graph_lab CASCADE;` in `make psql`.
- Text with `$` or `!` goes in single quotes in zsh, as in the `self_query.py` line above.
- `fw/` code never runs in the main project. The tested LangChain and LlamaIndex packages need older Claude and OpenAI SDKs than `llm.py` uses, so each framework has its own uv project in `envs/`.
- `rag/log.jsonl` (written by `rag/ask.py`) and `rag_sql/billpay_report.db` (written by `make_db.py`) are made when you run the lessons. All data is fake.
- Commit at the end of each lesson: `git add -A && git commit -m "w06d6"`.
