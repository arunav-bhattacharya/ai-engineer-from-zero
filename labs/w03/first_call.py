# w03/first_call.py: one raw Claude call, so you can see the whole response
import anthropic

MODEL = "claude-haiku-5-5"  # check the models page if this name stops working
QUESTION = "In one sentence, what is an idempotency key?"

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from the environment
resp = client.messages.create(
    model=MODEL,
    max_tokens=1024,  # covers hidden thinking AND the visible answer
    messages=[{"role": "user", "content": QUESTION}],  # plain dicts, no helper classes
)

# The reply is a list of blocks. A thinking block may come first, so pick text by type.
print("block types:", [block.type for block in resp.content])
text = "".join(b.text for b in resp.content if b.type == "text")

print(f"answer: {text}")
print(f"stop_reason: {resp.stop_reason}")  # end_turn means it finished normally
print(f"tokens: {resp.usage.input_tokens} in, {resp.usage.output_tokens} out")
print(f"request id: {resp._request_id}")  # quote this in a support ticket
