# Week 11 gaps: dataset engineering for fine-tuning (w11d9) and fine-tuning extras (w11d3, w11d4). Research as of 25 Oct 2026

Scope check only against Chip Huyen, AI Engineering, ch. 7 (memory math, quantization, PEFT, merging, hyperparameters) and ch. 8 (quality, coverage, quantity, acquisition, synthesis, distillation, processing). Nothing below quotes the book.

## How much and how good must fine-tuning data be?

### Takeaway
Small, clean, well-crafted sets go far for narrow tasks; measure with a learning curve before collecting more.

### Cited Findings
- OpenAI SFT guide: minimum 10 examples; "starting with 50 well-crafted demonstrations and evaluating the results"; improvements seen from 50 to 100; if 50 do nothing, revisit the task or prompt before adding data. The guide also describes distilling a larger model's tuned outputs into a smaller model. (OpenAI's fine-tuning platform is winding down; the guide is moving to legacy docs, see w11.md.) — [OpenAI supervised fine-tuning guide](https://developers.openai.com/api/docs/guides/supervised-fine-tuning)
- LIMA (Zhou et al., 2023): a 65B LLaMa fine-tuned on 1,000 carefully curated prompts and responses; "almost all knowledge in large language models is learned during pretraining." — [arXiv 2305.11206](https://arxiv.org/abs/2305.11206)
- A learning curve shows training and validation score for varying numbers of training samples, "to find out how much we benefit from adding more training data". When both converge low, more data probably will not help; a big train/validation gap at small sizes suggests more data helps. — [scikit-learn: Validation curves](https://scikit-learn.org/stable/modules/learning_curve.html)
- LoRA keeps up with full fine-tuning until data outgrows the adapter; on ~100k pairs / billions of tokens standard LoRA underperforms full FT. — [Thinking Machines, LoRA Without Regret](https://thinkingmachines.ai/blog/lora/); [Biderman et al. 2405.09673](https://arxiv.org/abs/2405.09673)

### Inferences
- Run-it-yourself rule for the lesson: train on 25/50/100 percent of the same train split, score the same frozen test set, and read the slope of the last step.

### Gaps
- No primary source gives a universal "N examples per task type" table; teach it as ranges plus a learning curve.

## Labels: guidelines and agreement

### Cited Findings
- Cohen's kappa = (p_o - p_e) / (1 - p_e); 1 is full agreement, 0 is chance level; `sklearn.metrics.cohen_kappa_score(y1, y2)`; example gives 0.6875. — [scikit-learn cohen_kappa_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html)

### Gaps
- Kappa cut-offs ("0.8 is good") come from convention (Landis and Koch 1977), not verified here; present as a rough rule of thumb or omit.

## Synthesis with an LLM, and its risks

### Cited Findings
- Self-Instruct (Wang et al., 2022): a model generates instructions, inputs and outputs, then the pipeline filters invalid or too-similar samples; +33% absolute on Super-NaturalInstructions for vanilla GPT-3. — [arXiv 2212.10560](https://arxiv.org/abs/2212.10560)
- Model collapse (Shumailov et al.): training on model-generated content causes irreversible defects where the tails (rare parts) of the original distribution disappear; seen in VAEs, GMMs and LLMs. Later published in Nature (2024); Nature page could not be fetched, so cite arXiv. — [arXiv 2305.17493](https://arxiv.org/abs/2305.17493)
- Week 7 synthetic eval rule (w07.md): generate inputs, not outputs; synthetic data cannot tell you frequency. — [Hamel, evals FAQ](https://hamel.dev/blog/posts/evals-faq/)

## Distillation and when it is allowed

### Cited Findings
- Hinton, Vinyals, Dean (2015): transfer what a large model or ensemble learned into one smaller model that is cheaper to run. — [arXiv 1503.02531](https://arxiv.org/abs/1503.02531)
- OpenAI Terms of Use (effective 1 Jan 2026): you may not "Use Output to develop models that compete with OpenAI", nor "Automatically or programmatically extract data or Output". — [OpenAI Terms of Use](https://openai.com/policies/row-terms-of-use/)
- Anthropic Commercial Terms (effective 17 Jun 2025) D.4: may not "access the Services to build a competing product or service, including to train competing AI models". Customer owns Outputs (Section B). — [Anthropic Commercial Terms](https://www.anthropic.com/legal/commercial-terms)
- Gemini API terms (updated 28 Apr 2026): "You may not use the Services to develop models that compete with the Services". — [Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms)
- Llama 3.1 license 1.b.i: if you use Llama Materials or outputs to create, train, fine tune or improve an AI model that is distributed, include "Llama" at the beginning of its name; 700M MAU clause. — [Llama 3.1 LICENSE](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/LICENSE)
- Qwen3-0.6B (the course's fine-tune base) is Apache 2.0. — [Qwen3-0.6B model card](https://huggingface.co/Qwen/Qwen3-0.6B)

### Inferences
- Distilling a hosted frontier model into an internal, narrow classifier that does not compete is the usual reading, but "compete" is not defined precisely; tell learners to ask legal. Not legal advice.

## Processing: dedup, contamination, formatting

### Cited Findings
- Lee et al. (2021): >1% of unprompted output copied verbatim from training data; dedup cuts memorized emissions about 10x; train-test overlap affects over 4% of validation sets of standard datasets; a 61-word sentence repeated 60,000+ times in C4. — [arXiv 2107.06499](https://arxiv.org/abs/2107.06499)
- MinHash LSH finds sets whose Jaccard similarity exceeds a threshold in sub-linear time; approximate (false positives and negatives); `threshold`, `num_perm`. — [datasketch MinHash LSH](https://ekzhu.com/datasketch/lsh.html)
- Spark ML has "MinHash for Jaccard Distance" and "Approximate Similarity Join" in its LSH section (JVM option). Class name MinHashLSH not confirmed from fetched text. — [Spark ML features](https://spark.apache.org/docs/latest/ml-features.html)
- Chat templates: each model expects its own control tokens; wrong ones give "drastically worse performance"; `add_generation_prompt` opens the assistant turn. ChatML example uses `<|im_start|>`. — [HF Chat templates](https://huggingface.co/docs/transformers/main/en/chat_templating)
- TRL formats: conversational `messages`, and conversational prompt-completion `{"prompt": [...], "completion": [...]}`. — [TRL dataset formats](https://huggingface.co/docs/trl/dataset_formats)
- SFTTrainer "will automatically apply the chat template" for conversational data; loss on completion only for prompt-completion by default; `eval_dataset` must meet the same requirements as `train_dataset`; default eval_strategy 'no'. — [TRL SFT Trainer](https://huggingface.co/docs/trl/sft_trainer)

## Training memory, PTQ vs QAT, PEFT family, merging (w11d3, w11d4)

### Cited Findings
- HF "model training anatomy": mixed precision keeps fp16 copy (2 B) and fp32 copy (4 B) = 6 B/param; Adam momentum + variance in fp32 = 8 B/param (bitsandbytes quantized Adam about 2 B); gradients 4 B/param; activations vary with batch size, sequence length, depth and hidden size, "This is why batch size or sequence length can exhaust GPU memory even if the model itself fits"; example: 4B model, mixed precision, batch 16 needs roughly 85 GB. — [HF model memory anatomy](https://huggingface.co/docs/transformers/model_memory_anatomy)
- ZeRO paper (Rajbhandari et al., 2019) is the classic source for model-state memory; abstract does not give the per-parameter numbers. — [arXiv 1910.02054](https://arxiv.org/abs/1910.02054)
- PyTorch QAT post (30 Jul 2024): PTQ quantizes after training; QAT inserts fake-quantize ops during fine-tuning so the model adapts to rounding noise, then converts. Llama3-8B int8-activation/int4-weight: QAT recovered 96% of the HellaSwag degradation vs PTQ; about 34% slower fine-tuning. — [PyTorch blog: QAT for LLMs](https://pytorch.org/blog/quantization-aware-training/)
- Adapters (Houlsby et al., 2019): within 0.4% of full fine-tuning on GLUE, adding 3.6% parameters per task. — [arXiv 1902.00751](https://arxiv.org/abs/1902.00751)
- Soft prompts (PEFT): prompt tuning trains only prepended virtual-token embeddings; prefix tuning inserts trainable prefixes into all layers; p-tuning. Prefix tuning reportedly matches full FT with about 1000x fewer parameters. Papers 2104.08691, 2101.00190, 2103.10385. — [PEFT Soft prompts guide](https://huggingface.co/docs/peft/main/en/conceptual_guides/prompting)
- Task arithmetic (Ilharco et al., 2022): task vector = fine-tuned weights minus base weights; adding vectors improves several tasks; negating lowers one. — [arXiv 2212.04089](https://arxiv.org/abs/2212.04089)
- PEFT model merging: TIES (trim, elect sign, merge) and DARE (drop and rescale) via `add_weighted_adapter(..., combination_type="ties", density=...)`; merging LoRA adapters from the same base avoids token conflicts. — [PEFT Model merging](https://huggingface.co/docs/peft/developer_guides/model_merging)
- mergekit: linear (model soups), SLERP, task arithmetic, TIES, DARE and more; "Merges can be run entirely on CPU or accelerated with as little as 8 GB of VRAM." — [mergekit](https://github.com/arcee-ai/mergekit)

### Gaps
- No single source compares multi-task fine-tuning vs separate adapters in production; teach it as a trade-off (forgetting and interference vs serving many adapters, link vLLM multi-LoRA from w11.md).
