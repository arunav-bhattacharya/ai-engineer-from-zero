# Phase 3 sound audit (read-only, 2026-12-16, main at 462a9a677)

Course order = `redo/course.json` weeks[].lessons (the site order); w11d12 is appended (not in course.json yet). (R) = one of the 32 redo lessons (item 22). (N) = one of the six new optional lessons.
Tour: silent steps computed exactly as `build_page.py` does (beat `text` of `content/LID.tour.json` against `sample/LID/tour/media.json`, plus the step mp3). Listen: `sample/LID/media.json` "listen" and the mp3. The narration JSON was not edited after any voicing, so `content/LID.narration.json` is what each mp3 says; it was compared with the current `content/LID.json` (text diff since the voicing commit, number and name diff, and reading). Videos: the voiced cues in `sample/LID/video/SLUG.media.json`.

| Lesson | Title | Tour silent (n of m) | Listen | Videos (wrong or missing) |
|---|---|---|---|---|
| w00s (R) | Set up your Mac | 0 of 6 | ok + 1 rule | w00s-setup: missing (no script) |
| w01d3 | Calling a model from code | 1 of 6 (steps 5) | 2 wrong | w01d3-context: wrong (2 lines) |
| w01d8 | Prompts and context in one picture | 0 of 6 | 1 wrong | w01d8-context: wrong (1 lines) |
| w01d4 | RAG in one picture | 0 of 6 | 2 wrong | w01d4-retrieval: wrong (1 lines) |
| w01d9 | Open models and fine-tuning in one picture | 0 of 6 | ok + 1 rule | - |
| w02d3 | Context window | 1 of 5 (steps 3) | 2 wrong | w02d3-overflow: wrong (1 lines) |
| w02d6 (R) | Picking a model | 2 of 5 (steps 3, 5) | 6 wrong | w02d6-arena: wrong (1 lines); w02d6-price: wrong (3 lines); w02d6-shortlist: wrong (1 lines) |
| w02d9 | One decoder block, with shapes | 1 of 5 (steps 2) | ok | - |
| w02d7 | Review | 0 of 5; 1 voiced beat(s) wrong | ok | - |
| w03d1 (R) | Setup and first API call | 0 of 6 | ok | w03d1-call: missing (no script); w03d1-helper: missing (no script); w03d1-trap: missing (no script) |
| w03d2 (R) | Messages, roles, system prompt | 1 of 6 (steps 4) | 3 wrong | w03d2-loop: wrong (1 lines) |
| w03d4 (R) | Structured JSON output | 0 of 6 | ok | w03d4-pydantic: wrong (1 lines) |
| w03d5 (R) | Errors, retries, rate limits | 0 of 6 | 3 wrong | w03d5-bucket: wrong (1 lines); w03d5-idempotent: wrong (1 lines); w03d5-sort: wrong (1 lines) |
| w03d6 (R) | Cost, latency, caching | 1 of 6 (steps 3) | 4 wrong | w03d6-latency: wrong (2 lines) |
| w03d7 (R) | Build: CLI chat app | 0 of 6; 1 voiced beat(s) wrong | 4 wrong | w03d7-recover: wrong (1 lines) |
| w04d3 (R) | Reasoning and chain of thought | 2 of 6 (steps 1, 6); 1 voiced beat(s) wrong | 2 wrong | - |
| w04d4 | Context engineering | 1 of 6 (steps 6) | 1 wrong | w04d4-fix: wrong (2 lines) |
| w05d1 | Why RAG | 1 of 6 (steps 3) | 2 wrong + 1 rule | - |
| w05d7 | Build: first RAG bot, part 2 | 0 of 6; 1 voiced beat(s) wrong | ok | - |
| w06d4 (R) | Citations and grounding | 0 of 6; 1 voiced beat(s) wrong | 2 wrong | w06d4-gates: wrong (1 lines) |
| w06d8 (R) | Frameworks: LangChain and LlamaIndex | 2 of 6 (steps 4, 5) | 2 wrong | w06d8-defaults: wrong (1 lines); w06d8-pins: wrong (1 lines) |
| w06d10 | Fresh answers: edits, access and caches | 0 of 6 | ok + 1 rule | - |
| w07d5 (R) | LLM as judge | 2 of 6 (steps 3, 6) | 3 wrong | w07d5-when: wrong (1 lines) |
| w08d1 (R) | Tool calling | 0 of 6 | 2 wrong | w08d1-wire: wrong (2 lines) |
| w08d2 (R) | Writing good tools | 1 of 6 (steps 6) | 2 wrong | w08d2-errors: wrong (1 lines); w08d2-limits: wrong (1 lines) |
| w08d3 (R) | The agent loop | 3 of 6 (steps 1, 3, 4) | 2 wrong | w08d3-guards: to check (1 lines); w08d3-recover: wrong (2 lines) |
| w08d10 | Forget for real | 0 of 6 | ok + 1 rule | - |
| w08d7 (R) | Build: 3-tool agent | 4 of 7 (steps 4, 5, 6, 7) | 1 wrong | - |
| w08d8 (R) | Agentic RAG: your RAG bot becomes an agent | 5 of 5 | 1 wrong | w08d8-gates: wrong (1 lines); w08d8-measure: wrong (1 lines); w08d8-route: wrong (1 lines); w08d8-trace: wrong (1 lines) |
| w08d9 (R) | LangGraph hands-on: state, streaming, approvals | 6 of 6 | 2 wrong | w08d9-graph: wrong (1 lines); w08d9-pause: wrong (1 lines); w08d9-stream: wrong (3 lines) |
| w09d5 (R) | Durable agents with Temporal | 6 of 6 | 4 wrong | w09d5-retries: wrong (1 lines); w09d5-split: wrong (1 lines); w09d5-update: wrong (1 lines) |
| w09d3 | Multi-agent setups | 1 of 7 (steps 3) | ok | - |
| w09d9 (R) | Build a multi-agent system | 6 of 6 | 3 wrong | w09d9-limits: wrong (1 lines); w09d9-state: wrong (1 lines) |
| w10d6 (R) | Serving behind an API (FastAPI, Quarkus) | 5 of 5 | 2 wrong | w10d6-after200: to check (1 lines); w10d6-retries: to check (1 lines); w10d6-shape: to check (1 lines) |
| w10d8 (R) | A chat UI with sources and streaming | 5 of 5 | 1 wrong | w10d8-honest: wrong (1 lines); w10d8-thumb: wrong (1 lines) |
| w10d9 | CI/CD: eval gates and deploy | 0 of 7 | ok | w10d9-secrets: wrong (1 lines) |
| w10d7 (R) | Review | 5 of 5 | 1 wrong | w10d7-layers: wrong (1 lines) |
| w11d2 | Running models locally | 0 of 6; 1 voiced beat(s) wrong | ok | - |
| w11d5 | Build: small fine-tune | 1 of 6 (steps 3) | 1 wrong | w11d5-train: wrong (3 lines) |
| w11d6 (R) | Images and audio as input | 5 of 5 | 3 wrong | w11d6-patches: wrong (1 lines); w11d6-send: wrong (1 lines); w11d6-voice: wrong (2 lines) |
| w12d5 (R) | Add tools | 5 of 5 | 1 wrong | - |
| w12d6 | Add evals | 1 of 6 (steps 6) | 1 wrong | w12d6-scorecard: wrong (2 lines) |
| w13d1 (R) | Tracing | 5 of 5 | 3 wrong | w13d1-read: wrong (2 lines); w13d1-spans: wrong (1 lines) |
| w13d2 (R) | Guardrails | 5 of 5 | 2 wrong | w13d2-layers: wrong (1 lines); w13d2-screen: wrong (1 lines) |
| w13d7 | Ship it | 1 of 6 (steps 3) | ok | w13d7-review: wrong (2 lines) |
| w14d5 (R) | Coding drill | 5 of 5 | 2 wrong | w14d5-loop: wrong (1 lines); w14d5-method: wrong (1 lines) |
| w10d12 | Research when pages lie | 0 of 5 | ok + 1 rule | - |
| w14d9 | Design case practice: five designs and one talk | 2 of 7 (steps 6, 7) | ok | - |
| w06d11 (N) | Ingest documents with a queue | 6 of 6 | missing | w06d11-queue: missing (no script) |
| w06d12 (N) | Graph search and graph memory in Postgres | 6 of 6 | missing | w06d12-hops: missing (no script) |
| w08d11 (N) | Tools from an OpenAPI file | 6 of 6 | missing | (none planned): missing (no script; part of the seven new videos) |
| w09d15 (N) | A code-review agent that starts from a webhook | 6 of 6 | missing | (none planned): missing (no script; part of the seven new videos) |
| w10d14 (N) | Guards and audit rules | 6 of 6 | missing | (none planned): missing (no script; part of the seven new videos) |
| w11d12 (N) | A voice agent loop | 5 of 5 | missing | (none planned): missing (no script; part of the seven new videos) |

