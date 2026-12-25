# Gaps in Weeks 4 to 8 (checked October 25, 2026)

## DSPy and automated prompt tuning (w04d5)

### Takeaway
DSPy 3.4.1 (Oct 12, 2026) is current. It turns a task into signatures and modules, then optimizers (MIPROv2, GEPA, SIMBA and others) tune instructions and demos against a metric. Search optimizers cost real money and need a dev set plus a metric.

### Cited Findings
- Latest dspy on PyPI is 3.4.1, released Oct 12, 2026; 3.4.0 on Sep 25, 2026; 3.3.0 Aug 3, 2026; 3.0.4 Nov 10, 2025. — [PyPI dspy](https://pypi.org/project/dspy/)
- Docs describe DSPy as "a Python framework for building AI systems" and "programming, rather than prompting, language models"; examples show `dspy.LM("openai/gpt-5.4-nano")`, class signatures with `dspy.InputField()` / `dspy.OutputField()`, and `dspy.ChainOfThought("article -> claims: list[str]")` inside a `dspy.Module`. — [DSPy docs](https://dspy.ai/current/)
- Inline signature: `dspy.Predict("location, mood -> haiku")`; typed fields allowed; "Naming is the cheapest optimization in DSPy." — [Expanding signatures](https://dspy.ai/current/getting-started/expanding-signatures/)
- A metric is "a Python function that scores a single prediction"; `dspy.Evaluate(devset=val, metric=...)`. Example splits 800 rows 75/12.5/12.5. — [Metrics](https://dspy.ai/current/getting-started/metrics/)
- Optimizer guide: BootstrapFewShot "the safe first try"; MIPROv2 "State of the art when both instructions and demos need tuning together" (costly); GEPA wins on prompt-only "when you have a strong reflection LM and a feedback-shaped metric"; SIMBA targets failures; "GEPA and MIPROv2 can spend hundreds of dollars in LM calls on a single run"; finetuning lift "usually small and sometimes negative"; demo-tuning may overfit, so lean to instruction tuning with a small or skewed eval set; compile once per program version and save. — [Optimizers: choosing one](https://dspy.ai/current/diving-deeper/choosing-an-optimizer/)
- GEPA needs a metric that can return text feedback, a trainset, a small valset (omitting it reuses trainset and risks overfitting), a separate test set, and a reflection LM; `auto="light"` evaluates about six candidates. — [GEPA optimization](https://dspy.ai/current/getting-started/gepa-optimization/)
- GEPA paper: beats GRPO by 6% on average (up to 20%) with up to 35x fewer rollouts, and beats MIPROv2 by over 10%. arXiv 2507.19457 (v2 Feb 2026). — [arXiv](https://arxiv.org/abs/2507.19457)
- A five-use-case study found gains vary by task (46.2% to 64.0% on one, minor on others) and the optimized prompt did not help when moved to a cheaper model. — [arXiv 2507.03620](https://arxiv.org/abs/2507.03620)
- Older criticism (Feb 2024): a "minimal" DSPy example made hundreds of hidden calls. — [Hamel Husain, Show me the prompt](https://hamel.dev/blog/posts/prompt/)

### Inferences
- Optimized prompts are tied to the model and data they were tuned on; treat them as a new prompt version with the usual golden set and review.

### Gaps
- Could not open the "Setting up DSPy" page (site error), so exact `dspy.configure` usage was not re-confirmed; the lesson avoids exact setup code.

## Dedicated vector databases (w05d4)

### Takeaway
Qdrant 1.19 (Aug 2026) and Milvus 3.0 (Jul 2026) are current self-hosted engines; Pinecone, Qdrant Cloud and Amazon S3 Vectors are managed options.

### Cited Findings
- Qdrant 1.19 post dated Aug 5, 2026: TurboQuant 4-bit storage, memory tiers, per-tenant IDF for BM25, filtering additions. Latest patch v1.19.2 (Oct 5). — [Qdrant blog](https://qdrant.tech/blog/qdrant-1.19.x/); [releases](https://github.com/qdrant/qdrant/releases)
- Qdrant multitenancy: one collection with a tenant payload index (`is_tenant=true`), tiered multitenancy that isolates large tenants in their own shards. — [Qdrant multitenancy guide](https://qdrant.tech/documentation/guides/multiple-partitions/)
- Qdrant Cloud: "managed Qdrant database clusters" on AWS, GCP and Azure. — [Qdrant Cloud docs](https://qdrant.tech/documentation/cloud/)
- Milvus 3.0.0 released Jul 29, 2026 (marked Latest); 2.6.x patches continue. — [Milvus releases](https://github.com/milvus-io/milvus/releases)
- Pinecone: namespaces per tenant, metadata filtering, dense, sparse and hybrid search, integrated embedding and reranking, dedicated read nodes, BYOC. — [Pinecone docs](https://docs.pinecone.io/guides/get-started/overview)
- Amazon S3 Vectors GA Dec 2, 2025: up to 2 billion vectors per index, about 100 ms for frequent queries and under 1 s for infrequent ones, "up to 90%" lower cost; integrates with Bedrock Knowledge Bases and OpenSearch. — [AWS announcement](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-s3-vectors-generally-available/)

### Gaps
- Comparison blogs found were low quality; the "when to switch" guidance is reasoning from vendor docs plus the existing w05 note (pgvector for Postgres shops under about 10M vectors).

## Synthetic retrieval test sets from chunks (w07d6)

### Takeaway
Generate questions per chunk so the gold chunk is known, filter for realism and copied wording, and validate against real queries; naive synthetic queries inflate scores.

### Cited Findings
- FAQ: extract facts from docs, generate questions, use the source as the label; "without manual annotation." — [Evals FAQ, RAG](https://hamel.dev/blog/posts/evals-faq/how-should-i-approach-evaluating-my-rag-system.html)
- Evals skill: for each chunk, extract a fact and write a question "answerable only from that fact"; rate realism with few-shot LLM scoring and keep 4 to 5 out of 5; adversarial questions that use distractor chunks' words; warns against "Overfitting to synthetic evaluation data" and says to validate against real user queries. — [evaluate-rag SKILL.md](https://raw.githubusercontent.com/hamelsmu/evals-skills/main/skills/evaluate-rag/SKILL.md); repo moved to [ai-evals-course/evals-skills](https://github.com/ai-evals-course/evals-skills)
- Chroma Generative Benchmarking (Apr 7, 2025): filter documents with an aligned LLM judge, generate one query per document using real example queries for style; naive queries gave higher recall than real ones ("could misleadingly suggest better performance"), e.g. text-embedding-3-small recall@10 0.439 real vs 0.530 generated; model rankings mostly preserved. — [Chroma report](https://trychroma.com/research/generative-benchmarking)
- Jason Liu: generate synthetic questions from chunks with few-shot examples, store question and chunk id pairs, check retrieval. — [Low-hanging fruit for RAG search](https://jxnl.co/writing/2024/05/11/low-hanging-fruit-for-rag-search)

### Inferences
- Margin of error at p = 0.8: about 11 points at n = 50 and about 2.5 points at n = 1,000 (normal approximation, our arithmetic).

## Thread persistence (w08d6)

### Cited Findings
- OpenAI Agents SDK sessions: `SQLiteSession("conversation_123")`, SQLAlchemy/Postgres, Redis and encrypted backends; `SessionSettings(limit=N)`; `clear_session()` and `pop_item()`. — [Agents SDK sessions](https://openai.github.io/openai-agents-python/sessions/)
- LangGraph: checkpointers persist a thread's state, keyed by `thread_id` in config; `PostgresSaver`; suggests a cron job to delete checkpoints older than N days. — [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
- GDPR Article 17: the controller must "erase personal data without undue delay" when a ground applies. — [GDPR Art. 17](https://gdpr-info.eu/art-17-gdpr/)
