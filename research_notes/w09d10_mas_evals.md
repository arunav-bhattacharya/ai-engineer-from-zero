# w09d10 Evaluating and debugging multi-agent systems: research notes, checked 25 Oct 2026

## What failure taxonomies for multi-agent systems are published and real?

### Takeaway
MAST ("Why Do Multi-Agent LLM Systems Fail?", Cemri, Pan, Yang et al., UC Berkeley and others; arXiv 2503.13657, v3 26 Oct 2025) is real: 14 failure modes in 3 categories, from 1,600+ traces over 7 frameworks, kappa 0.88, with an LLM-as-judge annotator. A second study (Who&When) shows that automatic blame is hard: best method finds the failing agent 53.5% of the time and the failing step 14.2%.

### Cited Findings
- Abstract: 14 failure modes, 3 categories ("system design issues, inter-agent misalignment, and task verification"), 1600+ annotated traces (MAST-Data), 7 frameworks, kappa = 0.88, LLM-as-a-Judge pipeline with "high agreement with human annotations". First version 17 Mar 2025; v3 revised 26 Oct 2025. — [arXiv abs 2503.13657](https://arxiv.org/abs/2503.13657)
- Modes and prevalence over 1,642 traces: FC1 System design: FM-1.1 Disobey task specification 11.8%; FM-1.2 Disobey role specification 1.5%; FM-1.3 Step repetition 15.7%; FM-1.4 Loss of conversation history 2.8%; FM-1.5 Unaware of stopping conditions 12.4%. FC2 Inter-agent misalignment: FM-2.1 Conversation reset 2.2%; FM-2.2 Fail to ask for clarification 6.8%; FM-2.3 Task derailment 7.4%; FM-2.4 Information withholding 0.85%; FM-2.5 Ignored other agent's input 1.9%; FM-2.6 Reasoning-action mismatch 13.2%. FC3 Task verification: FM-3.1 Premature termination 6.2%; FM-3.2 No or incomplete verification 8.2%; FM-3.3 Incorrect verification 9.1%. — [MAST HTML v3](https://arxiv.org/html/2503.13657v3)
- Fixes: better role specs and a CEO-final-say workflow change gave "+9.4%" on ChatDev; an objective verification step "+15.6%"; "not all failure modes are resolved, and task completion rates still remain low". — [MAST HTML v3](https://arxiv.org/html/2503.13657v3)
- Who&When: "failure logs from 127 LLM multi-agent systems"; "The best method achieves 53.5% accuracy in identifying failure-responsible agents" "but only 14.2% in pinpointing failure steps". Zhang, Yin, Zhang et al., arXiv 2505.00212 (v3, 2 Jun 2025). — [arXiv 2505.00212](https://arxiv.org/abs/2505.00212v3)

### Inferences
- Teach: an LLM cannot reliably blame an agent for you, so design traces that make blame cheap for code and humans (agent name, step, input, output per event).

### Gaps
- Venue for MAST and Who&When not confirmed on the arXiv pages (search hits suggest ICML 2025 for Who&When; not verified).

## What does Anthropic say about evaluating and debugging multi-agent systems?

### Takeaway
Start with ~20 real queries, use one LLM judge call with a rubric giving 0.0-1.0 plus pass/fail, judge end state not process, keep human review, and add full production tracing.

### Cited Findings
- "We started with a set of about 20 queries representing real usage patterns." Rubric includes "factual accuracy (do claims match sources?)" and "completeness (are all requested aspects covered?)". "a single LLM call with a single prompt outputting scores from 0.0-1.0 and a pass-fail grade" was most consistent. "Human evaluation catches what automation misses." "Instead of judging whether the agent followed a specific process, evaluate whether it achieved the correct final state." "Adding full production tracing let us diagnose why agents failed and fix issues systematically." They "monitor agent decision patterns and interaction structures" not conversation contents. — [Anthropic multi-agent research system, 13 Jun 2025](https://www.anthropic.com/engineering/multi-agent-research-system)
- Grade outcomes, give partial credit, isolate trials; pass^k = all k succeed (75% per trial gives pass^3 about 42%); code graders include "tool-call and transcript checks". — [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) (from Week 7 notes)

### Inferences
- Combine: outcome check (DB end state) + trajectory code checks for safety rules (forbidden calls are never acceptable, even with a right final answer) + a judge only for answer text quality.

### Gaps
- None.

## What agent and trajectory evaluation tooling exists?

### Takeaway
LangChain's `agentevals` (0.0.9, Jul 2025) gives trajectory match evaluators with modes strict, unordered, subset, superset, and an LLM-as-judge trajectory evaluator. OpenTelemetry GenAI conventions define `invoke_agent` and `execute_tool` operations with `gen_ai.agent.name` (Development stability). DeepEval, LangSmith, Braintrust, Phoenix exist (Week 7 notes).

### Cited Findings
- `pip install agentevals`; `create_trajectory_match_evaluator(trajectory_match_mode="strict")`; modes: strict (same tool calls, same order), unordered (same calls any order), subset (only tools in the reference), superset (at least the reference tools); `tool_args_match_mode`; `create_trajectory_llm_as_judge` with `TRAJECTORY_ACCURACY_PROMPT` / `..._WITH_REFERENCE`. — [Trajectory evals (LangSmith docs)](https://docs.langchain.com/langsmith/trajectory-evals)
- agentevals 0.0.9, 24 Jul 2025. — [PyPI agentevals](https://pypi.org/project/agentevals/)
- OTel GenAI agent spans: "invoke_agent {gen_ai.agent.name}" span name; `gen_ai.operation.name` values `create_agent`, `invoke_agent`, `execute_tool`; `gen_ai.conversation.id` for a session/thread; all attributes "Development" stability. Spec moved to the semantic-conventions-genai repo. — [OTel GenAI agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)
- DeepEval, LangSmith, Braintrust, Arize Phoenix summary — see Week 7 notes ([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), [DeepEval docs](https://deepeval.com/docs/getting-started)).

### Inferences
- The four agentevals modes map onto three course checks: "required tools present" (superset), "only allowed tools" (subset), and "required order" (strict on a subsequence). The lesson writes these in ~20 lines of plain Python, then names agentevals as the library version.

### Gaps
- agentevals' exact `tool_args_match_mode` values not confirmed (page points to the repo). Not taught.