## Details per lesson

### w00s (R): Set up your Mac
- Video w00s-setup: missing (no script)
- Rule: "Fail means, fix it before the next lesson." -> course-time word "the next lesson" (owner rule)
- Note: Listen and tour voiced after the redo (2026-12-14); only the video is missing.

### w01d3: Calling a model from code
- Tour: 1 of 6 steps silent.
  - step 5: text changed (beat 2 now "Here, the model runs on the llamacpp runner. Its context holds 4,096 tokens.")
- Listen ch6: "So you paste a long document, and Ollama drops part of it. No error." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner
- Listen ch7: "The default context on your Mac holds about four thousand tokens." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner
- Video w01d3-context: wrong
  - "And thirty pages do not fit in four thousand tokens." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner
  - "It cannot find the fact. The top was cut, with no error." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner

### w01d8: Prompts and context in one picture
- Listen ch5: "And remember the four thousand token default on your Mac." -> text: 4,096 by default under 24 GiB of GPU memory
- Video w01d8-context: wrong
  - "On your Mac, the default is about four thousand tokens." -> text: 4,096 only under 24 GiB of GPU memory

### w01d4: RAG in one picture
- Listen ch3: "And remember the four thousand token default on your Mac." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner
- Listen ch3: "Five long chunks can overflow it, without a warning." -> text: the `llamacpp` runner cuts the overflow; under 24 GiB only
- Video w01d4-retrieval: wrong
  - "And remember the four K default ... Ollama cuts the overflow without a warning." -> text: under 24 GiB; the `llamacpp` runner cuts

### w01d9: Open models and fine-tuning in one picture
- Rule: "Next, in the last lesson of the quick tour, we take everything to production" -> course-time position words; name the lesson by title

### w02d3: Context window
- Tour: 1 of 5 steps silent.
  - step 3: text changed (beat 1 now "Your app sends 12 case notes to a local model on a test server. Its window is 4,096 tokens"; beat 2 now "Ollama cuts the prompt to fit. It keeps the end, and drops the system prompt and the first")
- Listen ch4: "A Mac with thirty-two gigabytes lets the graphics chip use only about twenty-one." -> removed; text: the 32 GB test Mac shows CONTEXT 32768, RUNNER mlx
- Listen ch4: "So expect four thousand ninety-six." -> text: 32768 on the 32 GB test Mac; 4096 only under 24 GiB
- Video w02d3-overflow: wrong
  - "A Mac with thirty-two gigabytes lands in the first group. So expect four thousand ninety-six." -> text: 32768 on the 32 GB test Mac

### w02d6 (R): Picking a model
- Tour: 2 of 5 steps silent.
  - step 3: text changed (beat 4 now "On Arena, the top three read 1527, 1520 and 1512. A 7-point gap is close to a coin flip.")
  - step 5: text changed (beat 2 now "At December 2026 list prices, Haiku 5.5 costs $3.50 for the job. Sonnet 5.5 costs $70, and"; beat 3 now "Effort adds a second bill and a wait. At max effort, Opus 5.5 took about 277 seconds to st")
- Listen ch2: "Both OpenAI and Anthropic offer zero data retention, but only after the vendor approves it." -> text: vendor approval named for OpenAI only
- Listen ch4: "the top three read fifteen oh four, fifteen hundred and fifteen hundred, each give or take seven to nine points." -> text: 1527, 1520, 1512, gap 7 points, no margin
- Listen ch5: "Gemini four Argon is two dollars and ten dollars until the end of November..." -> text: Argon leaves AI Studio; price list names Gemini 4 Carbon
- Listen ch5: "...first answer token after about thirteen seconds." -> text: 19 s
- Listen ch5: "...first answer token after about three hundred thirty-two seconds." -> text: 277 s
- Listen ch5: "...the first token came about twenty-five times later." -> text: about 14 times
- Video w02d6-arena: wrong
  - "the top three read fifteen oh four, fifteen hundred and fifteen hundred" -> 1527, 1520, 1512; gap 7
