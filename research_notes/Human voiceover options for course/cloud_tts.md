# Cloud TTS for a "real human teacher" course narration (as of 24 Oct 2026)

Scope: 99 lessons, 5-15 min each, ~10-25 h total; working assumption ~15 h = ~900,000 characters (~1,000 chars per minute of speech), generated once as files.

Method note: all pages were read on 2026-10-24 via a fetch tool that summarises pages, so exact figures should be re-checked on the live page before purchase. Most vendor pricing pages show no "last updated" date; where a date exists it is given.

## 1. Which services sound most human/expressive, and which can be steered to a "patient teacher" delivery?

### Takeaway
The current blind-vote leader is ElevenLabs (Eleven v4 / v4 Turbo), followed by Qwen-Audio, Cartesia Sonic 3.6, Google Gemini 3.8 Flash TTS and Inworld Realtime TTS-2. For steering by plain-language prompt ("speak like a patient teacher"), the strongest options are Google Gemini TTS (style prompt plus bracket tags), OpenAI gpt-4o-mini-tts (`instructions`), ElevenLabs v3/v4 (audio tags), and Azure HD (automatic emotion plus style tags). OpenAI's TTS models are being shut down on 6 Jan 2027. Play.ht no longer exists.

### Cited Findings
**ElevenLabs**
- Current TTS models: `eleven_v4` (newest, 90+ languages, 10,000 chars per request), `eleven_v4_turbo` (~100 ms, audio tags), `eleven_v3` (70+ languages, 5,000 chars), `eleven_v3_conversational`, `eleven_multilingual_v2` (29 languages, 10,000 chars), and `eleven_flash_v2_5` (~75 ms, 40,000 chars). `eleven_turbo_v2_5` and `eleven_turbo_v2` are deprecated; ElevenLabs recommends Flash instead. The page gives no release dates. — [ElevenLabs Models docs](https://elevenlabs.io/docs/overview/models)
- v3/v4 audio tags cover voice and emotion (`[laughs]`, `[whispers]`, `[sighs]`, `[sarcastic]`, `[excited]`), sound effects, and experimental tags (`[strong X accent]`). Tags work best when the voice was trained on that style, and descriptive tags such as `[low, gravelly voice]` help. ElevenLabs recommends v4 over v3 for Voice Library voices and Professional Voice Clones. — [ElevenLabs prompting controls](https://elevenlabs.io/docs/best-practices/prompting/controls)
- Flash v2.5 has text normalisation off by default and may misread numbers and dates. Multilingual v2 handles them better. — [ElevenLabs Models docs](https://elevenlabs.io/docs/overview/models); [ElevenLabs controls](https://elevenlabs.io/docs/best-practices/prompting/controls)

**OpenAI**
- `gpt-4o-mini-tts` is OpenAI's steerable model. Its `instructions` prompt controls "accent, emotional range, intonation, impressions, speed of speech, tone, and whispering". It has 13 built-in voices (alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer, verse, marin, cedar), and OpenAI names **marin** and **cedar** as best quality. The voices are optimised for English. — [OpenAI TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)
- The default snapshot is `gpt-4o-mini-tts-2025-12-15`, and `2025-03-20` is also available. — [OpenAI model page](https://developers.openai.com/api/docs/models/gpt-4o-mini-tts.md)
- **Changed recently:** on 2026-10-01 OpenAI deprecated `tts-1`, `tts-1-hd` and both `gpt-4o-mini-tts` snapshots, with **shutdown on 6 Jan 2027**. The suggested replacement is `gpt-realtime-2.1-mini` on the Realtime API, which does not use the `/v1/audio/speech` endpoint. — [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations); [OpenAI TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)
- At launch (20 Mar 2025), OpenAI described the voices as "artificial, preset voices" that it monitors. — [OpenAI announcement](https://openai.com/index/introducing-our-next-generation-audio-models/)

**Google Cloud**
- Chirp 3 HD offers 30 voices (14 female, 16 male) and is GA. Its SSML and voice-control features are labelled Pre-GA. — [Chirp 3 HD docs](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- Gemini-TTS takes a natural-language style prompt for tone, accent and delivery. Bracket tags cover non-speech sounds (`[sigh]`, `[laughing]`), style modifiers (`[whispering]`, `[sarcasm]`, `[extremely fast]`) and pauses (`[short pause]`, `[medium pause]`, `[long pause]`); the tags are in Preview. Models on the Cloud TTS API: `gemini-3.1-flash-tts-preview`, `gemini-2.5-flash-tts`, `gemini-2.5-flash-lite-preview-tts`, and `gemini-2.5-pro-tts` (pitched at podcasts and audiobooks). Per this page, Gemini 3.8 Flash and Flash-Lite TTS are Preview and only on the Gemini Enterprise API. — [Gemini-TTS docs](https://docs.cloud.google.com/text-to-speech/docs/gemini-tts)
- Conflict: Google's Gemini API pricing page and Cloud TTS pricing page both list Gemini 3.8 Flash TTS prices, so 3.8 appears reachable through the Gemini API, unlike what the Cloud TTS doc says. — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing); [Cloud TTS pricing](https://cloud.google.com/text-to-speech/pricing/?authuser=2)

**Azure AI Speech**
- HD voices ("DragonHD") "automatically detect emotions in input text, and adjust speaking tone". Style tags such as `[excited]` or SSML `express-as` can also be used. DragonHD Omni offers 700+ multilingual voices with style prediction. DragonHD Flash covers only zh-CN and en-US text. — [Azure HD voices](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices)
- The doc contradicts itself: its SSML table says `express-as` is not supported on DragonHD (only on Omni), yet it shows an `express-as` example with `en-US-Ava:DragonHDLatestNeural`. HD voices are real-time synthesis only. — [Azure HD voices](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices)

**Amazon Polly**
- The Generative engine (billion-parameter transformer) is Polly's most human-like engine and is pitched for uses like "a virtual trainer". AWS warns that model updates "could result in slight variations to the way the voices sound", which matters if lessons are regenerated months apart. It also warns of rare hallucination and cut-off words. — [Polly generative voices](https://docs.aws.amazon.com/polly/latest/dg/generative-voices.md)

**Newer players**
- Cartesia's current model is Sonic 3.6. — [Cartesia pricing](https://cartesia.ai/pricing)
- Inworld sells "Realtime TTS-2" and "Realtime TTS-2 Flash". — [Inworld pricing](https://inworld.ai/pricing)
- Hume sells Octave 1 and Octave 2. — [CostBench Hume, verified 23 Aug 2026](https://costbench.com/software/voice-apis/hume-ai/)
- Deepgram sells Aura-2 and Aura-1. — [Deepgram pricing](https://deepgram.com/pricing)
- MiniMax sells speech-2.8-hd and speech-2.8-turbo. — [invideo, Aug 2026](https://invideo.io/blog/ai-voice-model-pricing/)
- **PlayHT / Play.ai:** Meta acquired PlayAI in July 2025. — [Bloomberg, 11 Jul 2025](https://www.bloomberg.com/news/articles/2025-07-11/meta-acquires-voice-ai-startup-playai-continuing-to-add-talent); [heise](https://heise.de/-10485862)
- A competitor's page claims the Play.ht REST API went offline on 26 Jul 2025, the service shut down permanently on 31 Dec 2025, and accounts and voices were deleted. It cites no primary source. — [AnySpeech (competitor)](https://anyspeech.io/playht-alternatives); see also [Murf transition guide](https://murf.ai/blog/play-ai-transition-guide)

### Inferences
- For a "patient teacher" tone without hand-tuning, the cheapest route is a prompt-steerable model: Gemini TTS, gpt-4o-mini-tts, or ElevenLabs v4 with a well-chosen Voice Library voice. Azure HD infers tone from the text, so it needs well-written scripts more than prompts.
- OpenAI is risky for a "generate once" job. It works only if all audio, including retakes, is produced before 6 Jan 2027. After that, fixing a single lesson means moving to a different model, and the voice might not match.
- Treat Play.ht as unavailable.

### Gaps
- Not covered: Azure's newer "MAI" voices, Deepgram Aura-2 voice names, and any vendor documentation specifically about long-form "teacher" delivery quality.
- No independent long-form (10+ minute) listening test was found. All arena evidence comes from short clips.

## 2. Indian English (en-IN), American and British voices, male and female

### Takeaway
Google (Chirp 3 HD and Gemini TTS) and Amazon Polly Generative have documented, named en-IN voices of both genders. Azure has en-IN neural voices, but this session could not confirm the full list from Microsoft's own docs. ElevenLabs offers Indian accents through its community Voice Library (no fixed named list). OpenAI has no en-IN voices and can only be prompted toward an accent.

### Cited Findings
- **Google Chirp 3 HD:** en-US, en-GB and en-IN are supported. Female voices: Achernar, Aoede, Autonoe, Callirrhoe, Despina, Erinome, Gacrux, Kore, Laomedeia, Leda, Pulcherrima, Sulafat, Vindemiatrix, Zephyr. Male voices: Achird, Algenib, Algieba, Alnilam, Charon, Enceladus, Fenrir, Iapetus, Orus, Puck, Rasalgethi, Sadachbia, Sadaltager, Schedar, Umbriel, Zubenelgenubi. — [Chirp 3 HD docs](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- **Google Gemini-TTS:** 30 voices "similar to" Chirp 3 HD. en-IN and en-US are GA, while en-GB is Preview. — [Gemini-TTS docs](https://docs.cloud.google.com/text-to-speech/docs/gemini-tts)
- **Amazon Polly Generative:**
  - en-IN: Kajal (F), Arjun (M), Kiara (F)
  - en-GB: Amy (F), Brian (M)
  - en-US: Danielle, Joanna, Ruth, Salli, Tiffany (F); Matthew, Stephen, Nate, Kenneth (M)
  - Kajal is not on the list for London, Canada, Zurich or GovCloud, but Arjun and Kiara are. — [Polly generative voices](https://docs.aws.amazon.com/polly/latest/dg/generative-voices.md)
- **Azure HD (en-US only on the doc page):**
  - Male: Adam, Alloy, Andrew, Andrew2, Andrew3 (preview), Brian, Davis, Steffan
  - Female: Aria, Ava, Ava3 (preview), Emma, Emma2, Jenny, Nova, Phoebe, Serena
  - HD Flash: Tiana, Tyler, Jimmie
  - The page lists no en-GB or en-IN HD voices. — [Azure HD voices](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices)
- **Azure en-IN neural:** third-party voice pages exist for `en-IN-KavyaNeural` and `en-IN-AaravNeural`. — [json2video Kavya](https://json2video.com/ai-voices/azure/voices/en-in-kavyaneural/); [json2video Aarav](https://json2video.com/ai-voices/azure/voices/en-in-aaravneural/)
- **ElevenLabs:** says it offers "160 Indian accents" via the Voice Library or Voice Design, but names none (blog published 12 Jul 2024, updated 6 Oct 2026). — [ElevenLabs Indian accent blog](https://elevenlabs.io/blog/generate-high-quality-indian-accent-text-to-speech)
- **OpenAI:** 13 preset voices "optimized for English". Accent can be set through `instructions`. — [OpenAI TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)

### Inferences
- If an Indian-English teacher voice is wanted, Google Chirp 3 HD / Gemini TTS (30 voices, all three locales) and Polly Generative (Kajal, Kiara, Arjun) are the safest documented choices. ElevenLabs may have better individual Indian voices, but quality varies by community voice and must be auditioned.
- Gemini TTS en-GB is still Preview. For British English on Google, Chirp 3 HD (GA) is the safer choice.

### Gaps
- Not confirmed from Microsoft's docs (the TTS language-support tab did not load): the full Azure en-IN and en-GB voice list and genders. NeerjaNeural (F) and PrabhatNeural (M) for en-IN, and SoniaNeural (F) and RyanNeural (M) for en-GB, are commonly cited but unverified here. Microsoft's voices/list REST endpoint returns the full list with styles.
- Not researched: en-IN voice availability for Cartesia, Inworld, Hume, Deepgram and MiniMax.
- Unverified: whether all 30 Chirp 3 HD voices exist in every one of en-US, en-GB and en-IN.

## 3. Price to generate ~15 h (~900,000 characters) once; free tiers

### Takeaway
Most options cost about **$12-$30** for 900k characters. Google Chirp 3 HD can be **$0**, because its 1M-character monthly free tier covers the whole job. Deepgram's $200 signup credit also covers it. ElevenLabs costs about $72 at API rates for v4/v3, or one $99 month of Pro. Polly Long-Form and MiniMax HD are about $90. Budget roughly 1.3-1.5x for retakes.

### Cited Findings (prices read 24 Oct 2026 unless noted)
- **ElevenLabs API:**
  - Per 1K characters: v4, v3 and Multilingual v2 at $0.08; v4 Turbo, v3 Conversational and Flash/Turbo at $0.04.
  - Plans (characters included for v4/v3/v2, then for Turbo/Flash): Free 10k/20k; Starter $6 for 75k/150k; Creator $22 for 275k/550k; **Pro $99 for 1.238M/2.475M**; Scale $299; Business $990.
  - The page gives no overage rate.
  - — [ElevenLabs API pricing](https://elevenlabs.io/pricing/api)
  - Conflict: Artificial Analysis lists Eleven v3 at $100/1M and Multilingual v2 at $100/1M. — [AA leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
- **OpenAI gpt-4o-mini-tts:** $0.60 per 1M text tokens and $12 per 1M audio tokens. — [OpenAI model page](https://developers.openai.com/api/docs/models/gpt-4o-mini-tts.md)
  - The current pricing page no longer lists TTS models. — [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
  - TTS-1 HD is listed at $30/1M characters on Artificial Analysis. — [AA leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
  - The replacement `gpt-realtime-2.1-mini` costs $10/$20 per 1M audio tokens (in/out). — [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
- **Google Cloud TTS:**
  - Per 1M characters: **Chirp 3 HD $30, with 1M characters free per month**; Neural2 $16 (1M free); Studio $160; Standard/WaveNet $4 (4M free).
  - Billable characters include spaces and SSML tags, and billing must be enabled.
  - Gemini-TTS has no free tier on Cloud TTS. Per 1M tokens (text in / audio out): Gemini 2.5 Flash TTS $0.50/$10; 2.5 Pro TTS $1/$20; 3.1 Flash TTS Preview $1/$20; 3.8 Flash TTS Preview $0.50/$9 until 31 Dec 2026, then $1/$18 from 1 Jan 2027.
  - Audio is billed at 25 tokens per second.
  - — [Cloud TTS pricing](https://cloud.google.com/text-to-speech/pricing/?authuser=2)
- **Gemini API (AI Studio):**
  - 3.8 Flash TTS and 3.8 Flash-Lite TTS have a **free tier**, and 3.1 Flash TTS Preview has a free tier too.
  - Free-tier content **is used to improve Google products**; paid usage is not.
  - Batch is half price, e.g. 3.8 Flash TTS audio at $4.50/1M until 31 Dec 2026.
  - — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- **Azure:**
  - Neural: $15 per 1M characters, with 0.5M free per month on F0.
  - Neural HD: $22 per 1M (from the Azure Retail Prices API, East US; the pricing page shows N/A).
  - Custom Voice Professional: $24/1M, or $48/1M HD.
  - Prices verified 18 Oct 2026. — [DevelopersDigest Azure](https://www.developersdigest.tech/models/speech/azure); free tier also on [Azure pricing](https://azure.microsoft.com/en-us/pricing/details/speech/)
- **Amazon Polly:**
  - Per 1M characters: Standard $4, Neural $16, Long-Form $100, Generative $30.
  - Free tier: Generative 100k characters per month for the first 12 months; Neural 1M per month for 12 months; Long-Form 500k per month for 12 months.
  - — [Polly pricing](https://aws.amazon.com/en/polly/pricing/)
- **Cartesia:**
  - 1 credit = 1 character, and one minute of audio is about 750-800 credits.
  - Plans: Free 20K credits; Pro $5 for 100K; **Startup $49 for 1.25M**; Scale $299 for 8M.
  - — [Cartesia pricing](https://cartesia.ai/pricing)
- **Inworld:**
  - On-demand: TTS-2 $25/1M and TTS-2 Flash $15/1M.
  - Creator ($25/mo): TTS-2 $20/1M and TTS-2 Flash $10/1M.
  - The free on-demand tier includes up to 70 minutes of TTS.
  - — [Inworld pricing](https://inworld.ai/pricing)
- **Hume Octave:**
  - Free: 10k characters per month.
  - Creator: $14 for 140k characters, overage $0.15/1K.
  - **Pro: $70 for 1M characters**, overage $0.12/1K.
  - Scale: $200 for 3.3M.
  - These figures are third-party, verified 23 Aug 2026; Hume's own pricing page did not expose TTS tiers. — [CostBench](https://costbench.com/software/voice-apis/hume-ai/)
- **Deepgram:** Aura-2 $0.030/1K characters ($30/1M) and Aura-1 $0.015/1K pay-as-you-go, plus a **$200 free credit**. — [Deepgram pricing](https://deepgram.com/pricing)
- **MiniMax:** speech-2.8-hd $100/1M and speech-2.8-turbo $60/1M (article published 6 Aug 2026). — [invideo](https://invideo.io/blog/ai-voice-model-pricing/)

### Inferences (my arithmetic, 900k characters, ~54,000 s of audio)
| Option | Est. cost for 900k chars | Free tier enough? |
|---|---|---|
| Google Chirp 3 HD | $27 list; **$0 if done within one month's 1M free** | Yes (billing account required) |
| Google Gemini 2.5 Flash TTS (Cloud) | ~$13.6 (1.35M audio tokens x $10/M + ~225k text tokens x $0.50/M) | No free tier on Cloud TTS |
| Google Gemini 2.5 Pro TTS (Cloud) | ~$27 | No |
| Gemini 3.8 Flash TTS (Gemini API) | ~$12 standard / ~$6 batch before 31 Dec 2026; ~$24 standard after | Free tier exists, but rate limits are unknown and data is used for training |
| Azure Neural | $13.50 | Partly: 0.5M per month, so ~2 months of free tier |
| Azure Neural HD | ~$19.80 | Not confirmed |
| Amazon Polly Generative | $27 | No (100k per month) |
| Amazon Polly Long-Form | $90 | No |
| OpenAI gpt-4o-mini-tts | Likely ~$10-15 (audio-token based; per-minute rate not confirmed) | No free tier found |
| ElevenLabs v4 / v3 / Multilingual v2 | $72 at API rate, or $99 for one Pro month (1.238M chars) | No (10k free) |
| ElevenLabs v4 Turbo / Flash | $36, or $22 Creator (550k) + overage, or Pro | No |
| Cartesia Sonic 3.6 | $49 (Startup plan) | No |
| Inworld TTS-2 / TTS-2 Flash | ~$22.50 / ~$13.50 on-demand | No (70 min) |
| Hume Octave 2 | $70 (Pro, 1M) | No |
| Deepgram Aura-2 | $27 | **Yes, via the $200 credit** |
| MiniMax speech-2.8-hd | $90 | Not researched |

- The 25 h upper case (~1.5M characters) breaks Chirp 3 HD's single-month free tier. Spread over two months it would still be free. Otherwise list price is about $45.

### Gaps
- Not found in the fetched sources: OpenAI's official per-minute estimate for gpt-4o-mini-tts, and the number of audio tokens per second. The ~$10-15 range is an inference.
- Not stated: the ElevenLabs overage rate per plan, and whether pay-as-you-go API usage carries a commercial licence.
- Not found: the Gemini API free-tier rate limits for TTS, and whether the Azure F0 tier includes HD voices.

## 4. Speed, SSML/pauses, pronunciation of technical terms, max text per request

### Takeaway
Polly, Azure and Google Chirp 3 HD have the most deterministic controls: SSML or markup pauses, plus IPA, lexicon or alias pronunciation. ElevenLabs v3/v4 drop SSML breaks in favour of punctuation and audio tags, but support pronunciation dictionaries and inline IPA (v4). OpenAI has no SSML, only `speed` and prompt instructions. Every service needs a 5-15 minute lesson split into chunks, except ElevenLabs Flash (40k chars) and Polly async (100k).

### Cited Findings
- **ElevenLabs:**
  - Speed range is 0.7-1.2 (default 1.0).
  - v3/v4 do not support `<break>`; use ellipses, dashes or tags instead.
  - v4 accepts inline IPA in slashes.
  - CMU or IPA phoneme tags work only on `eleven_flash_v2`; alias tags (`<lexeme>`/`<alias>`) cover other models such as Multilingual v2.
  - Pronunciation dictionaries can be uploaded as .PLS or TXT, with phoneme and alias entries, case-sensitive matching, and first match winning.
  - — [ElevenLabs controls](https://elevenlabs.io/docs/best-practices/prompting/controls)
  - Up to 3 dictionary locators per API request. — [ElevenLabs TTS API ref](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)
  - Max characters per request: v4 10,000, v3 5,000, Multilingual v2 10,000, Flash v2.5 40,000. — [ElevenLabs Models](https://elevenlabs.io/docs/overview/models)
- **OpenAI:**
  - `speed` ranges 0.25-4.0 (default 1.0).
  - `input` max is 4,096 characters, and `instructions` max is 4,096 characters (gpt-4o-mini-tts only).
  - — [OpenAI API ref](https://developers.openai.com/api/reference/resources/audio/subresources/speech/methods/create)
  - Conflict: the model page says max input is 2,000 tokens. — [OpenAI model page](https://developers.openai.com/api/docs/models/gpt-4o-mini-tts.md)
  - No SSML is documented.
- **Google Chirp 3 HD:**
  - Pace runs 0.25-2.0.
  - Pause markup (`[pause short]`, `[pause]`, `[pause long]`) works in the `markup` field only.
  - Custom pronunciations in IPA or X-SAMPA are supported for en-US, en-GB and en-IN.
  - SSML works only for synchronous (non-streaming) requests and is Pre-GA.
  - — [Chirp 3 HD docs](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- **Google Gemini-TTS:**
  - Text field 4,000 bytes plus prompt 4,000 bytes (8,000 combined).
  - Output is capped at about 655 s; anything longer is truncated.
  - Pauses come from bracket tags.
  - No API speaking-rate parameter is documented; only Media Studio has a Speed slider.
  - No SSML is described.
  - — [Gemini-TTS docs](https://docs.cloud.google.com/text-to-speech/docs/gemini-tts)
- **Azure HD (DragonHD) SSML:** `<phoneme>`, `<lexicon>` (alias only), `<say-as>`, `<sub>` and `<break>` are supported. `<prosody>` and `<emphasis>` are not, so there is no SSML rate control on HD. HD Omni lacks `<break>` and `<phoneme>`. The temperature parameter is documented inconsistently. — [Azure HD voices](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices)
- **Amazon Polly:**
  - SynthesizeSpeech: 3,000 billed characters (6,000 total) per request, with output capped at 10 minutes.
  - StartSpeechSynthesisTask (async): 100,000 billed characters per request.
  - SSML tags are not billed.
  - Lexicons: up to 100 per account, 40,000 characters each, 5 per request.
  - — [Polly limits](https://docs.aws.amazon.com/polly/latest/dg/limits.html)
  - Generative supports "many (but not all)" SSML tags, has no Newscaster style, and offers no speech marks. — [Polly generative voices](https://docs.aws.amazon.com/polly/latest/dg/generative-voices.md)

### Inferences
- For terms like "RAG", "LLM", "JSON", "Kotlin" and "pgvector", the most portable fix is a pre-processing step that rewrites the script before synthesis:
  - "R-A-G" or "rag"
  - "L L M"
  - "jay-son"
  - "pee-gee-vector"
  - On engines that support them, add lexicon or alias entries (Polly, Azure, ElevenLabs .PLS) or IPA (Chirp 3 HD, ElevenLabs v4).
- At ~1,000 characters per minute, a 15-minute lesson is ~15,000 characters. That means 2 chunks on ElevenLabs v4, 3 on v3, 4 on OpenAI, about 5+ on Polly sync (1 on Polly async), and 4+ on Gemini, which is also limited by the 655 s output cap. Chunk at paragraph boundaries to avoid audible seams.

### Gaps
- Not fetched this session: Azure's per-request limits for standard neural or batch synthesis, the max request size for Chirp 3 HD, and whether standard Azure neural voices (as opposed to HD) support `<prosody rate>` and `express-as` styles such as "narration-professional" and "friendly".

## 5. Output formats and sensible bitrates

### Takeaway
Every provider offers MP3, and most offer Opus (OGG). For a voice-only course, mono Opus at about 24 kbps (Xiph's audiobook/podcast recommendation) or mono MP3 at 32-64 kbps keeps 15 hours to roughly 160-430 MB.

### Cited Findings
- **OpenAI:** mp3 (default), opus, aac, flac, wav, pcm (24 kHz, 16-bit). — [OpenAI TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)
- **ElevenLabs:** the default is `mp3_44100_128`, and formats are named codec_samplerate_bitrate (e.g. `mp3_22050_32`). MP3 at 192 kbps needs Creator or above; 44.1 kHz PCM/WAV needs Pro or above. — [ElevenLabs TTS API ref](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)
- **Google Chirp 3 HD:** batch output in MP3, OGG_OPUS, PCM, ALAW, MULAW; LINEAR16 is the default. — [Chirp 3 HD docs](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- **Gemini-TTS:** MP3, OGG_OPUS, LINEAR16 and others on unary requests. Vertex returns raw 24 kHz PCM. — [Gemini-TTS docs](https://docs.cloud.google.com/text-to-speech/docs/gemini-tts)
- **Polly:** MP3, OGG Vorbis, raw PCM; generative defaults to 24 kHz. — [Polly generative voices](https://docs.aws.amazon.com/polly/latest/dg/generative-voices.md)
- **Opus guidance (Xiph):** about 24 kbps for mono audiobooks and podcasts, and 24 kbps "should give fullband" for mono voice. — [Xiph Opus Recommended Settings](https://wiki.xiph.org/Opus_Recommended_Settings)

### Inferences
- File sizes for 15 h (54,000 s):
  - Opus 24 kbps mono: ~160 MB (~1.8 MB per 10-minute lesson)
  - MP3 32 kbps: ~215 MB
  - MP3 64 kbps mono: ~430 MB
  - ElevenLabs default 128 kbps: ~860 MB
- Opus (.ogg/.webm) plays in all modern browsers except some older Safari versions, so MP3 at 48-64 kbps mono is the safest single format. Alternatively, generate WAV or PCM once and transcode with ffmpeg.

### Gaps
- Not verified: Azure's output format list (it includes MP3, Opus and others in documentation not fetched here), and the full list of ElevenLabs Opus enums.

## 6. Terms of use for a personal study site

### Takeaway
Paid tiers everywhere allow publishing. The two notable constraints are ElevenLabs Free (non-commercial use only, with "elevenlabs.io" attribution in the title) and OpenAI (you must disclose that the voice is AI-generated). Polly states the output belongs to you and can be cached and replayed for free.

### Cited Findings
- **ElevenLabs:** the free plan "cannot be used for any commercial purpose" and requires "elevenlabs.io" or "11.ai" in the title. Paid plans include a commercial licence. Content generated during a paid subscription is usable commercially "indefinitely", even after cancelling. Beta Services output cannot be used commercially. — [ElevenLabs help: publishing](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
- **OpenAI:** usage policies require clearly disclosing to end users that the TTS voice is AI-generated. — [OpenAI TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)
- **Amazon Polly:** "your Polly output belongs to you". Caching and replay are allowed at no extra cost, and static prompts replayed many times are not restricted. — [Polly FAQ](https://aws.amazon.com/polly/faqs/)
- **Cartesia:** a "Commercial use license" is listed from Pro ($5) upward but not on Free. — [Cartesia pricing](https://cartesia.ai/pricing); also [invideo](https://invideo.io/blog/ai-voice-model-pricing/)
- **Inworld:** the on-demand tier lists a "Commercial license". — [Inworld pricing](https://inworld.ai/pricing)
- **Gemini API:** free-tier content is used to improve Google products. — [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)

### Inferences
- A personal study site is non-commercial, so even the ElevenLabs free tier would be allowed with attribution, but 10k characters a month is far too little. One paid month covers the job and keeps the licence for content generated in that month.
- Course scripts would be sent to Google for training on the Gemini API free tier. For proprietary material, use a paid tier or Cloud TTS.

### Gaps
- Not fetched: Google Cloud and Azure output-ownership terms, and Hume's commercial-use terms per tier (the CostBench data is ambiguous).

## 7. Independent quality comparisons

### Takeaway
On the Artificial Analysis Speech Arena (read 24 Oct 2026), ElevenLabs v4 / v4 Turbo lead (Elo ~1330s). Cartesia Sonic 3.6, Google Gemini 3.8 Flash TTS and Inworld TTS-2 are close behind. The older "big cloud" voices rank well down the table: Azure HD #30, Polly Generative #56, Chirp 3 HD #60, Azure Neural #74. The ranking changes fast: in June 2026 an Alibaba model was #1 at 1219.

### Cited Findings
- **AA Speech Arena, read 24 Oct 2026** (no "updated" date shown; entries go up to Oct 2026):
  1. Eleven v4 Turbo 1336 ($40/1M)
  2. Eleven v4 1332 ($80)
  3. Qwen-Audio-3.1-TTS-Plus 1307
  4. Cartesia Sonic 3.6 1292
  5. Gemini 3.8 Flash TTS 1280 ($16.5)
  6. Realtime TTS-2 1270 (Inworld's model name)
  8. Gemini 3.8 Flash-Lite TTS 1252
  9. Fish Audio Drama 3 Preview 1248
  10. Simba 3.2 1246 ($6.6)
  - Further down: Eleven v3 #21 (1184); Azure HD 2.5 #30 (1143); TTS-1 HD #40 (1103); Eleven Multilingual v2 #44 (1096); Eleven Flash v2.5 #50 (1078); Polly Generative #56 (1067); Gemini 2.5 Flash TTS #59 (1065); Chirp 3 HD #60 (1062); Hume Octave 2 #61 (1058); Azure Neural #74 (1034).
  - gpt-4o-mini-tts does not appear on the leaderboard.
  - — [AA leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
- **AA snapshot, 3 Jun 2026:** Alibaba Fun-Realtime-TTS was #1 at 1219, then Gemini 3.1 Flash TTS 1214, Inworld Realtime TTS-2 Research Preview 1209, and Cartesia Sonic 3.5 1203. The top five were within 24 Elo. — [AA article, 3 Jun 2026](https://artificialanalysis.ai/articles/fun-realtime-tts-new-text-to-speech-model-topping-artificial-analysis-leaderboard)
- **Speechify:** press releases claim "Simba 3.2 ranks #1" on the AA leaderboard (the claim may refer to a sub-leaderboard or an earlier date). This conflicts with its #10 overall position on 24 Oct 2026. — [Oxford Eagle syndication](https://smb.oxfordeagle.com/article/Speechifys-Simba-32-Ranks-1-on-Independent-Artificial-Analysis-TTS-Leaderboard-Worlds-Best-Real-Time-Voice-Model-Above-ElevenLabs-OpenAI-Google-DeepMind-andamp-Others/6a4d33c21f33de42266d6b48); [ProPakistani, 11 Jul 2026](https://propakistani.pk/2026/07/11/speechifys-new-ai-voice-model-beats-openai-and-elevenlabs-in-blind-test/)
- **TTS Arena V2 (Hugging Face):** the Space is running (983 likes) and asks voters which clip "sounds more human". Leaderboard numbers could not be extracted. — [TTS Arena V2](https://huggingface.co/spaces/TTS-AGI/TTS-Arena-V2)

### Inferences
- Elo scores are not comparable across dates (#1 was 1219 in June and 1336 in October), so compare ranks within one snapshot.
- Arena votes judge short clips. For 10-minute teacher narration, consistency, pacing and pronunciation matter more. Test 2-3 finalists on one real lesson: for example ElevenLabs v4, Gemini 2.5 Pro / 3.8 Flash TTS, and Chirp 3 HD (free).

### Gaps
- No credible independent long-form or educational-narration review from 2025-2026 was found.
- Not read: the TTS Arena V2 leaderboard values, and the providers of several unlabeled AA entries (Qwen-Audio, Simba, Breeze, Luna, StepAudio).
