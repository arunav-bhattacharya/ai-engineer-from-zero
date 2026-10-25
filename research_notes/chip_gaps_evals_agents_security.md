# Chip Huyen gaps: planning, reference metrics, pairwise judges, agent planning, monitoring, jailbreaks and red teaming (researched 25 Oct 2026)

Scope: fills gaps found by comparing the course with Chip Huyen, "AI Engineering" (O'Reilly, 2025), ch. 1, 3, 5, 6, 10. Book used only to pick topics; all facts below come from primary sources.

## 1. Planning an AI product (w01d1, brief; w12d1 owns the depth)

### Takeaway
Ask first whether AI adds value at all; demos come fast but the last stretch of quality is slow; models retire on a schedule, so plan for migration and re-evaluation.

### Cited Findings
- Google PAIR Guidebook: a rule-based solution can "work just as well, if not better"; AI is probably not better when predictability matters, errors are costly, full transparency is required, or speed and low cost come first. Reframe "Can we use AI to ___?" as "Can AI solve this problem in a unique way?" — [PAIR, User Needs + Defining Success](https://pair.withgoogle.com/chapter/user-needs/)
- LinkedIn's first GenAI product: the team "had completed 80% of the basic design within the first month", then "it took an additional four months to get within a 95% completion rate" (The New Stack, Joab Jackson, 2 May 2024). Original LinkedIn post is blocked to fetch (robots). — [The New Stack](https://thenewstack.io/5-lessons-from-linkedins-first-foray-into-genai-development/)
- Anthropic gives "at least 60 days' notice" before retiring publicly released models; requests to retired models fail; advice: audit usage, test replacements well before retirement, migrate. Example on the page: Claude Sonnet 4.5 retirement announced 30 Sep 2026 for 30 Nov 2026. — [Claude docs, Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- OpenAI deprecations page (from course notes) — [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- The same API name can change behaviour: GPT-4 prime-number accuracy 84% (Mar 2023) to 51% (Jun 2023); instruction following decreased. — [Chen, Zaharia, Zou 2023](https://arxiv.org/abs/2307.09009)

### Inferences
- Maintenance = keep the eval suite, version prompts, re-run evals on every model change or retirement notice.

### Gaps
- Original LinkedIn engineering post not readable here; cite The New Stack report.

## 2. Scoring against a reference answer (w07d4)

### Takeaway
Reference-based metrics are cheap but mislead when many wordings are correct (lexical) or when one word flips meaning (lexical and semantic). Functional correctness is the strongest when you can run the output.

### Cited Findings
- BLEU: Papineni, Roukos, Ward, Zhu, ACL 2002. — [ACL Anthology P02-1040](https://aclanthology.org/P02-1040/)
- HF evaluate BLEU card: geometric mean of n-gram precisions with brevity penalty, max_order default 4; limitations: compares token overlap "instead of comparing meaning"; scores not comparable across datasets/languages; depend on tokenization. — [HF evaluate BLEU card](https://github.com/huggingface/evaluate/blob/main/metrics/bleu/README.md)
- ROUGE: Chin-Yew Lin, 2004, "Recall-Oriented Understudy for Gisting Evaluation"; rouge1 unigram, rouge2 bigram, rougeL longest common subsequence. — [ACL Anthology W04-1013](https://aclanthology.org/W04-1013/); [HF evaluate ROUGE card](https://github.com/huggingface/evaluate/blob/main/metrics/rouge/README.md)
- Word-based metrics "only weakly reflect human judgements" of NLG outputs; more reliable at system level. — [Novikova et al. 2017](https://arxiv.org/abs/1707.06875)
- BERTScore: token-level similarity with contextual embeddings, greedy matching (Zhang et al. 2019). — [arXiv 1904.09675](https://arxiv.org/abs/1904.09675)
- Embedding similarity is blind to negation: "most unsupervised sentence encoders are insensitive to negation" — [HEROS, Chiang et al. 2023](https://arxiv.org/abs/2306.05083); universal text embeddings often score negated pairs as similar — [Cao 2025](https://arxiv.org/abs/2504.00584)
- promptfoo `similar` assertion: embeds output and expected value, cosine by default (also dot, euclidean); default embedding provider OpenAI text-embedding-3-large; threshold in examples 0.8. — [promptfoo similar](https://www.promptfoo.dev/docs/configuration/expected-outputs/similar/)
- pass@k: problem solved if any of k samples passes unit tests; unbiased estimator pass@k = E[1 - C(n-c,k)/C(n,k)]; Codex used n=200, k<=100; HumanEval has 164 problems; naive 1-(1-p)^k underestimates. Codex solved 28.8% with one sample and 70.2% with 100 samples. — [Chen et al. 2021](https://arxiv.org/abs/2107.03374)

### Inferences
- For the bill-pay bot: exact match only for short closed answers (labels, IDs, amounts); ROUGE for "did it keep the key words of the policy"; embedding cosine as a cheap "same topic" signal; neither can see $30 vs $300 or "free" vs "not free". Use a code check for facts and a judge for meaning.

### Gaps
- Could not compute real embedding scores in this sandbox (Hugging Face blocked, no Ollama). Code was tested with a stub embedder; lesson gives no cosine numbers.

## 3. Pairwise judging (w07d5)

### Cited Findings
- MT-Bench / Chatbot Arena paper names position, verbosity and self-enhancement bias; GPT-4 judge reaches "over 80% agreement, the same level of agreement between humans". — [Zheng et al. 2023](https://arxiv.org/abs/2306.05685)
- Chatbot Arena: open platform ranking LLMs from crowdsourced pairwise human votes, over 240K votes at the time. — [Chiang et al. 2024](https://arxiv.org/abs/2403.04132)
- LMSYS switched from online Elo to Bradley-Terry (7 Dec 2023): online Elo depends on game order; BT assumes static skill so "game order does not matter", and bootstrap intervals are better. — [LMSYS blog](https://lmsys.org/blog/2023-12-07-leaderboard/)
- Length-controlled AlpacaEval: regression removes the length effect; Spearman with Chatbot Arena from 0.94 to 0.98. — [Dubois et al. 2024](https://arxiv.org/abs/2404.04475)

### Inferences
- In your own evals: run each pair in both orders; count a split as a tie; win rate = (wins + 0.5 ties) / comparisons; for more than two variants fit Bradley-Terry (simple MM iterations) to get one score each.

## 4. Agent planning and single-agent failure (w08d5)

### Cited Findings
- Plan-and-execute (LangChain, 13 Feb 2024): planner drafts multi-step plan, executor runs steps, then re-plan or finish; benefits: fewer big-model calls, cheaper executors, better quality from thinking through all steps; variants ReWOO and LLMCompiler (3.6x speedup claimed by its paper). — [LangChain blog](https://www.langchain.com/blog/planning-agents)
- "auto-regressive LLMs cannot, by themselves, do planning or self-verification"; LLM-Modulo pairs LLMs with external verifiers (ICML 2024). — [Kambhampati et al. 2024](https://arxiv.org/abs/2402.01817)
- Reflexion: agents reflect in words on feedback and store reflections in memory for later trials; 91% pass@1 on HumanEval. — [Shinn et al. 2023](https://arxiv.org/abs/2303.11366)
- OpenAI function calling guide: "Aim for fewer than 20 functions available at the start of a turn" (soft suggestion); use tool search to defer large parts of the tool surface; describe when and when not to use each function. — [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)
- Anthropic Tool Search Tool (24 Nov 2025): 58 tools across five MCP servers used about 55K tokens; `defer_loading: true`; reported MCP-eval accuracy Opus 4 49% to 74%, Opus 4.5 79.5% to 88.1%. — [Anthropic advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- Anthropic, Writing effective tools for agents (11 Sep 2025): "More tools don't always lead to better outcomes"; consolidate tools; namespace with prefixes; evaluate tools tracking accuracy, runtime, number of tool calls, tokens, tool errors; invalid-parameter errors point to unclear descriptions. — [Anthropic engineering](https://www.anthropic.com/engineering/writing-tools-for-agents)
- Outcome grading and pass^k: tau-bench (course notes) — [arXiv 2406.12045](https://arxiv.org/abs/2406.12045); BFCL — [leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html)

## 5. Monitoring beyond traces (w10d1)

### Cited Findings
- Four golden signals: "latency, traffic, errors, and saturation"; record latency in buckets, not means; "Every page should be actionable"; alert on symptoms. — [Google SRE book ch. 6](https://sre.google/sre-book/monitoring-distributed-systems/)
- Burn-rate alerts for a 99.9% SLO over 30 days: page at 14.4x over 1 hour (2% of budget), 6x over 6 hours (5%); ticket at 1x over 3 days (10%); short window 1/12 of the long one. — [Google SRE workbook](https://sre.google/workbook/alerting-on-slos/)
- Production monitoring samples live traces and runs evaluators asynchronously, mostly reference-free (judges); track confidence intervals; feed new failure patterns back to the CI set. — [Evals FAQ](https://hamel.dev/blog/posts/evals-faq/how-are-evaluations-used-differently-in-cicd-vs-monitoring-production.html)
- Model drift behind a stable API name. — [Chen et al. 2023](https://arxiv.org/abs/2307.09009)

### Inferences
- Dashboard: judge pass rate on a sample, refusal rate, error/guardrail rate, TTFT and p95 latency, cost per request, tokens in and out. Drift: compare this week's input length, route mix and refusal rate with a baseline week.

## 6. Jailbreaks, prompt leaks, training-data leaks (w10d3)

### Cited Findings
- Prompt injection attacks the application by mixing untrusted input with the developer's prompt; jailbreaking attacks "safety filters built into the LLMs themselves"; different risks and defences. — [Simon Willison, 5 Mar 2024](https://simonwillison.net/2024/Mar/5/prompt-injection-jailbreaking/)
- Jailbreaks work through competing objectives and mismatched generalization. — [Wei, Haghtalab, Steinhardt 2023](https://arxiv.org/abs/2307.02483)
- Constitutional Classifiers (3 Feb 2025): jailbreak success 86% to 4.4% on 10,000 synthetic prompts; refusals +0.38% (not significant); compute +23.7%. — [Anthropic research](https://www.anthropic.com/research/constitutional-classifiers)
- OWASP LLM07:2025 System Prompt Leakage: system prompt "should not be considered a secret, nor should it be used as a security control"; keep credentials, connection strings, roles and permissions out; enforce controls outside the LLM. — [OWASP LLM07](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/)
- Claude docs, reduce prompt leak: post-process outputs, leave out details not needed, audit; leak-proof prompting can hurt quality; no method is foolproof. — [Claude docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak)
- Claude docs, mitigate jailbreaks: harmlessness screen with a small model, input validation, prompt boundaries, monitoring and throttling repeat offenders, chained safeguards. — [Claude docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- OWASP LLM02:2025 Sensitive Information Disclosure: PII and training data in outputs; mitigations include sanitization, access controls, tokenization and redaction. — [OWASP LLM02](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/)
- GPT-2 emitted hundreds of verbatim training sequences incl. names, phones, emails, UUIDs. — [Carlini et al. 2020](https://arxiv.org/abs/2012.07805)
- Divergence attack on ChatGPT emits training data "at a rate 150x higher". — [Nasr et al. 2023](https://arxiv.org/abs/2311.17035)

## 7. Red teaming (w10d3, coordinator request)

### Cited Findings
- Microsoft, Planning red teaming for LLMs: diverse testers (adversarial and benign), assign harms, test base model and the app UI, before and after mitigations; open-ended round then guided rounds; record input, output, reproducibility id; red teaming "is not a replacement for systematic measurement". — [Microsoft Foundry docs](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/red-teaming)
- OWASP GenAI Red Teaming Guide, 22 Jan 2025. — [OWASP](https://genai.owasp.org/resource/genai-red-teaming-guide/)
- promptfoo red team: generate adversarial inputs (plugins), run them, grade outputs; `npx promptfoo@latest redteam setup`, `redteam run`, `redteam report`; config `promptfooconfig.yaml`; Node 22.22+; npm latest 0.125.1 (25 Oct 2026), MIT. — [promptfoo red team](https://www.promptfoo.dev/docs/red-team/), [quickstart](https://www.promptfoo.dev/docs/red-team/quickstart/)
- garak (NVIDIA): LLM vulnerability scanner with probes and detectors; `python3 -m garak --target_type openai --target_name ... --probes encoding`; Apache-2.0; PyPI 0.17.1 (16 Oct 2026). — [garak](https://github.com/NVIDIA/garak)
- PyRIT moved from Azure/PyRIT (archived 27 Mar 2026) to microsoft/PyRIT; MIT; PyPI 1.1.0 (4 Sep 2026). — [microsoft/PyRIT](https://github.com/microsoft/PyRIT)
- OpenAI agreed to acquire promptfoo (course notes) — [OpenAI](https://openai.com/blog/openai-to-acquire-promptfoo)

### Gaps
- garak README shows `--spec probes.encoding` in one example; older docs use `--probes`. Lesson says "check the current docs".

## Notes on what was used and not verified
- PyRIT docs site (microsoft.github.io/PyRIT) could not be fetched (permission prompt timed out); lesson describes PyRIT only from its README/PyPI summary ("open source framework ... to proactively identify risks in generative AI systems") and `pip install pyrit` (PyPI package name verified).
- Thresholds in monitor.py (5 points judge pass rate, 25% cost, 30% latency) are the course's own starting points, not from a source; labeled as such in the lesson.
- Quarkus LangChain4j publishes Micrometer metrics incl. `gen_ai.client.token.usage` when `quarkus-micrometer` is present — [Quarkus LangChain4j observability](https://docs.quarkiverse.io/quarkus-langchain4j/dev/observability.html). Evaluation extension has `SemanticSimilarityStrategy(threshold)` and `AiJudgeStrategy` — [testing docs](https://docs.quarkiverse.io/quarkus-langchain4j/dev/testing.html).
