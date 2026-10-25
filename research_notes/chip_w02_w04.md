# Chip Huyen gap fill: w02d8 (training), w02d2 (logprobs, sampling), w02d6 (benchmarks), w04d3 (test-time compute)

Researched 25 Oct 2026. Scope check only against Chip Huyen, *AI Engineering* (O'Reilly 2025), ch. 2 to 4. Book not quoted.

## 1. How models are trained (w02d8)

### Takeaway
Training is pre-training on a data mix, then post-training (SFT, preference tuning, RL). Data mix decides strengths. Compute is about 6 x parameters x tokens. Chinchilla says scale tokens with parameters (about 20 tokens per parameter), but modern models are trained far longer than that because inference cost matters. MoE separates total from active parameters.

### Cited Findings
- Llama 3 final pre-training mix: "roughly 50% of tokens corresponding to general knowledge, 25% of mathematical and reasoning tokens", 17% code, 8% multilingual. Flagship pre-trained "on 15.6T text tokens", "3.8 x 10^25 FLOPs", 405B dense, 128K context. Post-training: "SFT, rejection sampling (RS), and direct preference optimization", no RL in the core recipe. Trained on "up to 16K H100 GPUs"; achieved 380 to 430 TFLOPs per GPU, BF16 MFU 38 to 43%. Its own scaling law at 3.8e25 FLOPs suggested "a 402B parameter model on 16.55T tokens". — [Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- Llama 3 blog: "over 5% of the Llama 3 pretraining dataset consists of high-quality non-English data that covers over 30 languages". "Chinchilla-optimal amount of training compute for an 8B parameter model corresponds to ~200B tokens"; 8B and 70B "continued to improve log-linearly after we trained them on up to 15T tokens." — [Meta, Introducing Llama 3](https://ai.meta.com/blog/meta-llama-3/)
- Check: 6 x 405e9 x 15.6e12 = 3.79e25 FLOPs, matching the reported 3.8e25 (my calculation).
- Kaplan et al. 2020: loss "scales as a power-law with model size, dataset size, and the amount of compute"; training compute "C ≈ 6N floating point operators per training token"; forward pass about 2N per token. — [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)
- Chinchilla (Hoffmann et al. 2022): "the model size and the number of training tokens should be scaled equally"; Chinchilla 70B "on 1.4 trillion tokens", same compute as Gopher 280B, "uniformly and significantly outperforms Gopher"; MMLU 67.5%. Table 3: 1B -> 20.2B tokens, 10B -> 205.1B, 67B -> 1.5T (about 20 tokens per parameter). — [Training Compute-Optimal LLMs](https://arxiv.org/abs/2203.15556)
- Sardana et al.: account for inference demand; "train models smaller and longer than Chinchilla-optimal." — [Beyond Chinchilla-Optimal](https://arxiv.org/abs/2401.00448)
- Data limits: stock of public human text "around 300 trillion tokens", fully used "between 2026 and 2032" (published 6 Jun 2024). — [Epoch AI](https://epoch.ai/blog/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data)
- MoE example gpt-oss: 120b = 117B total, 5.1B active per token, 128 experts with 4 active, 36 layers, 128k context, fits in 80GB; 20b = 21B total, 3.6B active, 32 experts with 4 active, 16GB; MXFP4 native; Apache 2.0. — [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/)
- gpt-oss-120b config.json: hidden_size 2880, 36 layers alternating sliding (128 tokens) and full attention, 64 heads, 8 KV heads, head_dim 64, vocab 201,088, 128 local experts, 4 per token, max positions 131,072. — [config.json](https://huggingface.co/openai/gpt-oss-120b/raw/main/config.json)
- Qwen 3.5 family (course default model) is described as "Gated Delta Networks combined with sparse Mixture-of-Experts"; tags 0.8b to 122b, 256K context. — [Ollama qwen3.5](https://ollama.com/library/qwen3.5)
- Hybrids: IBM Granite 4.0-H "combines Mamba-2 layers and conventional transformer blocks sequentially in a 9:1 ratio", "over 70% reduction in RAM" for long inputs (2 Oct 2025). — [IBM](https://www.ibm.com/new/announcements/ibm-granite-4-0-hyper-efficient-high-performance-hybrid-models)
- InstructGPT: demonstrations -> supervised fine-tuning; rankings -> RLHF; 1.3B InstructGPT preferred over 175B GPT-3. — [Ouyang et al.](https://arxiv.org/abs/2203.02155)
- DPO: solves the RLHF problem "with only a simple classification loss", no sampling from the LM during fine-tuning. — [Rafailov et al.](https://arxiv.org/abs/2305.18290)
- Tulu 3: SFT, DPO, and "a novel method we call Reinforcement Learning with Verifiable Rewards (RLVR)". — [Tulu 3](https://arxiv.org/abs/2411.15124)
- DeepSeek-R1: reasoning "can be incentivized through pure reinforcement learning", emergent "self-reflection, verification"; Nature 645 (2025). — [DeepSeek-R1](https://arxiv.org/abs/2501.12948)
- Sycophancy: "both humans and preference models (PMs) prefer convincingly-written sycophantic responses over correct ones" a non-negligible fraction of the time. — [Sharma et al.](https://arxiv.org/abs/2310.13548)
- GPT-4o rollback (post 29 Apr 2025): update was "overly flattering or agreeable"; cause: weighted short-term thumbs-up/down feedback too much. — [OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/)
- Hallucination (5 Sep 2025): arbitrary rare facts can't be predicted from patterns; accuracy-only scoring encourages models "to guess rather than say I don't know". — [OpenAI, Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/)
- Model cards = README.md with YAML metadata; should cover intended uses and limitations, training params, datasets, evaluation results. — [HF model cards](https://huggingface.co/docs/hub/model-cards)

### Inferences
- Llama 3 405B: 15.6T / 405B = about 39 tokens per parameter; Llama 3 8B at 15T is about 1,900 per parameter, far past Chinchilla's 20.
- Weights memory for gpt-oss-120b: 117B x 0.5 byte (4-bit) = about 58.5 GB, consistent with "fits in 80GB".
- KV cache per token (full attention, bf16): 2 x 36 x 8 x 64 x 2 bytes = 73,728 bytes; real is lower since half the layers use a 128-token window.

### Gaps
- No primary source for exact data mix of current closed models (vendors do not publish).
- gpt-oss training token count not stated on the intro page; not used.

## 2. Logprobs, top-k, min-p, stop sequences, entropy (w02d2)

### Takeaway
OpenAI exposes logprobs only when reasoning effort is `none` (GPT-6 Luna, GPT-6 Sol). Anthropic ignores them. Ollama has them on its native /api/chat but not on its OpenAI-compatible endpoint.

### Cited Findings
- OpenAI: "When reasoning effort is not `none`, remove `temperature`, `top_p`, and `top_logprobs`." "For Chat Completions, also remove `logprobs`." "For Responses, remove `message.output_text.logprobs` from `include`." "GPT-6 Astra and GPT-6.1 Sol do not support the `none` reasoning effort; GPT-6 Sol and GPT-6 Luna do." — [OpenAI latest-model guide](https://developers.openai.com/api/docs/guides/latest-model)
- OpenAI chat response: per-token logprob "if it is within the top 20 most likely tokens"; -9999.0 marks very unlikely tokens. — [Chat create reference](https://developers.openai.com/api/docs/api-reference/chat/create)
- OpenAI cookbook use cases: classification confidence, retrieval Q&A self-evaluation, autocomplete, token highlighting, perplexity (archived). — [Using logprobs](https://developers.openai.com/cookbook/examples/using_logprobs)
- OpenAI `stop`: user reports of "400 Unsupported parameter: 'stop' is not supported with this model" on gpt-5.4 (1 Apr 2026); Responses API returns "Unknown parameter: 'stop'" (28 Apr 2026). Docs note: "Not supported with latest reasoning models o3 and o4-mini". [community, not official] — [thread 1](https://community.openai.com/t/does-gpt-5-4-not-support-stop-sequences-with-the-chat-completions-api/1378338); [thread 2](https://community.openai.com/t/does-responses-api-support-stop-parameter-or-not/1379909)
- Anthropic OpenAI-compat: `logprobs` "Ignored", `top_logprobs` "Ignored", response logprobs "Always empty"; `n` "Must be exactly 1". — [Claude OpenAI SDK compatibility](https://platform.claude.com/docs/en/cli-sdks-libraries/libraries/openai-sdk)
- Anthropic stop: `stop_sequences=["END", "STOP"]`; `stop_reason == "stop_sequence"`, read `response.stop_sequence`. — [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)
- Ollama native /api/chat: top-level `logprobs` (bool), `top_logprobs` (int); response `logprobs` array of {token, logprob, bytes, top_logprobs}; `think` true/false/null; `options` has temperature, num_predict, top_k, min_p, stop. — [Ollama chat API](https://docs.ollama.com/api/chat)
- Ollama OpenAI compatibility: logprobs not supported ("[ ] Logprobs"); `stop` supported; `n` not supported. — [Ollama OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)
- Ollama Modelfile: top_k default 40; top_p 0.9; min_p 0.0 "relative to the probability of the most likely token"; temperature 0.8; stop "When this pattern is encountered the LLM will stop generating text and return". — [Modelfile](https://docs.ollama.com/modelfile)
- min-p: "dynamic truncation method", "top token's probability as a scaling factor", gains "especially at higher temperatures". — [Nguyen et al.](https://arxiv.org/abs/2407.01082)
- Perplexity = "exponentiated average negative log-likelihood of a sequence". — [HF perplexity](https://huggingface.co/docs/transformers/perplexity)
- Karpathy's nanochat reports `val_bpb`, "validation loss in vocab-size-invariant units of bits per byte". — [nanochat](https://github.com/karpathy/nanochat)

### Gaps
- Gemini logprobs not verified (out of scope).

## 3. Benchmarks and leaderboards (w02d6)

### Cited Findings
- AA Intelligence Index v4.3.2: 10 evals. Agents 30% (AA-Briefcase, GDPval-AA, AutomationBench-AA); Coding 20% (Terminal-Bench 4.0, SciCode); General 30% (AA-Omniscience, GDP.pdf, AA-LCR); Scientific Reasoning 20% (HLE, CritPt). MMLU-Pro, AIME 2025, LiveCodeBench listed as "Legacy Evaluations" (no reason given). IFBench under "Additional Evaluations". — [AA methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- HLE: models score "over 90% accuracy on popular benchmarks like MMLU"; HLE has 2,500 questions. — [Humanity's Last Exam](https://arxiv.org/abs/2501.14249)
- Saturation example: SWE-bench Verified from about 30% to over 80% in roughly a year. — [Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) (from w07 notes)
- Contamination: GSM1k mirrors GSM8k; accuracy drops "up to 8%"; "some models may have partially memorized GSM8k"; frontier models show minimal overfitting. — [Zhang et al.](https://arxiv.org/abs/2405.00332)
- IFEval: "25 types of those verifiable instructions and constructed around 500 prompts", e.g. "write in more than 400 words", "mention the keyword of AI at least 3 times". — [Zhou et al.](https://arxiv.org/abs/2311.07911)
- IFBench: 58 new verifiable out-of-domain constraints; "most models strongly overfit on a small set of verifiable constraints". — [Pyatkin et al.](https://arxiv.org/abs/2507.02833)
- LMArena renamed Arena on 28 Jan 2026 (arena.ai); 5M+ monthly users. — [Arena blog](https://arena.ai/blog/lmarena-is-now-arena/)
- Arena scores are Bradley-Terry coefficients (formerly called Elo); style control adds length and markdown features. — [LMSYS style control](https://lmsys.org/blog/2024-08-28-style-control)
- Arena-Rank: Bradley-Terry plus contextual features for style control; closed-form 95% intervals (18 Dec 2025, updated 21 Feb 2026). — [Arena-Rank](https://arena.ai/blog/arena-rank)
- Text leaderboard page: 5,430,034 votes across 323 models; scores shown with ± (e.g. 1504±7); top three within about 4 points. — [Arena text leaderboard](https://arena.ai/leaderboard/text)
- Leaderboard Illusion: "27 private LLM variants tested by Meta in the lead-up to the Llama-4 release"; Google and OpenAI got about 19.2% and 20.4% of arena data; 83 open-weight models 29.7%. — [Singh et al.](https://arxiv.org/abs/2504.20879)

### Gaps
- Text leaderboard page showed vendors but not model names in the fetch; "last updated Mar 5, 2026" per page, possibly a stale label.

## 4. Test-time compute (w04d3)

### Cited Findings
- Self-consistency: sample diverse reasoning paths, select "the most consistent answer"; GSM8K +17.9%, SVAMP +11.0%, AQuA +12.2%, StrategyQA +6.4%, ARC-challenge +3.9%. — [Wang et al.](https://arxiv.org/abs/2203.11171)
- Verifiers: "generate many candidate solutions and select the one ranked highest by the verifier." — [Cobbe et al.](https://arxiv.org/abs/2110.14168)
- Large Language Monkeys: coverage grows with samples; SWE-bench Lite 15.9% (1 sample) to 56% (250 samples); without automatic verifiers, majority voting and reward models "plateau beyond several hundred samples". — [Brown et al.](https://arxiv.org/abs/2407.21787)
- Snell et al.: compute-optimal allocation >4x more efficient than best-of-N; can beat a 14x larger model; depends on prompt difficulty. — [Snell et al.](https://arxiv.org/abs/2408.03314)
- Ollama OpenAI-compat does not support `n`, so N samples = N calls; Claude `n` must be 1. — sources above.
