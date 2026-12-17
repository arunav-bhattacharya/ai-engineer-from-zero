# w10/ollama_usage.py: the token counts that Ollama gives in each reply of /api/chat, and what a cached prefix
# changes. The same help docs go first in three calls; the question changes in the third. (Ollama, free)
# Run: uv run python w10/ollama_usage.py
import contextlib
import io
import json
import urllib.request

import llm

with contextlib.redirect_stdout(io.StringIO()):
    from rag.make_docs import DOCS        # the 7 help docs of the RAG lessons (the import writes them again)


def chat(question):
    body = {"model": llm.local_model("ollama"), "stream": False, "think": False, "options": {"num_predict": 30},
            "messages": [{"role": "system", "content": "\n".join(DOCS.values())},
                         {"role": "user", "content": question}]}
    req = urllib.request.Request(llm.local_root("ollama") + "/api/chat", json.dumps(body).encode(),
                                 {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read())


if __name__ == "__main__":
    for question in ("When does AutoPay run?", "When does AutoPay run?", "Is a debit card free?"):
        d = chat(question)
        # the durations are in nanoseconds
        print(f"{question:24} input {d['prompt_eval_count']}, of them cached {d.get('prompt_eval_cached_count', 0)}, "
              f"output {d['eval_count']}, input read in {d['prompt_eval_duration'] / 1e9:.2f} s")
