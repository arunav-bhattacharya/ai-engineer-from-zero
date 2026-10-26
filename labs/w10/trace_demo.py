# w10/trace_demo.py: one question becomes a tool call and a model call, all traced.
# llm.py returns only text, so this file calls the client directly to read token usage.
# Run: uv run python w10/trace_demo.py      (or add your own question in quotes)
import sys

from openai import OpenAI

from w10.tracer import traced

MODEL = "qwen3.5:4b"
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
FAKE_PAYMENTS = {"P-1001": "posted on Dec 20", "P-1002": "scheduled for Dec 30"}


@traced("execute_tool")
def get_payment_status(payment_id):
    if payment_id not in FAKE_PAYMENTS:
        raise KeyError(f"no payment {payment_id}")
    return FAKE_PAYMENTS[payment_id]


@traced("chat")
def call_model(messages):
    # reasoning_effort="none" turns off qwen3.5's thinking, as llm.py does, so the call stays fast.
    resp = client.chat.completions.create(model=MODEL, messages=messages, reasoning_effort="none")
    return {"text": resp.choices[0].message.content, "provider": "ollama", "model": MODEL,
            "tokens_in": resp.usage.prompt_tokens, "tokens_out": resp.usage.completion_tokens}


@traced("invoke_agent")
def answer(question, payment_id):
    try:
        status = get_payment_status(payment_id)
    except KeyError:
        status = "unknown payment id"
    messages = [
        {"role": "system", "content": "You answer questions for a fake bill-payment app. Be brief."},
        {"role": "user", "content": f"Payment {payment_id}: {status}\nQuestion: {question}"},
    ]
    return call_model(messages)["text"]


if __name__ == "__main__":
    if len(sys.argv) > 1:                              # your own question, about payment P-1001
        print(answer(" ".join(sys.argv[1:]), "P-1001"))
    else:
        print(answer("Has my payment gone through?", "P-1001"))
        print(answer("When will it post?", "P-9999"))  # the tool fails: look for the error span
