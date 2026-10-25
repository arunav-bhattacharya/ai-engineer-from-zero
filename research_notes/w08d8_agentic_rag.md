# Agentic RAG (w08d8), researched 25 Oct 2026

## What vendors and practitioners recommend

### Takeaway
Everyone describes the same move: retrieval becomes a tool the model can call (or skip, or call again with a better query), usually with a router and a relevance or sufficiency check. Vendors also all say it is slower and costs more than a single pass, and recommend a hybrid: retrieve up front when cheap, let the agent search when needed.

### Cited Findings
- Anthropic (Sep 29, 2025): "just in time" context; agents keep references and load data at runtime with tools; "runtime exploration is slower than retrieving pre-computed data"; "the most effective agents might employ a hybrid strategy, retrieving some data up front for speed"; Claude Code uses glob and grep to retrieve files just in time — [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- Anthropic (Jun 13, 2025): "Traditional approaches using Retrieval Augmented Generation (RAG) use static retrieval"; their system "uses a multi-step search that dynamically finds relevant information". Scale effort to the query: "Simple fact-finding requires just 1 agent with 3-10 tool calls". Search strategy: "Start wide, then narrow down". Agents use about 4x the tokens of chat, multi-agent about 15x; token usage explains 80% of variance on BrowseComp — [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- Claude API: tools can return `search_result` blocks inside `tool_result` content, and Claude cites them (`search_result_location` with `source`, `title`, `cited_text`, indexes). A tool_result that has any `search_result` block must contain only `search_result` blocks; citations are all-or-nothing per request; Claude cites whole blocks — [Search results (Claude docs)](https://platform.claude.com/docs/en/build-with-claude/search-results)
- LangGraph's own agentic RAG tutorial: nodes `generate_query_or_respond` (model with retriever tool bound: answer directly or call the tool), `retrieve` (ToolNode), `rewrite_question`, `generate_answer`; `grade_documents` is a conditional edge that asks a model yes/no "relevant?" and routes to answer or rewrite — [Build a custom RAG agent (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/agentic-rag)
- Microsoft Azure AI Search "agentic retrieval": an LLM does query planning that breaks a complex query (with chat history) into focused subqueries; "All subqueries run simultaneously" (keyword, vector or hybrid), each is semantically reranked, results merged with optional references and an activity log. "Agentic retrieval adds latency compared to a single-query pipeline." Query planning and non-minimal reasoning effort are preview features (2026-08-01-preview API); `minimal` effort skips planning — [Agentic retrieval overview (Microsoft Learn)](https://learn.microsoft.com/en-us/Azure/search/agentic-retrieval-overview)
- LlamaIndex (May 29, 2025, Sourabh Desai): routing across many indexes with named, described sub-indexes; an "auto-routed" mode where "a lightweight agent" picks the retrieval mode; promotional ("Naive RAG is dead, agentic retrieval is the future") — [RAG is dead, long live agentic retrieval](https://www.llamaindex.ai/blog/rag-is-dead-long-live-agentic-retrieval)
- Weaviate (Nov 5, 2024): simplest agentic RAG is a router choosing which source to search; "agentic RAG turns retrieval into an iterative process"; limitations: "added latency and unreliability", agent may fail to complete the task — [What is agentic RAG (Weaviate)](https://weaviate.io/blog/what-is-agentic-rag)
- LangChain4j: `QueryRouter`, `DefaultQueryRouter` (all retrievers), `LanguageModelQueryRouter` (LLM decides), `DecisionModelQueryRouter` ("When none can, no retrieval is performed"), `ExpandingQueryTransformer`, `CompressingQueryTransformer`, `DefaultRetrievalAugmentor` — [LangChain4j RAG tutorial](https://docs.langchain4j.dev/tutorials/rag)
- Course notes already have: agentic RAG is the wrong choice for "low-latency needs, strict predictability, simple single-pass questions, or tight governance"; needs max-step limits, tool budgets, monitoring — [Analytics Vidhya RAG interview questions](https://www.analyticsvidhya.com/blog/2026/02/rag-interview-questions-and-answers/) (from w06 notes)

### Inferences
- For the course: the agent writes its own search queries from the whole conversation, so Week 6's standalone rewrite and multi-query become arguments of a tool call. A weak result (best cosine under MIN_SCORE) becomes a note that asks for one better query, instead of Week 6's flat refusal.
- Splitting sources into separate tools (policy docs vs FAQ) is the "router across indexes" idea in its simplest form.

### Gaps
- No vendor publishes hard numbers on agentic vs single-pass accuracy for customer support docs. Azure's page gives no quantitative relevance claim.

## Evidence: when agentic RAG helps or hurts

### Takeaway
Mixed. Multi-step retrieval helps multi-hop questions a lot (IRCoT, Adaptive-RAG). On ordinary single-hop questions, a well-tuned fixed pipeline matches or beats an agent at a fraction of the cost (Ferrazzi et al. 2026). Measure on your own test set.

### Cited Findings
- Ferrazzi, Cvjeticanin, Piraccini, Giannuzzi, "Is Agentic RAG worth it?" (arXiv 2601.07711, 12 Jan 2026). Enhanced fixed pipeline (semantic router, HyDE rewriting, reranker) vs GPT-4o agent with one RAG tool, on NQ, FiQA, FEVER, CQADupStack. Intent handling: agentic better on FiQA (98.8 vs 95.7 F1) and CQA-EN, much worse on FEVER (64.6 vs 87.9). Query rewriting NDCG@10 avg: naive 50.3, enhanced 52.8, agentic 55.6. Document refinement: agentic 43.9 vs enhanced 49.5 (repeated retrieval did not help; reranking did). Cost: agentic about 2.7x input tokens, 1.7x output, 1.5x time on FiQA; "systematically more expensive—up to 3.6 times more". Conclusion: "neither Enhanced nor Agentic RAG is universally superior"; "a well-optimized Enhanced RAG can match or exceed Agentic performance while remaining more efficient". Limits: one tool, agent code not released — [arXiv 2601.07711](https://arxiv.org/html/2601.07711v1)
- Trivedi et al., IRCoT (arXiv 2212.10509): retrieving once with the question is not enough for multi-step QA because what to retrieve depends on reasoning so far; interleaving retrieval with reasoning improves retrieval by up to 21 points and QA by up to 15 points (GPT-3) on HotpotQA, 2WikiMultihopQA, MuSiQue, IIRC — [IRCoT (arXiv)](https://arxiv.org/abs/2212.10509v1)
- Jeong et al., Adaptive-RAG (NAACL 2024): a small classifier predicts query complexity and picks no retrieval, single-step or multi-step; simple-query approaches "handle simple queries with unnecessary computational overhead" otherwise; claims better efficiency and accuracy — [Adaptive-RAG (ACL Anthology)](https://aclanthology.org/2024.naacl-long.389)
- Yan et al., CRAG (arXiv 2401.15884): a light retrieval evaluator scores documents; Correct / Incorrect / Ambiguous actions; falls back to web search when retrieval is bad; +7.0% PopQA and +15.4% Arc-Challenge over standard RAG (with SelfRAG-LLaMA2-7b) — [CRAG (arXiv)](https://arxiv.org/html/2401.15884v3)
- Google Research, sufficient context (blog May 14, 2025; paper Joren et al., ICLR 2025): "sufficient context" = context that "contains all the necessary information to provide a definitive answer"; LLM autorater classifies it with at least 93% accuracy; models hallucinate more than they abstain with insufficient context (Gemma incorrect answers 10.2% with no context to 66.1% with insufficient context); selective generation using the sufficiency label raises accuracy on answered questions by up to about 10% — [Google Research blog](https://research.google/blog/deeper-insights-into-retrieval-augmented-generation-the-role-of-sufficient-context/); [paper page](https://research.google/pubs/sufficient-context-a-new-lens-on-retrieval-augmented-generation-systems-2/)

### Inferences
- Teach: route simple questions to a cheap path; let the agent loop only where questions are multi-part or depend on account data. Always compare against the plain pipeline on the same test set, and count calls, tokens and seconds, not only accuracy.
- A "do I have enough?" check is the sufficient-context idea as one cheap model call; it is a judge and can be wrong, so cap it to one retry.

### Gaps
- No independent study found on agentic RAG for small, clean help-doc sets like the course's. Ferrazzi et al. is the closest and is a single preprint.