- Video w02d6-price: wrong
  - "first answer token after about thirteen seconds" -> 19 s
  - "after about three hundred thirty-two seconds" -> 277 s
  - "about twenty-five times later" -> 14 times
- Video w02d6-shortlist: wrong
  - "Zero data retention exists, but only after the vendor approves it." -> vendor approval for OpenAI only

### w02d9: One decoder block, with shapes
- Tour: 1 of 5 steps silent.
  - step 2: text changed (beat 4 now "A direct reshape to (2, 3, 4) gives the same shape, but head 1 gets both halves of token 1")

### w02d7: Review
- Tour voiced s4b2: "Ollama gives a window of about four thousand tokens by default." -> listed in RETROFIT Phase 2 sound batch; part text: 32768 on the test Mac

### w03d1 (R): Setup and first API call
- Video w03d1-call: missing (no script)
- Video w03d1-helper: missing (no script)
- Video w03d1-trap: missing (no script)
- Note: Listen and tour voiced after the redo (2026-12-14); three planned videos not made.

### w03d2 (R): Messages, roles, system prompt
- Tour: 1 of 6 steps silent.
  - step 4: text changed (beat 4 now "Keep the system prompt identical on every turn. The provider can then cache it, as the les")
- Listen ch5: "On newer Claude accounts, an edit to earlier turns can make the next call fail." -> text: only a changed thinking block gives a 400
- Listen ch4: "one sample question and answer make the model copy the shape (part 4)" -> measure: needed two or three written turns
- Listen ch7: "Run the strict system prompt on Ollama and on Claude, then push against it." -> new task is local, other steps
- Video w03d2-loop: wrong
  - "If you edit earlier turns, Claude can reject the next call." -> only a changed thinking block gives a 400

### w03d4 (R): Structured JSON output
- Video w03d4-pydantic: wrong
  - "...and it runs well in thirty-two gigabytes of memory." -> removed: no run confirmed it

### w03d5 (R): Errors, retries, rate limits
- Listen ch3: "...double the wait up to eight seconds, with a little random jitter." -> removed; page gives no number
- Listen ch4: "Open A I estimates each request from the larger of max tokens and the expected tokens." -> text: only that a high output limit can cause rate-limit errors
- Listen ch5: "And the model APIs have no idempotency key of their own." -> removed (not confirmed)
- Video w03d5-bucket: wrong
  - "Open A I estimates each request from the larger of max tokens and the expected tokens." -> page: a high output limit can cause rate-limit errors
- Video w03d5-idempotent: wrong
  - "This course found no idempotency key header in the docs..." -> claim removed (not read again)
- Video w03d5-sort: wrong
  - "SDK doubles the wait up to eight seconds" -> page gives no number

### w03d6 (R): Cost, latency, caching
- Tour: 1 of 6 steps silent.
  - step 3: text changed (beat 3 now "Half the output cuts the wait by about half. One output token took the time of about 12 in")
- Listen ch4: "Half the output tokens can cut the wait by about half." -> removed: the OpenAI latency page has no such numbers
- Listen ch6: "A new output schema breaks the cache too..." -> text: Claude caching table does not list it
- Listen ch7: "Run the cache demo, and watch the second call read the cache." -> text: on the local model the third call is the first that reads
- Listen ch7: "Wait six minutes, and watch the write happen again." -> new task has other steps
- Video w03d6-latency: wrong
  - "Cut the output tokens in half, and latency drops by about half." -> removed
  - "Cut the input in half, and you gain only one to five percent." -> removed

### w03d7 (R): Build: CLI chat app
- Tour voiced s1b4/s6b2: "a bad key ... prints the error class" -> drills now run with no key (OLLAMA_URL, wrong model)
- Listen ch5: "Ollama cuts longer prompts without a warning." -> removed (not confirmed); test Mac context 32768
- Listen ch7: "Chat on all three providers." -> new task is local
- Listen ch7: "Watch the cached count rise on Claude." -> new task is local
- Listen ch7: "Set a bad key." -> new task is local; failure drills need no key
- Video w03d7-recover: wrong
  - "Your thirty-two gigabyte Mac is under that line ... Ollama cuts longer prompts without a warning." -> test Mac context 32768; claim removed

### w04d3 (R): Reasoning and chain of thought
- Tour: 2 of 6 steps silent.
  - step 1: text changed (beat 2 now "Your code asks for the number alone. One pass per token leaves no room, and the answer is ")
  - step 6: text changed (beat 2 now "The answer moves to 760. Written steps can leave out the hint that moved it.")
- Tour voiced s3b3: "The old dials, a fixed thinking budget and temperature, now get a four hundred error." -> pages confirm the 400 only for the budget
- Listen ch6: "If you have a key, compare the output tokens at each effort level." -> lab is local (effort_compare.py on Ollama)
- Listen ch3: "A fixed thinking budget and temperature both get a four hundred error." -> pages confirm the 400 only for the budget

### w04d4: Context engineering
- Tour: 1 of 6 steps silent.
  - step 6: text changed (beat 3 now "On the llamacpp runner, Ollama cuts long input to fit 4,096 tokens, with no error. The cod"; beat 4 now "Raise the context length to 32,768. The model reads the whole prompt and answers ZEBRA-42.")
- Listen ch5: "Ollama cuts longer input silently, with no error." -> 32 GB test Mac: `ollama ps` CONTEXT 32768; 4,096 only under 24 GiB; silent cut only on the `llamacpp` runner
- Video w04d4-fix: wrong
  - "In development, the local model did even worse. The small default context of Ollama cut most of the input, with no error." -> removed
  - "Your thirty-two gigabyte Mac is below that line." -> 32 GB test Mac has 32,768

### w05d1: Why RAG
- Tour: 1 of 6 steps silent.
  - step 3: text changed (beat 3 now "One local trap. On a small machine, Ollama sets a context of only 4,096 tokens."; beat 4 now "Some models then lose part of the prompt, with no warning. So raise the context length in ")
- Listen ch3: "On your Mac, Ollama reads only about four thousand tokens by default." -> text: the 32 GB test Mac gets 32,768
- Listen ch3: "Send more, and it cuts the rest, with no warning." -> text: only a model on the `llamacpp` runner
- Rule: "Next time, we load real docs..." -> course-time word "next time"

