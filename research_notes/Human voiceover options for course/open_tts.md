# Open-Source / Open-Weight TTS for Teacher-Like Course Narration (as of 24 Oct 2026)

Context: 10-25 h of narration, generated ahead of time on a CPU-only Linux box, possibly in a sandbox where pip, npm and GitHub downloads work but Hugging Face (HF) is blocked. All dates are when I retrieved or tested something (24 Oct 2026) unless a source date is given.

## Q1. Which open models sound most human today? (ranking by public arenas, with dates)

### Takeaway
On the Artificial Analysis (AA) Speech Arena (read 24 Oct 2026), the best-sounding open-weight models are large and need a GPU: Fish Audio Drama 3 Preview (1248), Breeze TTS 2 (1230), Ming-3.0-tts (1191), Fish Audio S2 Pro (1110) and Step Audio EditX (1100). Most of them also carry non-commercial or research licenses. Among small, permissively licensed models that can run on a CPU, **Kokoro-82M (Elo 1066) is the highest-rated**. It sits level with NVIDIA Magpie-Multilingual 357M (1065) and above Chatterbox (1025), Zonos (1000), VibeVoice 1.5B (956), Qwen3-TTS (930), XTTS-v2 (915) and StyleTTS 2 (890). I could not retrieve the TTS Arena V2 leaderboard.

