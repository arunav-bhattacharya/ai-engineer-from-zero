# w14/interviewer.py: a practice interviewer for one mock round. For prep only, never in a live round.
# Type your answer, then an empty line. Type "done" on its own to end the round and get scored.
#   uv run python w14/interviewer.py design      (or agent, story); free on your local model
#   LLM_PROVIDER=claude uv run python w14/interviewer.py design      a sharper interviewer (paid, cents)
#   uv run python w14/interviewer.py design --prompt "Design ..."    practise on a new question
import json
import sys
from datetime import date
from pathlib import Path

from llm import chat

args = sys.argv[1:]
NEW = args[args.index("--prompt") + 1] if "--prompt" in args[:-1] else None
ROUND = args[0] if args and not args[0].startswith("--") else "design"
PROMPTS = {
    "design": "Design a support assistant for a card bill-pay product with 1M conversations a day.",
    "agent": "Design an agent platform that lets many teams run agents that can schedule payments.",
    "story": "Walk me through a project you built, and tell me what broke.",
}
if NEW:
    PROMPTS[ROUND] = NEW
AXES = ["problem solving", "trade-offs", "reliability", "evals", "security", "communication"]
MAX_PROBES = 6
MAX_TOKENS = 4096   # Claude Haiku 5.5 thinks by default, and thinking counts toward max_tokens
LOG = Path(__file__).parent / "mock_log.jsonl"   # shared with mock.py; these rows say "by": "model"
ASK = (f"You are a senior interviewer running a {ROUND} round for an AI engineer. The question was: "
       f"{PROMPTS[ROUND]} Ask ONE short follow-up question at a time. Probe what is missing: numbers, "
       "failure handling, evals, permissions, cost. Never give the answer and never praise.")
GRADE = ("You grade mock interviews strictly, using only what the candidate said. Reply with JSON only: "
         '{"scores": {"<axis>": 1 to 4}, "evidence": {"<axis>": "a short quote or the gap"}, '
         '"next": ["three things to practice"]}. Axes: ' + ", ".join(AXES) + ".")


def read_answer():
    lines = []
    try:
        while (line := input()) != "":
            if line.strip().lower() == "done":
                return "done"
            lines.append(line)
    except EOFError:
        return "done"
    return "\n".join(lines).strip()


print(f"Round: {ROUND}\nInterviewer: {PROMPTS[ROUND]}\n")
messages = []
for _ in range(MAX_PROBES):
    answer = read_answer()
    if answer.lower() == "done":
        break
    messages.append({"role": "user", "content": answer})
    probe = chat(messages, system=ASK, max_tokens=MAX_TOKENS)
    messages.append({"role": "assistant", "content": probe})
    print(f"\nInterviewer: {probe}\n")
if not messages:
    sys.exit("No answers, so nothing to score.")

transcript = "\n".join(f"{m['role']}: {m['content']}" for m in messages)
raw = chat([{"role": "user", "content": f"Question: {PROMPTS[ROUND]}\n\n{transcript}"}], system=GRADE, max_tokens=MAX_TOKENS)
raw = raw.strip().removeprefix("```json").removesuffix("```").strip()
try:
    result = json.loads(raw)
    scores = {a: int(result["scores"][a]) for a in AXES}
except (ValueError, KeyError, TypeError):
    sys.exit("The grader did not return clean JSON. Score yourself with the rubric instead.")

with LOG.open("a", encoding="utf-8") as f:
    f.write(json.dumps({"date": date.today().isoformat(), "kind": "mock", "by": "model", "round": ROUND,
                        "prompt": PROMPTS[ROUND], "scores": scores}) + "\n")
for a in AXES:
    print(f"{a:<16} {scores[a]}/4  {result.get('evidence', {}).get(a, '')}")
print("Practice next:", "; ".join(result.get("next", [])))

history = [h for h in map(json.loads, LOG.read_text(encoding="utf-8").splitlines()) if h.get("by") == "model"]
avg = {a: sum(h["scores"][a] for h in history) / len(history) for a in AXES}
weakest = min(avg, key=avg.get)
print(f"\nOver {len(history)} mock(s), your weakest axis is {weakest} ({avg[weakest]:.1f}/4).")
print("A model grader is a rough signal. Check each score against its evidence.")
