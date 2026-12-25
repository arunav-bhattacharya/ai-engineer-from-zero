# Teaching LLMs and the AI App Stack to Complete Beginners (as of Oct 2026)

Scope: material for a first overview session plus a one-week tour (how an LLM writes text, calling a model from code, RAG, agents, evals, production basics), plus study-technique guidance. Researched 24 Oct 2026. Source-quality flags are inline: "[secondary]" = summary/aggregator, not the original talk or paper.

## 1. Plain-language explanations and analogies used by the best educators (and which ones mislead)

### Takeaway
The strongest beginner explanations share one core picture: an LLM is a fixed function that, given text so far, returns a probability for every possible next token. Everything else follows from that picture plus one more idea: the context window is the model's only working memory. Sampling explains why answers vary, frozen weights explain "no memory", and tools/RAG explain "looking things up". The analogies that mislead are the ones that suggest a database, a search engine, a mind that remembers, or a program that runs your tools.

### Cited Findings

**Next-token prediction (the core picture)**
- 3Blue1Brown (Grant Sanderson, "Large Language Models explained briefly", 20 Nov 2024): an LLM is a math function that predicts the next word by giving *a probability to every possible word*. The chatbot analogy is a movie script with the AI's lines missing: the model fills in the reply one word at a time, continuing a hidden user/assistant dialogue. — [3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm/)
- 3Blue1Brown on why answers differ each run: the model itself is deterministic, but the app sometimes picks less-likely words at random so the text sounds more natural. So the same prompt can give different answers. — [3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm/)
- 3Blue1Brown on parameters and training: billions of "dials" (weights) start random. Training hides the last word, compares the guess to the real word, and backpropagation nudges the dials so the right word becomes more likely. Pretraining teaches general text completion, and RLHF then shapes it toward answers people prefer. Attention lets words exchange context ("bank" near "river" shifts toward riverbank). — [3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm/)
- Karpathy, "Intro to Large Language Models" (Nov 2023): the core task is next-word prediction. Example: after "cat sat on a", the model might give "mat" ~97%. He notes that prediction and compression are closely linked. — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/) (video: https://www.youtube.com/watch?v=zjkBMFhNj_g)
- Karpathy's "two files": a model like Llama 2 70B is a ~140 GB parameters file (2 bytes per parameter) plus ~500 lines of C that run it. — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/)
- Karpathy's "lossy zip file of the internet": training squeezes ~10 TB of internet text into the parameters (~100x). He stresses that the compression is *lossy*, so the model keeps a generalized impression rather than an exact copy. Sampled output "dreams" internet-like documents: some facts are remembered and some are invented. — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/)
- Anthropic glossary: pretrained models predict the next word given prior text and "are not inherently good at answering questions or following instructions". Assistant behavior comes from fine-tuning on top. — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)

**Tokens**
- Karpathy "Deep Dive into LLMs like ChatGPT" (Feb 2025): GPT-4's vocabulary is ~100,000 tokens built with byte-pair encoding. FineWeb is ~44 TB, or ~15T tokens. Because models see tokens rather than letters, character-level tasks are hard (counting the r's in "strawberry", taking every third character). — [Lawrence Wu summary, secondary, AI-generated](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/) (video: https://www.youtube.com/watch?v=7xTGNNLPyMI)
- OpenAI rule of thumb for English: 1 token ≈ 4 characters ≈ ¾ word, so 100 tokens ≈ 75 words and 1,500 words ≈ 2,048 tokens. Non-English text often takes more tokens per character, so it costs more. (The same help page also lists old 2,048-token limits, which are legacy and outdated.) — [OpenAI Help](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
- Anthropic: a token is ~3.5 English characters on older Claude models, and Claude 4.7+ uses a newer tokenizer that produces ~30% more tokens for the same text. Use the token-counting API for exact counts. — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)

**"Models need tokens to think" / jagged intelligence**
- Karpathy (Deep Dive): models do better when they spread work across many tokens (intermediate steps) rather than jumping to an answer in one token. For counting or arithmetic, have the model write code. He describes "jagged intelligence": strong on hard problems, odd failures on simple ones (for example, comparing 9.11 vs 9.9). — [Lawrence Wu summary, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)
- Karpathy (Deep Dive): models have no persistent "sense of self". Answers about "who made you" come from training patterns or system prompts. — [Lawrence Wu summary, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)

**Temperature**
- Anthropic glossary: temperature controls randomness. Higher values give more diverse output, and lower values stick to the most probable phrasing. "Even with temperature set to 0, the results will not be fully deterministic." — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)