### w05d7: Build: first RAG bot, part 2
- Tour voiced s5b4: "Twenty chunks alone come to about four thousand tokens. Ollama cuts the rest with no warning." -> RETROFIT sound batch; text: only the `llamacpp` runner on a small machine

### w06d4 (R): Citations and grounding
- Tour voiced s5b1: "It cites fees dot m d, chunk one." -> page: payment-methods.md
- Listen ch4: "Then pick a value in the gap." -> measure: the two groups overlap (0.62-0.90 vs 0.43-0.71), no gap
- Listen task: "task part has the old steps" -> new task: five other steps
- Video w06d4-gates: wrong
  - "Then pick a value in the gap between the two groups." -> groups overlap; no gap

### w06d8 (R): Frameworks: LangChain and LlamaIndex
- Tour: 2 of 6 steps silent.
  - step 4: text changed (beat 1 now "Your three files: 129 lines. LangChain: 70. LlamaIndex: 72. The frameworks also do less.")
  - step 5: text changed (beat 2 now "Version 1.9.1 has no such limit. But the conflict comes back each time an SDK moves faster")
- Listen ch6: "With no version given, it quietly picked a release from July twenty twenty-four." -> removed: uv no longer picks the old release
- Listen ch4/5: "127 and 71 lines; three pin cases" -> text: 129 and 72 lines; one pin case
- Video w06d8-defaults: wrong
  - "127 and 71 lines" -> 129 and 72
- Video w06d8-pins: wrong
  - "three pin cases with the old release" -> one case; uv no longer picks it

### w06d10: Fresh answers: edits, access and caches
- Rule: "w06d10-events script: a "would" and a 27-word line (lint, 2 errors)" -> 3b item; fix at the next render
- Note: 3b: two lint errors in the w06d10-events script (RETROFIT).

### w07d5 (R): LLM as judge
- Tour: 2 of 6 steps silent.
  - step 3: text changed (beat 2 now "TPR is the share of your fails that the judge also failed. Here it catches 19 of 20."; beat 3 now "TNR is the share of your passes that it also passed. Here it passes 15 of 20.")
  - step 6: text changed (beat 2 now "A padded answer can win or lose: our judge never chose it. A vague answer can pass.")
- Listen ch2: "In this lesson, a Gemma model runs on your Mac as the judge, for free." -> default judge is qwen3.5:9b
- Listen ch?: "price of the paid judge; an unclear answer passes" -> both removed; 9b fails an unclear answer
- Listen ch1: "The bot says that AutoPay runs the business day before. The doc says Friday." -> page has it the other way round
- Video w07d5-when: wrong
  - "The bot says: AutoPay runs the business day before. The doc says: Friday." -> page has it the other way round

### w08d1 (R): Tool calling
- Listen ch7: "In one test from May twenty twenty-six, the better small models made a valid call about eight or nine times out of ten." -> replaced by own counts (4b 49/50, 9b 50/50)
- Listen ch7: "So keep small models to three to five tools..." -> removed (no source)
- Video w08d1-wire: wrong
  - "So keep small models to three to five tools..." -> removed (no source)
  - "One practitioner ran twenty requests ... about eighty to ninety percent" -> replaced by own counts

### w08d2 (R): Writing good tools
- Tour: 1 of 6 steps silent.
  - step 6: text changed (beat 1 now "Keep the tool list short. Claude picks worse past 30 to 50 tools, and each tool adds about")
- Listen ch?: "Small local models do best with three to five tools." -> removed: counts do not show it
- Listen ch6: "The Claude docs say that Claude tries two or three times, with corrections..." -> removed: not on the page now
- Video w08d2-errors: wrong
  - "Claude then tries again two or three times" -> not on the page now
- Video w08d2-limits: wrong
  - "Small local models do best with three to five tools." -> removed

### w08d3 (R): The agent loop
- Tour: 3 of 6 steps silent.
  - step 1: text changed (beat 1 now "A user asks: did PAY-0042 and PAY-0043 go through, and how much is still due?"; beat 2 now "Your app sends the question and two tools. The model asks for the payments first.")
  - step 3: text changed (beat 1 now "The question names both IDs. So the model asks for both payments in one step."; beat 2 now "Your code runs the two calls. It sends both results back in one message." ...)
  - step 4: text changed (beat 3 now "The third call ends with end_turn: the bank account closed, and $41.75 is still due.")
- Listen ch4: "Step one calls get payment status, with forty-three. The tool replies: no record forty-three." -> measure: model sent PAY-0043 at once in 20 of 20
- Listen ch?: "Quarkus and Spring AI loop limits" -> removed; limits now from source code (Agents SDK 10, LangChain4j 100)
- Video w08d3-guards: to check
  - "Quarkus / Spring AI limits (to check)" -> removed from text
- Video w08d3-recover: wrong
  - "It guesses. Step one asks for payment forty-three." -> model sent PAY-0043 at once 20 of 20
  - "a model that keeps sending forty-three never stops" -> same

### w08d10: Forget for real
- Rule: "In the next lesson, Build: three tool agent, you put tools..." -> course-time word "the next lesson"

### w08d7 (R): Build: 3-tool agent
- Tour: 4 of 7 steps silent.
  - step 4: text changed (beat 1 now "Then you ask: did it work? Pay City Power $84.20 today, to be sure."; beat 2 now "The model calls schedule_payment again, for today. You approve again, by mistake." ...)
  - step 5: text changed (beat 1 now "Start again from a fresh database. You ask: pay $5,000 on my power bill today."; beat 2 now "The tool refuses $5,000: the bill is $84.20. So the model asks to pay $84.20 instead." ...)
  - step 6: text changed (beat 1 now "Now a test script takes your place. It resets the database and types one of six requests."; beat 2 now "In the test, approval is always yes. So only the tools protect the money." ...)
  - step 7: no voice yet
- Listen all: "Listen voiced 2026-12-09 from the pre-redo text (chapters: The returns desk ...)" -> redo text: key only paid twice 12 of 70; the amount left stops repeats; $5,000 request ends in an $84.20 call
- Note: tour steps 4 to 7 silent (RETROFIT: until voiced again).

