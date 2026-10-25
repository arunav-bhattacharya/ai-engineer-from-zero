# w06d9 RAG beyond text: tables, SQL and images (+ w05d5 ANN deeper). Checked 2026-10-25.

## Text-to-SQL benchmarks: where are they now?

### Takeaway
Classic benchmarks look nearly solved by agent systems, but realistic enterprise ones are far harder; leaderboards are self-reported and change monthly, so teach "measure on your own gold set".

### Cited Findings
- Spider 2.0: 632 real enterprise workflow problems, BigQuery/Snowflake etc., schemas often over 1,000 columns. ICLR 2025 Oral. Latest abstract: o1-preview agent solves 21.3%, vs 91.2% on Spider 1.0 and 73.0% on BIRD. — [arXiv 2411.07763](https://arxiv.org/abs/2411.07763)
  - Conflict: the leaderboard site quotes an earlier version: o1-preview 17.1%, GPT-4o 10.1% (86.6% on Spider 1.0). — [spider2-sql.github.io](https://spider2-sql.github.io/)
- Variants: Spider 2.0-Snow 547 (Snowflake), Spider 2.0-Lite 547 (BigQuery 214, Snowflake 198, SQLite 135), Spider 2.0-DBT 68 (DuckDB). 2026-08-12 news: Snowflake eval account suspended. — [GitHub xlang-ai/Spider2](https://github.com/xlang-ai/Spider2)
- Leaderboard (Oct 2026, no dates per entry): Snow top 96.70 (Genloop Sentinel Agent v2 Pro); Lite top 76.23 (Tianqiong Data Agent + GLM 5.2); DBT top 65.6 (SignalPilot Agent). — [spider2-sql.github.io](https://spider2-sql.github.io/)
- BIRD: 12,751 question-SQL pairs, 95 databases, 33.4 GB, 37+ domains. Main metric EX (execution accuracy); R-VES efficiency metric; human EX 92.96. Top overall test EX 83.40 (AskData, Oct 22 2026); top single model Gemini-SQL2 80.04 (Jun 3 2026). Newer: BIRD-Interact best 16.33% success; LiveSQLBench; BIRD-Critic. Mini-Dev 500 examples (SQLite/MySQL/PostgreSQL). — [bird-bench.github.io](https://bird-bench.github.io/)

### Inferences
- Gap between ~83 (BIRD) and humans 93, and between Lite ~76 and real interactive tasks (~16%) shows that hard parts are schema linking, messy values and ambiguity, not SQL syntax.

### Gaps
- No independent audit of leaderboard entries; most are company submissions.

## Oracle Select AI and Postgres angle

### Takeaway
Select AI is real and current: `SELECT AI showsql|runsql|narrate|explainsql ...` via an AI profile from `DBMS_CLOUD_AI`. Documented for Oracle AI Database 26 and Autonomous; capability varies by release.

### Cited Findings
- Actions: runsql (default), showsql, explainsql, narrate, chat, showprompt, summarize, feedback (26ai only), translate, agent. Profile via `EXEC DBMS_CLOUD_AI.SET_PROFILE('...')`; without it you get ORA-00923. AI keyword works only in SELECT; no PL/SQL, DDL, DML. Docs warn generated SQL may fail or return wrong results; descriptive names and column comments improve results; narrate sends table data to the LLM and a DBA can disable it. — [Oracle 26 Select AI: AI keyword](https://docs.oracle.com/en/database/oracle/oracle-database/26/selai/use-ai-keyword-enter-prompts.html)
- Deployments listed: Autonomous AI Database (Serverless, Dedicated, Cloud@Customer) and "Oracle AI Database 26ai and Oracle Database 19c", with a capability matrix. For SQL generation, "the database does not provide table or view contents" (only metadata, comments). Warning that generated SQL can compromise security. — [About Select AI](https://docs.oracle.com/iaas/autonomous-database-serverless/doc/select-ai-about.html)
- Postgres 18 is current (18.6 docs). `default_transaction_read_only` controls default read-only status of new transactions (default off). `statement_timeout` aborts statements over the time (0 = off); don't set it globally in postgresql.conf. — [Postgres client config](https://www.postgresql.org/docs/current/runtime-config-client.html)

### Inferences
- `default_transaction_read_only` is a default a session can change, so the real wall is a role with only SELECT grants on chosen views.

## Safe SQL execution tools

### Cited Findings
- sqlglot 30.24.0 (Oct 20 2026). `parse_one(sql, read=dialect)`, `find_all(exp.Table)`, `ParseError`. README: parser is lenient; "SQLGlot is a transpiler, not a validator", so SQL that parses can still fail in the engine. — [PyPI sqlglot](https://pypi.org/project/sqlglot/)
- SQLite URI `mode=ro` opens read-only. — [SQLite URI filenames](https://www.sqlite.org/uri.html)
- Python sqlite3: `set_authorizer` callback returns SQLITE_OK / SQLITE_DENY / SQLITE_IGNORE; `set_progress_handler(fn, n)` non-zero return aborts query with DatabaseError; `interrupt()` from another thread. — [Python sqlite3 docs](https://docs.python.org/3/library/sqlite3.html)
- LangChain4j `SqlDatabaseContentRetriever` (experimental, `langchain4j-experimental-sql`): docs say "dangerous to use! Do not ever use this in production!", DB user must have very limited READ-ONLY permissions; options dataSource, sqlDialect, databaseStructure (else all tables visible), chatModel, maxRetries (error sent back to LLM, default 0). — [LangChain4j javadoc](https://docs.langchain4j.dev/apidocs/dev/langchain4j/experimental/rag/content/retriever/sql/SqlDatabaseContentRetriever.html)
- jOOQ parser available from `DSLContext.parser()`, in all editions including Open Source. — [jOOQ manual: SQL parser](https://www.jooq.org/doc/latest/manual/sql-building/sql-parser/)

### Gaps
- Exact jOOQ parse method names not confirmed on that page (say "check the docs").

## Multimodal RAG and tables in documents

### Takeaway
Two routes: parse pages to text (tables as markdown/HTML, captions for images) or embed page images directly (ColPali family). Visual retrievers lead on ViDoRe V3, but cost more storage and compute.

### Cited Findings
- ColPali: embeds page images with a VLM into multi-vector embeddings, late interaction matching; outperforms text-extraction pipelines on ViDoRe while simpler and faster; arXiv v6 2025-02-28 (ICLR 2025 poster). — [arXiv 2407.01449](https://arxiv.org/abs/2407.01449); [ICLR 2025 page](https://iclr.cc/virtual/2025/poster/28336)
- vidore org models: ColPali v1.3, ColQwen2 v1.0, ColQwen2.5 v0.2, ColSmol 256M/500M, ModernVBERT. — [huggingface.co/vidore](https://huggingface.co/vidore)
- ViDoRe V3 (Jan 2026, v2 Apr 2026): 10 datasets, ~26,000 pages, 3,099 human-verified queries in 6 languages. Visual retrievers beat textual ones; late interaction and textual reranking help; models still struggle with non-textual elements; hybrid or visual contexts improve generation. — [arXiv 2601.08620](https://arxiv.org/abs/2601.08620)
- CLIP: trained on 400 million image-text pairs to match images with captions; zero-shot. — [arXiv 2103.00020](https://arxiv.org/abs/2103.00020)
- Cohere Embed v4 (Apr 15 2025): text, images, mixed input in one embedding; 128k context; Matryoshka dims 256/512/1024/1536. — [Cohere changelog](https://docs.cohere.com/v2/changelog/embed-multimodal-v4)
- voyage-multimodal-3.5 current: interleaved text, images, video; screenshots of PDFs, slides, tables; 32k tokens; dims 1024 default, 256/512/2048. — [Voyage multimodal docs](https://www.mongodb.com/docs/voyageai/models/multimodal-embeddings/)
- Docling (MIT): parses PDF/DOCX/PPTX/XLSX/HTML/images; layout, reading order, table structure, OCR; exports Markdown, HTML, lossless JSON, DocTags; chart understanding to tables. `DocumentConverter().convert(src).document.export_to_markdown()`. — [GitHub docling](https://github.com/docling-project/docling)
- Claude PDFs: each page sent as image plus extracted text; ~1,500-3,000 text tokens per page plus image tokens. — [Claude PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support) (from w11 notes)
- Ollama vision models take images (e.g. gemma4). — [Ollama vision](https://docs.ollama.com/capabilities/vision)

### Gaps
- No verified per-page storage numbers for ColPali in this pass; describe qualitatively (many vectors per page).

## ANN algorithms (w05d5 deeper)

### Cited Findings
- HNSW: multi-layer proximity graphs over nested subsets; top layer random with exponentially decaying probability; search starts from upper layer; logarithmic scaling. — [arXiv 1603.09320](https://arxiv.org/abs/1603.09320)
- FAISS: HNSW `M` (more accurate, more memory), efConstruction/efSearch; IVF `nlist` about C*sqrt(n), C~10, `nprobe` at query time, training sets centroids; LSH `nbits`, ceil(nbits/8) bytes; PQ `M` subquantizers, `nbits` 8/12/16, ceil(M*nbits/8) bytes; IVFPQ combines. Flat is brute force. — [FAISS wiki: indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- pgvector: HNSW m 16, ef_construction 64, hnsw.ef_search 40; IVFFlat lists rows/1000 (<=1M), sqrt(rows) above; probes 1; halfvec, binary_quantize with rerank. Install instructions show v0.8.7. — [pgvector README](https://github.com/pgvector/pgvector)
- Oracle HNSW: NEIGHBORS (or M) 2..2048, EFCONSTRUCTION, TARGET ACCURACY; example NEIGHBORS 40, EFCONSTRUCTION 500. — [Oracle HNSW syntax](https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/hierarchical-navigable-small-world-index-syntax-and-parameters.html)
- Oracle IVF: NEIGHBOR PARTITIONS; query time `FETCH APPROXIMATE FIRST n ROWS ONLY WITH TARGET ACCURACY 90` or `WITH TARGET ACCURACY PARAMETERS (NEIGHBOR PARTITION PROBES 10)`. — [Oracle IVF syntax](https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/inverted-file-flat-index-creation-syntax-and-parameters.html); [Oracle approximate search using IVF](https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/approximate-search-using-ivf.html)

### Gaps
- PQ original paper page (inria HAL) blocked by bot protection; cite FAISS wiki instead.
- w05d4 says pgvector newest 0.8.6; README install now shows 0.8.7 (not my lane).

## Addendum: Postgres row-level security (for scoping views per customer)
- Row security policies restrict, per user, which rows normal queries return; enable with `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`; example `CREATE POLICY user_policy ON users USING (user_name = current_user)`; default deny when enabled with no policy. — [Postgres row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- sqlglot (postgres dialect) parses `WITH x AS (DELETE ... RETURNING *) SELECT * FROM x` as a Select containing a Delete node, so a walk over the tree catches it (tested locally, sqlglot 30.24.0).
