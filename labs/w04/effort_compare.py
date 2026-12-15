# w04/effort_compare.py
# One small question with thinking off, at low effort and at high effort. The Claude SDK sends each request.
# It runs on the local model with no key. LLM_PROVIDER=claude sends the same requests to the paid Claude API.
import time

import llm

RUNS = 2
QUESTION = "Is 1240 - 30 - 450 + 30 more than 800? Answer yes or no."
SETTINGS = {
    "off": {"thinking": {"type": "disabled"}},
    "low": {"thinking": {"type": "adaptive"}, "output_config": {"effort": "low"}},
    "high": {"thinking": {"type": "adaptive"}, "output_config": {"effort": "high"}},
}


def ask(setting):
    start = time.time()
    resp = llm.claude_client().messages.create(
        model=llm.claude_model(),
        max_tokens=4000,  # the hard cap: thinking and answer together
        messages=[{"role": "user", "content": QUESTION}],
        **SETTINGS[setting],
    )
    text = "".join(b.text for b in resp.content if b.type == "text").strip()
    return text, resp.usage.output_tokens, time.time() - start, resp.stop_reason


def main():
    for setting in SETTINGS:
        for _ in range(RUNS):
            text, tokens, secs, stop = ask(setting)
            print(f"{setting:5} output tokens {tokens:5}   secs {secs:5.1f}   stop {stop:10}  answer {text[:30]!r}")


if __name__ == "__main__":
    main()
