# Multi-agent frameworks: CrewAI and AutoGen (w09d8), researched 25 October 2026

## 1. What is AutoGen's status, and what should new projects use?

### Takeaway
AutoGen is in maintenance mode. Microsoft Agent Framework (MAF) is its official successor (merging AutoGen and Semantic Kernel), reached 1.0 for .NET and Python in early April 2026, and is the recommended path for new projects. AG2 is a separate, community-run fork that has since rebuilt itself (AG2 v1.0) and is not a drop-in upgrade from classic AutoGen. Teach MAF; show AutoGen 0.7 briefly for reading old code and interview questions.

### Cited Findings
- AutoGen README: "AutoGen is now in maintenance mode." "It will not receive new features or enhancements and is community managed going forward." "New users should start with Microsoft Agent Framework." Existing users "are encouraged to migrate" with the migration guide. — [microsoft/autogen README](https://github.com/microsoft/autogen)
- Last AutoGen packages on PyPI: `autogen-agentchat`, `autogen-core`, `autogen-ext` 0.7.5, uploaded 30 Sep 2025. `pyautogen` 0.10.0 (15 Jul 2025) is a "Proxy package for autogen-agentchat". — [PyPI autogen-agentchat](https://pypi.org/project/autogen-agentchat/), [PyPI pyautogen](https://pypi.org/project/pyautogen/) (checked via the PyPI JSON API)
- MAF 1.0 blog post (3 April 2026, Shawn Henry): "the production-ready release: stable APIs, and a commitment to long-term support"; 1.0 "for both" .NET and Python; goal was to "unify the enterprise-ready foundations of Semantic Kernel with the innovative orchestrations of AutoGen". Stable patterns: "sequential, concurrent, handoff, group chat, and Magentic-One". "All patterns support streaming, checkpointing, human-in-the-loop approvals, and pause/resume for long-running workflows." Preview (not stable): DevUI, Foundry hosted agents, AG-UI/CopilotKit/ChatKit, Skills, GitHub Copilot SDK and Claude Code SDK integrations, Agent Harness; A2A 1.0 "coming soon". — [Microsoft Agent Framework Version 1.0](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)
- MAF overview: "The Agent Framework is the direct successor, created by the same teams." "Agent Framework is the next generation of both Semantic Kernel and AutoGen." Advice: "If you can write a function to handle the task, do that instead of using an AI agent." Languages listed: .NET, Python, Go; "The Agent Framework for Go is in public preview." Providers include Foundry, Anthropic, Azure OpenAI, OpenAI, Ollama. — [Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/)
- PyPI: `agent-framework` 1.23.0 (22 Oct 2026); first beta 1.0.0b251001 (1 Oct 2025); 1.0.0 uploaded 2 Apr 2026. Sub-packages: `agent-framework-core` 1.23.0, `agent-framework-orchestrations` 1.4.0, `agent-framework-openai` 1.17.0; `agent-framework-ollama` and `agent-framework-anthropic` still beta (1.0.0b261022). — [PyPI agent-framework](https://pypi.org/project/agent-framework/) (JSON API)
- .NET package `Microsoft.Agents.AI`; Python `pip install agent-framework`. — [microsoft/agent-framework README](https://github.com/microsoft/agent-framework)
- Migration mapping: `AssistantAgent` -> `Agent(name, client, instructions, tools)`; `RoundRobinGroupChat` -> `SequentialBuilder`; `MagenticOneGroupChat` -> `MagenticBuilder(max_round_count, max_stall_count, max_reset_count)`; `GraphFlow` -> `WorkflowBuilder`. The guide lists `SelectorGroupChat` and Swarm under "future patterns" and says AutoGen HITL "requires custom implementations outside the framework". Conflict: the guide is older than the current group chat docs, which do have `GroupChatBuilder`. — [Migration guide from AutoGen](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/); [Group chat orchestration](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/group-chat)
- Group chat (Python): `from agent_framework.orchestrations import GroupChatBuilder, GroupChatState`; `GroupChatBuilder(participants=[...], selection_func=..., termination_condition=..., ...)` or `orchestrator_agent=` (an LLM picks speakers). Docs say the LLM-orchestrator variant should keep a `termination_condition` as a hard limit "just in case". Tool-control content is filtered before broadcast; Python keeps only text for non-user messages in shared history. — [Group chat orchestration](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/group-chat)
- Tool approval: `@tool(approval_mode="always_require")`; check `result.user_input_requests`; reply with `to_function_approval_response(True/False)` in the same session. Responses are bound to the pending request in the same `AgentSession` unless you disable that. — [Tool approval](https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval)
- Verified in installed code (agent-framework-core 1.23.0): `OpenAIChatClient` is the Responses client; `OpenAIChatCompletionClient` is Chat Completions (what Ollama speaks) and takes `model`, `base_url`, `api_key`, `function_invocation_configuration`. `FunctionInvocationConfiguration` has `max_iterations` (default 40, model round trips), `max_function_calls`, `max_duration_seconds`. `GroupChatBuilder` takes `max_rounds`, `checkpoint_storage`, `output_from`, and has `.with_request_info()` for human review after each agent turn. `@tool` has `max_invocations`. (Local inspection, no URL.)
- AG2: "AG2 (formerly AutoGen)", maintained "by a dynamic group of volunteers from several organizations"; classic `autogen.*` code moved to `ag2ai/ag2-classic`; AG2 v1.0 imports as `ag2` and "is not a drop-in upgrade from Classic". PyPI `ag2` 1.2.1 (21 Oct 2026). — [ag2ai/ag2 README](https://github.com/ag2ai/ag2), [PyPI ag2](https://pypi.org/project/ag2/)
- AutoGen 0.7.5 API (verified locally): `RoundRobinGroupChat`, `SelectorGroupChat`; conditions `MaxMessageTermination`, `TextMentionTermination(text, sources=None)`, `TokenUsageTermination`, `TimeoutTermination`, `HandoffTermination`, `ExternalTermination` etc., combined with `|` and `&`; `AssistantAgent(..., max_tool_iterations=, reflect_on_tool_use=)`.

### Inferences
- For a new Python or .NET project in late 2026, "use AutoGen" means "use Microsoft Agent Framework". AutoGen concepts (agents, group chat, termination conditions) carry over; names change.
- Java is not on MAF's list, so it is not a JVM option.

### Gaps
- Could not read NuGet (blocked) for the current .NET `Microsoft.Agents.AI` version.
- No exact GA wording ("generally available") found; the 1.0 post says "production-ready".

## 2. CrewAI today

### Takeaway
CrewAI 1.15.30 (24 Oct 2026) is a standalone Python framework. Crews are teams of role-playing agents doing tasks (sequential or hierarchical process); Flows are event-driven code with state that can call crews, and the docs advise starting production apps with a Flow. The hosted platform is CrewAI AMP. Main criticisms: hidden prompts, the hierarchical manager, extra hidden LLM calls (memory), telemetry on by default.

### Cited Findings
- PyPI `crewai` 1.15.30, uploaded 24 Oct 2026, Python >=3.10,<3.14. — [PyPI crewai](https://pypi.org/project/crewai/)
- Flows are "the backbone of your AI application"; crews are "the 'teams' that do the heavy lifting"; advice: start production apps with a Flow and use a Crew in a Flow step when a task needs autonomy. — [CrewAI introduction](https://docs.crewai.com/en/introduction)
- Flows: `@start()`, `@listen()`, `@router()`, `or_`/`and_`; structured (Pydantic) or dict state; `@persist` (SQLite default); `@human_feedback` (needs 1.8.0+). — [CrewAI Flows](https://docs.crewai.com/en/concepts/flows)
- Processes: sequential runs tasks in list order and passes output as context; hierarchical needs `manager_llm` or `manager_agent`; the manager plans, delegates and validates. — [CrewAI processes](https://docs.crewai.com/en/concepts/processes)
- Agent attributes: docs say `max_iter` default 20, `max_retry_limit` 2, `allow_delegation` False. Conflict: installed 1.15.30 code has `max_iter` default 25. — [CrewAI agents](https://docs.crewai.com/en/concepts/agents); local inspection.
- Task: `human_input` "Whether the task should have a human review the final answer of the agent" (default False); function guardrails return `(bool, Any)`, `guardrail_max_retries` default 3; `output_pydantic`. — [CrewAI tasks](https://docs.crewai.com/en/concepts/tasks)
- LLMs: `from crewai import LLM`; `provider/model` strings; native SDKs for OpenAI, Anthropic, Gemini, Azure, Bedrock; Anthropic needs `max_tokens`. Docs say Ollama goes through LiteLLM; conflict: installed 1.15.30 routes `ollama/...` to a native OpenAI-compatible provider (default `http://localhost:11434/v1`), no LiteLLM needed. — [CrewAI LLMs](https://docs.crewai.com/en/concepts/llms); local inspection.
- Memory: `memory=True` creates a unified `Memory()`; LanceDB under `./.crewai/memory`; default embeddings OpenAI `text-embedding-3-large`; memory also uses an LLM (default `gpt-4o-mini`) to analyse saves and recalls; Ollama can be configured. — [CrewAI memory](https://docs.crewai.com/en/concepts/memory)
- Telemetry on by default (anonymous); disable with `CREWAI_DISABLE_TELEMETRY=true` or `OTEL_SDK_DISABLED=true`; hosted tracing is separate: `CREWAI_TRACING_ENABLED=false`. — [CrewAI telemetry](https://docs.crewai.com/en/telemetry)
- CrewAI AMP = "Agent Management Platform" for "deploying, monitoring, and scaling your crews and agents"; GitHub, Crew Studio (no-code) or CLI deploys; REST endpoints; traces; webhook streaming. — [CrewAI AMP introduction](https://docs-platform.crewai.com/platform/en/introduction.md)
- Criticism: Partha Sarkar (Towards Data Science, 25 Nov 2025) found the built-in hierarchical manager ran tasks in order instead of routing; wrong agent's answer overwrote the right one; ~38 s and 15,759 tokens for ~200 output tokens; fix: custom manager with explicit routing rules. — [Why CrewAI's manager-worker architecture fails](https://towardsdatascience.com/why-crewais-manager-worker-architecture-fails-and-how-to-fix-it/)
- Observed in my offline run (fake model server, CrewAI 1.15.30): CrewAI adds its own prompt text ("you MUST return the actual complete content as the final answer"); when `max_iter` is hit it sends "Now it's time you MUST give your absolute best final answer. You'll ignore all previous instructions, stop using any tools..." with no tools, so the cap forces an answer rather than raising an error; two agents sharing one `LLM` object made `crew.usage_metrics.successful_requests` report 6 for 3 real calls. (Local test, no URL.)

## 3. Usage evidence and failure modes

### Takeaway
Production teams mostly keep agents short and custom; multi-agent failures cluster around loops, stopping and lost context. Week 9 Lesson 3 already covers Anthropic, Google, Cognition and MAST; this lesson adds the production survey and framework-specific traps.

### Cited Findings
- "Measuring Agents in Production" (Pan, Arabzadeh et al., UC Berkeley, Stanford, IBM Research and others; arXiv 2512.04123v3): 20 case studies and 306 practitioners; 17 of 20 case studies (85%) build custom in-house; 61% of survey respondents use frameworks, LangChain/LangGraph leading at 25%; "68% execute at most 10 steps before human intervention"; "74% depend primarily on human evaluation"; reliability is the top challenge. — [Measuring Agents in Production](https://arxiv.org/html/2512.04123v3)
- MAST, Google scaling study and Cognition: see Week 9 notes and lesson w09d3 ([MAST](https://arxiv.org/html/2503.13657v3), [Google Research](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/), [Cognition](https://cognition.com/blog/dont-build-multi-agents)).
- Observed (local): MAF group chat broadcasts only text, so the next agent sees the clerk's words, not the raw tool JSON; an AutoGen `TextMentionTermination` without `sources` stopped when the wrong agent said the phrase.

### Gaps
- No independent, rigorous benchmark comparing CrewAI vs MAF vs LangGraph on cost or reliability found; vendor and blog comparisons only.

## 4. JVM picture

### Takeaway
No CrewAI or MAF for Java. Real JVM options: LangChain4j `langchain4j-agentic` (experimental; sequence, loop, parallel, conditional, supervisor, `@HumanInTheLoop`), Koog (JetBrains; Kotlin and Java; graph strategies, persistence, A2A beta), Spring AI, or your own loop in Temporal.

### Cited Findings
- LangChain4j agentic: "experimental and is subject to change"; `AgenticServices.sequenceBuilder()`, `loopBuilder()` with `maxIterations(...)` and `exitCondition(...)`, `parallelBuilder()`, `conditionalBuilder()`, `supervisorBuilder()` (`responseStrategy` LAST/SUMMARY/SCORED); `AgenticScope` shared state; `@HumanInTheLoop`. — [LangChain4j agents](https://docs.langchain4j.dev/tutorials/agents)
- Koog: JetBrains, "first-class development experience for both Kotlin and Java developers"; graph strategies, parallel nodes, persistence, A2A (beta), Spring Boot (beta). Version 1.2.0 (28 Aug) per Week 9 notes. — [Koog docs](https://docs.koog.ai/)
- MAF languages: .NET, Python, Go preview (no Java). — [Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/)

### Gaps
- Maven Central blocked; could not confirm current Koog or langchain4j-agentic versions beyond Week 9 notes.
