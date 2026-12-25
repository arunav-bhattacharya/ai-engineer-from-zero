#!/usr/bin/env python3
"""The concept video of w09d3, "Multi-agent setups": writes redo/content/concept/w09d3.json (plan:
redo/CONCEPT-VIDEOS.md, second group).

The plan:
- The place: the floor of the lesson stage. A lead agent with its input on the left, two workers, a code checker where
  their notes meet and a summary on the right (the fan); and a chain of three agents that pass one bill along.
- The people: you, at a planning meeting for the bill-pay agent; Nora, a teammate who wants a planner, a payer and a
  notifier; the lead agent and its workers.
- The stake: a team of agents sounds tidy, but each hand-off can drop a detail and each agent costs tokens. A wrong
  split adds cost and spreads mistakes into money.
- The steps of the idea: one context fills up, so a lead splits the work (context isolation); the real fan of the lab;
  the evidence for (parallel work) and against (step-by-step work, a mistake that grows); a checker in the middle; why
  hand-offs fail; the rule; the brief of four parts; the cost math; how to do it on your Mac.
- The first fix that fails: split the payment flow into three agents because it feels like a team. Each step needs the
  last, so a slip of one agent sits in three places.
- The turn: split only work whose parts do not depend on each other, and check every note in code before the lead
  uses it.
- The cost or the limit: nearly twice the tokens for five workers; a checker stops a wrong number but cannot share
  context; measure the gain on your eval set.
- The return: the payment flow stays one agent, the statement review fans out with a checker.

Real panels and figures: the evidence, the failure shares, the three requests, the brief and the cost come from the lesson
text (content/w09d3.json); the figures (charts and one anatomy) are in redo/videos/concept/w09d3.figs.js. The run of w09/supervisor.py, w09/checker_try.py and w09/cost_math.py is a lab run on the test Mac
with qwen3.5:4b on Ollama (output copied, the lead's summary lines left out). The seconds in the supervisor line
(5.4 s) are from that lab run on the test Mac, not from the lesson; the voice does not say them. The code lines are
copied from w09/supervisor.py and w09/cost_math.py.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def by(*xs): return {"by": list(xs)}


PANELS = {
    "run": {"title": "w09/supervisor.py", "kind": "output",
            "src": "lab run on the test Mac (qwen3.5:4b, Ollama): the two checked notes and the last line; the summary lines left out",
            "lines": ["$ uv run python w09/supervisor.py",
                      "  ok    Payee: City Power; Amount due: $84.20; Nothing unusual.",
                      "  ok    Payee: Metro Water; Amount due: $41.75; Unusual: None.",
                      "[multi] 3 model calls in 5.4 s"]},
    "checker": {"title": "w09/checker_try.py", "kind": "output",
                "src": "lab run on the test Mac: the code checker of supervisor.py on one honest note and two wrong ones",
                "lines": ["$ uv run python w09/checker_try.py",
                          "pass | City Power: $84.20 due on its due date.",
                          "STOP | City Power: $85.20 due on its due date.",
                          "STOP | City Power: about 84 dollars."]},
    "tokens": {"title": "Token use: a chat, an agent, a team", "kind": "figure", "kindof": "chart", "fig": "tokens", "alone": True,
               "src": "lesson part 2 (Anthropic): about 4x and 15x the tokens of a chat"},
    "sidesFor": {"title": "One Google study, two kinds of work", "kind": "figure", "kindof": "chart", "fig": "sidesFor", "alone": True,
                 "src": "lesson parts 2 and 3 (the chart of the lesson page, accent on the gain)"},
    "sidesAgainst": {"title": "One Google study, two kinds of work", "kind": "figure", "kindof": "chart", "fig": "sidesAgainst", "alone": True,
                     "src": "lesson parts 2 and 3 (the chart of the lesson page, accent on the loss)"},
    "ampBad": {"title": "How far one mistake grows", "kind": "figure", "kindof": "chart", "fig": "ampBad", "alone": True,
               "src": "lesson part 3: 17.2x and 4.4x"},
    "ampGood": {"title": "How far one mistake grows", "kind": "figure", "kindof": "chart", "fig": "ampGood", "alone": True,
                "src": "lesson part 3: 17.2x and 4.4x"},
    "mast": {"title": "MAST: 1,642 traces, 7 frameworks", "kind": "figure", "kindof": "chart", "fig": "mast", "alone": True,
             "src": "lesson part 3, the MAST study"},
    "brief": {"title": "A brief in four parts", "kind": "figure", "kindof": "anatomy", "fig": "brief", "alone": True,
              "src": "lesson part 4 and the worked example"},
    "cost": {"title": "Example prices: $3 in, $15 out, per million tokens", "kind": "figure", "kindof": "chart", "fig": "cost", "alone": True,
             "src": "lesson part 5"},
    "cost40": {"title": "Example prices: $3 in, $15 out, per million tokens", "kind": "figure", "kindof": "chart", "fig": "cost40", "alone": True,
               "src": "lesson worked example"},
    "rule": {"title": "Split only parts that do not depend on each other", "kind": "table", "label": "The rule", "alone": True,
             "src": "lesson worked example: three requests",
             "head": ["Request", "Do the parts depend?", "Setup"],
             "rows": [["Summarize changes in 40 vendor contracts", "No, and too big for one context", "Lead, workers, a checker on each"],
                      ["Pay my power bill, tell me the balance", "Yes: each step needs the last", "One agent, with an approval gate"],
                      ["Why did failed payments spike?", "Yes: each idea needs the last finding", "One lead agent that owns the thread"]]},
    "cmd": {"title": "Terminal, in the labs folder", "kind": "output", "label": "Run it",
            "src": "lesson try box: the commands that the learner runs",
            "lines": ["$ ollama list            # qwen3.5:4b",
                      "$ uv run python w08/billpay_db.py",
                      "$ uv run python w09/supervisor.py",
                      "$ uv run python w09/supervisor.py single"]},
    "code": {"title": "w09/supervisor.py", "kind": "code",
             "src": "copied from the lab file: the checker and the fan-out",
             "lines": ["def amounts_match(bills, note):",
                       "    real = {f\"{b['amount_due_usd']:.2f}\" for b in bills}",
                       "    said = set(re.findall(r\"\\$(\\d+\\.\\d{2})\", note.replace(\",\", \"\")))",
                       "    return bool(said) and said <= real",
                       "...",
                       "    with ThreadPoolExecutor(max_workers=4) as pool:          # fan out",
                       "        results = list(pool.map(worker, groups.items()))"]},
    "costcode": {"title": "w09/cost_math.py", "kind": "code",
                 "src": "copied from the lab file",
                 "lines": ["PRICE_IN, PRICE_OUT = 3.00, 15.00   # example prices: dollars per million tokens",
                           "def cost(tokens_in, tokens_out, calls=1):",
                           "    return calls * (tokens_in * PRICE_IN + tokens_out * PRICE_OUT) / 1_000_000",
                           "one = cost(20_000, 500)                                  # one agent reads the whole statement",
                           "team = cost(6_000, 300, calls=5) + cost(3_000, 400)      # five workers, then a lead"]},
    "costout": {"title": "w09/cost_math.py", "kind": "output",
                "src": "lab run on the test Mac (the same numbers as the lesson try box)",
                "lines": ["$ uv run python w09/cost_math.py",
                          "one agent:    $0.0675",
                          "five workers: $0.1275  (1.9x)"]},
}

TEAM = {"layout": "chain", "names": "team"}
STEPS = [
    # ---------------- part 1: one agent, or several?
    {"part": 0, "beat": "QUESTION", "title": "A teammate wants a team of agents",
     "base": TEAM,
     "beats": [
         B("You plan the next version of the bill-pay agent. Your teammate Nora wants a team of agents.",
           mark=["a1", "a2", "a3"], bubble=["nora", "Nora", "A planner, a payer and a notifier!"]),
         B("The planner finds the bill, the payer pays it, and the notifier tells the user. It sounds tidy, like a real team.",
           mark=["a1", "a2", "a3"], move=[["ba", "req", 0], ["al", "msg", 900], ["lp", "msg", 1800], ["pp", "msg", 2700]]),
         B("Demos of agent teams look impressive. But each extra agent costs tokens, and each hand-off can drop a detail.",
           mark=["a2"], notes=[["tl1", "each agent costs tokens", "sand"], ["tr1", "each hand-off can drop a detail", "danger"]]),
         B("So the question is simple. When do several agents help, and when do they only add cost?",
           mark=["a1", "a2", "a3"], notes=[["tl2", "When do several agents help?", "violet"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "One context fills up, so a lead splits",
     "base": {"layout": "fan", "input": "docs", "split": by(False, True, True, True), "full": by(True, False)},
     "beats": [
         B("Start with a job where one agent struggles. Forty contracts of 8,000 tokens each come to 320,000 tokens.",
           "Start with a job where one agent struggles. Forty contracts of eight thousand tokens each come to three hundred twenty thousand tokens.",
           mark=["src"], notes=[["tl1", "40 × 8,000 = 320,000 tokens", "danger"]], move=[["sl", "req", 0], ["sl", "poison", 1300]]),
         B("That is more than many models can read in one call. So a lead agent splits the pile, and each worker reads its part.",
           mark=["lead", "w1", "w2"], move=[["l1", "msg", 0], ["l2", "msg", 300]]),
         B("This is a multi-agent system. Each agent is a copy of the agent loop, with a list of messages of its own.",
           mark=["w1", "w2"], notes=[["tl2", "multi-agent: one context each", "violet"]], move=[["c1", "req", 0], ["c2", "req", 0]]),
         B("The lead is the orchestrator. The workers are subagents, and they can run in parallel.",
           mark=["lead"], notes=[["tr1", "lead = orchestrator", "ink"], ["tr2", "workers = subagents, in parallel", "mint"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "Each worker sees only its part",
     "base": {"layout": "fan", "input": "docs"},
     "beats": [
         B("The key idea is context isolation. Each worker sees only its part of the job.",
           mark=["w1", "w2"], notes=[["tl1", "context isolation", "violet"]], move=[["c1", "req", 0], ["c2", "req", 0]]),
         B("A clean, small context helps a worker read its part well.",
           mark=["w1"], notes=[["tl2", "a small context: a careful read", "mint"]]),
         B("But a worker also cannot see what the other workers decided.",
           mark=["w1", "w2"], notes=[["tr1", "no shared notes", "danger"]]),
         B("So the price of a split is coordination. Each hand-off can drop details, and each extra agent costs tokens.",
           mark=["lead"], notes=[["tr2", "the price: coordination", "sand"]], move=[["l1", "msg", 0], ["l2", "msg", 0]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The lab splits the bills by payee",
     "base": {"layout": "fan", "input": "bills", "check": True, "names": "code"},
     "beats": [
         B("The lab of this lesson does the same with the unpaid bills of one user.",
           mark=["src", "lead"], move=[["sl", "msg", 0]]),
         B("The lead splits the bills by payee: one worker for City Power, and one for Metro Water.",
           mark=["w1", "w2"], move=[["l1", "msg", 0], ["l2", "msg", 0]], notes=[["tl1", "one payee for each worker", "violet"]]),
         B("Plain code checks each note against the real bills before the lead combines them.",
           mark=["gate"], move=[["g1", "back", 0], ["g2", "back", 0], ["gs", "write", 1200]], notes=[["tr1", "code checks every note", "mint"]]),
         B("This is a real run on the test Mac. Both notes pass the check, and the run makes three model calls.",
           mark=["gate"], panel="run"),
     ]},
    # ---------------- part 2: the evidence for
    {"part": 1, "beat": "SHOW", "title": "The evidence for: parallel work gains",
     "base": {"layout": "fan", "input": "docs", "names": "story"},
     "beats": [
         B("Now the evidence. The research system of Anthropic used a lead and parallel subagents, and it beat one agent by 90.2%.",
           "Now the evidence. The research system of Anthropic used a lead and parallel subagents, and it beat one agent by ninety point two percent.",
           mark=["lead", "w1", "w2"], move=[["l1", "msg", 0], ["l2", "msg", 0]], notes=[["tl1", "+90.2% over one agent", "mint"]]),
         B("On a public benchmark of hard web questions, token use alone explained 80% of the difference in scores.",
           "On a public benchmark of hard web questions, token use alone explained eighty percent of the difference in scores.",
           mark=["lead"], notes=[["tr1", "tokens explain 80% of scores", "sand"]]),
         B("Agents used about 4 times the tokens of a chat. The multi-agent setup used about 15 times.",
           "Agents used about four times the tokens of a chat. The multi-agent setup used about fifteen times.",
           panel="tokens"),
         B("A Google study tested 180 setups. On financial tasks with parallel parts, a central orchestrator improved results by 81%.",
           "A Google study tested one hundred eighty setups. On financial tasks with parallel parts, a central orchestrator improved results by eighty-one percent.",
           panel="sidesFor"),
         B("So much of the gain comes from more tokens, spent in parallel.", panel="tokens"),
     ]},
    # ---------------- part 3: the evidence against
    {"part": 2, "beat": "PREDICT", "title": "What about work done step by step?",
     "base": {"layout": "chain"},
     "beats": [
         B("The same Google study also tested a planning task. There, each step needs the result of the step before.",
           mark=["a1", "a2", "a3"], move=[["ba", "req", 0], ["al", "msg", 800], ["lp", "msg", 1700], ["pp", "msg", 2600]],
           notes=[["tl1", "each step needs the last", "sand"]]),
         B("Make a guess. How did the agent teams do on that kind of task?", mark=["a1", "a2", "a3"]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "One mistake grows down the chain",
     "base": {"layout": "chain", "bad": by(False, True, True, True), "spread": by(False, False, True, True)},
     "beats": [
         B("Every multi-agent variant did worse than one agent. The loss was 39% to 70%.",
           "Every multi-agent variant did worse than one agent. The loss was thirty-nine to seventy percent.",
           panel="sidesAgainst"),
         B("Now watch one mistake. A worker misreads a bill of $48.20 as $482.00.",
           "Now watch one mistake. A worker misreads a bill of forty-eight dollars twenty as four hundred eighty-two dollars.",
           mark=["a1"], move=[["ba", "req", 0], ["al", "poison", 800]], notes=[["tl2", "$48.20 read as $482.00", "danger"]]),
         B("The lead adds it into a total, and the planner builds a budget from that total. Now one slip sits in three places.",
           mark=["a2", "a3", "plan"], move=[["lp", "poison", 0], ["pp", "poison", 1000]], notes=[["tr1", "one slip, three places", "danger"]]),
         B("Independent agents with no checker amplified errors up to 17.2 times.",
           "Independent agents with no checker amplified errors up to seventeen point two times.",
           panel="ampBad"),
     ]},
    {"part": 2, "beat": "TURN", "title": "A checker in the middle stops the slip",
     "base": {"layout": "chain", "check": True, "stop": by(False, True, True, True)},
     "beats": [
         B("So put a checker in the middle, right after the worker.",
           mark=["gate"], move=[["ba", "req", 0], ["ag", "msg", 800]], notes=[["tl1", "check each note against the bills", "mint"]]),
         B("The wrong amount matches no real bill, so the checker stops it at the first step.",
           mark=["gate", "a1"], move=[["ag", "poison", 0]], notes=[["tl2", "$482.00 is no real amount due", "danger"]]),
         B("With a central checker, error amplification fell to 4.4 times.",
           "With a central checker, error amplification fell to four point four times.",
           panel="ampGood"),
         B("In the lab, the checker is plain code. The honest note passes, and the two wrong notes stop.",
           mark=["gate"], panel="checker"),
     ]},
    {"part": 2, "beat": "BREAK", "title": "Workers make choices that nobody writes down",
     "base": {"layout": "fan", "input": "bills", "names": "code"},
     "beats": [
         B("Walden Yan of Cognition argues against agent teams. Actions carry implicit decisions, and nobody writes them down.",
           mark=["w1", "w2"], notes=[["tl1", "actions carry implicit decisions", "violet"]]),
         B("Picture two workers on one statement. One writes the amounts in cents, and the other writes them in dollars.",
           mark=["w1", "w2"], move=[["l1", "msg", 0], ["l2", "msg", 0]],
           notes=[["tr1", "worker 1: amounts in cents", "danger"], ["tr2", "worker 2: amounts in dollars", "sand"]]),
         B("Each note is correct on its own. Together, the numbers do not add up.",
           mark=["lead"], notes=[["tl2", "together: they do not add up", "danger"]]),
         B("Cognition recommends one agent that works step by step, and that replaces old turns with a short summary.",
           mark=["lead"], notes=[["tr3", "one agent, a short summary of old turns", "mint"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "Why agent teams fail",
     "base": {"layout": "fan", "input": "bills"},
     "beats": [
         B("A study read 1,642 traces from seven multi-agent frameworks. Failure rates ran from 41% to 86.7%.",
           "A study read one thousand six hundred forty-two traces from seven multi-agent frameworks. Failure rates ran from forty-one to eighty-six point seven percent.",
           panel="mast"),
         B("Steps that repeat came up most. Next came reasoning that does not match the action.",
           panel="mast"),
         B("Then no sense of when to stop, and a task spec that the agents ignore.",
           panel="mast"),
     ]},
    # ---------------- part 4: a rule you can use
    {"part": 3, "beat": "MORAL", "title": "The rule: split only independent parts",
     "base": {"layout": "fan", "input": "docs"},
     "beats": [
         B("Three sources, one rule. Split only work whose parts do not depend on each other.", panel="rule"),
         B("Forty vendor contracts split well. Each worker reads one contract, and a checker reads each summary.",
           panel="rule", row=0),
         B("A bill payment does not split. Each step needs the result of the step before, and a mistake moves money.",
           panel="rule", row=1),
         B("A search for the cause of failed payments looks parallel. But each new idea depends on the last finding, so one lead owns it.",
           panel="rule", row=2),
     ]},
    {"part": 3, "beat": "MAP", "title": "Brief each worker like a new teammate",
     "base": {"layout": "fan", "input": "brief"},
     "beats": [
         B("When you do split, write each hand-off like a ticket for a new teammate.",
           mark=["src", "lead"], move=[["sl", "msg", 0], ["l1", "msg", 1100], ["l2", "msg", 1100]],
           notes=[["tl1", "a hand-off = a ticket", "violet"]]),
         B("Early versions of the Anthropic system started 50 subagents for simple queries. Their vague tasks made workers do the same work twice.",
           "Early versions of the Anthropic system started fifty subagents for simple queries. Their vague tasks made workers do the same work twice.",
           mark=["w1", "w2"], notes=[["tr1", "50 subagents for a simple query", "danger"]]),
         B("The fix is a brief with four parts. First, an objective and an output format.", panel="brief"),
         B("Then guidance on tools and sources, and clear task boundaries.", panel="brief"),
         B("The output format matters most. When every note has a fixed format, code can check it.", panel="brief"),
     ]},
    # ---------------- part 5: checkers and cost
    {"part": 4, "beat": "PAIN", "title": "Do the cost math before you build",
     "base": {"layout": "fan", "input": "docs"},
     "beats": [
         B("Now the cost. The example prices are $3 per million input tokens and $15 per million output tokens.",
           "Now the cost. The example prices are three dollars per million input tokens and fifteen dollars per million output tokens.",
           panel="cost"),
         B("One agent reads a statement of 20,000 tokens and writes 500. That costs about seven cents.",
           "One agent reads a statement of twenty thousand tokens and writes five hundred. That costs about seven cents.",
           panel="cost"),
         B("Five workers and a lead cost about thirteen cents. That is nearly twice the cost.", panel="cost"),
         B("The worked example with 40 contracts comes to about $1.28 for each run.",
           "The worked example with forty contracts comes to about one dollar twenty-eight for each run.",
           panel="cost40"),
         B("So the split must buy speed or quality that you can measure. Run both setups on your eval set first.",
           panel="cost"),
     ]},
    # ---------------- how to do it
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac: fan out",
     "base": {"layout": "fan", "input": "bills", "check": True, "names": "code"},
     "beats": [
         B("On your Mac, start Ollama with the small Qwen model. Reset the fake bill data, and run the supervisor lab.",
           panel="cmd"),
         B("The checker is four lines of plain code. Every dollar amount in a note must be a real amount due.",
           panel="code"),
         B("A thread pool sends each payee to its own worker, so the workers run side by side.", panel="code"),
         B("The output has one line for each payee. A line that starts with ok passed the check.", panel="run"),
         B("Then run the single mode, and compare the calls, the time and the answers.", panel="cmd"),
     ]},
    {"part": 4, "beat": "HOW", "title": "How to do it: the cost in code",
     "base": {"layout": "fan", "input": "docs"},
     "beats": [
         B("Before you build, put the token counts of both designs in a small script.", panel="costcode"),
         B("One agent costs $0.0675, and five workers cost $0.1275, almost twice as much.",
           "One agent costs about seven cents, and five workers cost about thirteen cents, almost twice as much.",
           panel="costout"),
         B("Change the numbers to your own design. Then run your eval set on both designs before you choose.", panel="costout"),
     ]},
    {"part": 4, "beat": "RETURN", "title": "The payment stays one agent",
     "base": TEAM,
     "beats": [
         B("Back to the meeting with Nora. The planner, the payer and the notifier make one payment flow.",
           mark=["a1", "a2", "a3"], move=[["ba", "req", 0], ["al", "msg", 800], ["lp", "msg", 1700], ["pp", "msg", 2600]]),
         B("Each step needs the step before, so the payment flow stays one agent.",
           mark=["a2"], bubble=["nora", "Nora", "One agent for the payment. A team for the review.", "good"]),
         B("The statement review can fan out, with a checker on every note.",
           mark=["a2"], notes=[["tl1", "review: fan out, check each note", "mint"]]),
         B("In your own code, find two steps that share a result. Ask if a split helps, and measure it.",
           mark=["a1", "a3"], notes=[["tr1", "split only independent parts", "ink"]]),
     ]},
]

STORY = {
    "slug": "w09d3-concept", "lesson": "w09d3", "kind": "concept",
    "title": "Multi-agent setups",
    "claim": "Split only work whose parts do not depend on each other, check every worker note in code, and do the cost math first.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w09d3.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
