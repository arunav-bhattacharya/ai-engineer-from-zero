# w14/timebox.py: a talking timer for design sketches and mock rounds. Ctrl+C ends a phase early.
#   uv run python w14/timebox.py sketch-rag       10 minutes on the chatbot prompt of w14d2
#   uv run python w14/timebox.py sketch-agent     10 minutes on the agent platform prompt of w14d3
#   uv run python w14/timebox.py design --prompt "Design an internal search assistant ..."   45 minutes
#   Add --name agent-design to write w14/designs/agent-design.md instead of design.md.
# Add --speed 60 to preview a plan (one minute passes in one second) and --quiet to mute the voice.
import argparse
import shutil
import subprocess
import sys
import time
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
PLANS = {  # name -> (prompt, [(minutes, label, what to do)]). The sketches squeeze the 50-minute plan of w14d2.
    "sketch-rag": ("Design a support chatbot for a card bill-pay product, at 1M conversations a day.", [
        (1.5, "Clarify", "three questions, and the answers you will assume"),
        (1.5, "Numbers", "calls per second, tokens per call, dollars per day"),
        (3, "Path", "the request path and the offline paths; mark where permissions are checked"),
        (2, "Failures and evals", "three fallbacks; two offline and two online metrics"),
        (2, "Close", "one deep-dive pick, then: target with a number, main risk, main trade-off")]),
    "sketch-agent": ("Design a platform where many teams run agents that can schedule payments.", [
        (1.5, "Clarify", "who brings the agents, which tools, which actions move money"),
        (1.5, "Numbers", "runs per second, steps per run, dollars per run"),
        (3, "One run", "where state lives, the tool gateway, the approval step"),
        (2, "Safety", "credentials, the Rule of Two, sandboxing, budgets in code"),
        (2, "Close", "traces and evals, then: target, main risk, main trade-off")]),
    "design": ("Your prompt (pass it with --prompt).", [
        (6, "Clarify", "requirements, and the numbers you will assume"),
        (4, "Frame", "the AI task, and what stays plain code"),
        (9, "Path", "the request path, plus the ingestion and eval paths"),
        (14, "Deep dive", "the one part that decides success"),
        (7, "Stress test", "a provider outage and a traffic spike"),
        (5, "Close", "target with a number, main risk, main trade-off")]),
}


def say(text, quiet=False):
    """Print a line, and speak it with macOS's built-in `say` when it exists."""
    print(text, flush=True)
    if not quiet and shutil.which("say") and sys.stdout.isatty():
        subprocess.Popen(["say", text])


def run_plan(phases, speed=1.0, quiet=False):
    """Run each (minutes, label, task) phase on the clock. Returns the minutes used per phase."""
    used = []
    for n, (minutes, label, task) in enumerate(phases, 1):
        say(f"\n[{n}/{len(phases)}] {label}, {minutes:g} min: {task}", quiet)
        start, end = time.monotonic(), time.monotonic() + minutes * 60 / speed
        try:
            while (left := end - time.monotonic()) > 0:
                if sys.stdout.isatty():
                    print(f"\r  {int(left * speed) // 60:02d}:{int(left * speed) % 60:02d} left ", end="", flush=True)
                time.sleep(min(1 / speed, left))
        except KeyboardInterrupt:
            print("\n  (phase ended early)")
        used.append(round((time.monotonic() - start) * speed / 60, 1))
    say("\nTime. Pens down.", quiet)
    return used


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("plan", choices=PLANS)
    ap.add_argument("--prompt", help="your own design prompt")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--quiet", action="store_true")
    ap.add_argument("--name", help="notes file name in w14/designs/ (default: the plan name)")
    args = ap.parse_args()
    prompt, phases = PLANS[args.plan]
    prompt = args.prompt or prompt
    notes = HERE / "designs" / f"{args.name or args.plan}.md"
    if not notes.exists():                       # one heading per phase; write under them as you go
        notes.parent.mkdir(exist_ok=True)
        notes.write_text(f"# {prompt}\n\n{date.today()}\n\n" + "".join(f"## {p[1]}\n\n" for p in phases))
    print(f"Prompt: {prompt}\nWrite in {notes.relative_to(HERE.parent)} (open it with: code {notes.relative_to(HERE.parent)})")
    used = run_plan(phases, args.speed, args.quiet)
    for (minutes, label, _), u in zip(phases, used):
        print(f"  {label:<20} planned {minutes:>4g} min, used {u:>4g}")
    print(f"Next: uv run python w14/case_compare.py {notes.relative_to(HERE.parent)}")