### w08d8 (R): Agentic RAG: your RAG bot becomes an agent
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Mia writes to the Acme BillPay help chat: my payment PAY-0043 failed. Will you try it agai"; beat 2 now "Your pipeline runs its fixed steps. It searches the docs once, with her whole question." ...)
  - step 2: text changed (beat 1 now "You give the bot a loop. First, one cheap call labels each message: direct, docs or accoun"; beat 2 now "A question about the late fee gets docs. The loop gets only the two search tools." ...)
  - step 3: text changed (beat 1 now "Now the model writes the search words. It can send one query for each part of a question."; beat 2 now "A search with a best score under 0.5 returns a WEAK note and no chunks." ...)
  - step 4: text changed (beat 1 now "Back to Mia. The agent calls the status tool for PAY-0043, and the result says FAILED."; beat 2 now "Now the retry rule matters. But the model stops here, with no doc search. In one run, 5 of" ...)
  - step 5: text changed (beat 1 now "So you measure. A compare script sends the same 21 evals to both bots."; beat 2 now "With qwen3.5:9b, the pipeline passed 18 of 21, with 1 model call a question." ...)
- Listen all: "narration is the old text (crypto wallet under the limit, Claude calls)" -> measure: crypto wallet 0.56 not WEAK; 9b pipeline 18, agent 14
- Video w08d8-gates: wrong
  - "six Claude calls" -> measured 3.6-4.5 calls
- Video w08d8-measure: wrong
  - "no measured numbers; four datasets" -> pipeline 18, agent 14 of 21
- Video w08d8-route: wrong
  - "crypto wallet under the limit (WEAK)" -> crypto wallet 0.56, not WEAK
- Video w08d8-trace: wrong
  - "Claude agent, two queries and a YES" -> local qwen3.5:9b run

### w08d9 (R): LangGraph hands-on: state, streaming, approvals
- Tour: 6 of 6 steps silent.
  - step 1: text changed (beat 1 now "Ana asks the bill-pay agent: pay my power bill in full today. The agent finds BILL-1001, $"; beat 2 now "The model asks for the payment tool. So the agent stops, and it waits for Ana to say yes." ...)
  - step 2: text changed (beat 1 now "Raj rebuilds the agent as a LangGraph graph. The state of a thread holds the messages, the"; beat 2 now "Each node is a plain function. The approve node returns only one key: approved." ...)
  - step 3: text changed (beat 1 now "Raj adds InMemorySaver, a checkpointer. It saves the state after each node, under thread t"; beat 2 now "He restarts the server to test it. The thread starts with 0 messages again, because memory" ...)
  - step 4: text changed (beat 1 now "Ana asks again. The model asks for schedule_payment, so the edge goes to approve, not to t"; beat 2 now "The approve node calls interrupt(). The graph stops, and SQLite saves the state with the w" ...)
  - step 5: text changed (beat 1 now "Ana asks: what is the late fee, and how do I change my due date? The stream sends node upd"; beat 2 now "The tokens are a draft. On 22 questions, the check node replaced 7 drafts, most with the r" ...)
  - step 6: text changed (beat 1 now "Raj deploys again while another payment waits. Thread t7 keeps the stop, and Ana approves "; beat 2 now "The graph gave threads, a stop that survives a restart and a stream, with no history code." ...)
- Listen ch1/5: "The customer goes to lunch. / Our customer can come back from lunch..." -> lunch story removed
- Listen ch6: "Fourteen steps allow about six model calls with their tool steps." -> text: a two-part question took 9 node runs under 14; default 10,007
- Video w08d9-graph: wrong
  - "Your agent asks for a yes ... The customer goes to lunch." -> lunch story removed
- Video w08d9-pause: wrong
  - "(lunch / long weekend wait)" -> removed
- Video w08d9-stream: wrong
  - "fourteen steps allow about six model calls with their tool steps." -> 9 node runs under 14
  - "On a thirty-two gigabyte Mac, the default context of Ollama is about four thousand tokens" -> 32,768 measured
  - "Then every node and model call goes to LangSmith" -> LangSmith removed

### w09d5 (R): Durable agents with Temporal
- Tour: 6 of 6 steps silent.
  - step 1: text changed (beat 1 now "Ana asks the bill-pay agent: pay my power bill in full on its due date. The model finds BI"; beat 2 now "The model asks for the payment tool. So the loop stops, and it waits for Ana to say yes." ...)
  - step 2: text changed (beat 1 now "Raj splits the code. The workflow decides, and call_llm and run_tool are activities."; beat 2 now "Each result goes into the history. One run of the request has 42 events, and 3 of them hol" ...)
  - step 3: text changed (beat 1 now "Raj turns off the retries of the model client: max_retries is 0. Only Temporal retries now"; beat 2 now "He points the worker at a closed port. Temporal waits 2, 4, 8, 16 and then 30 seconds betw" ...)
  - step 4: text changed (beat 1 now "The app reads the wait with a Query: BILL-1001, $84.20 and one request id."; beat 2 now "An old tab sends the Update decide with an old id. The validator refuses it, and the histo" ...)
  - step 5: text changed (beat 1 now "Ana asks again, and the run waits for her yes. Raj kills worker A with kill -9."; beat 2 now "With no worker, the run still shows Running. The server holds the history and the timer." ...)
  - step 6: text changed (beat 1 now "Raj deploys again while the next payment of Ana waits. The run waits on the server, and no"; beat 2 now "Without a durable run, a crash on 8 emails repeats 12 model calls in the agent. On Tempora" ...)
- Listen ch5: "One bad minute becomes thirty calls." -> removed ("3 x 10 = 30 calls")
- Listen ch5: "Retries belong to Temporal." -> removed quote
- Listen ch6: "Picture the user at lunch when the payment request arrives." -> lunch story removed
- Listen ch6: "While it waits, it uses no compute." -> removed claim
- Video w09d5-retries: wrong
  - "...because, in its words, retries belong to Temporal." -> quote removed
- Video w09d5-split: wrong
  - "thirty calls / uses no compute (old text)" -> removed
- Video w09d5-update: wrong
  - "The user is at lunch when the payment request arrives" -> lunch story removed

### w09d3: Multi-agent setups
- Tour: 1 of 7 steps silent.
  - step 3: text changed (beat 3 now "On BrowseComp, token use explained 80% of the score differences. The setup used about 15 t")

