# LangGraph hands-on (w08d9), researched 25 Oct 2026

## Versions (PyPI JSON API, fetched 25 Oct 2026; installed and imported)

### Takeaway
langgraph 1.2.17 (24 Oct 2026). Checkpointers ship as separate packages. langchain-anthropic 1.7.6 still pins `anthropic<2.0.0`, so installing it downgrades the course's anthropic 2.x SDK: use a separate virtual environment.

### Cited Findings
- langgraph 1.2.17, released 2026-10-24, Python >=3.10 — [PyPI langgraph](https://pypi.org/project/langgraph/)
- langgraph-checkpoint 4.3.0 (2026-10-12); langgraph-prebuilt 1.1.1 (2026-10-15); langgraph-checkpoint-sqlite 3.1.2 (2026-10-12); langgraph-checkpoint-postgres 3.2.0 (2026-10-14) — [PyPI langgraph-checkpoint-sqlite](https://pypi.org/project/langgraph-checkpoint-sqlite/) (others from pypi.org JSON API)
- langchain-anthropic 1.7.6 (2026-10-12) requires `anthropic<2.0.0,>=0.120.0`; anthropic latest is 2.3.0 (2026-10-23). Verified by pip: installing anthropic 2.3.0 alongside reports a conflict. — PyPI metadata (pip resolver output in this task)
- langchain-core 1.7.0; langchain 1.4.7; langsmith 0.14.12 — pypi.org JSON API

## Core APIs (docs, checked against the installed 1.2.17)

### Cited Findings
- Graph: `StateGraph(State)`, `add_node`, `add_edge`, `add_conditional_edges`, `START`, `END`, `compile(checkpointer=...)`. `MessagesState` has one `messages` key with the `add_messages` reducer, which appends, and replaces a message whose ID matches. `Command(update=..., goto=...)` updates state and routes in one return — [Graph API (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/graph-api)
- Recursion limit: "Starting in version 1.0.6, the default recursion limit is set to 1000 steps" (super-steps). Set it as a top-level config key `recursion_limit`, not inside `configurable`. Hitting it raises `GraphRecursionError` (`from langgraph.errors import GraphRecursionError`). A `RemainingSteps` managed value lets a node stop gracefully before the limit — [Graph API](https://docs.langchain.com/oss/python/langgraph/graph-api)
- Agent loop in the docs' own example: `llm.bind_tools(tools)`, an `llm_call` node, a hand-written `tool_node` that loops over `state["messages"][-1].tool_calls` and returns `ToolMessage`s, and a `should_continue` conditional edge — [Workflows and agents (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/workflows-agents). Prebuilt `ToolNode` and `tools_condition` still exist in `langgraph.prebuilt` (1.1.1, verified by import). `create_react_agent` is deprecated in favor of `langchain.agents.create_agent` (docstring in installed package; [LangChain v1 release notes](https://docs.langchain.com/oss/python/releases/langchain-v1) per w06d8 notes).
- Persistence: `from langgraph.checkpoint.memory import InMemorySaver`; config `{"configurable": {"thread_id": "..."}}`; in-memory checkpoints are lost on restart; use a database saver in production; keep thread_id under 255 chars for Postgres; checkpoints pile up, so prune — [Persistence (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/persistence)
- SQLite: `from langgraph.checkpoint.sqlite import SqliteSaver`; `with SqliteSaver.from_conn_string(":memory:") as checkpointer:` — [PyPI langgraph-checkpoint-sqlite](https://pypi.org/project/langgraph-checkpoint-sqlite/)
- Postgres: `pip install -U "psycopg[binary,pool]" langgraph langgraph-checkpoint-postgres`; `from langgraph.checkpoint.postgres import PostgresSaver`; `with PostgresSaver.from_conn_string(DB_URI) as checkpointer:`; call `checkpointer.setup()` the first time. `graph.get_state(config)`, `list(graph.get_state_history(config))`, `checkpointer.delete_thread(thread_id)`; `trim_messages` for trimming — [Add memory (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/add-memory)
- Streaming modes: `values`, `updates`, `messages` ((token, metadata) tuples with `langgraph_node`), `custom` (`get_stream_writer()`, also the way to stream a non-LangChain LLM), `checkpoints`, `tasks`, `debug`. `version="v2"` (LangGraph 1.1+): every chunk is a dict with `type`, `ns`, `data`; `invoke()` returns a `GraphOutput` with `.value` and `.interrupts` — [Streaming (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/streaming). Installed 1.2.17 also has `stream_events(version="v3")`, marked "experimental and may change" in its docstring.
- Interrupts: `interrupt(value)` in a node pauses; resume with `Command(resume=...)` on the same thread_id; "the runtime restarts the entire node from the beginning"; do not wrap in try/except; multiple interrupts matched "strictly index-based"; the resume value can carry edited arguments — [Interrupts (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/interrupts). (The page now shows `graph.stream_events(..., version="v3")` in examples; plain `invoke`/`stream` with `__interrupt__` still works in 1.2.17, verified by running.)
- Tracing: set `LANGSMITH_TRACING=true` and `LANGSMITH_API_KEY`; optional `LANGSMITH_PROJECT` (default project "default"); tags and metadata via config; anonymizers can mask sensitive data; off unless the env var is set — [Observability (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/observability)
- Agentic RAG tutorial for comparison — [Build a custom RAG agent](https://docs.langchain.com/oss/python/langgraph/agentic-rag)
- JVM: LangGraph4j, a community Java library "inspired by" LangGraph (not official LangChain), 1.9.6 (Oct 18, 2026), StateGraph, checkpoint savers (Postgres, SQLite, Redis and others), streaming, works with LangChain4j and Spring AI — [LangGraph4j (GitHub)](https://github.com/langgraph4j/langgraph4j). Koog (JetBrains) is the Kotlin-first option already covered in w09d6.

### Inferences
- Default recursion limit is now 1000, so the course must set its own low limit (for example 12) per run, the same lesson as Week 8's step cap.
- Keep `interrupt()` in a separate approve node with nothing before it but state reads, so the re-run on resume is harmless (w09d4 trap).
- Read `user_id` from `config["configurable"]`, out of band, the same as Week 8.

### Gaps
- Could not confirm whether a langchain-anthropic release supporting anthropic 2.x is planned.
- `stream_events(version="v3")` is experimental; not taught beyond a mention.

## Addendum: durability (installed langgraph 1.2.17 docstring of `Pregel.stream`)
- `durability` argument on `stream()`/`invoke()`: `"sync"` (persist before next step starts), `"async"` (default; persist while next step runs), `"exit"` (persist only when the graph exits). Source: docstring in the installed package, 25 Oct 2026 (the docs page for durable execution was not fetched).
- `StateSnapshot` fields in 1.2.17: values, next, config, metadata, created_at, parent_config, tasks, interrupts. `invoke(..., version="v2")` returns `GraphOutput` with `.value` and `.interrupts` (verified by running).
