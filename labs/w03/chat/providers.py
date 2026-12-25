# w03/chat/providers.py: stream one reply and report its token counts, on the local model or on a paid API
import anthropic
from openai import OpenAI

import llm

MAX_TOKENS = 2048  # on the Claude API, this limit includes the tokens of the thinking step


class StreamBroke(Exception):
    """The stream failed after it started, so the SDK did not retry it."""


def stream_reply(messages, system, usage):
    """Yield the pieces of text. Fill usage (in, out, write, read, stop) when the stream ends."""
    if llm.PROVIDER == "openai":  # the Responses API of OpenAI
        client = OpenAI(api_key=llm.api_key("openai"))
        stream = client.responses.create(model=llm.MODELS["openai"], instructions=system, input=messages, stream=True)
        for event in stream:
            if event.type == "response.output_text.delta":
                yield event.delta
            elif event.type == "response.completed":
                u = event.response.usage
                cached = u.input_tokens_details.cached_tokens or 0  # on OpenAI, a part of input_tokens
                usage.update({"in": u.input_tokens - cached, "read": cached, "out": u.output_tokens})
            elif event.type in ("response.failed", "response.incomplete", "error"):
                raise StreamBroke(event.type)
        return
    # The Claude SDK: on the local model (the default) or on the Claude API (LLM_PROVIDER=claude).
    try:
        with llm.claude_client().messages.stream(
            model=llm.claude_model(), max_tokens=MAX_TOKENS, system=system, messages=messages,
            cache_control={"type": "ephemeral"},  # automatic caching on the Claude API; Ollama ignores it
            **llm.claude_extras(),  # on the local model: no thinking step
        ) as s:
            for text in s.text_stream:
                yield text
            final = s.get_final_message()
    except anthropic.APIStatusError as e:
        if e.status_code == 200:  # an error event that came after HTTP 200
            raise StreamBroke(str(e)) from e
        raise
    u = final.usage
    usage["stop"] = final.stop_reason  # end_turn, or max_tokens when the token limit cut the answer
    usage.update({"in": u.input_tokens, "out": u.output_tokens,
                  "write": u.cache_creation_input_tokens or 0, "read": u.cache_read_input_tokens or 0})
