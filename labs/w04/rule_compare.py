# w04/rule_compare.py
# Change one instruction, keep everything else the same, and measure the output in code.
from llm import chat
from w04.prompt_anatomy import TICKET

RUNS = 3
RULES = {
    "vague": "Summarize this ticket. Keep it short.",
    "exact": "Summarize this ticket in exactly 3 bullets, each at most 12 words. Start each bullet with '- '.",
}

for name, rule in RULES.items():
    for run in range(1, RUNS + 1):
        reply = chat([{"role": "user", "content": f"{rule}\n\n<ticket>\n{TICKET}\n</ticket>"}])
        lines = [x for x in reply.splitlines() if x.strip()]
        bullets = [x for x in lines if x.lstrip().startswith("- ")]
        longest = max((len(x.split()) for x in lines), default=0)
        print(f"{name:5} run {run}: {len(reply.split()):3} words, {len(bullets)} bullets, "
              f"longest line {longest} words")