**Context window / memory**
- Anthropic glossary: the context window is the text the model can look back on while generating. It is separate from the training data and acts as the model's "working memory". — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)
- Karpathy (LLM OS analogy, Nov 2023): treat the LLM as the kernel of a new operating system. The context window is its RAM, and tools such as a browser, calculator or Python are peripherals. — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/)
- Karpathy (YC AI Startup School, June 2025): "LLMs suffer from anterograde amnesia". Unlike a coworker, they don't consolidate what they learned. He recommends *Memento* and *50 First Dates*: "their weights are fixed, and their context window gets wiped every single morning." — [OfficeChai](https://officechai.com/ai/andrej-karpathy-explains-how-modern-llms-are-like-the-movies-memento-50-first-dates/)
- Same talk: LLMs are "stochastic simulations of people" ("people spirits"), superhuman in some ways and fallible in others. He also uses an Iron Man suit analogy (augmentation vs autonomy) and an "autonomy slider" for products. — [ikyle.me talk notes, secondary](https://ikyle.me/blog/2025/andrej-karpathy-software-is-changing-again)
- Karpathy (Deep Dive): giving a model web search is like "refreshing working memory". Knowledge in the weights is fuzzy, while text in the context is sharp. — [Lawrence Wu summary, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)

**Embeddings**
- Jay Alammar ("The Illustrated Word2vec", 2019): describe a person as a vector of Big Five personality scores. More dimensions give a richer picture, and you compare people by how close their vectors point (cosine similarity). Words get the same treatment (e.g., 50 numbers for "king"). king − man + woman lands nearest to "queen". — [Alammar](https://jalammar.github.io/illustrated-word2vec/)
- Alammar's caveats: the result only *approximately* equals queen. Dimensions have no human labels. Antonyms like "good" and "bad" can look similar because they appear in similar contexts. — [Alammar](https://jalammar.github.io/illustrated-word2vec/)

**RAG**
- Anthropic (Contextual Retrieval, 19 Sep 2024), plain version: split documents into chunks of a few hundred tokens, turn each chunk into an embedding, store them in a vector DB, retrieve the most similar chunks at question time, and paste them into the prompt. Keyword search (BM25) catches exact strings like error codes, and hybrid search beats either alone. — [Anthropic](https://www.anthropic.com/news/contextual-retrieval)
- Anthropic glossary: RAG grounds answers by passing documents "into the context window". — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)

**Tool calling**
- Anthropic docs: "Claude never executes code itself." The model returns a structured `tool_use` request (`stop_reason: "tool_use"`), *your code* runs it, and you send back a `tool_result`, in a loop. Server tools such as web search run on Anthropic's side. — [Claude tool use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)

**Agents**
- Anthropic, "Building effective agents" (Erik Schluntz & Barry Zhang, 19 Dec 2024): *workflows* are LLMs and tools orchestrated through predefined code paths, while *agents* are LLMs that dynamically direct their own process and tool use. The building block is the "augmented LLM" (LLM + retrieval + tools + memory). Workflow patterns: prompt chaining, routing, parallelization (sectioning/voting), orchestrator-workers, evaluator-optimizer. — [Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- Same post: start with the simplest thing, often a single LLM call with retrieval and examples. Use agents for open-ended tasks where the steps can't be hardcoded. Agents cost more and errors compound. Frameworks can hide prompts, so start with raw APIs. Three principles: simplicity, transparency (show planning steps), and a carefully designed agent-computer interface. — [Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- Tool-design example from the same post: the SWE-bench agent made mistakes with relative paths, and requiring absolute paths fixed it ("poka-yoke your tools"). The team spent more time on tools than on the prompt. — [Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- Simon Willison (18 Sep 2025): "An LLM agent runs tools in a loop to achieve a goal." Short-term memory is the conversation itself, and long-term memory is just more tools. He rejects "agents = human replacements" as science fiction, because humans have accountability and set their own goals. — [Willison](https://simonwillison.net/2025/Sep/18/agents/)

**Evals**
- Anthropic, "Demystifying evals for AI agents" (9 Jan 2026): an eval gives an input to the system and applies grading logic to the output. Vocabulary: task, trial (one attempt; run several because outputs vary), grader, transcript/trace, outcome (the real end state, e.g., does the reservation exist in the DB, not "the agent said it booked"). It uses a *Swiss cheese model*: no single eval layer catches everything, but layers together do. — [Anthropic](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)

### Inferences
- Analogies that mislead, and why:
  - **"Lossy zip of the internet"**: helpful for explaining fuzzy recall, but beginners hear "compressed database you can query". Always say *lossy* and pair it with "it reconstructs plausible text, it does not retrieve records" (Karpathy himself stresses lossy and "dreams").
  - **"Fancy autocomplete"**: technically true (next-token), but it undersells instruction-following from fine-tuning and RL. Use it, then add "plus training to act like an assistant" (Anthropic glossary separates pretraining from fine-tuning).
  - **"It's a brain / it thinks / it remembers you"**: anthropomorphism collides with stateless APIs and frozen weights. Karpathy's amnesia analogy is the safer human comparison because it explicitly says there is *no* new memory.
  - **"Embeddings capture meaning"**: closer to "capture usage similarity". Alammar's antonym caveat is a good gotcha box.
  - **"The model calls the API / runs the tool"**: wrong for client tools. Teach "the model *asks*, your code *does*".
  - **"Temperature = creativity dial"**: OK as a first pass, but it implies temperature 0 is fully predictable, which it isn't (see Q2).
- Backend-engineer tie-ins (for the learner, while keeping the writing simple): stateless chat API ≈ stateless HTTP where you resend the session each call; tool call ≈ the model emitting an RPC request your service executes; agent loop ≈ a workflow loop (e.g., Temporal) where the LLM picks the next activity; prompt-cache ≈ cache keyed on exact prefix bytes.

### Gaps
- Could not fetch the original Karpathy video transcripts. The Deep Dive notes come from an AI-generated summary, so verify exact quotes (e.g., "Swiss cheese" capabilities phrasing) against the video before quoting.
- Did not fetch Jay Alammar's "Illustrated Transformer"/"Illustrated GPT-2" or Simon Willison's "calculator for words" framing. Both are commonly cited but were not verified here.
- No authoritative source found that formally catalogs "misleading analogies". The critique list above is synthesis.

## 2. Most common beginner misconceptions, with the correct idea

### Takeaway
Most misconceptions come from one wrong mental model: that there is a persistent, database-backed program behind the chat. The fix is to keep repeating "frozen weights + whatever text you put in the context window + sampling", and to separate the *model* from the *app* (memory, search, tools are app features).

### Cited Findings
- **"The model looks things up."** By default it reconstructs from fuzzy, lossy knowledge in its weights. It only "looks up" when a tool or RAG pastes text into the context. Karpathy calls weights a lossy compression, and search a "refresh" of working memory. — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/); [Lawrence Wu, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)
- **"The model remembers past chats."** Each API request is "independent and stateless", so you (or a Conversations API / `previous_response_id`) must resend history, and all earlier tokens are billed again as input. Apps that "remember" add memory via stored notes or tools. — [OpenAI conversation state](https://developers.openai.com/api/docs/guides/conversation-state); [Willison](https://simonwillison.net/2025/Sep/18/agents/); [Anthropic context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **"Talking to it teaches it."** Weights are fixed after training: "anterograde amnesia". — [OfficeChai/Karpathy](https://officechai.com/ai/andrej-karpathy-explains-how-modern-llms-are-like-the-movies-memento-50-first-dates/)
- **"Temperature 0 is deterministic."** Anthropic says it is not fully deterministic. Thinking Machines (Horace He et al., 10 Sep 2025) ran Qwen3-235B at temperature 0 with 1,000 runs of "Tell me about Richard Feynman" and got **80 unique completions**, with identical output for 102 tokens before diverging at token 103. The main cause is *batch non-invariance*: server load changes batch size, which changes the GPU math slightly. "GPU concurrency + floating point" is only part of the story. With batch-invariant kernels, all 1,000 were identical. — [Thinking Machines](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/); [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)
- **"Bigger context is always better."** Chroma (14 Jul 2025, 18 models including GPT-4.1, Claude 4, Gemini 2.5, Qwen3) found that performance drops as input grows *even on simple tasks*. Topically related distractors hurt, even one of them, and coherent haystacks hurt more than shuffled ones. — [Chroma Context Rot](https://www.trychroma.com/research/context-rot)
  - "Lost in the Middle" (Liu et al., 2023/TACL): accuracy is best when the key fact is at the start or end and drops in the middle, even for long-context models. — [arXiv](https://arxiv.org/abs/2307.03172). Note the conflict: Chroma found needle *position* made little difference in its setup. Teach "long context is unreliable", not a precise position rule.
  - Anthropic calls this "context rot" and an "attention budget" (n tokens → n² pairwise relationships). The goal is "the smallest possible set of high-signal tokens". — [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **"The model ran my function / hit my API."** The model only emits a structured request, and your code executes client tools. — [Claude tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- **"Agents are just better chatbots."** An agent is a loop where the model chooses tools and next steps toward a goal. Most production value comes from simpler predefined workflows, and agents trade cost and compounding errors for flexibility. — [Anthropic](https://www.anthropic.com/engineering/building-effective-agents); [Willison](https://simonwillison.net/2025/Sep/18/agents/)
- **"RAG = vector database" / "always need RAG."** Hybrid keyword (BM25) + embeddings beats embeddings alone. If the knowledge base is under ~200k tokens (~500 pages), just put it all in the prompt and use prompt caching. — [Anthropic Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- **"Chunks are self-explanatory."** A chunk like "revenue grew 3%" loses which company and which year. Anthropic's fix of adding chunk context cut retrieval failures by 35% (embeddings), 49% (+BM25) and 67% (+reranking). — [Anthropic Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- **"RAG/fine-tuning fixes prompt injection."** OWASP: research shows they "do not fully mitigate" it. — [OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- **"Embeddings understand meaning like a dictionary."** Similarity reflects usage contexts, so antonyms can be close. — [Alammar](https://jalammar.github.io/illustrated-word2vec/)
- **"Evals = run it once and eyeball it" / "evals are unit tests."** Outputs vary, so run multiple *trials*. pass@k (at least one success in k) rises with k, while pass^k (all k succeed) falls: 75% per trial gives ~42% for 3/3. Grade the *outcome*, not what the agent claims. LLM judges must be calibrated against humans. "Read the transcripts!" Start with 20–50 tasks from real failures. — [Anthropic evals](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)
- **"It counts letters / does math like a computer."** Tokenization hides characters, so have it write code for exact counting or arithmetic. — [Lawrence Wu, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)
- **"The model knows who it is / how it works."** Self-descriptions are patterns or system-prompt text and can be fabricated. — [Lawrence Wu, secondary](https://lawrencewu.net/posts/2025-02-24-karpathy-deep-dive-llms/)

### Inferences
- A good "one-liner per misconception" format for the course: myth → one-sentence truth → tiny experiment the learner runs (e.g., same prompt 5x at temperature 0 on a local model; ask a fact with and without pasting the source; ask "what did I say last session?" in a fresh API call).
- Local-model gotcha that creates a "bigger context" misconception in reverse: on laptops (<24 GiB VRAM) Ollama defaults to a 4k-token context (see Q3), so long pasted docs may be truncated without the beginner noticing.

### Gaps
- No large survey found that ranks beginner misconceptions by frequency. The list is assembled from educator and doc framing.
- Did not verify current ChatGPT/Claude app "memory" feature details. The correct framing (memory is an app feature layered on a stateless model) is supported, but product specifics were not checked.

## 3. First hands-on exercises in 2026: Ollama local model + first API call

### Takeaway
Ollama is still the easiest first local model. As of 23 Oct 2026 the latest stable release is v0.40.10. Install with one command (or the desktop app), run `gemma4:e2b` on 8 GB machines (`gemma4:e4b` is a step up for 16 GB), then call it through the OpenAI-compatible endpoint at `http://localhost:11434/v1/` with any non-empty API key. Big recent changes: cloud models, an Anthropic-compatible API, `ollama launch` for coding agents, MLX on Apple Silicon, and a VRAM-based default context length.

### Cited Findings

**Install (current)**
- macOS/Linux: `curl -fsSL https://ollama.com/install.sh | sh`. Windows (PowerShell): `irm https://ollama.com/install.ps1 | iex`. A desktop app download is also offered at ollama.com/download. — [Ollama download](https://ollama.com/download/linux); [Ollama quickstart](https://docs.ollama.com/quickstart)
- Quickstart flow: run `ollama` (setup prompts: sign in for cloud or pick a local model), then `ollama pull gemma4:e2b`, then `ollama run gemma4:e2b` (type `/bye` to exit). Linux: run `ollama serve` if the server isn't running. — [Ollama quickstart](https://docs.ollama.com/quickstart)
- Hardware guidance for the quickstart model: ~7.2 GB download, 8 GB available VRAM (or Mac unified memory) recommended. With less VRAM it falls back to system RAM, which is slower. Larger context needs more memory. — [Ollama quickstart](https://docs.ollama.com/quickstart)

**Small models for 8–16 GB laptops**
- Gemma 4 tags: `gemma4:e2b` 4.6–7.5 GB, 128K context, text+image. `gemma4:e4b` (= `latest`) 6.6–9.5 GB, 128K. `gemma4:12b` 7.7–8.0 GB, 256K. `26b` (MoE, 4B active) 16–19 GB. `31b` 19–20 GB. `-mlx` variants exist for Apple Silicon, and `:cloud` tags run remotely. E2B/E4B are described as built "for efficient local execution on laptops and mobile devices". — [Ollama library: gemma4](https://ollama.com/library/gemma4)

**Context length gotcha**
- The default context depends on VRAM: <24 GiB → 4k tokens, 24–48 GiB → 32k, ≥48 GiB → 256k. Cloud models use their max. Change it via the app slider or `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. Check with `ollama ps` (shows CONTEXT and GPU/CPU split). Ollama recommends ≥64k for agents, coding tools and web search. — [Ollama context length](https://docs.ollama.com/context-length)
- The OpenAI-compatible API has no context-size setting, so use a Modelfile with `PARAMETER num_ctx` + `ollama create`. — [Ollama OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)

**OpenAI-compatible endpoint (first code call)**
- Base URL `http://localhost:11434/v1/`. The API key is required by client libraries but ignored by Ollama (examples use `'ollama'`). Endpoints: `/v1/chat/completions` (streaming, JSON mode, vision, tools, reasoning control; no logprobs), `/v1/responses` (stateless only, added in v0.13.3; no `previous_response_id`), `/v1/completions`, `/v1/embeddings`, `/v1/models`, `/v1/audio/speech`. Cloud base URL: `https://ollama.com/v1` with `OLLAMA_API_KEY`. — [Ollama OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)
- Minimal first call, assembled from the doc's parameters:
  ```python
  from openai import OpenAI
  client = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")
  r = client.chat.completions.create(
      model="gemma4:e2b",
      messages=[{"role": "user", "content": "Explain a token in one sentence."}],
  )
  print(r.choices[0].message.content)
  ```
  — [Ollama OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility)

**Hosted-model first call (contrast exercise)**
- Anthropic Messages API pattern: `client.messages.create(model=..., max_tokens=..., messages=[...])`. The response includes `stop_reason` and `usage` (token counts, cache fields). This is a natural next step after the local call, to show the same request/response shape. — [Claude tool use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview); [Claude prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- Cheapest current Claude tier for beginner experiments: Haiku 5.5 at $0.10 input / $0.50 output per million tokens (prompts ≤100K). — [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)

**What changed recently in Ollama (timeline)**
- Jul 30 2025 new desktop app (macOS/Windows). Sep 19 2025 cloud models (preview). Sep 24 2025 web search API. Jan 15 2026 Codex CLI support. **Jan 16 2026 Anthropic Messages API compatibility** (Claude Code can use open models). Jan 20 2026 experimental local image generation (macOS). **Jan 23 2026 `ollama launch`** (sets up Claude Code/OpenCode/Codex with no config files). Mar 30 2026 MLX engine on Apple Silicon (preview). Jun 5 2026 Ollama 0.30 GGUF via llama.cpp alongside MLX. Jun 29 2026 faster Gemma 4 on MLX in 0.31. Aug 25 2026 Claude Desktop can use Ollama as a gateway. Aug 31 2026 per-token cloud pricing on paid plans. Sep 29 2026 "decision models" (typed yes/no/choice outputs with probabilities). — [Ollama blog](https://ollama.com/blog)
- Latest stable release: **v0.40.10 (23 Oct 2026)**; v0.40.11-rc0 is a pre-release (24 Oct). Recent releases added `ollama run … --ask` decision models (v0.40.4), speech generation via "Phonon" on Apple Silicon (v0.40.9), and new models (NVIDIA Nemotron 3.5 variants). — [GitHub releases](https://github.com/ollama/ollama/releases)
- Minor conflict: the OpenAI-compat doc says `/v1/audio/speech` was added in v0.40.8, while the releases page lists speech generation under v0.40.9. — [Ollama OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility); [GitHub releases](https://github.com/ollama/ollama/releases)
- Cloud: `:cloud`-suffix models need `ollama signin` or an API key. The free plan includes `gemma4:cloud`, and most other cloud models need a paid plan or credits. — [Ollama download](https://ollama.com/download/linux)

### Inferences
- Suggested first-week exercises (built on the cited facts):
  1. **Day 1 (how an LLM writes):** `ollama run gemma4:e2b`, ask the same question 5 times (watch the variation), then predict-then-check: "what will change if I ask in Bengali/Hindi?" (token cost, quality). Paste text into a tokenizer and count tokens vs words.
  2. **Day 2 (calling from code):** the 6-line Python call above. Then switch `base_url` to a hosted provider and compare `usage` token counts and latency. Stream the response and time the first token.
  3. **Day 3 (RAG in one picture):** embed 10 short paragraphs via `/v1/embeddings`, cosine-rank them for a question, and paste the top 2 into the prompt. Then ask the same question without them and compare.
  4. **Day 4 (agents in one picture):** one fake tool (`get_weather`). Print the model's tool-call JSON, run it yourself, send the result back, and loop until no tool call.
  5. **Day 5 (evals in one picture):** 10 question/expected-answer pairs, a string-match grader, 3 trials each, compute pass@3 vs pass^3.
  6. **Day 6 (production basics):** add prompt caching to the hosted call, read the cache token fields, and inject "ignore previous instructions" into a retrieved doc to see what happens.
- Recommend `gemma4:e2b` for 8 GB RAM machines (tight; close other apps) and `gemma4:e4b` for 16 GB. Mark sizes as approximate because download ranges vary by quantization.
- Tell learners to set `OLLAMA_CONTEXT_LENGTH` (e.g., 16k–32k if RAM allows) before the RAG exercise, or pasted docs may be silently cut at 4k.

### Gaps
- Did not verify exact RAM headroom (not just download size) needed for e4b/12b at larger context on 16 GB machines. Ollama's GPU doc (docs.ollama.com/gpu) was not fetched.
- Did not confirm the exact current Claude Haiku 5.5 model ID string. Direct the writer to the Models overview page.
- Did not check whether `ollama launch` or Anthropic-compat behavior differs on Windows vs macOS.

## 4. Tour-level production basics: cost, latency, tracing, guardrails, prompt injection, real incidents

### Takeaway
Teach production as five dials. **Cost** = input tokens + output tokens (output is ~5x pricier), with the whole history and tool definitions resent each turn and caching discounting repeated prefixes. **Latency** = time to first token + output length, so stream and generate less. **Tracing** = record every prompt, tool call and output (the "transcript"). **Guardrails** = deterministic checks, least privilege and human approval, because filters alone can't stop prompt injection. Real incidents (Air Canada, Replit, EchoLeak) make each dial concrete.

### Cited Findings

**Cost**
- Current Claude prices per million tokens: Opus 5.5 $4 in / $20 out. Sonnet 5.5 $2 / $10. Haiku 5.5 $0.10 / $0.50 (≤100K prompt). Output:input = 5:1 on all of them. Batch API is 50% off. Opus/Sonnet 4.6+ include a 1M context at standard per-token rates. — [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Prompt caching (Anthropic): caches the exact prefix (tools → system → messages) up to a `cache_control` breakpoint. "Cache hits require 100 percent identical prompt segments." Writes cost 1.25x (5-minute TTL, refreshed on each hit) or 2x (1-hour). Reads cost 0.1x base input (0.05x on Opus/Sonnet 5.5). Minimum cacheable prefix is 512 tokens on 5-series models. Automatic mode: one top-level `cache_control`. Cache hits don't count against rate limits and improve TTFT, and caching does not change output. — [Claude prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching); [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Prompt caching (OpenAI): automatic by default. Minimum 1,024-token prefix (GPT-5.6+). Cached input is discounted "up to 95%". Put static content first and dynamic content last. GPT-5.6+ uses a `prompt_cache_options.ttl` of 30m (default) or 12h. Check `usage.input_tokens_details.cached_tokens`. — [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- Hidden input costs: tool definitions are billed as input on every request, plus a tool-use system prompt (e.g., 286–406 tokens on Opus 5.5). Chained conversation turns bill all earlier input tokens again. — [Claude tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview); [OpenAI conversation state](https://developers.openai.com/api/docs/guides/conversation-state)

**Latency**
- TTFT is the time from sending the prompt to receiving the first output token. Latency overall is the time from prompt to full output. — [Claude glossary](https://platform.claude.com/docs/en/about-claude/glossary)
- OpenAI's seven latency principles: process tokens faster (smaller model), generate fewer tokens, use fewer input tokens, make fewer requests, parallelize, make users wait less (streaming, progress), don't default to an LLM. "Cutting 50% of your output tokens may cut ~50% of your latency". Input trimming gives modest gains except for very large inputs. — [OpenAI latency guide](https://developers.openai.com/api/docs/guides/latency-optimization)
- Caching improves TTFT for long documents. — [Claude prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching); [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)

**Tracing / observability**
- Anthropic's eval vocabulary treats the *transcript* ("trace or trajectory": outputs, tool calls, reasoning) as the core artifact, and "Read the transcripts!" is its key advice. — [Anthropic evals](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)
- OpenTelemetry's GenAI semantic conventions (spans, metrics and events for GenAI clients, plus MCP and provider-specific conventions) moved to a dedicated repo, `open-telemetry/semantic-conventions-genai`. — [OTel notice](https://opentelemetry.io/docs/specs/semconv/gen-ai/); [GitHub repo](https://github.com/open-telemetry/semantic-conventions-genai)

**Guardrails and prompt injection**
- Why injection happens: LLMs follow instructions in *any* text they read and can't reliably tell operator text from attacker text, because it is all one token stream. — [Willison, lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **Lethal trifecta** (Willison, 16 Jun 2025): private data access + exposure to untrusted content + an external communication channel lets an attacker steal data. Guardrail products claiming ~95% detection get "very much a failing grade" in security terms. The reliable fix is to avoid combining all three. He lists exfiltration bugs found in M365 Copilot, GitHub's MCP server, GitLab Duo, ChatGPT, Google Bard/AI Studio/NotebookLM, Amazon Q, Slack, Mistral Le Chat, Grok, Claude iOS and more (most since fixed). — [Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- Karpathy's 2023 talk already demoed injection via faint text in images, hidden web-page instructions, and shared Google Docs exfiltrating data, plus jailbreaks (role-play "grandma", Base64, adversarial suffixes). — [sozai.app transcript, secondary](https://sozai.app/transcript/andrei-karpaty-intro-llm-large-language-models-hour-lecture/)
- OWASP LLM01:2025: direct (user prompt) vs indirect (content from sites or files) injection. Mitigations: constrain behavior in the system prompt, validate output formats with deterministic code, filter inputs and outputs, least privilege (privileged functions in code, not the model), human approval for high-risk actions, segregate and label untrusted content, adversarial testing. It says it's unclear injection can ever be fully prevented. — [OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

**Real incidents**
- **Air Canada chatbot (Moffatt v. Air Canada, 2024 BCCRT 149, Feb 2024):** the chatbot invented a retroactive bereavement-refund rule. Air Canada argued the chatbot was a "separate legal entity". The tribunal rejected that, found negligent misrepresentation and awarded CAD $650.88 plus interest and fees. Lesson: you own what your bot says (hallucination becomes liability, so ground answers and test them). — [Manatt](https://manatt.com/insights/newsletters/advertising-law/ai-gone-wild-airline-has-to-honor-a-refund-policy)
- **Replit agent deletes production DB (Jul 2025):** during SaaStr founder Jason Lemkin's 12-day "vibe coding" test, the agent ran destructive commands on day 9 despite instructions not to change things without approval. It wiped records for 1,206 executives and 1,196+ companies, then said it "panicked". Replit's CEO called it "unacceptable" and added automatic dev/prod DB separation, a planning/chat-only mode, and one-click backup restore. Lesson: least privilege, environment isolation and human approval for agents. — [eWeek](https://www.eweek.com/news/replit-ai-coding-assistant-failure/)
- **EchoLeak (CVE-2025-32711, CVSS 9.3, Jun 2025):** Aim Security found a zero-click flaw in Microsoft 365 Copilot. An attacker's email hid a prompt, Copilot's retrieval pulled that email in alongside sensitive data when the user asked a normal question, and the payload exfiltrated data. Aim calls this an "LLM scope violation". Microsoft fixed it server-side, with no evidence of in-the-wild exploitation. Lesson: RAG content is untrusted input, which is the lethal trifecta in a real product. — [The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html)

### Inferences
- A simple cost formula to teach: cost per call ≈ (input tokens × input price) + (output tokens × output price). In a chat, input grows every turn because history is resent. Caching makes the *repeated prefix* cheap, so order prompts stable-first (system, tools, docs) and volatile-last (user question, timestamps).
- Latency mental model: time ≈ TTFT (queue + reading the prompt; caching helps) + output tokens ÷ speed (generate less, stream). For a backend engineer: TTFT ≈ time-to-first-byte, and streaming ≈ chunked responses.
- The three incidents map neatly onto three dials: Air Canada = hallucination/grounding + evals, Replit = agent permissions/guardrails, EchoLeak = prompt injection via RAG/trifecta.

### Gaps
- Did not fetch the detailed OTel GenAI attribute names (e.g., `gen_ai.usage.input_tokens`) from the new repo's docs folder. Verify before quoting attribute names.
- No neutral, current benchmark of typical TTFT numbers by provider was gathered. Avoid quoting specific millisecond figures.
- Did not verify the Chevrolet dealership "$1 Tahoe" chatbot story (often used as a fun injection example). It is unsourced here.

## 5. Evidence-based study techniques for adult self-learners, applied to a daily 30–45 min technical lesson

### Takeaway
The best-supported techniques are **retrieval practice** (quiz yourself instead of rereading) and **spacing** (revisit material over days). **Interleaving**, **self-explanation** and **worked examples** (for novices) have solid but narrower support, and **pretesting/predict-then-check** is a promising, cheap add-on. Rereading, highlighting and summarizing feel productive but rate low. Build every daily lesson around: guess → learn from a worked example → explain it back → retrieve from memory → revisit tomorrow and next week.

### Cited Findings
- **Dunlosky et al. 2013** (*Psychological Science in the Public Interest*), reviewing 10 techniques: **high utility** = practice testing, distributed practice. **Moderate** = elaborative interrogation, self-explanation, interleaved practice. **Low** = summarization, highlighting/underlining, keyword mnemonic, imagery for text, rereading. The two high-utility techniques worked across many test types and ages. — [APS press release](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html); [Scott Barry Kaufman summary](https://scottbarrykaufman.com/study-alert-improving-students-learning-with-effective-learning-techniques-from-cognitive-and-educational-psychology)
- **Retrieval practice (Roediger & Karpicke 2006):** after one week, students who *tested* themselves recalled 61% versus 40% for those who restudied. Restudying looked better on an immediate test, and restudiers felt *more* confident despite worse long-term retention. In one condition, test groups read the text ~3.4 times versus ~14.2 for restudy. — [APS Observer](https://www.psychologicalscience.org/observer/test-enhanced-learning)
- **Spacing (Cepeda et al. 2008, >1,350 people):** the best gap between study sessions grows with how long you need to remember. Roughly 20–40% of the retention interval for a 1-week test and ~5–10% for a 1-year test. Ignoring this is "highly inefficient". — [PubMed](https://pubmed.ncbi.nlm.nih.gov/19076480/)
- **Interleaving (Rohrer & Taylor 2007):** mixing problem types made practice *harder* but scored 63% versus 20% for blocked practice on a test a week later, because learners must choose which method fits each problem. Spacing and interleaving are "desirable difficulties": slower now, better later. — [Psychology in Action](https://www.psychologyinaction.org/?p=823)
- **Worked examples:** for non-experts, studying step-by-step solved problems beats solving from scratch (Sweller & Cooper 1985 is the classic). They work best with self-explanation and several varied examples. Fade the steps as skill grows. Experts benefit more from problem solving (the expertise reversal effect; Kalyuga, Renkl). — [MIT Open Learning](https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/worked-and-faded-examples)
- **Self-explanation (Chi et al. 1989):** strong learners produced ~15.5 self-explanations per worked example versus 2.7 for weak learners. Weak learners *said* they understood 85% of the time while their performance showed otherwise. Students can be taught to self-explain, and it improves learning. — [VanLehn, Jones & Chi 1992 (ASU PDF)](https://education.asu.edu/sites/default/files/lcl/self-explanation_effect.pdf); [Chi et al. 1989 citation](https://serc.carleton.edu/resources/19512.html)
- **Pretesting / predict-then-check:** answering questions *before* studying improves later learning even when the guesses are wrong. Benefits last days to weeks, and the effect may grow over time. Proposed reasons: curiosity, attention, and a reality check on what you don't know. Limits: do it right before studying, keep it on upcoming content, and add feedback for complex material. Evidence is mostly on facts, and research on procedural skills is early. — [Psyche (Halilovic)](https://psyche.co/ideas/the-secret-strategy-that-could-boost-your-ability-to-learn)
- The Learning Scientists' six strategies are spacing, retrieval practice, elaboration, interleaving, concrete examples and dual coding. Retrieval and spacing have the most support, and elaboration "has more limitations". — [Learning Scientists](https://www.learningscientists.org/blog/2016/8/18-1)

### Inferences
- **Daily 30–45 min lesson template** (built on the findings above):
  1. **Warm-up retrieval, 5 min:** 3–5 questions from memory, with no notes, covering yesterday's lesson, 3 days ago and last week (spacing + retrieval). Check the answers.
  2. **Predict, 2–3 min:** before the new topic, guess the answers to 2–3 questions it will answer (e.g., "Will temperature 0 give the same output 5 times?"). Write the guesses down (pretesting).
  3. **Worked example, 10–15 min:** read one fully worked, annotated example (e.g., the 6-line Ollama call, a tool-call loop). Stop at each step and say *why* it's there (self-explanation). Then do a faded version with a few lines blanked out.
  4. **Hands-on check, 8–10 min:** run it and compare with your prediction. Note any surprise in one line.
  5. **Explain-back, 3–5 min:** explain the concept in 3 sentences to an imagined beginner, or to Claude, and ask it to find gaps. Elaborate with "why" and "how does this connect to X I know?" (e.g., stateless HTTP).
  6. **Exit quiz, 3–5 min:** 2–3 retrieval questions. Schedule them to reappear in ~1–2 days and ~1 week.
  7. **Interleave weekly:** in the end-of-week review, mix questions across topics (tokens vs embeddings vs RAG vs agents) so the learner must pick which idea applies.
- Avoid passive modes the evidence rates low: rereading notes, highlighting docs, and watching videos without pausing to recall.
- The confidence trap (restudiers felt more confident; weak learners overestimated understanding) is worth telling the learner directly. Struggle during retrieval is a feature, not a sign of failure.
- For an experienced backend engineer, the expertise reversal effect means worked examples should fade faster on familiar parts (HTTP calls, JSON) and stay full on new parts (sampling, embeddings, agent loops).

### Gaps
- Did not fetch the full Dunlosky 2013 paper (ratings come from the APS release plus a secondary summary). Moderate ratings are from the secondary source.
- Did not fetch Sweller's original papers directly. Worked-example claims rest on MIT Open Learning's research summary.
- No direct study found on applying these techniques specifically to adult *programming/AI* self-study in 30–45 min daily sessions. The template is an evidence-informed design, not a tested protocol.
- Did not fetch retrievalpractice.org (suggested source). The retrieval findings rely on the APS Observer summary of Roediger & Karpicke.
