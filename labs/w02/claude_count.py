# w02/claude_count.py: count the input tokens of a text before you ask for a full answer
#   uv run python w02/claude_count.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w02/claude_count.py   # the paid API: your choice. The count costs nothing, but it needs your key.
import llm

TEXTS = {
    "English": "In one sentence, what is a payment due date?",
    "Hindi": "एक वाक्य में बताइए, भुगतान की आखिरी तारीख क्या होती है?",
    "Bengali": "এক বাক্যে বলুন, পেমেন্টের শেষ তারিখ কী?",
}

client = llm.claude_client()  # the local model, or the paid API with LLM_PROVIDER=claude
model = llm.claude_model()    # counts depend on the model that you name


def count(text):
    messages = [{"role": "user", "content": text}]
    if llm.PROVIDER == "claude":
        # Claude has an endpoint that only counts. It writes no answer.
        return client.messages.count_tokens(model=model, messages=messages).input_tokens
    # Ollama has no count endpoint: it answers 404. So ask for an answer of 1 token, and read the input count.
    resp = client.messages.create(model=model, max_tokens=1, messages=messages, **llm.claude_extras())
    # The server keeps the start of a prompt that it read before, and it reports those tokens apart. Add them.
    return resp.usage.input_tokens + (resp.usage.cache_read_input_tokens or 0)


print(f"model: {model}")
for language, text in TEXTS.items():
    # The count includes some tokens for the message wrapper, so compare languages, not exact sizes.
    print(f"{language:8} {len(text):3d} chars  {count(text):3d} input tokens")
