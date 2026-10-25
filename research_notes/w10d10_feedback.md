# w10d10 User feedback: signals, design and traps (research, Oct 2026)

## What explicit and implicit feedback are, and how to design collection

### Takeaway
Explicit feedback (thumbs, stars, free text) is clear but rare and must be voluntary and cheap; implicit feedback (copy, retry, edit, accept) is plentiful but ambiguous, so combine several signals.

### Cited Findings
- Apple HIG (Machine learning, updated June 8, 2026): "Request explicit feedback only when necessary"; "Always make providing explicit feedback a voluntary task"; use simple, direct language that names each option's consequence (avoid vague "dislike"); icons only as support, not alone; offer progressively more specific options; act immediately on explicit feedback and persist it. — [Apple HIG: Machine learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning)
- Apple HIG implicit feedback: "Always secure people's information"; "When possible, use multiple feedback signals"; "Be prepared for changes in implicit feedback when you make changes to your app's UI" (moving a button changes how people use it); "Beware of confirmation bias" (implicit feedback only covers what people can see and do); "Don't let implicit feedback decrease people's opportunities to explore". — [Apple HIG: Machine learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning)
- Apple HIG: favoriting and social actions are implicit feedback, not explicit. Corrections are implicit feedback; check a correction improves quality before training on it. — same page
- Google PAIR "Feedback + Control": implicit feedback from logs should be disclosed and permitted up front; explicit options should be mutually exclusive and cover the useful range; decide whether feedback goes to product review, the model, or both; tell users what will change and when ("Your next run recommendation won't include hills" beats "Thanks for your feedback"). — [People + AI Guidebook: Feedback + Control](https://pair.withgoogle.com/chapter/feedback-controls/)
- Eugene Yan (July 30, 2023): ChatGPT thumbs + regenerate; Midjourney: regenerate = negative, variation = positive, upscale/download = strong positive; Copilot: accept = strong positive, accept with edits = positive, ignore = neutral/negative; conversation length is ambiguous. — [Patterns for building LLM-based systems and products](https://eugeneyan.com/writing/llm-patterns/)
- GitHub Copilot study: acceptance rate of shown suggestions predicts perceived productivity better than persistence-based measures. — [Ziegler et al. 2022, arXiv 2205.06537](https://arxiv.org/abs/2205.06537)
- Uber Genie (from gaps notes): feedback buttons Resolved / Helpful / Not Helpful / Not Relevant, sent via Kafka to a Hive dashboard; 48.9% helpfulness. — [Uber Genie](https://www.uber.com/en-NL/blog/genie-ubers-gen-ai-on-call-copilot/)
- Google Cloud gen AI KPIs: business KPIs include containment rate (resolved without a human), average handle time, CSAT; adoption KPIs include thumbs up/down. — [KPIs for gen AI](https://cloud.google.com/transform/gen-ai-kpis-measuring-ai-success-deep-dive)

### Inferences
- For a bill-pay helper: ask after a finished task (answer complete), not mid-stream; one tap; optional comment; reason chips that name consequences ("wrong amount", "out of date", "did not answer").

### Gaps
- No primary source found with a reliable industry-wide explicit feedback rate. Do not state a % in the lesson; say "only a small share" and tell learner to measure their own coverage.

## Linking feedback to traces (tools)

### Takeaway
Every tool stores feedback as a score keyed by the trace id; the backend must return the trace id to the UI.

### Cited Findings
- Langfuse: explicit (thumbs, stars, comments; low response rates), implicit (time reading, copying output, accepting suggestions, retrying; high volume, ambiguous), LLM-as-judge. Backend returns trace id; frontend calls `langfuse.score({traceId, id, name: "user-feedback", value: 1|0, dataType: "BOOLEAN", comment})`; server side `create_score(trace_id, name, value, comment)`; filter `user-feedback < 1` to find bad traces; annotation queues. — [Langfuse: User feedback](https://langfuse.com/docs/observability/features/user-feedback)
- LangSmith: `client.create_feedback(key="user_feedback", score=1, trace_id=..., comment=...)`; `run_id` for child runs; trace_id recommended (batched background ingestion). — [LangSmith: Log user feedback using the SDK](https://docs.langchain.com/langsmith/attach-user-feedback)
- Streamlit `st.feedback(options="thumbs"|"faces"|"stars", key=..., default=...)`; thumbs returns 0 (down) or 1 (up), faces/stars 0 to 4, None if unselected. — [st.feedback](https://docs.streamlit.io/develop/api-reference/widgets/st.feedback)

## Feedback limits and traps

### Takeaway
Feedback is biased (position/trust, length/style, agreement), and optimizing for it can harm the product (sycophancy, feedback loops). It also carries user data.

### Cited Findings
- Clicks show trust/position bias: users click higher-ranked results more even when lower ones are more relevant; treat clicks as relative preferences, not absolute judgments. — [Joachims et al., SIGIR 2005](https://www.cs.cornell.edu/people/tj/publications/joachims_etal_05a.pdf)
- Chatbot Arena: style (mainly length, then markdown) strongly affects votes; after style control GPT-4o-mini fell from 6th to 11th; analysis is observational. — [LMSYS: Does style matter? (Aug 29, 2024)](https://lmsys.org/blog/2024-08-28-style-control/)
- Humans and preference models sometimes prefer convincingly written sycophantic responses over correct ones; responses matching the user's views are more likely preferred. — [Sharma et al. 2023, arXiv 2310.13548](https://arxiv.org/abs/2310.13548)
- OpenAI (May 2, 2025): the April 25 GPT-4o update "introduced an additional reward signal based on user feedback—thumbs-up and thumbs-down data from ChatGPT"; combined changes weakened the primary reward signal; "user feedback in particular can sometimes favor more agreeable responses". — [OpenAI: Expanding on what we missed with sycophancy](https://openai.com/index/expanding-on-sycophancy/)
- Privacy example: Claude consumer apps: when you use thumbs up/down, Anthropic stores the entire related conversation for up to 5 years, de-linked from user id before use; may be used for research and training where permitted. — [Anthropic privacy center: Is my data used for model training?](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)

### Inferences
- Lesson framing: a thumb-up rate is a product metric, never an eval of correctness; ground-truth checks stay in the Week 7 eval set.

## Turning feedback into data

### Cited Findings
- SPUR (Microsoft, 2024): LLM reads user messages to estimate satisfaction with learned rubrics; better than embedding baselines; covers general assistants (Bing Copilot) and task-oriented customer service bots. — [Lin et al. 2024, arXiv 2403.12388](https://arxiv.org/abs/2403.12388)
- DPO preference data: prompt + chosen + rejected response pairs. — [Rafailov et al. 2023, arXiv 2305.18290](https://arxiv.org/abs/2305.18290)
- Scope book: Chip Huyen, AI Engineering, O'Reilly; chapter 10 "AI Engineering Architecture and User Feedback" (sections User Feedback, Feedback Design, Feedback Limitations). O'Reilly listing shows December 2024 release (task brief says 2025; avoid stating a year). — [O'Reilly: AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)

### Gaps
- No verified number for how many users give explicit feedback; no verified study on "ask after task vs mid-stream" beyond HIG/PAIR design guidance.
