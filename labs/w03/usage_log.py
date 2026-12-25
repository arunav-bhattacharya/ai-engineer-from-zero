# w03/usage_log.py: a small support chat that writes one log line for each call (the local model: no key, no cost)
#   uv run python w03/usage_log.py          # the time stands in the last message
#   uv run python w03/usage_log.py first    # the time stands in the first line of the prompt
import sys
import time

import llm

RULES = "\n".join(f"Rule {i}: an order of tea before {8 + i % 9} am leaves the shop on the same day." for i in range(1, 121))
QUESTIONS = ["When does my order leave the shop?", "I ordered at 7 am. Is it today?", "What does rule 12 say?", "And rule 13?"]
FIRST = "first" in sys.argv
client, chat = llm.claude_client(), []


def answer(question):
    now = time.strftime("%H:%M:%S")
    system = "You are the support chat of a tea shop. Answer in one sentence.\n" + RULES
    if FIRST:
        system = f"Time: {now}\n" + system                  # the first line is different in each call
    else:
        question = f"{question}\n(Time: {now})"             # the part that changes goes last
    chat.append({"role": "user", "content": question})
    start = time.perf_counter()
    reply = client.messages.create(model=llm.claude_model(), max_tokens=100, system=system, messages=chat,
                                   cache_control={"type": "ephemeral"}, **llm.claude_extras())
    chat.append({"role": "assistant", "content": reply.content[0].text})
    u = reply.usage
    print(f"new={u.input_tokens}  cached={u.cache_read_input_tokens or 0}  out={u.output_tokens}  {time.perf_counter() - start:.1f}s")


for q in QUESTIONS:
    answer(q)
    time.sleep(1)
