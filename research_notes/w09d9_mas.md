# w09d9 Build a multi-agent system (LangGraph): research notes, checked 25 Oct 2026

## What are the current LangGraph multi-agent APIs and package statuses?

### Takeaway
LangGraph 1.2.17 (24 Oct 2026) is current. LangChain's docs now teach multi-agent as plain patterns (subagents-as-tools, handoffs, router, skills, custom workflow) built with `Command` and tools; `langgraph-supervisor` is "no longer actively maintained" and `langgraph-swarm` has not shipped since 0.1.0 (Dec 2025).

### Cited Findings
- langgraph 1.2.17, released 24 Oct 2026 — [PyPI langgraph](https://pypi.org/project/langgraph/)
- langgraph-supervisor 0.0.31, released 19 Nov 2025. README: "Note: We now recommend using the supervisor pattern directly via tools rather than this library for most use cases." — [PyPI langgraph-supervisor](https://pypi.org/project/langgraph-supervisor/)
- LangChain subagents page: "The langgraph-supervisor package is no longer actively maintained." It points users from `create_supervisor` to the subagents pattern. — [Subagents (LangChain docs)](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents)
- langgraph-swarm 0.1.0, released 4 Dec 2025. `create_swarm()` returns a `StateGraph` you must compile (with checkpointer); agents use `create_handoff_tool`; "The system remembers which agent was last active" (`active_agent`). No deprecation note on PyPI or the GitHub README. — [PyPI langgraph-swarm](https://pypi.org/project/langgraph-swarm/); [GitHub langgraph-swarm-py](https://github.com/langchain-ai/langgraph-swarm-py)
- Multi-agent patterns page lists: Subagents (main agent calls subagents as tools; "All routing passes through the main agent"), Handoffs (agents pass control via tool calls; state-driven), Skills, Router, Custom workflow. "At the center of multi-agent design is context engineering, deciding what information each agent sees." "Not every complex task requires this approach." Fits: context management, distributed development, parallel execution; and when "a single agent has too many tools and makes poor decisions about which to use." — [Multi-agent (LangChain docs)](https://docs.langchain.com/oss/python/langchain/multi-agent)
- Same page, call counts: one-shot "Buy coffee": Subagents 4 calls, Handoffs/Skills/Router 3. Repeat request: Subagents 4 again; Handoffs/Skills 2. "Stateful patterns (Handoffs, Skills) save 40-50% of calls on repeat requests." Multi-domain: Subagents 5 calls ~9K tokens; Handoffs 7+ calls ~14K+ tokens (sequential). — [Multi-agent (LangChain docs)](https://docs.langchain.com/oss/python/langchain/multi-agent)
- Subagents: built with `create_agent`, wrapped in `@tool` that calls `subagent.invoke(...)` and returns the last message. "each subagent invocation works in a clean context window"; "the supervisor only sees the final output". — [Subagents](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents)
- Handoffs: a handoff tool returns `Command(goto="sales_agent", update={"active_agent": ..., "messages": [last_ai_message, transfer_message]}, graph=Command.PARENT)`. A `ToolMessage` answering the tool call is required or "the conversation history becomes malformed". Pass "only these two messages, not the full subagent history"; summarize if more is needed. "Get this wrong and agents receive malformed conversation history or bloated context." — [Handoffs](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- `Command` fields: `update`, `goto`, `graph` (`Command.PARENT`), `resume`. Nodes returning Command must annotate `Command[Literal["node"]]`. Recursion limit: "Starting in version 1.0.6, the default recursion limit is set to 1000 steps"; set via `config={"recursion_limit": 5}`; raises `GraphRecursionError`; `RemainingSteps` managed value (from `langgraph.managed`) lets a node route to a finish node before the limit. — [Graph API (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/graph-api)
- Persistence: `InMemorySaver` loses checkpoints on restart; use `SqliteSaver` for dev and `PostgresSaver` (`PostgresSaver.from_conn_string(...)`, `.setup()`) for production; runs are scoped by `{"configurable": {"thread_id": ...}}`. — [Persistence (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/persistence)
- langgraph-checkpoint-sqlite 3.1.2, 12 Oct 2026; `SqliteSaver.from_conn_string(...)` as a context manager; set `LANGGRAPH_STRICT_MSGPACK=true` or `allowed_msgpack_modules` as a security step. — [PyPI langgraph-checkpoint-sqlite](https://pypi.org/project/langgraph-checkpoint-sqlite/)
- Interrupts: `interrupt(value)` in a node, resume with `Command(resume=...)` on the same `thread_id`; the node re-runs from the top on resume. — [Interrupts (LangGraph docs)](https://docs.langchain.com/oss/python/langgraph/interrupts) (from Week 9 notes)

### Inferences
- Teach the supervisor as a hand-built StateGraph node that returns `Command(goto=...)`. This avoids the unmaintained prebuilt and matches what the docs now teach.
- Verified locally (langgraph 1.2.17): `SqliteSaver(sqlite3.connect(path, check_same_thread=False))` works, as do `get_state`, `get_state_history`, `interrupt`, `Command(resume=...)`, and `GraphRecursionError` with `recursion_limit`.

### Gaps
- No official LangChain statement found on langgraph-swarm maintenance; only the release date.

## What does Anthropic's multi-agent research write-up teach?

### Takeaway
"How we built our multi-agent research system" (13 Jun 2025; Hadfield, Zhang, Lien, Scholz, Fox, Ford): lead agent plus parallel subagents; 90.2% better than single Opus 4 on an internal eval; multi-agent uses about 15x chat tokens; most failures were coordination failures fixed by better task descriptions.

### Cited Findings
- "outperformed single-agent Claude Opus 4 by 90.2% on our internal research eval"; "token usage by itself explains 80% of the variance"; agents ~4x tokens of chat; multi-agent ~15x. — [Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system)
- "Early agents made errors like spawning 50 subagents for simple queries"; "scouring the web endlessly for nonexistent sources"; "Without detailed task descriptions, agents duplicate work, leave gaps, or fail to find necessary information." — [Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system)
- "Agents are stateful and errors compound."; "minor changes cascade into large behavioral changes"; "we use rainbow deployments to avoid disrupting running agents". — [Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system)

### Inferences
- The handoff message is the "ticket": goal, inputs, expected output, limits. That is the main fix for duplicate work and gaps.

### Gaps
- None for this lesson.

## When not to use multiple agents?

### Takeaway
Course lessons w08d4 and w09d3 already cover this (Anthropic "Building effective agents", Google scaling study, Cognition). LangChain's own docs agree that "Not every complex task requires this approach."

### Cited Findings
- See w09d3 lesson and Week 9 notes: [Google scaling study](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/), [Cognition](https://cognition.com/blog/dont-build-multi-agents), [MAST](https://arxiv.org/html/2503.13657v3).

### Inferences
- For the bill-pay helper, the split is justified by different tools and permissions (read-only docs agent vs a payment agent with approval), not by parallelism.

### Gaps
- None.

## Addendum: JVM mapping (checked 25 Oct 2026)

### Takeaway
Temporal child workflows are the real JVM analog of worker agents; Temporal's own docs warn against using them only for code organization.

### Cited Findings
- "A Child Workflow Execution is a Workflow Execution that is spawned from within another Workflow in the same Namespace." Uses: partitioning large workloads (each child has its own Event History), a separate service on its own Workers, managing a single resource by ID. "There is no reason to use Child Workflows only for code organization." Parent Close Policy decides what happens to a child when the parent closes. — [Temporal child workflows](https://docs.temporal.io/child-workflows)
- LangChain4j agentic `supervisorBuilder()` and `AgenticScope` (experimental) — [LangChain4j agents](https://docs.langchain4j.dev/tutorials/agents) (from w09d8 notes)

### Inferences
- Offline test observation: wiring the real w08d8 `ask_agent` into the help node, its router labelled a help ticket that contained "pay my power bill" as an account question and called `billpay_schedule_payment`; passing `approve=lambda name, args: False` blocked it. Observed with scripted fake models only.

### Gaps
- None.