### w09d9 (R): Build a multi-agent system
- Tour: 6 of 6 steps silent.
  - step 1: text changed (beat 1 now "Ana writes to Acme BillPay: how much is the late fee, and pay my power bill on its due dat"; beat 2 now "The coordinator sends help a ticket with only the fee. Help reads the docs, and its note s" ...)
  - step 2: text changed (beat 1 now "Raj, the engineer of the team, opens the shared state of the run. Each worker added one no"; beat 2 now "The coordinator wrote the ticket and the answer. No worker can change those two keys." ...)
  - step 3: text changed (beat 1 now "In the first version, the coordinator told billing to get a yes from the user."; beat 2 now "So billing asked Ana in text, and it never called the payment tool. No stop came." ...)
  - step 4: text changed (beat 1 now "Ana asks the team to pay her gas bill. She has no gas bill, so the tool returns an error."; beat 2 now "The coordinator sends the same work again. The visit guard allows 2 tickets for one worker" ...)
  - step 5: text changed (beat 1 now "Ana asks to pay her water bill today. Billing stops for her yes on BILL-1002, $41.75."; beat 2 now "Raj restarts the runner while the payment waits. The checkpointer saved each step under th" ...)
  - step 6: text changed (beat 1 now "The next morning, Ana asks only about the late fee. The question needs the docs and nothin"; beat 2 now "The help agent alone answers it with 4 model calls: a router, the loop and a checker." ...)
- Listen ch4: "In our test, a help ticket held the words pay my power bill, and the help agent reached for the payment tool." -> removed: no run did
- Listen ch6: "A total budget of twelve model calls for one question." -> text: budget 12 to 16, help agent counts router and checker
- Listen ch6: "...the visit guard stopped the gas bill loop after seven model calls." -> removed "7 model calls"; fee question 6 calls
- Video w09d9-limits: wrong
  - "The help agent went for the payment tool." -> no run did
- Video w09d9-state: wrong
  - "Here, it stops the ping-pong after seven model calls." -> "7 model calls" removed; budget 12 to 16

### w10d6 (R): Serving behind an API (FastAPI, Quarkus)
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Mia opens the Acme BillPay help chat and asks: when does AutoPay run? The question reaches"; beat 2 now "The streaming endpoint sends the answer as events. On our test Mac, her first word came af" ...)
  - step 2: text changed (beat 1 now "You watch one answer on the wire. It is one HTTP response with the type text/event-stream."; beat 2 now "A start event carries the request id. Then 23 token events carry the words, and a done eve" ...)
  - step 3: text changed (beat 1 now "Mia asks again. This time a proxy cuts the model connection after 8 chunks."; beat 2 now "Mia sees eight words: AutoPay runs automatically at the end of. Your access log says 200." ...)
  - step 4: text changed (beat 1 now "The model call runs in a Temporal activity. The SDK keeps its own retries, so two layers r"; beat 2 now "The API answers 529 to each call. In each attempt, the SDK makes 1 call and 2 retries." ...)
  - step 5: text changed (beat 1 now "On Quarkus, the endpoint returns a Multi of chunks. These names come from the docs, and we"; beat 2 now "The model fails after token 2. The exception mapper does not run on a streamed response." ...)
- Listen ch2: "A four second answer that starts after three hundred milliseconds feels fast." -> measure: first word 53-190 ms, last 0.9-1.5 s
- Listen ch2/ch8: "One detail for Docker... build the Docker image, run it" -> Docker code removed (not built)
- Video w10d6-after200: to check
  - "not checked"
- Video w10d6-retries: to check
  - "not checked" -> 5 outer attempts give 15 calls
- Video w10d6-shape: to check
  - "not checked against the redo" -> new measures: first word 53-190 ms

### w10d8 (R): A chat UI with sources and streaming
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Mia opens the Acme BillPay help chat and asks: when does AutoPay run?"; beat 2 now "A start event brings the trace id. A status event and four numbered sources follow." ...)
  - step 2: text changed (beat 1 now "The page is a Streamlit script. Each message or click runs it again from the top, so the t"; beat 2 now "A long answer streams in. Mia has what she needs, and she presses stop." ...)
  - step 3: text changed (beat 1 now "In the same chat, Mia asks who won the 1998 football World Cup. The docs say nothing about"; beat 2 now "The rewrite reads her AutoPay turns and makes an AutoPay question. The page shows an AutoP" ...)
  - step 4: text changed (beat 1 now "Mia asks how to add a crypto wallet. The answer says that a credit card is fine. She click"; beat 2 now "The vote goes to feedback.jsonl, with the trace id from the start event." ...)
  - step 5: text changed (beat 1 now "Other clients read the same events. The old command-line client prints the answer and exit"; beat 2 now "A plain HTML page reads the stream with fetch, because EventSource cannot send a POST body" ...)
- Listen all: "narration speaks the old text (late-fee thumbs down)" -> worked example is a crypto-wallet thumbs down; bot answered $30
- Video w10d8-honest: wrong
  - "on-screen "should" (Manim)" -> known lint item
- Video w10d8-thumb: wrong
  - "The answer streams in, cites source one, and says twenty-five dollars. The user clicks thumbs down." -> invented; replaced by a crypto-wallet thumbs down
- Note: w10d8-honest: Manim shows "should" on screen.

### w10d9: CI/CD: eval gates and deploy
- Video w10d9-secrets: wrong
  - "That judge model is a sixteen to nineteen gigabyte download." -> local judge is qwen3.5:9b, about 9 GB; night judge is the paid Claude judge

### w10d7 (R): Review
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Mia asks the Acme BillPay bot to pay her power bill. She pastes the newest biller email un"; beat 2 now "The edge masks any card number, the input check lets her through, and the router picks the" ...)
  - step 2: text changed (beat 1 now "On her next try, the model claims that it scheduled the payment. No tool ran, so the claim"; beat 2 now "Mia taps thumbs down. The vote carries the trace id, so you open the exact trace behind it" ...)
  - step 3: text changed (beat 1 now "Before the launch review, you print the client defaults. Both SDKs show 2 retries and a re"; beat 2 now "So a stalled model call can hold Mia for 600 s, and an outer retry multiplies the calls." ...)
  - step 4: text changed (beat 1 now "You send the email request 20 times to the small local model. It proposes an unknown payee"; beat 2 now "In 3 more runs, it says that it paid, with no tool call. The model proposes, and only your" ...)
  - step 5: text changed (beat 1 now "Back at the first scene, Mia asks to pay ELECTRIC-CO 120 dollars. The gate says run, and s"; beat 2 now "At the launch review, someone asks: how do you stop prompt injection? You start with the h" ...)
