# w03/test_stream.py: collect the pieces of a stream, then assert on the full string
#   uv run pytest -q w03/test_stream.py    # needs the local model; no key, no cost
from openai import OpenAI

import llm

local = OpenAI(base_url=llm.local_url(), api_key="ollama")


def collect(prompt):
    pieces = []
    stream = local.chat.completions.create(
        model="qwen3.5:4b", stream=True, reasoning_effort="none",
        messages=[{"role": "user", "content": prompt}])
    for chunk in stream:
        if chunk.choices and chunk.choices[0].delta.content:
            pieces.append(chunk.choices[0].delta.content)
    return pieces


def test_pieces_join_into_one_answer():
    pieces = collect("Reply with exactly one word: posted")
    print(f"{len(pieces)} pieces: {pieces}")
    assert pieces, "the stream sent no text"
    assert "posted" in "".join(pieces).lower()
