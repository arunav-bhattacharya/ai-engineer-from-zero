# w14/mock.py: run a full mock loop on yourself: the clock and the prompts, then scores with evidence.
#   uv run python w14/mock.py                    all four rounds, about 90 minutes
#   uv run python w14/mock.py --rounds design    one round only (45 minutes)
#   uv run python w14/mock.py --block 1          the first 45-minute block: system design
#   uv run python w14/mock.py --block 2          the second 45-minute block: screen, coding and project story
#   uv run python w14/mock.py --plan             the plan, with no prompts, so nothing is spoiled
#   uv run python w14/mock.py --score design     score one piece of work (say, a sketch) without the clock
#   uv run python w14/mock.py --report           your scores across mocks, and your weakest axis
#   uv run python w14/mock.py --book             a calendar file for the next mock, one week from now
import argparse
import json
import random
from datetime import UTC, date, datetime, timedelta
from pathlib import Path

from w14.timebox import run_plan, say

HERE = Path(__file__).parent
LOG = HERE / "mock_log.jsonl"
DESIGN_PROMPTS = [
    "Design a support chatbot for a card bill-pay product, at 1M conversations a day.",
    "Design an internal search assistant for a made-up bank's operations staff: 2M documents, per-department access.",
    "Design an agent platform that lets many teams run agents that can schedule payments.",
    "Design a platform where 200 internal teams run agents that read and file IT tickets; some run code on logs.",
    "Design a chat assistant that handles several questions in one thread, with citations.",
    "Design tool execution infrastructure that lets agents safely run arbitrary code.",
    "Design an LLM-powered enterprise search system.",
]
BLOCKS = {1: ["design"], 2: ["screen", "coding", "story"]}   # two blocks of 45 minutes each
ROUNDS = {  # round -> (phases as (minutes, label, task), axes you score 1 to 4)
    "screen": ([(2, "Why AI", "Why AI engineering, and why now?"), (1.5, "Why us", "Why this company?"),
                (1.5, "Next", "What do you want to learn in your next role?")],
               ["clarity", "motivation", "evidence"]),
    "design": ([(6, "Clarify", "requirements and numbers"), (4, "Frame", "the AI task; what stays plain code"),
                (9, "Path", "request path, ingestion and evals"), (14, "Deep dive", "the part that decides success"),
                (7, "Stress test", "an outage and a spike"), (5, "Close", "target, main risk, main trade-off")],
               ["breakdown", "plain code", "reliability", "evals", "security", "cost and latency", "trade-offs"]),
    "coding": ([(3, "Read", "the task and the tests"), (5, "Test first", "one test or example"),
                (15, "Build", "the smallest version that passes"), (5, "Verify", "run the tests, read the output"),
                (2, "Explain", "your choices, out loud")],
               ["problem solving", "code quality", "verification", "communication"]),
    "story": ([(2, "Story", "your two-minute story, problem first"), (2, "Probe", "How did you evaluate it?"),
               (2, "Probe", "What was the hardest decision, and who made the call?"),
               (2, "Probe", "What happens when it is wrong?"), (2, "Probe", "What did you choose not to build?")],
              ["problem first", "numbers", "ownership", "honest limits"]),
}


def history():
    return [json.loads(x) for x in LOG.read_text(encoding="utf-8").splitlines()] if LOG.exists() else []


def score(round_name, kind, prompt):
    """Ask for a 1 to 4 score and one line of evidence per axis, then log them."""
    print(f"\nScore the {round_name} round BEFORE you read any model answer. Type a score, a space, the evidence.")
    scores, evidence = {}, {}
    for axis in ROUNDS[round_name][1]:
        raw = input(f"  {axis:<16} ").strip() or "1 (no evidence)"
        scores[axis], evidence[axis] = max(1, min(4, int(raw[0]) if raw[0].isdigit() else 1)), raw[1:].strip()
    with LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"date": str(date.today()), "kind": kind, "by": "self", "round": round_name,
                            "prompt": prompt, "scores": scores, "evidence": evidence}) + "\n")


def report():
    rows = [r for r in history() if r["by"] == "self" and r["kind"] == "mock"]
    if not rows:
        raise SystemExit("No mocks logged yet.")
    avg = {}
    for r in rows:
        for axis, s in r["scores"].items():
            avg.setdefault(f"{r['round']}: {axis}", []).append(s)
    for key, values in sorted(avg.items(), key=lambda kv: sum(kv[1]) / len(kv[1])):
        print(f"  {sum(values) / len(values):.1f}  {key}  ({len(values)} mock(s))")
    print(f"\nWeakest: {min(avg, key=lambda k: sum(avg[k]) / len(avg[k]))}. Practice that this week.")


def book():
    start = (datetime.now() + timedelta(days=7)).strftime("%Y%m%dT%H%M00")
    event = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ai-from-zero//mock//EN", "BEGIN:VEVENT",
             f"UID:mock-{start}@ai-from-zero", f"DTSTAMP:{datetime.now(UTC):%Y%m%dT%H%M%SZ}", f"DTSTART:{start}",
             "DURATION:PT1H40M", "SUMMARY:Mock interview loop (uv run python w14/mock.py)", "END:VEVENT", "END:VCALENDAR"]
    (HERE / "next_mock.ics").write_text("\r\n".join(event) + "\r\n")
    print("Wrote w14/next_mock.ics. Add it to Calendar with: open w14/next_mock.ics")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--rounds", nargs="+", choices=ROUNDS, default=list(ROUNDS))
    ap.add_argument("--block", type=int, choices=BLOCKS, help="run one 45-minute block (1 or 2)")
    ap.add_argument("--speed", type=float, default=1.0, help="60 makes one minute pass in one second")
    ap.add_argument("--quiet", action="store_true")
    ap.add_argument("--plan", action="store_true")
    ap.add_argument("--score", choices=ROUNDS)
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--book", action="store_true")
    a = ap.parse_args()
    if a.block:
        a.rounds = BLOCKS[a.block]
    if a.report or a.book:
        report() if a.report else book()
        raise SystemExit
    if a.score:
        score(a.score, "practice", input("What are you scoring? "))
        raise SystemExit("Logged as practice. --report counts full mocks only.")
    for name in a.rounds:
        phases = ROUNDS[name][0]
        print(f"{name}: {sum(p[0] for p in phases):g} min, " + ", ".join(f"{p[1]} {p[0]:g}" for p in phases))
    if a.plan:
        raise SystemExit
    used_prompts = {r.get("prompt") for r in history()}
    for name in a.rounds:
        if name == "design":
            prompt = random.choice([p for p in DESIGN_PROMPTS if p not in used_prompts] or DESIGN_PROMPTS)
        elif name == "coding":
            drill = random.choice(["retry", "rag", "loop", "eval"])
            prompt = f"Coding drill '{drill}'. In a second Terminal tab: uv run python w14/coding_drill.py {drill} --minutes 25"
        else:
            prompt = ROUNDS[name][0][0][2]
        say(f"\n=== {name.upper()} === {prompt}", a.quiet)
        run_plan(ROUNDS[name][0], a.speed, a.quiet)
        score(name, "mock" if a.speed == 1 else "practice", prompt)     # a sped-up preview is not a mock
    report()
    print("Book the next one: uv run python w14/mock.py --book")
