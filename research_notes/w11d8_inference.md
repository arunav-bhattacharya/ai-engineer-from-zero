# w11d8 Inference optimization: how serving gets fast and cheap (research, 25 Oct 2026)

Scope from Chip Huyen, "AI Engineering" ch. 9 (ideas only, not quoted): prefill vs decode bottlenecks; TTFT/TPOT/ITL/latency; throughput and goodput; MFU/MBU; accelerators (FLOPs, memory size, bandwidth, SRAM, power); model optimization (quantization, distillation, pruning, speculative decoding, inference with reference, parallel decoding, attention/KV-cache tricks, kernels/compilers); service optimization (batching, prefill/decode split, prompt caching, parallelism).

## The two phases and the metrics

### Takeaway
Prefill processes all prompt tokens in parallel and is compute-heavy; decode makes one token per step, rereading all weights, so it is memory-bandwidth-bound. TTFT reflects prefill (plus queueing), TPOT reflects decode. Goodput = rate served within both SLOs.

### Cited Findings
- Splitwise: inference has "a compute-intensive prompt computation, and a memory-intensive token generation"; token generation does "not require the compute capability of the latest GPUs"; 1.4x throughput at 20% lower cost, or 2.35x throughput at same cost/power. — [Splitwise, Patel et al., arXiv 2311.18677](https://arxiv.org/abs/2311.18677)
- Databricks (12 Oct 2023): TTFT = how fast users see first output; TPOT = time per output token per user; latency = TTFT + TPOT x tokens; throughput = output tokens/s across all users; decoding "is memory-bound"; MBU = achieved bandwidth / peak bandwidth, achieved = (params bytes + KV bytes) / TPOT. Example: 7B in 16-bit, TPOT 14 ms -> 14 GB per 14 ms = 1 TB/s; on 2 TB/s peak MBU = 50%. H100-80GB has 2.15x A100-40GB bandwidth. — [Databricks LLM inference performance engineering](https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices)
- DistServe: goodput is "the maximum rate that can be served within both TTFT and TPOT constraints on each GPU"; 7.4x more requests or 12.6x tighter SLO, >90% of requests within constraints. — [DistServe, Zhong et al., arXiv 2401.09670](https://arxiv.org/abs/2401.09670)
- MFU: Pope et al. report the latency vs model FLOPS utilization (MFU) trade-off; 29 ms/token at low batch (int8 weights) and 76% MFU during large-batch prefill on PaLM 540B. — [Efficiently Scaling Transformer Inference, arXiv 2211.05102](https://arxiv.org/abs/2211.05102)
- vllm bench serve reports TTFT, TPOT, ITL and throughput; `--goodput` takes KEY:VALUE SLOs in ms with keys ttft, tpot, e2el; `--max-concurrency`, `--request-rate` (default inf), `--burstiness`, `--percentile-metrics` (default ttft,tpot,itl), `--metric-percentiles` (default 99). — [vLLM bench serve CLI](https://docs.vllm.ai/en/latest/cli/bench/serve/); [vLLM benchmarking](https://docs.vllm.ai/en/latest/benchmarking/cli/)
- Earlier course: OpenAI latency guide says halving output tokens can halve latency, halving input saves 1 to 5% (used in w03d6). — [OpenAI latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)

### Inferences
- Cost per million output tokens = GPU price per hour / (output tokens per hour at the latency target). Using goodput, not peak throughput, gives the honest figure. Course examples use labeled example prices.

### Gaps
- No primary-source formal definition of MFU found in an abstract (PaLM abstract does not mention it); we define it in plain words and cite Pope et al.

## Hardware in one view

### Takeaway
Same compute, more memory bandwidth = faster LLM inference: H200 has the same listed BF16 FLOPs as H100 but 141 GB at 4.8 TB/s vs 80 GB at 3.35 TB/s, and NVIDIA claims up to ~1.9x faster Llama2 70B inference.

### Cited Findings
- H100 SXM: 80 GB, 3.35 TB/s, BF16 1,979 TFLOPS and FP8 3,958 "with sparsity". — [NVIDIA H100](https://www.nvidia.com/en-us/data-center/h100/)
- Structured sparsity is "doubling the performance of standard Tensor Core operations"; Table 1: FP16/BF16 1000 TFLOPS dense, 2000 with sparsity (preliminary). — [NVIDIA Hopper in depth](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/)
- H200 SXM: 141 GB, 4.8 TB/s, BF16 1,979 TFLOPS with sparsity; "up to 2X" inference vs H100 on LLMs like Llama2; 1.9x Llama2 70B (preliminary, specific settings). — [NVIDIA H200](https://www.nvidia.com/en-us/data-center/h200/)

### Inferences
- H100 ~1,000 dense TFLOPS / 3.35 TB/s ~ 300 FLOPs per byte read. Decode at batch 1 does ~2 FLOPs per weight per token and reads 2 bytes per weight in bf16 (~1 FLOP/byte), so compute idles; batching B requests reuses each weight read B times.
- Rough single-stream ceiling: bandwidth / bytes read per token. 8B bf16 (16 GB) on H100: ~200 tokens/s upper bound; 4-bit (~5 GB): ~650.

## Making the model cheaper

### Cited Findings
- Speculative decoding: "2X-3X acceleration" on T5-XXL, "identical outputs", "without changing the distribution", no retraining. — [Leviathan et al., arXiv 2211.17192](https://arxiv.org/abs/2211.17192)
- vLLM speculative methods: EAGLE, MTP, draft model, parallel draft (PARD), n-gram, suffix decoding, and more; "theoretically lossless up to the precision limits of hardware numerics"; FLy verification is lossy; aimed at "medium-to-low QPS ... memory-bound workloads"; n-gram/suffix give "modest speedups without increasing workload during peak traffic". Flags: `--speculative-config '{"method": "ngram", "num_speculative_tokens": 4, "prompt_lookup_min": 2, "prompt_lookup_max": 5}'` and `{"method": "draft_model", "model": "<draft>", "num_speculative_tokens": 5}`. — [vLLM speculative decoding](https://docs.vllm.ai/en/latest/features/speculative_decoding/)
- Prompt lookup decoding: string match in the prompt replaces the draft model; 2x-4x on input-grounded tasks, ~2.4x average on summarization/context QA, poor on roleplay; in HF transformers via `prompt_lookup_num_tokens=10`. — [prompt-lookup-decoding README](https://github.com/apoorvumang/prompt-lookup-decoding)
- OpenAI Predicted Outputs: `prediction` parameter in Chat Completions; GPT-4o / GPT-4.1 series only; rejected tokens billed as completion tokens; no function calling. — [OpenAI Predicted Outputs](https://developers.openai.com/api/docs/guides/predicted-outputs)
- PagedAttention / vLLM: 2-4x throughput vs FasterTransformer and Orca at same latency (SOSP 2023). — [Kwon et al., arXiv 2309.06180](https://arxiv.org/abs/2309.06180). Blog: 60-80% KV waste before, under 4% after, up to 24x vs HF Transformers. — [vLLM blog 2023](https://vllm.ai/blog/2023-06-20-vllm)
- FlashAttention: "IO-aware exact attention", tiling to reduce HBM <-> SRAM traffic. — [Dao et al., arXiv 2205.14135](https://arxiv.org/abs/2205.14135). FA-3 for Hopper (beta), FA-4 for Hopper and Blackwell (H100, B200). — [flash-attention GitHub](https://github.com/Dao-AILab/flash-attention)
- vLLM prefix caching: hashes each full KV block by its tokens and the prefix before it (plus LoRA id, cache salt); only full blocks cached; LRU eviction. — [vLLM prefix caching design](https://docs.vllm.ai/en/latest/design/prefix_caching/)
- SGLang RadixAttention "aggressively caches and reuses the KV ... states across prompts"; big gains with high prefix overlap (agents with long system prompts); Thoughtworks Radar Assess, Apr 2026. — [Thoughtworks Radar: SGLang](https://www.thoughtworks.com/radar/tools/sglang)
- Distillation: DistilBERT 40% smaller, 60% faster, keeps 97% of BERT's language understanding. — [Sanh et al., arXiv 1910.01108](https://arxiv.org/abs/1910.01108)
- Pruning + distillation: Minitron 8B/4B from 15B with up to 40x fewer training tokens, 1.8x compute savings for the family. — [Muralidharan et al., arXiv 2407.14679](https://arxiv.org/abs/2407.14679)
- Quantization quality (course notes w11.md): FP8 effectively lossless; INT4 weight-only competitive. — [Kurtic et al., arXiv 2411.02355](https://arxiv.org/abs/2411.02355)

## Making the service cheaper

### Cited Findings
- Orca: iteration-level scheduling instead of request-level; 36.9x throughput vs FasterTransformer on GPT-3 175B at same latency (OSDI '22). — [Orca, USENIX OSDI 22](https://www.usenix.org/conference/osdi22/presentation/yu)
- Anyscale (22 Jun 2023): static batching keeps the batch fixed until all finish; continuous batching (they also call it dynamic batching or iteration-level scheduling) refills slots; up to 23x vs naive with vLLM, ~8x for continuous batching alone. — [Anyscale continuous batching](https://www.anyscale.com/blog/continuous-batching-llm-inference)
- Triton dynamic batcher: waits up to `max_queue_delay_microseconds` to form a batch, for stateless models; LLM continuous/inflight batching ("form batches of requests at each iteration step") is separate. — [Triton batcher docs](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html)
- Note: terminology conflict. Anyscale uses "dynamic batching" as a synonym for continuous; Triton (and Chip Huyen) use dynamic = time-window batching. Lesson uses the Triton meaning and says so.
- vLLM disaggregated prefill: separate instances for prefill and decode; tune TTFT and ITL separately and control tail ITL; "DOES NOT improve throughput"; "experimental". — [vLLM disaggregated prefill](https://docs.vllm.ai/en/latest/features/disagg_prefill.html)
- vLLM parallelism: one GPU fits -> no distribution; single node -> tensor parallel (`--tensor-parallel-size`); multi-node -> TP per node x PP across nodes; PP preferred over TP on GPUs without NVLink. — [vLLM parallelism and scaling](https://docs.vllm.ai/en/latest/serving/parallelism_scaling/)

## Engines and providers (Oct 2026)

### Cited Findings
- vLLM latest v0.32.0 (18 Oct 2026); v0.31.0 (5 Oct). Highlights: GPU n-gram speculator, draft-model spec decode in Model Runner V2. — [vLLM releases](https://github.com/vllm-project/vllm/releases)
- vLLM install `uv pip install vllm --torch-backend=auto`; `vllm serve Qwen/Qwen2.5-1.5B-Instruct` on http://localhost:8000; Linux, Python 3.11-3.14. — [vLLM quickstart](https://docs.vllm.ai/en/latest/getting_started/quickstart.html)
- vLLM endpoints: /v1/completions, /v1/chat/completions, /v1/responses, /v1/messages. — [vLLM online serving](https://docs.vllm.ai/en/latest/serving/online_serving/)
- SGLang: "high-performance serving framework for large language models and multimodal models"; docs at docs.sglang.io; "RadixAttention, prefix caching, and multi-GPU parallelism"; "Compatible with Hugging Face and OpenAI APIs". Latest v0.5.21 (2 Oct 2026): prefix cache on a Rust core by default; PD instances switch roles without restart. — [SGLang GitHub](https://github.com/sgl-project/sglang); [SGLang docs](https://docs.sglang.io/); [SGLang releases](https://github.com/sgl-project/sglang/releases)
- TGI "is now in maintenance mode"; recommends vLLM, SGLang, llama.cpp, MLX. — [TGI docs](https://huggingface.co/docs/text-generation-inference/index)

## Load testing and rate limits

### Cited Findings
- Locust: "open source performance/load testing tool for HTTP and other protocols", users written in Python; docs at 2.47.0. — [Locust docs](https://docs.locust.io/en/stable/what-is-locust.html)
- Claude rate limits: RPM, ITPM, OTPM per model class; 429 with `retry-after`; token bucket; for most models only uncached input counts toward ITPM. — [Claude rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- OpenAI: RPM, RPD, TPM, TPD, IPM; headers `x-ratelimit-remaining-requests`, `x-ratelimit-remaining-tokens`; org and project level; vary by model; backoff with jitter if no Retry-After. — [OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)

## JVM

### Cited Findings
- Quarkus LangChain4j OpenAI: `quarkus.langchain4j.openai.base-url`, `api-key`, `chat-model.model-name`, `timeout`, `log-requests`; works with "any provider that supports OpenAI-compatible APIs". — [Quarkus LangChain4j OpenAI chat model](https://docs.quarkiverse.io/quarkus-langchain4j/dev/openai-chat-model.html)
- LangChain4j `OpenAiChatModel.builder().baseUrl(...).apiKey(...).modelName(...)`; streaming: `OpenAiStreamingChatModel`. — [LangChain4j OpenAI](https://docs.langchain4j.dev/integrations/language-models/open-ai)

### Gaps
- No GPU and no Ollama in this sandbox: code is run against a local mock server with artificial prefill and per-token delays.
