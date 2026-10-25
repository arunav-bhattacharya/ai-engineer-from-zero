# Natural, teacher-like voiceover in a sandboxed single-page study site: delivery and narration (as of Oct 2026)

## Q1. Web Speech API (speechSynthesis): which voices sound most natural per platform, which are reachable by a web page, how to pick in code, and known bugs

### Takeaway
On-device `speechSynthesis` is free and needs no files, but the result depends on the device and is unreliable where this learner listens. Edge (Windows/macOS) gives web pages its online "Natural" voices, the best of the free options. Chrome desktop offers decent Google network voices, but they cut out on long utterances. Safari/iOS gives web pages only the older preloaded voices: no Siri voices, and downloaded Enhanced/Premium voices are not listed. Android System WebView (the likely engine of an in-app web view on Android) does not expose `speechSynthesis` at all. Treat Web Speech as a fallback, not the main "teacher voice."

### Cited Findings
**Availability and quality by platform**
- **Edge desktop:** 250+ preloaded ML-based "natural" voices across 75 languages (as of April 2024). They need to be online. On macOS only 18 natural voices show at first, rising to 250+ after the Web Speech API has been used once. Pitch adjustment is not supported, and some characters need escaping to avoid playback problems. — [Readium: SpeechSynthesis in browsers and OSes](https://readium.org/speech/docs/WebSpeech.html)
- **Edge on Android** returns an empty voice list, which makes the Web Speech API unusable there. Edge on iOS behaves like Safari, because every iOS browser uses WebKit. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **Windows local "Natural" voices** (Windows 11, downloaded, offline) are not listed by Chrome or Firefox. Only Edge lists natural voices, and only the online ones. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **Edge 150 regression (July 2026):** `getVoices()` returned broken Natural voice names ("Microsoft undefined Online (Natural) - undefined"), and pages fell back to Microsoft David. The original poster reported it fixed in Edge 150.0.4078.99. Community advice was to reject incomplete voice entries in code. No Microsoft staff confirmation. — [Microsoft Tech Community thread](https://techcommunity.microsoft.com/t5/discussions/edge-version-150-javascript-speechsynthesis-getvoices-undefined/m-p/4538591)
- **Chrome desktop:** about 19 high-quality Google voices across 15 languages, all online only, with no offline fallback. Utterances longer than about 14 seconds trigger a bug, and there are no boundary events. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **Chrome on Android:** returns an unfiltered list of languages and regions rather than the voices actually installed. Voice names are localized. If the user picks a language that still needs a voice pack, Chrome falls back to English. Pixel phones had 67 high-quality voices (April 2024), but users have to download or select them deep in system settings. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **Safari on macOS and iOS:** downloadable voices do not appear in the API's list. Installing a higher-quality variant of a preloaded voice can make that voice disappear. Every voice reports `default: true`. On iOS some voices appear twice. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **macOS:** Siri's highest-quality voices are not exposed to the Web Speech API. The low-quality Eloquence (8) and Effects (15) packs are preloaded and should be filtered out. — [Readium](https://readium.org/speech/docs/WebSpeech.html)
- **WebKit bug 290497** ("not all voices installed listed, only low quality ones are available", Safari 18): `getVoices()` returns only a fixed set of pre-installed, "robotic" voices. Voices downloaded via Settings > Accessibility > Spoken Content do not appear. Status NEW, tracked in Apple's internal Radar, last modified May 2025. — [WebKit Bugzilla 290497](https://bugs.webkit.org/show_bug.cgi?id=290497)
- **Android System WebView:** a July 2026 report on Chromium 138 WebView found `typeof window.speechSynthesis === "undefined"` (and the same for `SpeechSynthesisUtterance`), while the same page worked in Chrome for Android. — [Xibo community post](https://community.xibo.org.uk/t/android-player-speechsynthesis-web-speech-api-unavailable-in-webview-chromium-138/38219)
- **caniuse:** speech synthesis is supported in Chrome 33+, Safari 7+, iOS Safari 7+, Firefox 49+, Samsung Internet 5+ and Chrome for Android. "Android Browser" (the WebView line) shows not supported, including version 156. The spec status is "Unofficial / Note." — [caniuse: Speech Synthesis API](https://caniuse.com/speech-synthesis)

**Known bugs and quirks**
- **Chrome long-text stall:** speech silently stops while `speaking` still reports true. The cause is Chromium issue 332002367, which is tied to Google-provided voices. Workaround (Nov 2025): in `onstart`, start a 14-second interval that calls `pause()` then `resume()` while speech continues, and clear it in `onend`. Excluding voices named "Google…" also avoids the bug. — [Caktus Group, "The Halting Problem" (3 Nov 2025)](https://www.caktusgroup.com/blog/2025/11/03/the-halting-problem/)
- **2021 report of the same bug:** Chrome desktop cancelled longer utterances after about 15 seconds. Workarounds were chunking the text or a 5-second pause/resume loop. The loop breaks on Android, where `pause()` acts as cancel. — [Jan Küster, dev.to (Dec 2021)](https://dev.to/jankapunkt/cross-browser-speech-synthesis-the-hard-way-and-the-easy-way-353)
- **Async voice loading:** synchronous `getVoices()` returns an empty array on Chrome desktop and Chrome Android. Safari lacks `onvoiceschanged`. The suggested approach is to listen for `voiceschanged` and also poll every 250 ms for up to 2 s. — [dev.to (Küster)](https://dev.to/jankapunkt/cross-browser-speech-synthesis-the-hard-way-and-the-easy-way-353)
- **Per-platform requirements:** iOS needs `utterance.voice` set, and Android Chrome needs `utterance.lang` set. Rates above 2 break on Chrome. `onboundary` works on Safari macOS and Windows but not on Linux or Android. SSML is rarely supported. `speechSynthesis.paused` is not always updated. — [dev.to (Küster)](https://dev.to/jankapunkt/cross-browser-speech-synthesis-the-hard-way-and-the-easy-way-353)
- **Language tags:** Samsung and Chrome on Android use underscores (`en_US`), and Firefox on Android uses forms like `eng-US-f000`. Don't key on `voiceURI`, which is not unique; combine `name`, `lang` and `localService`. `localService` reliably indicates offline voices. — [Readium](https://readium.org/speech/docs/WebSpeech.html)

### Inferences
- **Ranking for picking a voice in code** (best first):
  1. Edge `/Online \(Natural\)/` voices whose name is complete (reject names containing "undefined").
  2. Apple voices whose names include "Premium" or "Enhanced", if any show up.
  3. Chrome's "Google US English / UK English" voices, with the 14-second keep-alive or sentence chunking.
  4. Any voice matching the language prefix.
  5. Remove eSpeak, Eloquence and the macOS "Effects" novelty voices.
  6. Normalize `_` to `-` before matching `en`. Set both `utterance.voice` and `utterance.lang`.
- **Pattern that dodges the cutoff bugs:** speak one sentence per utterance. It also gives free sentence highlighting, because `onstart` and `onend` fire per sentence, so boundary events aren't needed. It avoids `pause()` (broken on Android) by allowing resume from a sentence index.
- **For this learner,** an iPhone in the Claude app will get only the preloaded iOS voices, which are the "robotic" ones. Android in the Claude app very likely gets no `speechSynthesis` at all (WebView). The laptop gets good voices only in Edge, and passable ones in Chrome. Pre-generated audio (Q2) is the only way to get one consistent, human-sounding teacher voice on every device.

### Gaps
- I found no source confirming whether iOS WKWebView (which the Claude iOS app most likely uses) exposes `speechSynthesis` the same way Safari does. I also couldn't confirm which web view the Claude Android app uses (System WebView vs. Custom Tabs). Test on the device.
- I found no 2026 source listing Apple's current preloaded voice set for Safari 26/27, or saying whether WebKit bug 290497 has been fixed.
- I couldn't confirm whether Chromium issue 332002367 is still open in Chrome 15x (October 2026).

## Q2. Pre-generated audio: best codec and bitrate for clear speech, iOS Safari support, size per 10 minutes, and fitting 99 lessons into about 256 MB

### Takeaway
Use mono Opus at 24–32 kbps in an Ogg or WebM container. Xiph names 24 kb/s as the audiobook/podcast setting where speech becomes fullband. That gives about 1.8–2.4 MB per 10 minutes, so 99 lessons of up to about 10 minutes fit in 256 MB with one format. iOS supports Opus in Ogg from iOS 18.4, and caniuse marks iOS Safari 18.4+ as fully supported. If the course must support older iPhones, the universal fallback is AAC in `.m4a`, but shipping both formats doubles storage.

### Cited Findings
- **Xiph Opus recommended settings** for mono speech:
  - audiobooks/podcasts at 24 kb/s ("from this point up tend to give fullband");
  - VoIP 10–24 kb/s;
  - by bandwidth: wideband 16–20, super-wideband 24–28, fullband 28–40 kb/s.
  - Advice: listen to the result and adjust the bitrate.
  - [Xiph wiki: Opus Recommended Settings](https://wiki.xiph.org/Opus_Recommended_Settings)
- **caniuse Opus (`<audio>` element):** iOS Safari 18.4–26.6, 27.0 and 27.1–27.2 are "Supported." iOS 11–18.3 is "Partial." macOS Safari is "Partial" through 27.x. caniuse doesn't explain what "partial" means. — [caniuse: Opus](https://caniuse.com/opus)
- **WebKit, Safari 18.4:** "adding Ogg container support for both Opus and Vorbis audio on macOS Sequoia 15.4, iOS 18.4". MediaRecorder can now create WebM/Opus files. — [WebKit: Features in Safari 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/)
- **Conflict:** MDN's codec guide still says Safari supports Opus only in CAF (macOS 10.13 / iOS 11). That is outdated next to WebKit's 18.4 announcement. — [MDN: Web audio codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs); compare [WebKit 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/)
- **Older WebM issues:**
  - A WebKit bug says Safari 16 couldn't play WebM Opus from a blob URL (bug 245428, title only).
  - AppleInsider reported WebM web-audio support arriving in an iOS 15 beta (headline only).
  - I didn't fetch either page.
  - [WebKit bug 245428](https://bugs.webkit.org/show_bug.cgi?id=245428); [AppleInsider (2021)](https://appleinsider.com/articles/21/08/10/apple-adds-webm-web-audio-support-to-safari-in-latest-ios-15-beta)
- **MP3:** Safari support since 3.1. "MPEG-2 mode MP3 audio is acceptable for speech" (sample rates 16/22.05/24 kHz, 8–160 kbps). MDN gives no speech-specific bitrate. — [MDN codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs)
- **AAC:** containers are MP4, ADTS and 3GP. MDN says AAC has profiles for "low-fidelity audio for speech-only use" but doesn't name HE-AAC or give a speech bitrate. Its Chrome note says "MP4 containers only, Main Profile only", which I could not reconcile with common practice, so I'm flagging it. — [MDN codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs)
- **ElevenLabs output formats** (a common source of pre-generated narration): MP3 22.05 kHz/32 kbps, 24 kHz/48 kbps, 44.1 kHz/32–192 kbps; Opus 48 kHz at 32–192 kbps; PCM/WAV. Default `mp3_44100_128`. — [ElevenLabs API: convert with timestamps](https://elevenlabs.io/docs/sv/api-reference/text-to-speech/convert-with-timestamps.md)

### Inferences
**Size math** (my arithmetic; MB = kbps × seconds ÷ 8 ÷ 1000, container overhead ignored):

| Bitrate (mono) | Per 10 min | 99 × 5 min | 99 × 7 min | 99 × 10 min |
|---|---|---|---|---|
| 16 kbps (Opus wideband) | 1.2 MB | 59 MB | 83 MB | 119 MB |
| 24 kbps (Opus, Xiph audiobook) | 1.8 MB | 89 MB | 125 MB | 178 MB |
| 32 kbps (Opus fullband / MP3 MPEG-2) | 2.4 MB | 119 MB | 166 MB | 238 MB (tight) |
| 48 kbps (AAC / MP3) | 3.6 MB | 178 MB | 249 MB (over, once HTML is included) | 356 MB ✗ |
| 64 kbps | 4.8 MB | 238 MB (tight) | 333 MB ✗ | 475 MB ✗ |
| 128 kbps (ElevenLabs default MP3) | 9.6 MB | 475 MB ✗ | ✗ | ✗ |

- **Recommendation:** Opus mono at 24 kbps, 48 kHz, in Ogg (`.opus`/`.ogg`) or WebM.
  - That allows an average of about 13 minutes per lesson within roughly 240 MB of audio.
  - 32 kbps if lessons average 7 minutes or less.
  - Every file stays far below the 15 MB per-file cap: even 128 kbps × 10 min = 9.6 MB.
  - Re-encode TTS output to the target bitrate; don't ship the 128 kbps default.
- **Fallback choice:** if iPhones older than iOS 18.4 matter, either ship MP3 32 kbps mono (universal, lower fidelity) as the single format, or ship AAC `.m4a` alongside and accept double storage. Pick at runtime with `audio.canPlayType('audio/ogg; codecs="opus"')`. Since iOS 26/27 are current in October 2026, Opus-only is likely acceptable.
- **One file per lesson, not one per section:** use chapter offsets (Q3) and seek within the file. Background playback on iOS web views is fragile when starting a new audio element (see Q3), and one file also means fewer HTTP requests.

### Gaps
- I found no authoritative 2026 listening test comparing Opus 24 kbps against AAC/HE-AAC 32–48 kbps for TTS speech. The quality judgments here rest on Xiph's guidance.
- caniuse doesn't explain "partial" for macOS Safari Opus. Ogg playback on macOS 15.4+ is implied by the WebKit notes but not confirmed in caniuse.
- I could not verify HE-AAC v1/v2 decode support in Chrome/Firefox from a primary source.

## Q3. Player features that make listening feel good for study

### Takeaway
A plain `<audio>` element plus a small amount of JS covers most of this. Use `playbackRate` with `preservesPitch` (on by default, Baseline since December 2023) for 0.75×–2× without the chipmunk effect. Add chapter buttons that seek to known offsets, sentence highlighting driven by a timestamp JSON or VTT file, a resume position saved per lesson, and Media Session handlers for lock-screen and headset controls. Background playback inside the Claude app's web view is the weakest link and must be tested.

### Cited Findings
- **`preservesPitch`:** default `true`. Keeps pitch natural when `playbackRate` changes. Baseline "widely available" (works across browsers since December 2023). — [MDN: HTMLMediaElement.preservesPitch](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/preservesPitch)
- **Media Session API:**
  - `MediaMetadata` (title, artist, album, artwork, chapter information) appears on lock screens and in notifications.
  - Handlers: `play`, `pause`, `stop`, `seekbackward`, `seekforward`, `seekto`, `previoustrack`, `nexttrack`.
  - Wrap each `setActionHandler` in try/catch because unsupported actions throw.
  - Start playback from a user gesture and set up the session after `play()` resolves.
  - MDN marks it "Limited availability"; `ChapterInformation` exists, but MDN doesn't document how to use it.
  - [MDN: Media Session API](https://developer.mozilla.org/en-US/docs/Web/API/Media_Session_API)
- **Media Session on iOS (2023):** `seekbackward`/`seekforward` handlers work, though iOS always shows a "10" icon. `previoustrack`/`nexttrack` can be repurposed as 30-second skips for headphone controls. Lock-screen artwork is flaky: fixed in 16.4, broken again in 17; small images are the most reliable. — [David Bushell, "iOS Web Apps and Media Session API"](https://dbushell.com/2023/03/20/ios-pwa-media-session-api/)
- **Background audio in WKWebView (iOS 17.2.1, anecdotal):** a playing `<audio>` keeps working, but starting a new audio element while the app is in the background or the screen is locked fails silently. `ended` still fires, yet there is no sound, even with background audio modes in Info.plist. Not confirmed by Apple. — [Apple Developer Forums thread 713084](https://developer.apple.com/forums/thread/713084)
- **Timestamps from TTS:** the ElevenLabs `/with-timestamps` endpoint returns `audio_base64` plus `alignment` (per-character `character_start_times_seconds` and `character_end_times_seconds`) and a `normalized_alignment` (numbers spelled out). — [ElevenLabs API docs](https://elevenlabs.io/docs/sv/api-reference/text-to-speech/convert-with-timestamps.md)
- **Forced alignment for any audio:** the "Text to Timestamps" tool (MIT; Python 3.10–3.12) aligns audio to a transcript. Its defaults are stable-ts / faster-whisper. Granularity is block, phrase or word (word by default), and it outputs WebVTT, CSV or JSON. — [GitHub: samuelbradshaw/text-to-timestamps](https://github.com/samuelbradshaw/text-to-vtt)
- **Web Speech highlighting:** `onboundary` works on Safari macOS and Windows but not on Linux or Android. Chrome desktop's Google voices fire no boundary events. — [dev.to (Küster)](https://dev.to/jankapunkt/cross-browser-speech-synthesis-the-hard-way-and-the-easy-way-353); [Readium](https://readium.org/speech/docs/WebSpeech.html)

### Inferences
- **Highlighting implementation:** at build time, collapse word or character timestamps into sentence spans `{id, start, end}` and ship a small JSON per lesson. At runtime, binary-search `audio.currentTime` on `timeupdate` (or `requestAnimationFrame` for smoother updates) and toggle a class on the matching `<span data-s="id">`. A `<track kind="metadata">` with `cuechange` also works, but plain JSON is simpler. Generate sentence boundaries from the narration script, not the page text, since the two will differ (Q4).
- **Chapters:** keep one file per lesson plus a chapter list `[{title, start}]`. Show tappable chips, map `previoustrack`/`nexttrack` to chapter jumps, and map `seekbackward`/`seekforward` to 10–15 s skips.
- **Speed:** offer 0.75, 1, 1.25, 1.5, 1.75 and 2. Leave `preservesPitch` at `true` (set it explicitly for clarity). With Web Speech, keep `rate` ≤ 2 (Chrome breaks above that).
- **Resume:** save `{lessonId: currentTime}` every ~5 s and on `pause` or `visibilitychange`. Use the sandbox's persistent storage if it has one, otherwise `localStorage` wrapped in try/catch. Offer "Resume from 3:42" when the lesson opens again.
- **Background playback:** a single continuous file is the most robust choice, given the iOS report that starting new audio in the background fails. Whether audio keeps going with the screen locked inside the Claude app depends on the host app's audio session settings, which the page can't control. Test it, and tell learners the page must stay in the foreground if it doesn't work.
- **Fallback:** keep a "Read with device voice" (Web Speech) option for lessons without a recording, using the sentence-per-utterance pattern from Q1.

### Gaps
- I found no source on whether the Claude iOS/Android app web views allow background or lock-screen audio, or whether they show Media Session metadata.
- I found no current (2025–2026) browser support table for `MediaSession.setPositionState` or `ChapterInformation` on iOS/Android. MDN's page didn't render its compatibility table.

## Q4. Writing narration that sounds like a teacher, not a page being read aloud

### Takeaway
Write a separate narration script for each lesson; don't feed the page text to TTS. Research supports two things here: conversational, second-person wording (Mayer's personalization principle, median d≈1.00) and a pleasant human-sounding voice (voice principle, d≈0.74). In practice that means:
- one idea per sentence, with varied sentence length;
- signposting and transitions;
- marked pauses;
- rounded numbers;
- no acronyms or jargon, or spoken forms for them;
- no reading on-screen text word for word.

Pace at about 130 wpm (Columbia CTL); budget with roughly 100–130 wpm of script per minute of audio.

### Cited Findings
- **Mayer, 2025 talk:**
  - **Personalization principle:** conversational wording beats formal wording. Confirmed in 13 of 15 tests, median effect size 1.00. Example: "your diaphragm" vs "the diaphragm" (Mayer, Fennell, Farmer & Campbell, 2004). It may not apply to higher-achieving learners.
  - **Voice principle:** a pleasant human voice beats a machine voice. 5 of 6 tests, median d 0.74 (Mayer, Sobko & Mautone, 2003).
  - **Positivity principle:** a positive emotional tone in voice. 3 of 4 tests, d 0.34.
  - **Modality principle:** graphics plus narration beat graphics plus on-screen text. 18 of 19 tests, d 1.00. It may not hold for unfamiliar words, second-language learners, or slow-paced, learner-controlled lessons.
  - [Mayer, Media & Learning 2025 slides (18 June 2025)](https://media-and-learning.eu/files/2025/07/18June_Auditorium_Mayer.pdf)
- **Columbia CTL script-writing practices:**
  - aim for a speaking rate of "130 words per minute";
  - a "6-8 minute target per video unit";
  - a conversational tone; avoid academic wording, jargon and acronyms;
  - move textbook-like material into a PDF or text box;
  - read aloud after each paragraph, then time the whole unit in one sitting;
  - check that the narration alone conveys what a visually impaired learner needs.
  - [Columbia CTL: Script Writing Recommended Practices](https://ctl.columbia.edu/?p=29582)
- **Connie Malamed, The eLearning Coach:**
  - "in one minute, a narrator will read approximately 100 words";
  - keep sentences short but vary their length, one idea per sentence;
  - write as if talking to one person, and pick a role (peer, expert, teacher);
  - use transition words ("yet", "however", "therefore");
  - mark beats with an ellipsis (…) and use silence deliberately;
  - "a voice over script should not sound like it was scripted";
  - don't read on-screen text word for word ("Adults tend to dislike being read text that is on the screen"; Mayer's redundancy principle);
  - read every script aloud.
  - [The eLearning Coach: The Art of Writing Great Voice Over Scripts](https://theelearningcoach.com/elearning_design/the-art-of-writing-great-voice-over-scripts/)
- **UBC podcasting guide:**
  - one thought per sentence; write for how it sounds, not how it reads;
  - include an intro and a conclusion;
  - round statistics or use metaphors for them;
  - avoid jargon and acronyms where possible;
  - mark pauses (vertical bars), emphasis (underline) and inflection (arrows);
  - do a "mouth edit" by reading aloud and rewriting the words you trip over.
  - [UBC Wiki: Podcasting Basics — Script](https://wiki.ubc.ca/Documentation:Podcasting_Basics/DIY_Media/Script)
- **Typical speaking rates (secondary source):**
  - presentations 100–150 wpm (Improve Podcast);
  - conversation 120–180 wpm depending on the source;
  - TED talks averaged 173 wpm (VirtualSpeech, 5 talks);
  - audiobook, podcast and radio narrators about 150–160 wpm, a figure the article doesn't source.
  - [Mental Floss: How many words per minute do people speak](https://www.mentalfloss.com/language/how-many-words-per-minute-do-people-speak)
- **SSML in the Web Speech API** is rarely supported (`onmark`). Pronunciation can't be relied on through markup in browser TTS. — [dev.to (Küster)](https://dev.to/jankapunkt/cross-browser-speech-synthesis-the-hard-way-and-the-easy-way-353)
- **ElevenLabs `normalized_alignment`** reflects text after normalization (for example, numbers spelled out). TTS engines rewrite some tokens before speaking, which is why timestamps should map to the script you actually sent. — [ElevenLabs API docs](https://elevenlabs.io/docs/sv/api-reference/text-to-speech/convert-with-timestamps.md)

### Inferences
**A teacher-style script template** for a 5–8 minute lesson, at about 650–1,000 words at 130 wpm:
1. Hook: a question or problem, about 15 s.
2. "Here's where we're going": three signposted points.
3. Each point, in this order:
   - the intuition first, with one analogy;
   - the concept;
   - a worked example;
   - "so what" (why it matters).
4. A spoken recap ("So, three things to remember…").
5. A bridge to the next lesson.

Use "you" and "we," contractions, rhetorical questions ("So why doesn't this just retry forever?"), and occasional short sentences for emphasis.

**Pauses:**
- Pre-generated TTS: insert a paragraph break or the engine's break syntax after each signpost and before the recap.
- Web Speech: speak sentence by sentence and add a 300–600 ms `setTimeout` gap at section boundaries, since SSML `<break>` won't work.

**Code:** never read code aloud character by character. Describe:
- intent ("this function takes a payment ID and returns its status");
- shape ("it's a when-expression with three branches");
- the one line that matters ("the key line is the retry policy: up to five attempts, doubling the wait each time").

Name identifiers in spoken form ("get-status", "payment ID"). Point to the screen: "look at line four on the page." There is no direct source for this; it follows from Columbia's advice to move textbook-like material into text and from Mayer's redundancy and modality principles.

**Acronyms and symbols:** keep a per-course pronunciation dictionary and apply it only to the narration text. The display text stays unchanged. Examples:
- SQL → "sequel" or "S-Q-L" (pick one and stay consistent);
- JSON → "jay-son";
- gRPC → "G-R-P-C";
- Kotlin `?.` → "safe-call";
- `->` → "arrows to";
- "v2" → "version two";
- "e.g." → "for example."

Expand an acronym on first use ("Temporal's SDK, the software development kit, …"). Spell out units and numbers the way a teacher would say them ("about two hundred milliseconds", not "≈200ms").

**Pacing:** target about 130–150 wpm at 1× and let learners speed up with `preservesPitch`. Budget script length at about 130 words per minute of audio. Malamed's 100 wpm rule is a conservative ceiling that leaves room for pauses.

**Workflow:** page content → LLM rewrite into a spoken script, guided by these rules → human read-aloud pass → TTS (pick a warm, positive voice per the voice and positivity principles) → re-encode to Opus at 24–32 kbps → generate sentence timestamps (from the TTS alignment, or with forced alignment) → ship `lesson-NN.opus` plus `lesson-NN.json`.

### Gaps
- I didn't fetch Craig & Schroeder (2017, 2019) or later studies on whether modern neural TTS still triggers the voice-principle penalty. Mayer's 2025 slides only contrast "human vs machine voice." (From memory, unverified: Craig & Schroeder 2017 found a modern TTS engine comparable to a human voice on learning outcomes.)
- I found no authoritative audio-course or podcast-producer guide specifically on narrating source code.
- Words-per-minute guidance conflicts: 100 (Malamed), 130 (Columbia), and 150–160 (Mental Floss, unsourced). No primary research on the best teaching pace for technical content was fetched.
- **In-browser neural TTS (kokoro-js, Kokoro-82M, Apache-licensed weights, wasm/webgpu, dtype fp32 to q4):** it could generate a human-like voice locally, and the library is on jsdelivr. But its default loader fetches models from Hugging Face, which this sandbox blocks. I didn't verify whether models can be self-hosted under the 15 MB per-file cap, how big the quantized model files are, or how well it runs on phones. Treat it as experimental. — [kokoro-js README (jsdelivr)](https://cdn.jsdelivr.net/npm/kokoro-js@1.2.0/README.md)
