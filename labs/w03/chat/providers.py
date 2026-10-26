# w03/chat/providers.py: stream a reply from any provider and report token usage
import anthropic
from openai import OpenAI

MODELS = {"ollama": "qwen3.5:4b", "claude": "claude-haiku-5-5", "openai": "gpt-6-luna"}
MAX_TOKENS = 2048  # on Claude this cap also covers hidden thinking


class StreamBroke(Exception):
    """The stream failed after it started, so the SDK did not retry it."""


def stream_reply(provider, messages, system, usage):
    """Yield text pieces. Fill usage (in, out, write, read) when the stream ends."""
    model = MODELS[provider]
    if provider == "claude":
        try:
            with anthropic.Anthropic().messages.stream(
                model=model, max_tokens=MAX_TOKENS, system=system, messages=messages,
                cache_control={"type": "ephemeral"},  # automatic caching: the cache point moves forward each turn
            ) as s:
                for text in s.text_stream:
                    yield text
                u = s.get_final_message().usage
        except anthropic.APIStatusError as e:
            if e.status_code == 200:  # an error event that arrived after HTTP 200
                raise StreamBroke(str(e)) from e
            raise
        usage.update({"in": u.input_tokens, "out": u.output_tokens,
                      "write": u.cache_creation_input_tokens or 0, "read": u.cache_read_input_tokens or 0})
    elif provider == "openai":
        stream = OpenAI().responses.create(model=model, instructions=system, input=messages, stream=True)
        for event in stream:
            if event.type == "response.output_text.delta":
                yield event.delta
            elif event.type == "response.completed":
                u = event.response.usage
                cached = u.input_tokens_details.cached_tokens or 0  # on OpenAI, part of input_tokens
                usage.update({"in": u.input_tokens - cached, "read": cached, "out": u.output_tokens})
            elif event.type in ("response.failed", "response.incomplete", "error"):
                raise StreamBroke(event.type)
    else:  # Ollama speaks Chat Completions
        client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
        stream = client.chat.completions.create(
            model=model, messages=[{"role": "system", "content": system}] + messages,
            stream=True, stream_options={"include_usage": True},
            reasoning_effort="none",  # like llm.py: no hidden thinking on the local model
        )
        for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content
            if chunk.usage:
                usage.update({"in": chunk.usage.prompt_tokens, "out": chunk.usage.completion_tokens})