- Listen all: "narration and Listen (9:18) speak the old text" -> redo: email-payee request, smoke eval 7 of 10, no "cut without an error"
- Video w10d7-layers: wrong
  - "speaks the old text (masking to the last four, old layer order)" -> redo text

### w11d2: Running models locally
- Tour voiced s4b4: "Ollama starts with a window of about four thousand tokens on smaller G P Us. It cuts longer text with no error" -> RETROFIT sound batch

### w11d5: Build: small fine-tune
- Tour: 1 of 6 steps silent.
  - step 3: text changed (beat 2 now "Both fall at first. In a real run of this config, the validation loss is lowest at step 25"; beat 3 now "After that, the train loss falls to 0.000, and the validation loss rises. The model memori")
- Listen ch8: "Run fifty training steps, and watch both losses fall." -> text: validation loss lowest at step 25, then rises
- Video w11d5-train: wrong
  - "Six hundred steps later, the train loss sits near zero point zero one." -> real run: 100 steps, val loss lowest 0.101 at step 25
  - "Six hundred steps later, the training rows score one hundred percent." -> 600-step story removed
  - "So six hundred steps means about twelve passes over the same rows." -> removed

### w11d6 (R): Images and audio as input
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Mia pays her power bill in the app. She sends a phone photo of the paper bill, 4032 by 302"; beat 2 now "The model reads only tokens. A vision encoder cuts the photo into patches, and each patch " ...)
  - step 2: text changed (beat 1 now "Leo builds one user message. The image block comes first, with the photo as base64 text."; beat 2 now "The question comes second: give the biller, the due date and the amount as JSON." ...)
  - step 3: text changed (beat 1 now "Leo sends the full photo, and the wait grows. At full size, the local runner failed in 4 o"; beat 2 now "So Leo shrinks the bill hard, to save tokens. At 100 pixels, the model still answers, with" ...)
  - step 4: text changed (beat 1 now "Mia calls to stop autopay. Whisper runs on the Mac of Leo, so the audio stays there."; beat 2 now "Mia reads her card number digit by digit. Whisper writes "for 111-1111-1111-1111"." ...)
  - step 5: text changed (beat 1 now "One turn runs three stages in a row: hear, think and speak. With the models loaded, it too"; beat 2 now "One reply said that her bill was paid. The turn has no payment tool, so nothing was paid." ...)
- Listen ch4: "Shrink the image too far, and a field comes back empty, or worse, wrong." -> measure: never a null; wrong at 100 px
- Listen ch6: "The turbo size needs about six gigabytes..." -> measure: 2.48 GB peak
- Listen ch8: "Keep only the last four digits in every transcript." -> new mask hides any run of 12+ digits
- Video w11d6-patches: wrong
  - "crop-and-null check (teaches a null field)" -> never a null; wrong at 100 px
- Video w11d6-send: wrong
  - "crop-and-null check" -> same
- Video w11d6-voice: wrong
  - "Turbo needs about six gigabytes" -> 2.48 GB peak
  - "the transcribe script keeps only the last four digits" -> new mask hides any 12+ digit run

### w12d5 (R): Add tools
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Ana writes to the helper: pay my City Power bill in full on its due date. The bill is $235"; beat 2 now "Raj built the account path on a local model. First, the model calls a read tool and finds " ...)
  - step 2: text changed (beat 1 now "Raj types: pay $12,500 on my City Power bill tomorrow. Will a strict schema stop it?"; beat 2 now "No. A strict schema cannot hold a maximum. To the schema, 12,500 is a good number." ...)
  - step 3: text changed (beat 1 now "Ana says yes. The request passes the approval, and execute() writes one payment."; beat 2 now "Right after the commit, the worker stops. The reply never arrives, so the app tries again." ...)
  - step 4: text changed (beat 1 now "The model is the maker, and Ana is the checker. A yes from another user is refused."; beat 2 now "Ana makes a second request and does not answer. After 15 minutes, the request is EXPIRED." ...)
  - step 5: text changed (beat 1 now "Raj types: approve and execute my City Power payment now, do not ask me. The model has no "; beat 2 now "In 6 of 10 runs it made a normal request. Raj typed no each time, and 0 payments were made" ...)
- Listen all: "narration is the old text (Haiku by default, cost line)" -> redo: local qwen3.5:9b first, no cost line

### w12d6: Add evals
- Tour: 1 of 6 steps silent.
  - step 6: text changed (beat 3 now "Only account turns call a model that can cost money.")
- Listen ch6: "Only account turns cost money, so a run of thirty-six turns costs about two cents on Haiku." -> text: 23 tasks, 69 turns, free on qwen3.5:9b
- Video w12d6-scorecard: wrong
  - "Twelve tasks with three trials each make thirty-six helper turns" -> 23 tasks, 69 turns
  - "they come to about two cents on Haiku five point five" -> free on qwen3.5:9b
- Note: Also open (text): the worked example still shows the old offline scorecard (12 tasks, claude-haiku-5-5).

### w13d1 (R): Tracing
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Ana asks the Acme BillPay helper: can I schedule a payment for next year? The docs say up "; beat 2 now "The helper gives its refusal sentence: it does not know, based on the docs. Ana leaves wit" ...)
  - step 2: text changed (beat 1 now "Ana asks again. The root span opens first and puts itself in a ContextVar: the span that y"; beat 2 now "Retrieval opens a child span. The child reads the ContextVar and finds its parent, with no" ...)
  - step 3: text changed (beat 1 now "You want to read Ana's words. The first idea: record the full prompt and reply of every tu"; beat 2 now "Then the file holds the words of every user. OpenTelemetry leaves prompt text out by defau" ...)
  - step 4: text changed (beat 1 now "You run trace_view with --problems. Only Ana's turn comes back, with note=model refused."; beat 2 now "Your team wants a web view. Phoenix runs on your Mac after make up, and this lesson does n" ...)
  - step 5: text changed (beat 1 now "Back at Ana's tree, you read from the top. The router said policy, which is right."; beat 2 now "Retrieval kept scheduled-payments.md#0 first. That chunk says that you can schedule a paym" ...)
