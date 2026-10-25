# Frameworks: LangChain and LlamaIndex (research for w06d8, checked 2026-10-25)

## Current versions and core APIs

### Takeaway
LangChain is on 1.x (1.0 shipped Oct 2025; `langchain` 1.4.7 now) and is built around `create_agent` plus middleware, with old chains/retrievers moved to `langchain-classic`. LlamaIndex is still 0.x (`llama-index-core` 0.14.25) and keeps the Documents -> Nodes -> Index -> Retriever -> Query engine model, with Workflows as its orchestration layer.

### Cited Findings
- PyPI latest (fetched from pypi.org JSON API on 2026-10-25): langchain 1.4.7 (2026-10-21), langchain-core 1.7.0 (2026-10-22), langchain-classic 1.0.8 (2026-06-10), langchain-ollama 1.1.0, langchain-anthropic 1.7.6 (2026-10-12), langchain-openai 1.7.2, langchain-text-splitters 1.1.3, langgraph 1.2.17; llama-index / llama-index-core 0.14.25 (2026-09-21), llama-index-llms-ollama 0.11.0, llama-index-embeddings-ollama 0.10.0, llama-index-llms-anthropic 0.12.3, llama-index-llms-openai 0.8.3, llama-index-embeddings-openai 0.7.0, llama-index-workflows 2.26.1 — [PyPI langchain](https://pypi.org/project/langchain/), [PyPI llama-index-core](https://pypi.org/project/llama-index-core/)
- `create_agent` is "the new standard for building agents in LangChain, replacing `langgraph.prebuilt.create_react_agent`"; loop = call model, run chosen tools, stop when no tool calls — [LangChain v1 release notes](https://docs.langchain.com/oss/python/releases/langchain-v1)
- "Middleware is the defining feature of `create_agent`." Prebuilt: `PIIMiddleware`, `SummarizationMiddleware`, `HumanInTheLoopMiddleware`. Custom hooks: `before_agent`, `before_model`, `wrap_model_call`, `wrap_tool_call`, `after_model`, `after_agent` — [LangChain v1 release notes](https://docs.langchain.com/oss/python/releases/langchain-v1)
- Standard `content_blocks` property across providers (Anthropic, AWS, OpenAI, Google GenAI, Ollama) — [LangChain v1 release notes](https://docs.langchain.com/oss/python/releases/langchain-v1)
- v1 `langchain` namespace = `agents`, `messages`, `tools`, `chat_models` (`init_chat_model`), `embeddings` (`init_embeddings`). Moved to `langchain-classic`: legacy chains (`LLMChain`, `ConversationChain`), retrievers (incl. `MultiQueryRetriever`), indexing API, hub, `langchain-community` re-exports. Requires Python 3.10+ — [LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1)
- Building blocks for RAG: document loaders, text splitters, embedding models, vector stores, retrievers. Architectures: 2-step RAG ("Retrieval always happens before generation. Simple and predictable."), agentic RAG, hybrid — [LangChain retrieval docs](https://docs.langchain.com/oss/python/langchain/retrieval)
- Knowledge-base tutorial imports: `langchain_core.documents.Document`, `langchain_text_splitters.RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200, add_start_index=True)`, `langchain_ollama.OllamaEmbeddings`, `langchain_core.vectorstores.InMemoryVectorStore`, `similarity_search_with_score`, `as_retriever(search_type="similarity", search_kwargs={"k": 1})` — [LangChain semantic search tutorial](https://docs.langchain.com/oss/python/langchain/knowledge-base)
- LCEL / Runnables: not mentioned in the v1 migration guide. Verified locally: `langchain_core.runnables` still ships in langchain-core 1.7.0. The v1 docs center on `create_agent`. (No doc page found stating LCEL's official status.)
- LlamaIndex RAG stages: loading, indexing, storing, querying, evaluation. Concepts: Document = "container around any data source"; Node = "atomic unit of data in LlamaIndex" (a chunk); Connectors/Readers; Indexes; Retrievers; Routers; Node postprocessors (filter/rerank retrieved nodes); Response synthesizers — [LlamaIndex: Introduction to RAG](https://developers.llamaindex.ai/python/framework/understanding/rag/)
- Query engine = "an end-to-end flow that allows you to ask questions over your data"; chat engine = multi-turn; Workflow = "a specific event-driven abstraction" — [LlamaIndex high-level concepts](https://developers.llamaindex.ai/python/framework/getting_started/concepts/)
- Local starter: `Settings.llm = Ollama(model=..., request_timeout=360.0, context_window=8000)`, `SimpleDirectoryReader("data").load_data()`, `VectorStoreIndex.from_documents(...)`, `index.as_query_engine()`, `AgentWorkflow.from_tools_or_functions(...)` — [LlamaIndex local starter](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/)
- Workflows: "an event-driven, step-based way to control the execution flow"; `Workflow` subclass, `@step`, `StartEvent`/`StopEvent`, custom `Event`; standalone package `llama-index-workflows`, import `llama_index.core.workflow` — [LlamaIndex Workflows docs](https://developers.llamaindex.ai/python/llamaagents/workflows/)
- Feb 2026: "LlamaCloud is becoming LlamaParse"; company focus is agentic document processing (LlamaParse, LlamaExtract with page-level citations, LlamaAgents) — [LlamaIndex newsletter 2026-02-24](https://www.llamaindex.ai/blog/llamaindex-newsletter-2026-02-24)

### Verified locally (installed real packages, read class defaults)
- LlamaIndex `DEFAULT_SIMILARITY_TOP_K = 2` (Week 5 bot used 4).
- `llama_index.llms.anthropic.Anthropic` defaults: model `claude-2.1`, temperature 0.1, max_tokens 512. `llama_index.llms.openai.OpenAI` defaults: model `gpt-3.5-turbo`, temperature 0.1. So they send a temperature unless you change it.
- `llama_index.embeddings.ollama.OllamaEmbedding` has `query_instruction` / `text_instruction` (task prefixes for nomic-embed-text). `langchain_ollama.OllamaEmbeddings` has no prefix option.
- LangChain `ChatAnthropic` and `ChatOpenAI` temperature default None (not sent).
- Dependency pins: langchain-anthropic 1.7.6 requires `anthropic<2.0.0` (anthropic SDK 2.0.0 shipped 2026-10-21); llama-index-llms-openai 0.8.3 requires `openai<3` (openai SDK is 3.37.0). Installing them downgrades the SDKs. A separate venv avoids breaking `llm.py`.

### Gaps
- No official statement found on LCEL's long-term status in v1.
- LangChain 1.0 exact release date not on the release-notes page; Series B post (Oct 20, 2025) presents 1.0 releases.

## LangChain vs LangGraph vs LangSmith

### Takeaway
LangChain = high-level agent/RAG building blocks; LangGraph = low-level runtime under `create_agent`; LangSmith = commercial tracing/eval/deploy platform that also works without LangChain.

### Cited Findings
- "Use LangChain (`create_agent`) for a highly customizable harness"; LangGraph is "our low-level orchestration framework"; Deep Agents is "batteries-included"; "Use LangSmith to trace, debug, and evaluate agents built with any of these frameworks." `create_agent(model="openai:...", tools=[...], system_prompt=...)`; model strings use `provider:model` — [LangChain overview](https://docs.langchain.com/oss/python/langchain/overview)
- `create_agent` is built on LangGraph, so persistence, streaming, human-in-the-loop come built in — [LangChain v1 release notes](https://docs.langchain.com/oss/python/releases/langchain-v1)
- LangSmith env vars: `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`, optional `LANGSMITH_PROJECT`, `LANGSMITH_ENDPOINT` (EU). Non-LangChain code: `@traceable` decorator — [LangSmith observability quickstart](https://docs.langchain.com/langsmith/observability-quickstart)
- LlamaIndex tracing: `set_global_handler("<handler_name>")`; observability via the instrumentation module; integrations include OpenTelemetry, Arize Phoenix, Langfuse, MLflow, W&B Weave and more — [LlamaIndex observability](https://developers.llamaindex.ai/python/framework/module_guides/observability/)

## Strengths, criticisms, usage

### Takeaway
Frameworks save glue code and give many integrations; the long-running criticism is hidden prompts and churn. Usage numbers are large but company-reported.

### Cited Findings
- Series B, Oct 20, 2025: $125M at $1.25B; "langchain and langgraph" 90M monthly downloads combined; 35% of Fortune 500 use its services; LangSmith trace volume 12x YoY; promise of "no breaking changes until 2.0" — [LangChain Series B post](https://www.langchain.com/blog/series-b) (company-reported)
- Octomind removed LangChain in 2024: abstractions "made our code more difficult to understand and frustrating to maintain"; replaced with direct LLM client calls and small building blocks — [Octomind: Why we no longer use LangChain](https://octomind.dev/blog/why-we-no-longer-use-langchain-for-building-our-ai-agents)
- Thoughtworks Radar put LangChain in Hold (April 2024): "often obscures what is actually going on under the hood"; blip not on current edition — [Thoughtworks Radar: LangChain](https://www.thoughtworks.com/en-ca/radar/languages-and-frameworks/langchain) (dated; pre-1.0)
- Anthropic: frameworks "often create extra layers of abstraction that can obscure the underlying prompts"; "start by using LLM APIs directly"; "If you do use a framework, ensure you understand the underlying code." — [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

### Gaps
- Could not reach GitHub API or pypistats in this session for independent star/download counts.

## JVM picture

### Takeaway
LangChain4j is an independent Java framework (not a port). LlamaIndex has no JVM framework; only a generated REST client for LlamaCloud/LlamaParse.

### Cited Findings
- "LangChain4j is not a Java port of LangChain (Python)"; "API, internals, and release cycle are independent"; two levels: low-level components vs AI Services — [LangChain4j intro](https://docs.langchain4j.dev/intro)
- Quarkus `quarkus-langchain4j-easy-rag`: `quarkus.langchain4j.easy-rag.path`; on startup ingests all files (Apache Tika) into an in-memory embedding store and wires a retrieval augmentor; defaults max segment 300 tokens, overlap 30, max-results 5 — [Quarkus LangChain4j Easy RAG](https://docs.quarkiverse.io/quarkus-langchain4j/dev/easy-rag.html)
- Llama Cloud Java SDK (`ai.llamaindex:llama-cloud` 1.10.0, Java 8+, generated with Stainless): REST client for Parse/Extract/Classify/Split and index/retrieval APIs; not a port of the framework — [Llama Cloud Java API Library](https://developers.llamaindex.ai/reference/java/)
