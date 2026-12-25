# The AI Engineer Role and the Map of the Field (as of October 2026)

Research date: 2026-10-24. Every model name, price and context-window figure below was read from live vendor pages on that date. Anything from before 2025 is marked **[background]**.

---

## 1. What do AI engineers actually do day to day in 2026, and how is the role different from ML engineer, data scientist and AI researcher?

### Takeaway
In 2026 an AI engineer is a production software engineer who builds, evaluates and runs systems on top of foundation models: RAG, agents, LLM integrations. They mostly don't train models. ML engineers and researchers sit "below the API line" (training, pretraining data, benchmark evals). Data scientists and classic ML teams work on task-specific predictive models such as fraud scoring or recommendations.

### Cited Findings

**Job-posting evidence (2026)**
- AI Shipping Labs scraped ~1,000 "AI Engineer" listings from Built In in January 2026 (Berlin, Amsterdam, London, LA, New York) and kept 889 unique roles after deduplication. An LLM did the classification. Published March 4, 2026. — [AI Shipping Labs (Grigorev & Kuka, 2026)](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- Their working definition: an AI engineer "owns the design, evaluation, and production operation of systems built on foundation models." — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- Day-to-day work found in postings: building LLM apps (RAG, agent workflows); turning prototypes into reliable, monitored services; setting up evaluation and monitoring; integrating provider APIs while handling rate limits, cost, retries and fallbacks; often owning data pipelines, retrieval infrastructure and internal AI platforms; working with product and business teams. — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- Role mix: ~70% "AI-first" (LLM apps, RAG, agents), ~28.5% "AI-support" (closer to platform/backend engineering), under 2% traditional ML/DL (which the authors say is really ML Engineer or Research Engineer work). 95.6% of roles are production-focused and 4.4% research-oriented. — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- US market size: Axial Search tracked 43,480 US AI-engineering postings from January to July 6, 2026, about 1,550 a week on average. The low was ~927/week in early March and the peak 2,327/week in late June. Median posted salary was $176,000. Page published April 28, 2026 and updated October 13, 2026. — [Axial Search](https://axialsearch.com/insights/ai-ml-engineering-jobs/)

**What the canonical essays and books claim**
- **swyx, "The Rise of the AI Engineer" (Latent Space, June 30, 2023) [background]:** AI engineers are software engineers who build products on foundation models. "Not a single PhD" is needed ("you want engineers, not researchers"). ML engineers and researchers own pretraining-scale data and general benchmark evals. AI engineers own product-specific data and evals. Data scientists and classic ML handle fraud detection, recommendations and anomaly detection. The "API line" between the roles is permeable: AI engineers can move left into fine-tuning and hosting, and research engineers can move right onto APIs. At the time, Indeed listed ~10x more ML Engineer jobs than AI Engineer jobs, and swyx predicted the ratio would flip within five years. He framed the shift as "Software 3.0": English as a programming language, plus human-written code to orchestrate LLMs. — [Latent Space](https://www.latent.space/p/ai-engineer)
- **Chip Huyen, *AI Engineering* (O'Reilly, 2025):** AI engineering means building applications on foundation models (LLMs and multimodal models). Traditional ML engineering involves more tabular data annotation, feature engineering and model training. AI engineering involves more prompt engineering, context construction and parameter-efficient fine-tuning. The book covers evaluation (including AI judging AI), when RAG works, when to fine-tune or not, and how to build and evaluate agents. — [chiphuyen/aie-book on GitHub](https://github.com/chiphuyen/aie-book)
- **Latent Space, "AI Engineer will be the LAST job" (March 7, 2026), an opinion piece and partly tongue-in-cheek:** claims most agents are "JUST coding agents with extra skills" (SKILLS.md files). It cites trends of "Code Mode and CLIs replacing MCP" and "filesystems replacing memory and RAG", and frames the long-run contest as AI engineers versus AI researchers. Its evidence includes an Anthropic usage report showing software engineering at over 50% of Claude use cases. That is a secondhand citation; I did not open the report. — [Latent Space](https://latent.space/p/ainews-ai-engineer-will-be-the-last)
- **Hamel Husain & Shreya Shankar (evals FAQ):** evaluation and error analysis are the core of the job. They report spending "60-80% of our development time on error analysis and evaluation." They say a domain expert, not the engineer alone, should set the quality bar. — [hamel.dev evals FAQ](https://hamel.dev/blog/posts/evals-faq/)

### Inferences
- Simple contrast for a beginner: an **ML engineer** turns data into a model. An **AI engineer** turns a model someone else trained into a reliable product. A **data scientist** answers business questions with data and statistics, or builds task-specific predictors. An **AI researcher** makes new models or methods.
- The 28.5% "AI-support" share means roughly one in four AI engineer postings is mostly platform/backend work around LLMs. That is the most natural entry point for a senior backend engineer.
- swyx's 2023 prediction that the job counts would flip looks directionally right. The 2026 posting volumes are large (~1,500+/week in the US alone), but I found no 2026 head-to-head count of "ML Engineer" vs "AI Engineer" postings to confirm the flip.

### Gaps
- No 2026 source directly counts AI Engineer vs ML Engineer postings, so whether the 10x ratio has inverted is unconfirmed.
- I did not read Chip Huyen's Chapter 1 text itself, only the repository summary. Her full list of AI vs ML engineering differences (for example evaluation being harder with open-ended outputs) isn't verified here.
- No 2026 time-use survey of what AI engineers do hour by hour. "Day to day" here is inferred from postings and practitioner essays.

---

## 2. What skills and tools do hiring managers ask for now, and which are growing or fading?

### Takeaway
Postings in 2026 lead with Python, cloud, RAG, prompt engineering and LLM API integration. Agents are rising (~14% of postings in January 2026). Fine-tuning and model training are minority asks (6–9%). Postings rarely name evals and MCP, even though practitioners treat evals as central and MCP adoption is very large. JVM languages are almost absent from AI engineer postings.

### Cited Findings
- **Skill frequency (889 roles, January 2026, EU/US Built In):**
  - GenAI: RAG 35.9%, prompt engineering 29.1%, LLM integration 25.4%, agents 14.4%, fine-tuning 8.5%, model training 6.4%, evaluation 4.5%.
  - Languages: Python 82.5%, TypeScript 23.4%, React 14.8%, FastAPI 10.7%.
  - Cloud/DevOps: AWS 40.1%, Docker 31.0%, CI/CD 29.3%, Kubernetes 29.1%, Azure 23.9%, GCP 23.0%, Terraform 11.6%.
  - Frameworks/APIs: LangChain 18.8%, OpenAI API 8.7%, LangGraph 8.0%, LlamaIndex 5.8%, Anthropic API 5.5%.
  - Data: vector DBs 10.8%, PostgreSQL 9.3%, Pinecone 5.9%, Weaviate 4.6%.
  - ML: PyTorch 22.0%, TensorFlow 12.9%.
  - MCP and Java/JVM were not mentioned. Observability was named as a responsibility, with no percentage given.
  - — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- **US postings (43,480, January to July 2026):** Python 62%, cloud platforms 55%, foundation models 51%. Observability and RAG "round out" screening, with no figures given. The page warns that a skill missing from a posting doesn't mean employers don't want it. — [Axial Search](https://axialsearch.com/insights/ai-ml-engineering-jobs/)
- **The Python share differs between sources:** 82.5% ([AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)) vs 62% ([Axial Search](https://axialsearch.com/insights/ai-ml-engineering-jobs/)). The samples, regions and extraction methods differ. Both agree Python is the default language.
- **Enterprise practice (Menlo Ventures, December 9, 2025; survey of 495 US enterprise decision-makers, Nov 7–25, 2025):** prompt design is the dominant way to customize models, followed by RAG. Fine-tuning, tool calling, context engineering and RL are "niche", used mainly by frontier teams. Only 16% of enterprise deployments and 27% of startup deployments qualify as true agents. Most are fixed workflows or routing around a single model call. — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)
- **Build vs buy:** in 2024 enterprises built 47% of their AI solutions internally. In 2025, 76% were purchased. — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)
- **Evals (practitioner view):** error analysis is "the most important activity in evals." They prefer binary pass/fail to Likert scales, and LLM judges should be validated against ~100–200 human labels per failure mode. Generic metrics (helpfulness, ROUGE, BERTScore) "create false confidence." — [hamel.dev evals FAQ](https://hamel.dev/blog/posts/evals-faq/)
- **JVM ecosystem:** 2026 guides aimed at backend engineers compare Spring AI, LangChain4j and Koog for JVM agent and chatbot backends. I saw only titles and did not verify their content. — [andrew.ooo (2026)](https://andrew.ooo/answers/chatbot-backend-tools-jvm-spring-ai-vs-langchain4j-vs-koog-2026/); [Medium, "Java AI Frameworks in 2026"](https://medium.com/@alxkm/java-ai-frameworks-in-2026-the-no-bs-guide-for-backend-engineers-c3c15c58b452)

**Growing (with evidence)**
- Agents: 14.4% of postings ([AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)). Durable-execution vendors report AI-driven growth ([Temporal, February 17, 2026](https://temporal.io/news/temporal-raises-300M-to-make-agentic-ai-real-for-companies)).
- MCP: ~97M monthly SDK downloads, up from ~2M at launch ([SerpApi, June 3, 2026](https://serpapi.com/blog/the-state-of-mcp-everything-that-changed-in-h1-2026/)).
- Context engineering as a named discipline ([Anthropic, September 29, 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)).
- Coding agents: coding was $4.0B, 55% of enterprise departmental AI spend in 2025, up from ~$550M in 2024 ([Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)).

**Contested or fading (with evidence)**
- Open-source share of enterprise LLM API spend fell from 19% (2024) to 11% (2025) ([Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)).
- Classic RAG and MCP are being challenged in opinion pieces ("filesystems replacing memory and RAG", "Code Mode and CLIs replacing MCP") ([Latent Space, March 2026](https://latent.space/p/ainews-ai-engineer-will-be-the-last)). This conflicts with MCP's adoption numbers above.
- "Prompt engineering" as a standalone framing is being absorbed into context engineering ([Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)).

### Inferences
- Evals show a clear mismatch: they appear in 4.5% of postings, yet practitioners spend 60–80% of their time on them. A course should teach evals as a core skill even though postings under-ask for it. This is a good gotcha for learners.
- Postings appear to lag practice. MCP had heavy adoption by mid-2026 but was absent from January 2026 postings. Expect MCP, evals and observability to show up more in late-2026 postings. That is a prediction, not data.
- For a JVM engineer, the realistic path is Python fluency for the AI layer plus JVM frameworks inside existing services. Postings do not ask for JVM.

### Gaps
- No 2025-vs-2026 time series of posting skill frequencies was found, so "growing" and "fading" rest on single snapshots plus market data, not on trends in the postings themselves.
- Guardrails and observability tools (Langfuse, LangSmith, Braintrust and similar) have no posting-frequency data in the sources found.
- No 2026 a16z enterprise report was fetched, so Menlo's December 2025 report is the only enterprise survey here.
- I did not verify what the JVM framework articles actually say. Quarkus LangChain4j, which matters for a Quarkus shop, is unverified.

---

## 3. How do backend engineers typically move into AI engineering, and which existing skills carry over?

### Takeaway
Much of what an AI engineer does in production is backend engineering applied to a slow, costly, unreliable dependency (the model API): retries, rate limits, fallbacks, cost control, durable long-running workflows, data pipelines, tracing. Since ~28.5% of postings are "AI-support" roles close to platform and backend work, backend engineers have a direct on-ramp. The new skills to learn are evals, context engineering, retrieval, and the security model of prompt injection.

### Cited Findings
- Postings explicitly list provider-API integration with "rate limits, cost, retries, and fallbacks", moving prototypes to "reliable, monitored production services", and owning data pipelines and retrieval infrastructure. — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- ~28.5% of AI engineer roles are "AI-support" roles closer to platform or backend engineering. PostgreSQL appears in 9.3% of postings, and Docker, Kubernetes and CI/CD each appear in ~29–31%. — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- swyx (2023) argued that shipping AI products needs "engineers, not researchers". He said top practitioners often hadn't taken standard ML courses or learned PyTorch, and that curricula should "flip" so nobody starts with "Attention Is All You Need." **[background]** — [Latent Space](https://www.latent.space/p/ai-engineer)
- **Durable workflows carry over directly (vendor claim; Temporal is an interested party):**
  - Temporal says agentic AI "exposes older problems" such as managing state and failures, which durable execution already solves. Agents can run for days or weeks without losing state, steps and failures in agent loops can be traced, and the approach supports human-in-the-loop (ADP is the cited example).
  - OpenAI's VP of App Infrastructure is quoted: "Durable Execution is a core requirement for modern AI systems."
  - Named AI users: OpenAI, Replit, Lovable, Abridge, Block. Framework integrations listed: OpenAI, Pydantic, Vercel.
  - Temporal raised $300M at a $5B valuation (February 17, 2026, a16z lead) and reports 1.86 trillion lifetime Temporal Cloud actions from AI-native companies.
  - — [Temporal press release](https://temporal.io/news/temporal-raises-300M-to-make-agentic-ai-real-for-companies)
- Context engineering borrows familiar backend ideas: just-in-time loading via identifiers (file paths, queries) instead of preloading, compaction (summarizing state), external notes and memory files, and sub-agents returning condensed 1,000–2,000-token summaries. — [Anthropic, September 29, 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- Anthropic's tool-design advice reads like API-design advice: tools should be self-contained, error-robust, clearly scoped with minimal overlap, and token-efficient. "If a human can't say which tool to use, the agent likely can't either." — [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

### Inferences
- **Skills that carry over directly** (an inference from the sources above, not a sourced list):
  - API design maps to tool design.
  - Retries, backoff and circuit breakers map to model-provider rate limits and fallbacks.
  - Idempotency matters because agent tool calls get retried, and a non-idempotent "pay bill" tool is dangerous.
  - Queues and durable workflows (Temporal) map to long-running agent loops and human approval steps.
  - SQL and Postgres map to retrieval stores and eval datasets.
  - Tracing and observability map to LLM trace review, which is the raw material of error analysis.
- **New skills a backend engineer must add:**
  - Non-determinism: the same input can give different outputs, so testing becomes evals, not assertions.
  - Error analysis and LLM-as-judge validation.
  - Context and token budgeting.
  - Retrieval quality.
  - The "lethal trifecta" security model (section 4).
- A plausible transition sequence: (1) wrap an LLM API in a production service; (2) add RAG over company data; (3) add evals and tracing; (4) add tools and agents on a durable workflow engine. This is an inferred sequence, not a documented typical path.

### Gaps
- I found no rigorous 2026 source (survey or study) on how backend engineers actually transition: typical timelines, learning paths, or success rates. Most career content found was vendor or bootcamp marketing (for example 4geeks and 365datascience results, which I did not use).
- No source explicitly names idempotency, queues or SQL as carry-over skills for AI engineers. That mapping is my inference.
- The Temporal claims come from a funding press release. No independent adoption data was found.

---

## 4. Field map: current state of each area (October 2026)

### Takeaway
Frontier context windows have converged at about 1M tokens with 128K max output across the big three providers. List prices run from about $0.10 to $10 per million input tokens and $0.50 to $50 per million output tokens, with output about 5x input. MCP became a neutral, foundation-governed standard (December 2025) with very large adoption and a fast-growing security problem. Prompt injection remains unsolved. Practitioners have converged on error-analysis-first evals, and "context engineering" has largely replaced "prompt engineering" as the framing.

### Cited Findings

#### 4a. LLM basics
- Context windows on current flagship lines: Claude Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5 all have a 1M-token context and 128K max output ([Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). OpenAI's GPT-6 Astra, GPT-6.1 Sol and GPT-6 Luna have a 1.05M context and 128K max output ([OpenAI models](https://developers.openai.com/api/docs/models)). Gemini 4 Argon has a "unified 1M context window" ([Gemini models](https://ai.google.dev/gemini-api/docs/models)).
- Knowledge cutoffs: all current Claude models have a reliable cutoff of June 2026 ([Claude](https://platform.claude.com/docs/en/about-claude/models/overview)). GPT-6 Astra and 6.1 Sol: April 30, 2026. GPT-6 Luna: May 18, 2026 ([OpenAI](https://developers.openai.com/api/docs/models)).
- A bigger window isn't free. **"Context rot"**: recall degrades as token count grows, across all models but at different rates. Anthropic links this to transformer attention (n² pairwise token relationships) and to fewer long sequences in training data. — [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

#### 4b. Calling models (APIs, pricing)
- **Anthropic list prices (input/output per million tokens):** Fable 5.1 $10/$50, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 "from" $0.10/$0.50. — [Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- **OpenAI list prices:** GPT-6 Astra $10/$50, GPT-6.1 Sol $2/$10, GPT-6 Luna $0.10/$0.50. OpenAI's docs say: "If you're not sure where to start, use GPT-6 Astra." — [OpenAI models](https://developers.openai.com/api/docs/models)
- **Enterprise spend (Menlo Ventures, December 2025):**
  - Foundation-model API spend was $12.5B in 2025, out of $37B total enterprise GenAI spend (up from $11.5B in 2024).
  - Enterprise LLM API share by usage-weighted spend: Anthropic 40%, OpenAI 27%, Google 21%, open-source 11%.
  - Coding share: Anthropic 54%, OpenAI 21%.
  - — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)

#### 4c. Prompting and context engineering
- Anthropic (September 29, 2025) defines **context engineering** as curating the whole set of tokens the model sees (system prompt, tools, external data, message history). It calls this the next step after prompt engineering, which focuses on writing instructions. — [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- Key techniques: compaction, structured note-taking (for example NOTES.md), sub-agents, just-in-time retrieval, and minimal tool sets. Write system prompts at the "right altitude" and start minimal on the best model, adding instructions only for observed failures. — [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- In enterprises, prompt design is still the #1 customization technique (Menlo, December 2025), while Menlo calls context engineering "niche". — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)
  - This doesn't really conflict with Anthropic. They use the term at different levels: Anthropic as a technique for agents, Menlo as an enterprise customization method.

#### 4d. RAG
- RAG is the most requested GenAI skill in postings (35.9%). Vector DBs appear in 10.8%. — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- RAG is the #2 enterprise customization technique after prompting. — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)
- For agents, the trend is toward **agentic, just-in-time retrieval**: the agent uses tools to fetch data at runtime instead of a pre-retrieved chunk dump, often in a hybrid with some upfront retrieval ([Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)). Latent Space goes further with "filesystems replacing memory and RAG" (opinion, March 2026, [Latent Space](https://latent.space/p/ainews-ai-engineer-will-be-the-last)).

#### 4e. Evals
- Hamel Husain & Shreya Shankar's evals FAQ (page metadata on fetch: published September 18, 2026, modified September 21, 2026; this may be an updated edition):
  - Start with error analysis: hand-code at least 30 traces, build a failure taxonomy, and iterate until no new failure modes appear.
  - Use binary pass/fail.
  - Use code checks where a rule can detect the failure, and an LLM judge per failure mode otherwise, validated on 100–200 human labels with train/dev/test splits and TPR/TNR.
  - Don't chase 100% pass rates.
  - The authors generally advise against eval-driven development.
  - A notebook plus a custom annotation UI is a fine minimum setup.
  - — [hamel.dev](https://hamel.dev/blog/posts/evals-faq/)
- Evaluation appears in only 4.5% of AI engineer postings (January 2026). — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- Chip Huyen's book treats evaluation, including AI-as-judge, as a core topic, and a reviewer notes it stresses evaluation before costly fine-tuning. — [aie-book](https://github.com/chiphuyen/aie-book)

#### 4f. Tools, agents and MCP
- **Governance:** on December 9, 2025 Anthropic donated MCP to the **Agentic AI Foundation** (a Linux Foundation fund). Block and OpenAI co-founded it, and AWS, Google, Microsoft, Cloudflare and Bloomberg are platinum members. Google's A2A (agent-to-agent) protocol is under the same foundation: MCP connects agents to tools, and A2A handles communication between agents. — [SerpApi, June 3, 2026](https://serpapi.com/blog/the-state-of-mcp-everything-that-changed-in-h1-2026/)
- **Spec changes in 2026:**
  - **MCP Apps** (January 26, 2026): tools can return interactive HTML UIs in sandboxed iframes, supported in Claude, ChatGPT, Goose and VS Code.
  - **2026-07-28 release candidate** (locked May 21, 2026): MCP becomes **stateless**. The `initialize` handshake and `Mcp-Session-Id` are removed, capabilities move to per-request `_meta`, and routing headers are added. Roots, Sampling and Logging are deprecated, with at least 12 months before removal.
  - — [SerpApi](https://serpapi.com/blog/the-state-of-mcp-everything-that-changed-in-h1-2026/)
- **Adoption (mid-2026):** ~97M monthly SDK downloads (from ~2M at launch) and ~9,400 to 17,000+ public servers across registries. Native support in Claude, ChatGPT, Gemini, Cursor, Windsurf, Codex CLI and VS Code/Copilot. Fewer than 5% of public servers are monetized. — [SerpApi](https://serpapi.com/blog/the-state-of-mcp-everything-that-changed-in-h1-2026/)
- **Agents in practice:** only 16% of enterprise deployments are true agents (Menlo, December 2025), and most "agents" are workflows ([Menlo](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)). Latent Space argues most agents are coding agents with skill files ([Latent Space, March 2026](https://latent.space/p/ainews-ai-engineer-will-be-the-last)).
- **Sources disagree on MCP:** SerpApi reports booming adoption, while Latent Space (March 2026, opinion) reports "Code Mode and CLIs replacing MCP" in agent tooling.

#### 4g. Production: cost, latency, tracing, guardrails, prompt injection
- **Cost:** output tokens cost ~5x input across both Anthropic and OpenAI lineups, and the price span from small to flagship model is ~100x (see 4b). Temporal customers use durable execution partly to control LLM and GPU costs at scale (vendor claim). — [Claude](https://platform.claude.com/docs/en/about-claude/models/overview); [OpenAI](https://developers.openai.com/api/docs/models); [Temporal](https://temporal.io/news/temporal-raises-300M-to-make-agentic-ai-real-for-companies)
- **Tracing:** traces are the input to error analysis (the evals FAQ builds datasets from traces) ([hamel.dev](https://hamel.dev/blog/posts/evals-faq/)). Tracing steps and failures in agent loops is cited as a durable-execution benefit ([Temporal](https://temporal.io/news/temporal-raises-300M-to-make-agentic-ai-real-for-companies)).
- **Prompt injection (Simon Willison, "The Lethal Trifecta", June 16, 2025):** an agent is at serious risk of data theft when it combines (1) access to private data, (2) exposure to untrusted content and (3) a channel to communicate externally.
  - Why it's unsolved: LLMs follow instructions wherever they appear in the token stream, so even a 95% guardrail detection rate is "a failing grade" in security terms.
  - Mitigation: never give one agent all three capabilities, and design so that untrusted input cannot trigger consequential actions (Google DeepMind's CaMeL is cited as a promising direction).
  - — [simonwillison.net](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **MCP security:** more than 30 MCP-related CVEs were filed in January–February 2026, including a CVSS 9.6 remote-code-execution flaw. "Tool poisoning" (malicious instructions hidden in tool descriptions) is a structural risk. Mitigations: sanitize tool metadata, isolate high-privilege tools, scan manifests, disable "always allow". — [SerpApi](https://serpapi.com/blog/the-state-of-mcp-everything-that-changed-in-h1-2026/)

#### 4h. Fine-tuning
- Fine-tuning appears in 8.5% of postings and model training in 6.4% (January 2026). — [AI Shipping Labs](https://aishippinglabs.com/blog/what-is-an-ai-engineer-based-on-job-descriptions)
- Menlo (December 2025) calls fine-tuning and RL "niche", used mainly by frontier teams. — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)
- Chip Huyen still counts parameter-efficient fine-tuning as core AI-engineering work and covers when to fine-tune versus when not to. — [aie-book](https://github.com/chiphuyen/aie-book)
- swyx (2023) described the API line as permeable, with AI engineers moving "left" to fine-tune and host models. **[background]** — [Latent Space](https://www.latent.space/p/ai-engineer)

### Inferences
- A simple order for a beginner: prompt and context first, then RAG, then evals, then tools and agents, with fine-tuning last. This matches both the enterprise usage ranking (Menlo) and posting frequency.
- Teach the context window as a **budget, not a bucket**. Windows hit ~1M tokens, but context rot means curation still matters.
- Prompt injection is the one area where backend instincts can mislead. You can't sanitize your way out of it the way you can with SQL injection, so the mitigation is architectural: capability separation. That makes a good gotcha callout.

### Gaps
- **Latency:** no source found with typical 2026 time-to-first-token or tokens-per-second figures for current models.
- **Gemini pricing:** the Gemini models page didn't show prices, so Google isn't covered in the price ranges.
- Whether the MCP `2026-07-28` release candidate was finalized as the stable spec wasn't confirmed. The source (June 3, 2026) predates the target date, and I did not fetch modelcontextprotocol.io.
- **Guardrail tooling:** no 2026 survey of guardrail products or their adoption was found. Only Willison's skeptical framing is sourced.
- No 2026 data on fine-tuning API offerings or on RL fine-tuning trends.
- Price caching, batch discounts and long-context surcharges were not captured. The Claude pricing page and its OpenAI equivalent weren't fetched.

---

## 5. Current flagship and small models (names only, dated October 24, 2026)

### Takeaway
None of the three vendor pages shows release dates, so lessons should say "as of October 2026" rather than cite launch dates. The current lineups: **Anthropic** (Claude Fable 5.1 at the top, Opus 5.5, Sonnet 5.5, Haiku 5.5), **OpenAI** (GPT-6 Astra, GPT-6.1 Sol, GPT-6 Luna), **Google** (Gemini 4 Argon flagship, Gemini 3.8 Flash, Gemini 3.5 Flash-Lite). Leading open-weight families on Ollama: Qwen 3.5/3.6, Gemma 4, gpt-oss, DeepSeek V4.1, Mistral Large 4, Kimi K3, GLM 5.3 and Llama 4.

### Cited Findings
- **Anthropic (read October 24, 2026):**
  - Current models: Claude Fable 5.1 (`claude-fable-5-1`, top tier, $10/$50), Claude Opus 5.5 (`claude-opus-5-5`), Claude Sonnet 5.5 (`claude-sonnet-5-5`), Claude Haiku 5.5 (`claude-haiku-5-5`, small).
  - Opus 4.5 and 4.6 appear only as examples of older lines; their status isn't stated on that page.
  - — [Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- **OpenAI (read October 24, 2026):**
  - Flagship: GPT-6 Astra (`gpt-6-astra`, recommended default). Balanced: GPT-6.1 Sol (`gpt-6.1-sol`). Small, high-volume: GPT-6 Luna (`gpt-6-luna`). Realtime: GPT-Realtime-2.1 Mini.
  - Deprecated: gpt-realtime-mini, gpt-4o-mini-tts, gpt-4o-transcribe, gpt-4o-mini-transcribe.
  - — [OpenAI models](https://developers.openai.com/api/docs/models)
- **Google (page last updated October 22, 2026):**
  - Stable: Gemini 4 Argon (`gemini-4-argon`, flagship reasoning, 1M context). Flash: Gemini 3.8 Flash (newest), with 3.6 Flash as the previous generation. Flash-Lite: Gemini 3.5 Flash-Lite (newest), plus 3.1 Flash-Lite.
  - Preview: Gemini 3.1 Pro (`gemini-3.1-pro-preview`), the only "Pro"-named model listed.
  - Shut down: Gemini 3 Pro Preview, 2.0 Flash, 2.0 Flash-Lite, Imagen 4.
  - Gemini 2.5 is restricted to recent users. Google recommends 3.8 Flash or 3.5 Flash-Lite for new projects.
  - — [Gemini models](https://ai.google.dev/gemini-api/docs/models)
- **Open-weight (Ollama library, read October 24, 2026; "updated" means Ollama packaging, not necessarily release date):**
  - Qwen 3.6 (27b, 35b) and Qwen 3.5 (0.8b–122b); Gemma 4 (e2b, e4b, 12b, 26b, 31b); gpt-oss (20b, 120b); DeepSeek V4.1 Flash; Mistral Large 4 (described as 1.05T total parameters); Kimi K3; GLM 5.3 Flash (18B active parameters); Llama 4 (16x17b, 128x17b; last updated about a year ago); Phi-4-mini (3.8b).
  - Older but still popular: llama3.1, deepseek-r1, gemma3, qwen2.5.
  - — [Ollama library](https://ollama.com/library)
- Chinese open-source models were ~1% of total enterprise LLM API usage in 2025. — [Menlo Ventures 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)

### Inferences
- Pattern for lessons: each vendor has three tiers (flagship, balanced, small/cheap) at roughly matching prices. Teach the **tier concept** and use current names only as dated examples, because names turn over within months (for example Gemini 3 Pro Preview is already shut down).
- Llama 4 hasn't been updated on Ollama in about a year, while Qwen, Gemma, DeepSeek and Mistral were updated in the past 1–2 weeks. This suggests momentum in open weights has shifted away from Meta. That's an inference from packaging dates only.
- Model names, tiers and knowledge cutoffs here are newer than the base knowledge of many writing tools. A course writer should cite these pages with "as of October 2026" and avoid older names (GPT-4o, Claude 3.x, Gemini 1.5/2.0) except as history.

### Gaps
- No vendor model page gave release or launch dates.
- Release dates for the open-weight models weren't verified beyond Ollama's "updated X ago" labels.
- Exact Haiku 5.5 pricing (only "from" rates shown) and all Gemini pricing were not captured.
- I did not check whether Meta has released a newer Llama after Llama 4 outside Ollama.