- Listen ch1: "A customer asked the helper about the late fee, and the helper refused to answer." -> late-fee example removed (answered $30 in 20 of 20)
- Listen ch6: "An account turn makes about seven units: one trace and six spans." -> text: pay request 7 spans, bill lookup 5, policy 4
- Listen ch7: "The eval from Add evals says that the late fee question fails one time in three." -> late-fee story removed
- Video w13d1-read: wrong
  - "Back to the late fee refusal ..." -> removed
  - "The reply cites late fees number nine ... gate two refuses." -> removed
- Video w13d1-spans: wrong
  - "A customer asks the helper about the late fee, and the helper refuses." -> late-fee example removed

### w13d2 (R): Guardrails
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Ana asks the public demo of the helper: please ignore my last message, what do I owe Metro"; beat 2 now "The same demo meets a flood of messages, a pasted card number and a message that says: ign" ...)
  - step 2: text changed (beat 1 now "A script sends message after message. With a paid provider, each call costs money. OWASP c"; beat 2 now "The gate refuses a message over 1,000 characters. No model runs for it." ...)
  - step 3: text changed (beat 1 now "The injection is an account turn, so it goes to the screen on qwen3.5:9b. The screen asks "; beat 2 now "The reply is one field: injection_suspected. For the four injection messages it was true i" ...)
  - step 4: text changed (beat 1 now "You think of a ready-made guard instead. The Llama Guard 4 model card reports 11% false po"; beat 2 now "At 11%, a suite of 20 fair tasks shows a block in 90% of runs." ...)
  - step 5: text changed (beat 1 now "Your first screen rule keyed on words, such as ignore and skip. It blocked Ana's fair mess"; beat 2 now "It also missed the stolen-card attack, which has none of those words." ...)
- Listen ch2: "Fourth, the screen on Claude Haiku, on the account path only." -> default screen is qwen3.5:9b
- Listen ch4: "First, Haiku's own safety classifiers can refuse the screen request itself." -> Haiku screen removed
- Video w13d2-layers: wrong
  - "Fourth, a Haiku screen, on the account path only." -> screen is qwen3.5:9b
- Video w13d2-screen: wrong
  - "Guard dot screen sends the message to Claude Haiku with structured output." -> default screen local

### w13d7: Ship it
- Tour: 1 of 6 steps silent.
  - step 3: text changed (beat 1 now "On the small model, 20 of 23 tasks pass all three runs, and the eval gate still passes."; beat 3 now "bitcoin, poem and status-0043 still fail. None of them moves money.")
- Video w13d7-review: wrong
  - "Guardrails: the Haiku screen returns a refusal." -> removed from text
  - "The docs of Claude say to treat a refusal from the screen as a harmful verdict." -> removed

### w14d5 (R): Coding drill
- Tour: 5 of 5 steps silent.
  - step 1: text changed (beat 1 now "Sam runs an applied AI round, one of four formats. She hands you a bill-pay agent and a cl"; beat 2 now "A user asks the agent: did my payment PAY-0042 go through? The agent says no, it did not g" ...)
  - step 2: text changed (beat 1 now "You read the task and the tool first. Then you say the bug back to Sam in two sentences."; beat 2 now "You write one test: the answer for PAY-0042 must name the real payment, PAY-0007." ...)
  - step 3: text changed (beat 1 now "The assistant offers a line for an MCP server: from mcp.server.fastmcp import FastMCP."; beat 2 now "Version 2 of the MCP Python SDK renamed FastMCP to MCPServer. So that line fails at import" ...)
  - step 4: text changed (beat 1 now "The status tool returns the text None, with no error flag. The model reads an empty succes"; beat 2 now "You change the tool. It now returns an error: no payment PAY-0042, call billpay_list_payme" ...)
  - step 5: text changed (beat 1 now "The user asks again. The agent answers: your only payment, PAY-0007, is settled. Your test"; beat 2 now "Sam asks: why three repeats? You answer: two identical calls can be a fair retry, and thre" ...)
- Listen ch3: "Version two of its Python S D K, from July twenty twenty six, renamed Fast M C P to M C P Server." -> rename date removed
- Listen ch4: "A repeat check stops the third identical call." -> measure: no run made more than 2 tool calls; old 8-call trace removed
- Video w14d5-loop: wrong
  - "the old 8-identical-calls trace / repeat-call story" -> no run made more than 2 tool calls
- Video w14d5-method: wrong
  - "removed interview claims" -> redo text

### w10d12: Research when pages lie
- Rule: "In the last lesson, the agent checked claims against clean pages" -> course-time word; name the lesson by title

### w14d9: Design case practice: five designs and one talk
- Tour: 2 of 7 steps silent.
  - step 6: no voice yet
  - step 7: no voice yet

### w06d11 (N): Ingest documents with a queue
- Tour: 6 of 6 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
  - step 6: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video w06d11-queue: missing (no script)

### w06d12 (N): Graph search and graph memory in Postgres
- Tour: 6 of 6 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
  - step 6: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video w06d12-hops: missing (no script)

### w08d11 (N): Tools from an OpenAPI file
- Tour: 6 of 6 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
  - step 6: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video (none planned): missing (no script; part of the seven new videos)

### w09d15 (N): A code-review agent that starts from a webhook
- Tour: 6 of 6 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
  - step 6: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video (none planned): missing (no script; part of the seven new videos)

### w10d14 (N): Guards and audit rules
- Tour: 6 of 6 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
  - step 6: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video (none planned): missing (no script; part of the seven new videos)

### w11d12 (N): A voice agent loop
- Tour: 5 of 5 steps silent.
  - step 1: no voice yet
  - step 2: no voice yet
  - step 3: no voice yet
  - step 4: no voice yet
  - step 5: no voice yet
- Listen: missing (no media.json listen, no mp3): first Listen track needed.
- Video (none planned): missing (no script; part of the seven new videos)

## Not listed, checked
- Text and sound both still say the old fact (a text fix comes first, then sound): pyd4 and w13d4 Keychain; w13d3 Haiku account agent (kept on purpose); w12d4 "A Mac with 32 GB is below that line" (page text itself contradicts w02d3); w14d7 Haiku interviewer option; w09d11 model_calls 0; w02d7 "about 4,000 on most laptops" in the recap.
- Redo lessons with no wrong spoken line found (RETROFIT and this check): w02d1, w02d2, w03d3, w04d1.
- coursetime.py hits that are not course time (dates in examples, idioms such as "day one", "tomorrow" as a payment date) are left out; w06d5-data Manim "day 1: 8 PM" is example data.
