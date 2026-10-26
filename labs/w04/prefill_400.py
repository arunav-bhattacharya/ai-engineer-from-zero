# w04/prefill_400.py
# An old trick: write the first character of the reply yourself (prefill). Current Claude rejects it.
# Needs ANTHROPIC_API_KEY (w00s). The request is refused before the model writes anything.
import anthropic

try:
    resp = anthropic.Anthropic().messages.create(
        model="claude-haiku-5-5",
        max_tokens=100,
        messages=[
            {"role": "user", "content": "Give me a JSON object with one key, ok, set to true."},
            {"role": "assistant", "content": "{"},  # the prefill: a last turn you wrote yourself
        ],
    )
    print("accepted, so this model still allows prefill:", resp.content)
except anthropic.BadRequestError as e:
    print("rejected with status", e.status_code)
    print(e.message)
