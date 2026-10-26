# w08/gate_check.py: feed finish() three fake drafts and watch the gates. The checker call runs on Ollama.
from rag_agent.agent import finish

HITS = {"late-fees.md#1": {"id": "late-fees.md#1"}}   # the only chunk the agent "saw"
EVIDENCE = ['{"note": "ok", "results": [{"id": "late-fees.md#1", "text": "Late fees > Fee amount\\nThe late fee is $30."}]}']
DRAFTS = ["The late fee is $30 [late-fees.md#1].",    # cites a chunk it saw
          "The late fee is $30 [late-fees.md#9].",    # cites a chunk it never saw
          "The late fee is $30."]                     # cites nothing

for draft in DRAFTS:
    steps = []
    text, feedback = finish("How much is the late fee?", draft, HITS, EVIDENCE, False, False, steps)
    print(f"{draft:40} -> {text or 'one more round: ' + feedback[:40]}  {steps}")
