# Week 5: RAG basics

Run everything from the repo root (`~/code/ai-from-zero-labs`). You need the Ollama app running with
`nomic-embed-text` and `qwen3.5:4b` (`make models`), `llm.py` from w03d1, and Postgres (`make up`).
w05d4 also uses Oracle (`make oracle`). All data here is fake.

| Lesson | Files | Commands |
|---|---|---|
| w05d1 Why RAG | `w05/why_rag.py`, `w05/rag_by_hand.py`, `w05/context_limit.py`, `w05/size_check.py`, `w05/find_steps.py` | `uv run python w05/why_rag.py`<br>`uv run python w05/rag_by_hand.py "How much is the late fee?"`<br>`uv run python w05/context_limit.py`<br>`uv run python w05/size_check.py .venv`<br>`uv run python w05/find_steps.py` |
| w05d2 Loading and chunking docs | `w05/make_sample_docs.py`, `w05/sample_docs/`, `w05/corpus_stats.py`, `w05/chunkers.py`, `w05/blur.py`, `w05/header_effect.py`, `w05/chunk_steps.py` | `uv run python w05/make_sample_docs.py`<br>`uv run python w05/corpus_stats.py w05/sample_docs`<br>`uv run python w05/chunkers.py w05/sample_docs/disputes.md`<br>`uv run python w05/blur.py`<br>`uv run python w05/chunk_steps.py` |
| w05d3 Embedding models | `w05/embed_compare.py`, `w05/embed_cost.py`, `w05/mini_bench.py`, `w05/two_models_steps.py` | `ollama show nomic-embed-text`<br>`uv run python w05/embed_compare.py`<br>`uv run python w05/mini_bench.py`<br>`uv run python w05/two_models_steps.py` |
| w05d4 Vector databases | `w05/graph_steps.py`, `w05/numpy_speed.py`, `w05/pgvector_toy.sql`, `w05/filter_demo.sql`, `w05/pg_store.py`, `w05/oracle_vectors.sql`, `w05/oracle_index.sql` | `uv run python w05/graph_steps.py`<br>`docker compose exec -T postgres psql -U course -d course < w05/pgvector_toy.sql`<br>`uv run python w05/pg_store.py`<br>`make oracle`<br>`docker compose exec -T oracle sqlplus -s course/course@FREEPDB1 < w05/oracle_vectors.sql` |
| w05d5 Similarity search | `w05/score_steps.py`, `w05/similarity.py`, `w05/dot_vs_cos.py`, `w05/recall.sql` | `uv run python w05/score_steps.py`<br>`uv run python w05/similarity.py`<br>`docker compose exec -T postgres psql -U course -d course < w05/recall.sql` |
| w05d6 Build: first RAG bot, part 1 | `rag/make_docs.py`, `rag/ingest.py`, `rag/retrieve.py` | `uv run python -m rag.make_docs`<br>`uv run python -m rag.ingest`<br>`uv run python -m rag.retrieve "When does AutoPay run?"` |
| w05d7 Build: first RAG bot, part 2 | `rag/ask.py`, `rag/smoke.py`, `w05/check_cites.py` | `uv run python -m rag.ask "Can I pay with a credit card?"`<br>`uv run python -m rag.smoke`<br>`uv run python w05/check_cites.py` |
| w05d8 Shrinking vectors | `w05/shrink_steps.py`, `w05/vector_sizes.py`, `w05/shrink_index.py`, `w05/pq_toy.py` | `uv run python w05/shrink_steps.py`<br>`uv run python w05/vector_sizes.py`<br>`uv run python w05/shrink_index.py --rows 50000 --oversample 10`<br>`uv run python w05/pq_toy.py` |
| w05d9 Inside a vector database | `w05/delete_steps.py`, `w05/segment_sim.py`, `w05/store_sizer.py` | `uv run python w05/delete_steps.py`<br>`uv run python w05/segment_sim.py --delete 0.05 --update 0`<br>`uv run python w05/store_sizer.py --shards 4 --copies 2` |

- The bot lives in `rag/` at the repo root. The Better RAG and Evals sections, and the capstone, build on it in place.
- `rag/docs/` and `rag/index/` are made by the scripts. Rebuild them any time with `make_docs` and `ingest`.
- To switch the chat model: `LLM_PROVIDER=claude uv run python -m rag.ask "..."`. The embedding model stays
  the one recorded in `rag/index/meta.json`.
- Commit at the end of each lesson: `git add -A && git commit -m "w05d6"`.
