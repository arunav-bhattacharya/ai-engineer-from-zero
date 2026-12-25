# w03/first_call.py: one call with the Claude SDK, so that you can see the whole reply
#   uv run python w03/first_call.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/first_call.py   # the paid API: your choice
import llm

QUESTION = "In one sentence, what is an idempotency key?"

client = llm.claude_client()  # the local model, or the paid API with LLM_PROVIDER=claude
resp = client.messages.create(
    model=llm.claude_model(),
    max_tokens=1024,  # one cap for the hidden thinking and the visible answer together
    messages=[{"role": "user", "content": QUESTION}],  # plain dicts, no helper classes
    **llm.claude_extras(),  # on the local model: no thinking step, so the answer comes fast
)

# The reply is a list of blocks. A thinking block can come first, so get the text by type.
print("model:", resp.model)
print("block types:", [block.type for block in resp.content])
text = "".join(b.text for b in resp.content if b.type == "text")

print(f"answer: {text}")
print(f"stop_reason: {resp.stop_reason}")  # end_turn: the model came to the end of its answer
cached = resp.usage.cache_read_input_tokens or 0  # input tokens that the server read from its cache
print(f"tokens: {resp.usage.input_tokens + cached} in ({cached} from the cache), {resp.usage.output_tokens} out")
# A paid API puts a request id on each reply. Give that id to support. The local model sends none.
print(f"request id: {resp._request_id or 'none (the local model sends no request id)'}")