### Cited Findings
- AA Speech Arena, read 24 Oct 2026. The page shows 98 models, and its FAQ says 18 of them are open weights. Top open-weight models it names: **Fish Audio Drama 3 Preview 1248 (Oct 2026), Breeze TTS 2 1230 (Aug 2026), Ming-3.0-tts 1191 (Oct 2026), Fish Audio S2 Pro 1110 (Mar 2026), Step Audio EditX 1100 (Feb/Mar 2026)**. Overall #1 is Eleven v4 Turbo at 1336 (closed). — [Artificial Analysis TTS leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
- On the same page (read 24 Oct 2026), well-known open models are lower: Voxtral TTS 1091 (Mar 2026); OpenAudio S1 1087 (Jun 2025); **Kokoro 82M v1.0 1066 (Jan 2025)**; Magpie-Multilingual 357M 1065 (Feb 2026); Maya 1048; Higgs Audio V3 1045 (Jun 2026); OpenAudio S1 Mini 1045; **Chatterbox 1025** (May 2025; "Chatterbox HD" 1110 is listed separately); **Zonos-v0.1 1000; VibeVoice 1.5B 956; Qwen3 TTS 930 (Jan 2026); XTTS v2 915; StyleTTS 2 890**; MetaVoice v1 847. **Orpheus, Dia, F5-TTS, MeloTTS, Kyutai and IndexTTS do not appear.** The page does not mark open-weight status row by row, so open status is confirmed only for the five FAQ entries. — [Artificial Analysis TTS leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
- Snapshot from 25 Sep 2026 (secondary, via a pricing tracker). Open-weight AA Elo: Breeze TTS 2 1205 (non-commercial, 3.47B), Fish Audio S2 Pro 1122 (commercial use needs a paid agreement), Step Audio EditX 1095, Mistral Voxtral 4B TTS 1078 (CC BY-NC 4.0), NVIDIA Magpie-Multilingual 1063 (357M, custom license, commercial allowed), Kokoro 82M 1063 (Apache 2.0), Maya1 1044, Chatterbox 1023 (MIT), VibeVoice 1.5B 950. Orpheus 3B, Sesame CSM-1B and Qwen3-TTS 1.7B were "not ranked". — [Digital Applied, Sept 2026](https://www.digitalapplied.com/blog/best-text-to-speech-models-september-2026-ranked-priced)
- Breeze TTS 2 (BreezeBlue, a startup of about 15 people). Announced 16-17 Aug 2026; weights published on HF on 25 Aug 2026. 3B parameters. Code is Apache 2.0, but the weights are under a "breezeblue-research-and-non-commercial-license". It ranked #1 open-weights on AA Provider Voices (Elo 1215, captured 26 Aug 2026). — [OrcaRouter blog](https://www.orcarouter.ai/blog/breeze-tts-2-tops-open-weights-speech-arena)
- Kokoro voices graded by the model's author: af_heart = A, af_bella = A-, af_nicole = B-, bf_emma = B- (best British). The best male voices are am_michael, am_fenrir and am_puck at C+. Most other voices are C or D. — [Kokoro-82M VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)
- Chatterbox's "preferred over ElevenLabs 65.3% to 24.5%" figure comes from Resemble AI's own study, so it is vendor data. — [LocalAIMaster, Jun/Jul 2026](https://localaimaster.com/blog/best-local-tts-models)
- Warning about secondary "leaderboard 2026" blogs: one (offlinetts.com) removed its score tables in a 30 Sep 2026 correction because it had kept no source export ("We do not publish a current numeric order here"). — [OfflineTTS blog](https://offlinetts.com/blog/tts-arena-leaderboard-2026/)

### Inferences
- If the model must be permissively licensed and practical on a CPU, Kokoro is the quality ceiling we can confirm. The open models that sound clearly better (Fish Drama 3 / S2, Breeze 2, Ming-3.0, Higgs v3, Voxtral) are 0.5-4B GPU-class models and mostly non-commercial or research-only.
- Kokoro's arena score comes mostly from its best voices (af_heart, af_bella). Male and British voices are graded much lower, so a male "teacher" voice will likely sound less natural than the female ones.
- AA numbers moved by about 3-25 points between the 25 Sep and 24 Oct snapshots (Breeze 1205 to 1230; Kokoro 1063 to 1066). Treat the rankings as approximate tiers, not exact positions.

### Gaps
- **TTS Arena V2** (TTS-AGI): the leaderboard page is a JavaScript app, and the fetch returned only navigation, no rankings. No TTS Arena V2 numbers are included here.
- No public arena ranks the CPU-first models Pocket TTS, Supertonic, Piper, KittenTTS, Soprano or NeuTTS, so I cannot rank their naturalness against Kokoro.
- Open-weight status of "Chatterbox HD", "Fish Audio S2.1 Pro", "Voxtral 3 TTS" and "Maya" on the AA page is unconfirmed.
- Sesame CSM, Orpheus, Dia, F5-TTS, Kyutai TTS, MeloTTS and IndexTTS have no current arena scores in what I found.

## Q2. Details of the top candidates: license, size, CPU speed, voices, accents, controls

### Takeaway
For CPU-only batch narration, the realistic choices are **Kokoro-82M**, **Pocket TTS**, **Supertonic**, **Piper** and **Chatterbox-Nano**. Kokoro gives the best quality per CPU-hour (about 1.28 core-hours per hour of audio, Apache 2.0, 28 English voices in American and British accents). Pocket TTS and Supertonic are faster but have no arena data. Piper is the fastest and lowest quality. Chatterbox Turbo, Dia, Zonos, Orpheus, Higgs, IndexTTS, VibeVoice, Fish, F5 and XTTS are GPU-class or non-commercial. **No small model ships a built-in Indian English voice except Indic Parler-TTS (0.9B).** The other route to an Indian accent is cloning a consented reference voice.

### Cited Findings
**CPU benchmark (Picovoice, AMD Ryzen 7 5700X, 64 GB RAM, published 14 Jul 2026, updated 18 Aug 2026; "core-hour ratio" = CPU-core-hours per hour of audio):**
- Piper 0.35x / 2.6 GB peak RAM / 61 MB model. Pocket TTS 0.37x / 610 MB / 242 MB. Supertonic 2 0.52x / 450 MB / 262 MB. **Kokoro 1.28x / 2.0 GB / 341 MB**. Kitten TTS Nano 3.1x / 320 MB / 42 MB. Soprano 4.1x / 700 MB / 280 MB. NeuTTS-Nano Q4 7.3x / 2.1 GB / 507 MB. **Chatterbox-Turbo 13.4x / 7.5 GB / 2,980 MB**. No quality (MOS) scores were reported. — [Picovoice on-device TTS benchmark 2026](https://picovoice.ai/blog/on-device-tts/)
- Licenses as listed in that benchmark: Kokoro, Pocket TTS and Kitten TTS Nano are Apache 2.0. Soprano, Supertonic TTS 2 and Chatterbox are MIT. Piper (piper1 fork) is GPLv3; the original Rhasspy Piper was MIT. — [Picovoice](https://picovoice.ai/blog/on-device-tts/)

**Kokoro-82M (+ kokoro-onnx)**
- Model is Apache 2.0; the kokoro-onnx wrapper is MIT. `pip install -U kokoro-onnx`. The README claims "near real-time on macOS M1" and recommends the misaki G2P (grapheme-to-phoneme) package. — [kokoro-onnx GitHub](https://github.com/thewh1teagle/kokoro-onnx)
- Latest PyPI releases: kokoro-onnx 0.6.1 (19 Aug 2026); `kokoro` (PyTorch) 0.9.4 and misaki 0.9.4 (both 5 Apr 2025). — [PyPI kokoro-onnx](https://pypi.org/project/kokoro-onnx/), [PyPI kokoro](https://pypi.org/project/kokoro/) (checked through the PyPI JSON API, 24 Oct 2026)
- Voices: 28 English voices. American: 11 female, 9 male. British: 4 female (bf_alice, bf_emma, bf_isabella, bf_lily) and 4 male (bm_daniel, bm_fable, bm_george, bm_lewis). — [kokoro-js npm](https://npmjs.com/package/kokoro-js)
- **No Indian English voice.** There are 4 Hindi voices (hf_alpha, hf_beta, hm_omega, hm_psi), all graded C. — [Kokoro VOICES.md](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)
- Has no voice cloning; uses 54 built-in voices across languages. Usable on CPU. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models)

**Pocket TTS (Kyutai, tech report dated 13 Jan 2026)**
- About 100M parameters. Runs about 6x faster than real time on a MacBook Air M4 CPU, using 2 cores, with about 200 ms to first audio. 26 preset voices (e.g. alba, anna, azelma, charles, vera, plus Italian, Spanish, German, Portuguese and French voices). Voice cloning from a WAV file via `--voice`; cloning without explicit, lawful consent is prohibited. Languages: EN, FR, DE, PT, IT, ES. Code is MIT; "each voice has its own license" (see the HF page). Weights are on HF (kyutai/pocket-tts). Install with `pip install pocket-tts`. Browser use only through community ports (Rust/WASM, ONNX Runtime Web, jax-js). — [Pocket TTS GitHub](https://github.com/kyutai-labs/pocket-tts)
- PyPI pocket-tts 4.0.1 was uploaded 21 Oct 2026; the largest file is about 0.9 MB, so the weights are not bundled. — [PyPI pocket-tts](https://pypi.org/project/pocket-tts/) (JSON API check, 24 Oct 2026)
- License conflict: Picovoice lists Pocket TTS as Apache 2.0 ([Picovoice](https://picovoice.ai/blog/on-device-tts/)), while the repo says voices have per-voice licenses ([GitHub](https://github.com/kyutai-labs/pocket-tts)).

**Supertonic (Supertone)**
- Supertonic 3 (29 Apr 2026) is about 99M parameters and supports 31 languages, including English and Hindi. Supertonic 2 (6 Jan 2026) is about 66M. Sample code is MIT; the model is **OpenRAIL-M**. `speed` can be set from 0.7 to 2.0, and `total_steps` (5-12) trades quality for speed. Voice styles include M1, M3-M5 and F3-F5. Claims to handle currency, phone numbers and units without pre-processing. Runs on ONNX Runtime, including onnxruntime-web (WebGPU/WASM) and Transformers.js. Weights are on HF (Supertone/supertonic-3). **The repo "will be archived" and there will be no further official development; Voice Builder stops after 31 Aug 2026.** — [Supertonic GitHub](https://github.com/supertone-inc/supertonic)
- PyPI `supertonic` 1.3.1 (18 May 2026). — [PyPI](https://pypi.org/project/supertonic/)

**Piper (now OHF-Voice/piper1-gpl)**
- Development moved to the OHF-Voice org, and the license changed to GPLv3 in v1.3.0. Latest release is v1.8.0 (4 Sep, presumably 2026), which adds a `libpiper` C++ CLI from v1.5.0. `piper.download_voices` fetches voices from Hugging Face. — [piper1-gpl releases](https://github.com/OHF-Voice/piper1-gpl/releases)
- PyPI piper-tts 1.8.0 (4 Sep 2026), GPL-3.0-or-later; the largest wheel is about 32.6 MB (no voices included). — [PyPI piper-tts](https://pypi.org/project/piper-tts/)
- The original rhasspy/piper (MIT) is archived. Piper is CPU-first and runs on a Raspberry Pi 4. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models)
- Voices available: many en_US voices (lessac, ryan, amy, kristin, joe, john, bryce, norman, hfc_male, hfc_female, libritts_r, l2arctic, kusal, reza_ibrahim and others). en_GB voices include alan, alba, aru, cori (high), jenny_dioco, northern_english_male, southern_english_female/male, semaine, vctk, dii and miro. **No en_IN voice in sherpa-onnx's mirror.** — [sherpa-onnx tts-models assets](https://github.com/k2-fsa/sherpa-onnx/releases/expanded_assets/tts-models)
- Community Hindi (hi_IN) Piper voices exist. They are Hindi, not Indian English. — [HF pronoobie/piper-voices-hindi](https://huggingface.co/pronoobie/piper-voices-hindi), [AUR piper-voices-hi-in](https://aur.archlinux.org/packages/piper-voices-hi-in)

**Chatterbox family (Resemble AI)**
- The README lists Turbo (350M, English, paralinguistic tags like [laugh] and [chuckle]); **Nano (110M, English, aimed at on-device/CPU, "3x faster than realtime on 8 CPU cores")**; Multilingual V3 (about 0.5B, 23 languages including Hindi); and the original (500M). All are MIT. **Every output carries an imperceptible Perth watermark.** Controls: `exaggeration` (default 0.5) and `cfg_weight` (about 0.3 gives slower, more deliberate pacing). Turbo and Nano need a reference clip (about 10 s); if the clip's language does not match, the output can inherit its accent. Weights are on HF. `pip install chatterbox-tts`. — [Chatterbox GitHub](https://github.com/resemble-ai/chatterbox)
- PyPI chatterbox-tts 0.1.7 (26 Mar 2026). — [PyPI](https://pypi.org/project/chatterbox-tts/)

**Indic Parler-TTS (AI4Bharat), the only built-in Indian English option found**
- Apache 2.0, 0.9B parameters (F32). 21 languages, and it "officially supports Indian English accents through its English voices". Named speakers: Thoma and Mary are recommended for English; others include Swapna, Dinesh, Meera, Jatin, Aakash, Sneha, Kabir, Priya, Raghav and Kavya. A text description controls pitch, speaking rate (slow to fast) and expressivity (monotone to highly expressive). Falls back to CPU; no CPU speed figures given. The model card now recommends **Indic-Speak** over Indic Parler-TTS. HF only. — [HF ai4bharat/indic-parler-tts](https://huggingface.co/ai4bharat/indic-parler-tts)

**GPU-class or restrictively licensed models (poor fit for CPU-only use)**
- **Coqui XTTS-v2**: CPML (non-commercial). About 0.5B parameters; zero-shot cloning from about 6 s; 17 languages; about 4-6 GB VRAM. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models). The maintained `coqui-tts` code fork is MPL-2.0, v0.28.0 (19 Oct 2026). — [PyPI coqui-tts](https://pypi.org/project/coqui-tts/). AA Elo 915. — [AA](https://artificialanalysis.ai/text-to-speech/leaderboard)
- **F5-TTS**: code MIT, weights **CC-BY-NC**. About 336M parameters; RTF about 0.15 (GPU); 4-8 GB VRAM. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models). PyPI f5-tts 1.1.22 (23 Jul 2026). — [PyPI](https://pypi.org/project/f5-tts/)
- **Dia (Nari Labs)**: 1.6B, Apache 2.0, English only. GPU only ("CPU support is planned"); about 4.4 GB VRAM in bf16; 2.1x real time on an RTX 4090 with compile. The voice changes between runs unless you fix the seed or use an audio prompt. Nonverbal tags should be used sparingly. Dia2 has been released. — [Dia GitHub](https://github.com/nari-labs/dia)
- **Orpheus 3B (Canopy Labs)**: Apache 2.0, Llama backbone, emotion tags, about 8-12 GB VRAM. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models)
- **Sesame CSM-1B**: Apache 2.0, 1B, not ranked on AA. — [Digital Applied](https://www.digitalapplied.com/blog/best-text-to-speech-models-september-2026-ranked-priced)
- **Zonos v0.1 (Zyphra)**: Apache 2.0. Needs a GPU with 6 GB+ (the hybrid variant needs an RTX 3000-series or newer). CPU works "provided there is enough free RAM" but is much slower. About 2x real time on a 4090. Controls for rate, pitch and emotions (happiness, anger, sadness, fear); cloning from 10-30 s. Languages: EN, JA, ZH, FR, DE. — [Zonos GitHub](https://github.com/Zyphra/Zonos)
- **Fish Speech / OpenAudio S1-mini**: 0.5B; weights CC-BY-NC-SA-4.0 (code Apache-2.0); 13 languages. **Fish S2 weights use a research license, and commercial use needs a separate license.** — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models)
- **Higgs Audio v3 (Boson AI)**: about 4B parameters (from the model name), under the "Boson Higgs Audio v3 Research and Non-Commercial License". Zero-shot cloning and inline emotion/style/prosody control. Weights on HF. — [Higgs Audio GitHub](https://github.com/boson-ai/higgs-audio)
- **IndexTTS-2.5 (bilibili)**: released 10 Aug 2026, 0.8B, under the bilibili Model Use License (commercial use by inquiry). `duration_factor` 0.5-2.0, an 8-dimension emotion vector, and emotion from text. Benchmarked on an RTX 4090; CPU not addressed. Weights on **HF and ModelScope**. — [IndexTTS GitHub](https://github.com/index-tts/index-tts)
- **VibeVoice (Microsoft)**: TTS code open-sourced 25 Aug 2025 and **removed 5 Sep 2025 after misuse**; community forks keep it. VibeVoice-Realtime-0.5B (3 Dec 2025) is single-speaker with preset voices only and no cloning. 1.5B weights are about 5.4 GB. Licensed MIT, but the model card describes it as research-oriented. — [JoaoQueiros blog, checked 7 Aug 2026](https://www.ai.joaoqueiros.com/blog/vibevoice-local-tts-microsoft-removed-code-safe-setup). The 1.5B model generates up to about 90 min of multi-speaker audio and needs about 7 GB VRAM. — [WindowsForum, 27 Aug 2025](https://windowsforum.com/news/vibevoice-open-source-hour-scale-multi-speaker-tts-for-research.378871/)
- **Qwen3-TTS (Alibaba, open-sourced Jan 2026)**: Apache 2.0, 0.6B and 1.7B, in Base, CustomVoice and VoiceDesign variants. — [LocalAIMaster](https://localaimaster.com/blog/best-local-tts-models); [Gigazine, 23 Jan 2026](https://gigazine.net/gsc_news/en/20260123-qwen3-tts-family-opensource). Community GGUF ports exist on HF. — [HF ldov/Qwen3-TTS-GGUF](https://huggingface.co/ldov/Qwen3-TTS-GGUF). AA Elo 930. — [AA](https://artificialanalysis.ai/text-to-speech/leaderboard)
- **Kyutai TTS (delayed-streams-modeling)**: code is MIT (Python) and Apache (Rust). Built for Rust server and MLX deployment; no CPU-only path described. Weights are in an HF collection. — [Kyutai DSM GitHub](https://github.com/kyutai-labs/delayed-streams-modeling)
- **StyleTTS 2**: AA Elo 890 (Jun 2023 entry). — [AA](https://artificialanalysis.ai/text-to-speech/leaderboard)
- **MeloTTS**: English and zh_en VITS packs are on sherpa-onnx GitHub (vits-melo-tts-en 155 MB). — [sherpa-onnx assets](https://github.com/k2-fsa/sherpa-onnx/releases/expanded_assets/tts-models)

### Inferences
- **Rough wall-clock time for 25 h of audio**, from Picovoice core-hour ratios with ideal parallelism on 8 cores:
  - Kokoro: about 32 core-hours, so about 4 h.
  - Pocket TTS: about 9 core-hours, so about 1.2 h.
  - Piper: about 9 core-hours, so about 1.1 h.
  - Supertonic 2: about 13 core-hours, so about 1.6 h.
  - Chatterbox-Turbo: about 335 core-hours, so about 42 h.
  - Chatterbox-Nano: about 8 h at its claimed 3x real time on 8 cores.

  These are estimates. Actual per-process threading and the 2 GB RAM peak per Kokoro process will limit how many processes can run in parallel.
- **Teacher voice picks (Kokoro):**
  - Female American: af_heart or af_bella (A / A-).
  - Female British: bf_emma (B-).
  - Male American: am_michael, am_fenrir or am_puck (C+).
  - Male British: bm_george or bm_fable (C).
- **Indian English:** the only built-in option is Indic Parler-TTS (or its successor Indic-Speak). It is a 0.9B model hosted only on HF, so CPU speed is likely slow (not measured) and HF access is required. The alternative is cloning a consenting Indian-accented speaker with Pocket TTS, Chatterbox or XTTS.
- Piper's `en_US-l2arctic-medium` is built on the L2-ARCTIC non-native-speaker corpus, which I believe includes Hindi-L1 speakers. That could give an Indian-accented English speaker, but I have **not verified** this. Similarly, I have not verified whether `en_US-kusal-medium` has a South Asian accent.
- For a purely personal self-study course, non-commercial licenses (XTTS CPML, F5 CC-BY-NC, Fish CC-BY-NC-SA, Higgs v3, Breeze) may be acceptable. For these models the bigger blocker is the lack of a GPU, not the license. If the course is ever sold or published, use only Apache, MIT or OpenRAIL-M models (Kokoro, Pocket, Supertonic, Chatterbox, Zonos, Dia, Orpheus, Qwen3-TTS, Indic Parler). Piper's GPLv3 covers the code, not the generated audio (my interpretation, not legal advice).
- Chatterbox's Perth watermark is harmless for a course, but it means every output can be identified as AI-generated.

### Gaps
- No naturalness comparison was found between Pocket TTS, Supertonic, Chatterbox-Nano and Kokoro on the same text.
- Accents of the Pocket TTS English voices (American or British) and their male/female split are not documented in what I read.
- No CPU RTF figures for Indic Parler-TTS, Qwen3-TTS (0.6B), Sesame CSM, Orpheus or Kyutai TTS 1.6B.
- Kyutai TTS weights license, Sesame CSM gating, Orpheus' Llama-derived license terms and the Magpie license details were not checked against primary sources.
- Licenses of the individual Pocket TTS voices were not checked on HF.

## Q3. Where are the weights hosted? (HF only, or also GitHub releases / PyPI)

### Takeaway
I tested this sandbox on 24 Oct 2026. **Hugging Face was blocked** (proxy connect rejected), while **PyPI and GitHub release downloads worked**. Only two of the strong options have weights on GitHub: **Kokoro**, via kokoro-onnx releases and sherpa-onnx's `tts-models` release, and **Piper/MeloTTS/KittenTTS/Matcha**, via sherpa-onnx's `tts-models` release. Every other model (Pocket TTS, Supertonic, Chatterbox, Indic Parler, Qwen3, Dia, Zonos, Higgs, Fish, XTTS, F5, IndexTTS) loads from Hugging Face, and IndexTTS is also on ModelScope. None of the PyPI wheels bundle model weights.

### Cited Findings
- **Direct test in this sandbox (24 Oct 2026):**
  - `curl https://huggingface.co/hexgrad/Kokoro-82M/...` failed: "CONNECT tunnel failed, response 403", proxy reason "connect_rejected".
  - PyPI JSON API calls succeeded.
  - `api.github.com` returned 403 ("GitHub access to this repository is not enabled for this session").
  - GitHub **release download** URLs returned HTTP 200.
- **kokoro-onnx GitHub release assets** (tag `model-files-v1.0`; HTTP 200 and Content-Length checked 24 Oct 2026):
  - `kokoro-v1.0.onnx`: 325,532,387 B (about 310 MiB)
  - `kokoro-v1.0.fp16.onnx`: 177,464,787 B (about 169 MiB)
  - `kokoro-v1.0.int8.onnx`: 92,361,271 B (about 88 MiB)
  - `voices-v1.0.bin`: 28,214,398 B (about 27 MiB)

  The README links tag `model-files-v1.1` for kokoro-v1.0.onnx and voices-v1.0.bin. — [kokoro-onnx GitHub](https://github.com/thewh1teagle/kokoro-onnx); URLs such as `https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx`
- **sherpa-onnx `tts-models` GitHub release (645 assets).** Includes:
  - kokoro-multi-lang-v1_1 (348 MB, Chinese + English, 103 speakers)
  - kokoro-int8-multi-lang-v1_1 (140 MB; HEAD check: 147,031,220 B, HTTP 200)
  - kokoro-en-v0_19 (305 MB) and kokoro-int8-en-v0_19 (98.5 MB)
  - vits-piper en_US/en_GB voices, each in full, int8 and fp16 versions. Examples: en_US-lessac-high 110 MB (HEAD check 115,545,841 B, HTTP 200), int8 33.4 MB, fp16 55.7 MB; en_GB-cori-high 110 MB / int8 33.4 MB.
  - vits-melo-tts-en 155 MB
  - ZipVoice zh-en 605 MB

  — [sherpa-onnx tts-models assets](https://github.com/k2-fsa/sherpa-onnx/releases/expanded_assets/tts-models); [sherpa-onnx pretrained models docs](https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/index.html)
- sherpa-onnx documentation also covers PocketTTS, SupertonicTTS, ZipVoice and KittenTTS (nano/mini). The PyPI package `sherpa-onnx` 2.0.0 was released 23 Oct 2026 under Apache. — [sherpa-onnx docs](https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/index.html); [PyPI sherpa-onnx](https://pypi.org/project/sherpa-onnx/)
- These load weights from HF: Pocket TTS (kyutai/pocket-tts) [GitHub](https://github.com/kyutai-labs/pocket-tts); Supertonic (Supertone/supertonic-3) [GitHub](https://github.com/supertone-inc/supertonic); Chatterbox (ResembleAI/*) [GitHub](https://github.com/resemble-ai/chatterbox); Piper's own `download_voices` [releases](https://github.com/OHF-Voice/piper1-gpl/releases); Dia [GitHub](https://github.com/nari-labs/dia); Higgs v3 [GitHub](https://github.com/boson-ai/higgs-audio); Kyutai TTS [GitHub](https://github.com/kyutai-labs/delayed-streams-modeling); Indic Parler [HF](https://huggingface.co/ai4bharat/indic-parler-tts). IndexTTS is on HF **and ModelScope**. — [IndexTTS GitHub](https://github.com/index-tts/index-tts)
- PyPI wheel sizes (24 Oct 2026) show the weights are not bundled: pocket-tts about 0.9 MB, kokoro-onnx about 0.1 MB, chatterbox-tts about 0.1 MB, supertonic about 0.1 MB, piper-tts about 32.6 MB (runtime only), neutts about 9.6 MB. — [PyPI](https://pypi.org/) (JSON API)

### Inferences
- **Lowest-friction path when HF is blocked:** `pip install kokoro-onnx` (or `sherpa-onnx`), then download the int8 or fp32 Kokoro ONNX file and `voices-v1.0.bin` from GitHub releases. For a fallback or fast drafts, download Piper voices from the sherpa-onnx `tts-models` release.
- sherpa-onnx's GitHub Kokoro packs appear to be **v0.19 (English, 11 speakers)** and **v1.1 multi-lang (zh-focused)**, with no "v1.0 English" pack in the listing. kokoro-onnx's GitHub release is the clean source for **v1.0** with the 28 English voices.
- Pocket TTS, Supertonic, Chatterbox and Indic Parler would need weights copied in from a machine that can reach HF, for example a tarball attached to your own GitHub release (untested). An HF mirror such as hf-mirror.com might also work, but its reachability and trustworthiness were not tested.

### Gaps
- I could not enumerate the full sherpa-onnx asset list through the GitHub API (blocked), so I could not confirm whether PocketTTS, Supertonic or Kitten packs exist on GitHub. The WebFetch summary found none by name.
- ModelScope reachability from the sandbox was not tested.

## Q4. Can any run in a web browser (WebGPU/WASM)? Download sizes and phone speed

### Takeaway
Yes. **kokoro-js** (Transformers.js; WASM or WebGPU; q8 model about 92 MB), **Supertonic** (onnxruntime-web WebGPU/WASM, about 262 MB for v2) and **sherpa-onnx WASM** (Piper/VITS, Kitten, etc.) all run in-browser, and Pocket TTS has community WASM/ONNX-web ports. Phone performance is poor for Kokoro: early reports show about 7x slower than real time on a Pixel 6a, crashes on iOS Safari, and garbled audio on some Android Chrome builds. For a 10-25 h course, **pre-generating MP3s and serving audio files is far more reliable than in-browser synthesis.**

### Cited Findings
- kokoro-js 1.2.0 on npm: devices `wasm` and `webgpu` in the browser, `cpu` in Node.js. dtypes fp32, fp16, q8, q4, q4f16; fp32 recommended for WebGPU. Loads `onnx-community/Kokoro-82M-v1.0-ONNX` from HF. 28 American and British voices. — [kokoro-js npm](https://npmjs.com/package/kokoro-js)
- Hacker News thread on the Kokoro WebGPU demo (about 2025):
  - "92MB model for really decent sounding speech".
  - Pixel 6a: about 30 s to make 4 s of audio. Galaxy S21 (Firefox): 20-25 s for the demo text.
  - Garbled audio on Chrome on Zenfone 8 and Galaxy S21/S22, and on Chrome on macOS Intel.
  - Crashes on iPhone/iPad Safari and on macOS Safari (M3 Pro).
  - Worked fine on desktops with discrete GPUs.

  — [HN item 42973769](https://hn.svelte.dev/item/42973769)
- Supertonic: the browser example uses onnxruntime-web with WebGPU/WASM, there is an HF WebGPU demo, and Transformers.js supports it. RTF about 0.3x on an Onyx Boox Go 6 e-reader. — [Supertonic GitHub](https://github.com/supertone-inc/supertonic). Supertonic 2 model size is 262 MB. — [Picovoice](https://picovoice.ai/blog/on-device-tts/)
- sherpa-onnx has WebAssembly TTS pages and demos, and KittenTTS has a "nodejs + WebAssembly" JavaScript example. Kitten nano is a 42 MB model. — [sherpa-onnx docs](https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/index.html); [Picovoice](https://picovoice.ai/blog/on-device-tts/)
- Pocket TTS has no official browser support, only community Rust/WASM, ONNX Runtime Web and jax-js ports. — [Pocket TTS GitHub](https://github.com/kyutai-labs/pocket-tts)

### Inferences
- In-browser Kokoro costs each visitor about 88-92 MB (q8/int8) or 310 MB (fp32), plus a 27 MB voices file, and it runs slowly on phones. Ten minutes of narration could take more than an hour on a mid-range phone at the reported speed. Not viable as the main delivery path.
- If in-browser TTS is wanted at all (e.g. a "read this paragraph" button), Piper int8 voices (about 20 MB each from the sherpa GitHub mirror) through sherpa-onnx WASM, or Kitten nano (42 MB), are the light options, at lower quality.
- kokoro-js pulls from HF by default. The page's *viewers* are not in the sandbox, so HF would normally be reachable for them, but self-hosting the ONNX file would remove that dependency (not tested).

### Gaps
- No measured phone RTF for 2026 builds of kokoro-js, Supertonic web or sherpa-onnx WASM. The HN data is old (about early 2025) and anecdotal.
- No sourced data on dedicated Piper-WASM packages (e.g. piper-wasm or piper-tts-web): sizes or speed.

## Q5. Practical quality tips: normalization, chunking, pauses, loudness

### Takeaway
Treat the TTS model as one stage in a pipeline:
1. Normalize technical text yourself (acronyms, code identifiers, numbers, units). Kokoro relies on the misaki G2P, while Supertonic claims built-in normalization.
2. Split text into sentence or paragraph chunks and insert silences between them.
3. Use the model's pacing controls (Kokoro/Supertonic speed, Chatterbox `cfg_weight` about 0.3, Parler text descriptions).
4. Master to audiobook specs: ACX asks for -23 to -18 dB RMS, peaks at or below -3 dB, a noise floor at or below -60 dB, 44.1 kHz, MP3 at 192 kbps CBR or higher, and 0.5-1 s of room tone at the head and tail of each file.

### Cited Findings
- ACX/Findaway specs: RMS -18 dB target (-23 to -18 accepted); peak at or below -3 dB; noise floor at or below -60 dB; 44.1 kHz; MP3 at 192 kbps or higher, CBR; 0.5-1 s of room tone at the start and end of each file; mono is standard. — [ScribeCount audiobook specs](https://scribecount.com/author-resource/publishing-a-book/Audiobook-Recording-and-Technical-Specifications-for-Self-Narrating-Authors)
- Kokoro-onnx recommends the **misaki** G2P package for v1.0, so pronunciation quality depends on G2P. — [kokoro-onnx GitHub](https://github.com/thewh1teagle/kokoro-onnx)
- Supertonic says it handles currency, phone numbers and units "without requiring pre-processing or phonetic annotations"; `speed` runs from 0.7 to 2.0. — [Supertonic GitHub](https://github.com/supertone-inc/supertonic)
- Chatterbox: lower `cfg_weight` (about 0.3) gives slower, more deliberate delivery; higher `exaggeration` makes it more dramatic and speeds it up; a mismatched reference clip can transfer its accent. — [Chatterbox GitHub](https://github.com/resemble-ai/chatterbox)
- Dia: use nonverbal tags sparingly, since overuse causes artifacts; fix the seed or use an audio prompt to keep the voice consistent. — [Dia GitHub](https://github.com/nari-labs/dia)
- Indic Parler-TTS: speaking rate, pitch and expressivity are set in a natural-language description. — [HF Indic Parler-TTS](https://huggingface.co/ai4bharat/indic-parler-tts)
- IndexTTS-2.5: `duration_factor` 0.5-2.0 controls pacing. — [IndexTTS GitHub](https://github.com/index-tts/index-tts)

### Inferences
These are practitioner practice, not from a fetched source; verify before relying on them.
- Keep a pronunciation lexicon for course terms. Rewrite "Kotlin", "Quarkus", "PostgreSQL", "OAuth", "JSON", "k8s", "p99" and similar before synthesis (e.g. "JSON" becomes "jay-son"), and expand symbols in code (`->`, `==`, `_`).
- Chunk at sentence or paragraph boundaries. Kokoro has a context limit of about 510 phoneme tokens, so long passages must be split. Stitch chunks with about 250-400 ms of silence between sentences and about 700-1000 ms between sections.
- Render each lesson to WAV, then run two-pass ffmpeg `loudnorm` (EBU R128). Aim for about -18 to -19 LUFS integrated for spoken word and a -3 dBTP true peak to stay inside ACX-style RMS limits. Export mono 44.1 kHz MP3 at 128-192 kbps CBR.
- For a teacher feel with Kokoro, a slightly slower speed (about 0.9-0.95) plus explicit pauses usually sounds better than the default pace. Use one voice per course for consistency.
- Spot-check about 5% of the output for mispronunciations. Fix them through the lexicon and re-render only the affected chunks, so name chunks deterministically by lesson, paragraph and hash.

### Gaps
- I did not fetch a primary source for Kokoro's exact token limit, Kokoro speed parameter ranges, ffmpeg loudnorm parameters, or a spoken-word LUFS standard (podcast norms of -16 or -19 LUFS were not sourced).
- I found no sourced guidance on SSML-style pause markup for Kokoro, Pocket TTS or Piper. Pause handling is assumed to be done by splitting text and inserting silence.
