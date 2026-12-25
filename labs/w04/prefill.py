# w04/prefill.py
# An old trick: write the first character of the reply yourself (prefill), to force JSON.
# The local model accepts a prefill. The Claude API rejects it with HTTP 400 for Claude 4.6 models and later.
import anthropic

import llm

QUESTION = 'Give me a JSON object with one key named "ok" and the value true.'
client = llm.claude_client()  # the local model by default; the Claude API with LLM_PROVIDER=claude


def ask(messages):
    resp = client.messages.create(model=llm.claude_model(), max_tokens=100, messages=messages,
                                  **llm.claude_extras())
    return resp.content[0].text if resp.content else ""  # a reply can come back empty


print("no prefill:", repr(ask([{"role": "user", "content": QUESTION}])))
try:
    reply = ask([
        {"role": "user", "content": QUESTION},
        {"role": "assistant", "content": "{"},  # the prefill: a last turn that you wrote yourself
    ])
    print("prefill   :", repr(reply))
except anthropic.BadRequestError as e:
    print("rejected with status", e.status_code)
    print(e.message)
