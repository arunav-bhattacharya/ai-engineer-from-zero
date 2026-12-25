#!/usr/bin/env python3
"""The concept video of w08d14, "Harness, loop and graph: build an agent in order": writes
redo/content/concept/w08d14.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a pottery workshop that fills an order of teapots for a hotel. The same floor as the lesson diagram: the
  plan on the wall, the kiln, the order form, Mia at the centre, the teapot on its table, Sam at the stamp desk and the
  hotel buyer at the front; later the gate of the owner and the book of labeled pots.
- The people: Mia, the potter (the model), and Sam, the inspector at the stamp desk (the check of the loop). A master
  potter labels pots, and the hotel buyer waits. You run the workshop.
- The stake: a cracked teapot reaches the hotel, or a good teapot goes back for nothing. Nobody wrote down what done
  means, and nobody knows how good Sam is at his job.
- The steps of the idea: three jobs around the model; the run contract and its three end states; the build order; the
  two errors of a verifier; two rates on labeled answers and the pass mark; label first, then trust the judge (the six
  parts of the lesson, in order).
- The first fix that fails: a checklist for Sam that reads only the shape and the colour. On the code side, the rules of
  the contract: they rejected 6 of 20 good answers for their format and passed 12 of 20 bad answers with a wrong summary.
- The turn: an order form before the work, one layer at a time, and a test of Sam on 40 pots that a master potter
  labeled: TPR and TNR for each gate, and a pass mark chosen from the cost of each error.
- The cost or the limit: a model judge makes its own errors (TNR 0.50 to 0.65 over 3 runs); a strict gate makes each good
  answer more expensive; big judges have position bias, labelers drift, and the workshop picture fails because a model
  writes a different answer in each run.
- The return: the next order reaches the hotel with honest stamps. In your own agent, label 10 answers and measure the two
  rates of your check before you trust it.

Real panels: each line is copied from the lesson text (content/w08d14.json: the vendor table, the blocked line, the
local-model lines) or from the lesson code (labs/w08/run_contract.py, labs/w08/verifier_grid.py), or from a run of the
labs on this Mac with the seeded simulator (no model): run_contract.py --runs 1000, --inputs PAY-0042 PAY-0099, --seed 3,
and verifier_grid.py --misses. A line can be shortened (columns or lines left out), never typed new. The flat figures
jobs, errors and sweep are those of the lesson page (redo/site/figs/w08d14.js); order, rates, label and mtbench are in
redo/videos/concept/w08d14.figs.js, with the numbers of the lesson text.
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
    "jobs": {"title": "One agent system, three jobs", "kind": "figure", "kindof": "anatomy", "fig": "jobs", "from": "lesson", "alone": True,
             "src": "the lesson figure jobs (lesson part 1); the accent is the loop, as on the page"},
    "vendors": {"title": "The same jobs in the words of the vendors", "kind": "table", "alone": True,
                "src": "lesson part 1, the table",
                "head": ["Job", "Anthropic", "OpenAI"],
                "rows": [["Harness", "agent harness, or scaffold", "instructions, tools, guardrails"],
                         ["Loop", "evaluator-optimizer, stop conditions", "the run, until an exit condition"],
                         ["Graph", "workflow: predefined code paths", "agents as nodes, handoffs as edges"]]},
    "contract": {"title": "w08/run_contract.py · CONTRACT", "kind": "code",
                 "src": "labs/w08/run_contract.py, the CONTRACT dict (the comment, the task text after its first sentence, the blocked_if list and the brace cut)",
                 "lines": ["CONTRACT = {",
                           "    \"task\": \"Say if each payment went through. ...\",",
                           "    \"inputs\": [\"PAY-0042\", \"PAY-0043\"],",
                           "    \"sources\": [\"get_payment_status\", \"get_bill\"],",
                           "    \"required\": [\"schema\", \"each_input\", \"status\", \"amount\", \"sources\", \"short\"],",
                           "    \"forbidden\": [\"schedule_payment\", \"cancel_payment\"],",
                           "    \"limits\": {\"attempts\": 3, \"tool_calls\": 6},",
                           "    \"blocked_if\": [...],"]},
    "ends": {"title": "w08/run_contract.py", "kind": "output",
             "src": "labs/w08/run_contract.py with the seeded simulator, run on this Mac (the same counts as lesson part 2; the blocked line is in the lesson text)",
             "lines": ["$ uv run python w08/run_contract.py --runs 1000",
                       "1000 runs: accepted 850, blocked 111, exhausted 39",
                       "$ uv run python w08/run_contract.py --inputs PAY-0042 PAY-0099",
                       "end: blocked after 0 attempts, 2 tool calls: get_payment_status has no record of PAY-0099"]},
    "seed3": {"title": "w08/run_contract.py --seed 3", "kind": "output",
              "src": "labs/w08/run_contract.py --seed 3, run on this Mac (the same lines as the worked example of the lesson; the printed answer left out)",
              "lines": ["$ uv run python w08/run_contract.py --seed 3",
                        "attempt 1: each_input: answered ['PAY-0043'], the inputs are ['PAY-0042', 'PAY-0043']",
                        "attempt 2: all checks pass",
                        "end: accepted after 2 attempts, 3 tool calls"]},
    "order": {"title": "Build in this order", "kind": "figure", "kindof": "flow", "fig": "order", "alone": True,
              "src": "the layers of the lesson figure order (lesson part 3), the accent on the layer that the voice names"},
    "local": {"title": "w08/run_contract.py --ollama", "kind": "output",
              "src": "lesson part 3: a run with the local model and the contract in the prompt (the printed answer left out)",
              "lines": ["$ uv run python w08/run_contract.py --ollama",
                        "attempt 1: all checks pass",
                        "end: accepted after 1 attempts, 3 tool calls"]},
    "errors": {"title": "Two answers of w08/verifier_grid.py", "kind": "figure", "kindof": "compare", "fig": "errors", "from": "lesson", "alone": True,
               "src": "the lesson figure errors (lesson part 4)"},
    "rates": {"title": "Three gates, run 1 of the local judge", "kind": "figure", "kindof": "chart", "fig": "rates", "alone": True,
              "src": "lesson part 5, the table (run 1, qwen3.5:4b as the judge)"},
    "rates2": {"title": "Three gates, run 1 of the local judge", "kind": "figure", "kindof": "chart", "fig": "rates2", "alone": True,
               "src": "lesson part 5, the table (run 1, qwen3.5:4b as the judge)"},
    "sweep": {"title": "The judge at five pass marks, run 1", "kind": "figure", "kindof": "chart", "fig": "sweep", "from": "lesson", "alone": True,
              "src": "the lesson figure sweep (lesson part 5): good answers rejected and bad answers shipped at each threshold"},
    "label": {"title": "Label first, then trust the judge", "kind": "figure", "kindof": "flow", "fig": "label", "alone": True,
              "src": "the stages of the lesson figure label (lesson part 6, Hamel Husain's method)"},
    "mtbench": {"title": "What big judges get wrong", "kind": "figure", "kindof": "chart", "fig": "mtbench", "alone": True,
                "src": "lesson part 6: MT-Bench, GPT-4 and people (not measured here)"},
    "howrun": {"title": "w08/verifier_grid.py --misses", "kind": "output",
               "src": "labs/w08/verifier_grid.py --misses with the seeded simulator judge, run on this Mac (the columns after bal, the other gate lines and the misses cut)",
               "lines": ["$ uv run python w08/verifier_grid.py --misses",
                         "40 answers: 20 good (6 in an odd format), 20 bad (12 subtle)",
                         "rules                  TP 14  FN  6  TN  8  FP 12   TPR 0.70  TNR 0.40  bal 0.55",
                         "judge >= 4             TP 18  FN  2  TN 16  FP  4   TPR 0.90  TNR 0.80  bal 0.85",
                         "...",
                         "$ uv run python w08/verifier_grid.py --ollama"]},
    "howcode": {"title": "w08/verifier_grid.py · grid()", "kind": "code",
                "src": "labs/w08/verifier_grid.py, the first lines of grid() (the docstring and the cost lines left out)",
                "lines": ["def grid(accepted, labels, judge_calls=0):",
                          "    tp = sum(a and g for a, g in zip(accepted, labels))",
                          "    fn = sum(not a and g for a, g in zip(accepted, labels))",
                          "    tn = sum(not a and not g for a, g in zip(accepted, labels))",
                          "    fp = sum(a and not g for a, g in zip(accepted, labels))",
                          "    tpr, tnr = tp / max(1, tp + fn), tn / max(1, tn + fp)"]},
    "howfix": {"title": "w08/run_contract.py · check()", "kind": "code",
               "src": "labs/w08/run_contract.py, the first lines of check() (the docstring left out): the place of the task",
               "lines": ["def check(text, c, ev):",
                         "    try:",
                         "        a = Answer.model_validate_json(text)",
                         "    except ValidationError as e:",
                         "        return [f\"schema: {e.errors()[0]['loc']} {e.errors()[0]['msg']}\"]"]},
}

STEPS = [
    # ---------------- part 1: three jobs around the model
    {"part": 0, "beat": "QUESTION", "title": "A hotel orders teapots, and each must arrive whole",
     "base": {"names": "story"},
     "beats": [
         B("You run a pottery workshop. A hotel orders a set of teapots, and each pot must arrive whole.",
           mark=["buyer"], notes=[["tl1", "The hotel wants whole teapots", "sand"]]),
         B("Mia, the potter, shapes each pot. Sam, the inspector, checks each pot at the stamp desk.",
           mark=["mia", "sam"], move=[["mp", "msg", 0], ["ps", "msg", 1300]]),
         B("Two things can go wrong. A cracked pot reaches the hotel, or a good pot goes back for nothing.",
           mark=["pot"], notes=[["tr1", "A crack reaches the hotel", "danger"], ["tr2", "A good pot goes back", "danger"]]),
         B("Who decides what done means? And how good is Sam at his job?", mark=["sam"]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The model picks; three jobs decide the rest",
     "base": {"names": "code"},
     "beats": [
         B("Mia stands for the model. It picks the next move: a tool call, or the answer.",
           mark=["mia"], notes=[["tl1", "The model picks the next move", "mint"]]),
         B("The kiln, the clay and the hours stand for the harness. The harness runs one attempt, with its tools, state and limits.",
           mark=["kiln"], move=[["km", "req", 300]], notes=[["tl2", "Harness: one attempt", "mint"]]),
         B("Sam stands for the loop. After each attempt, the loop checks the result, asks for a repair, or stops the run.",
           mark=["sam"], move=[["ps", "msg", 300]], notes=[["tl3", "Loop: check, repair or stop", "mint"]]),
         B("The plan on the wall stands for the graph. It says which step waits for the result of which step.",
           mark=["board"], notes=[["tr1", "Graph: which step waits for which", "mint"]]),
         B("The loop matters most in this story. Its check decides how a run ends.", panel="jobs"),
     ]},
    {"part": 0, "beat": "MAP", "title": "Each failure lives in one job",
     "base": {"names": "code"},
     "beats": [
         B("Why split the system? Because a failure lives in one job, and you fix it there.", mark=["kiln", "sam", "board"]),
         B("A tool that hangs is a harness problem. A repair that makes the same mistake again is a loop problem.",
           mark=["kiln", "sam"], notes=[["tl1", "Hung tool: the harness", "danger"], ["tl2", "Same mistake again: the loop", "danger"]]),
         B("A step that reads the output of the wrong step is a graph problem.",
           mark=["board"], notes=[["tr1", "Wrong input step: the graph", "danger"]]),
         B("This split is a way to look at agents, not a standard. Anthropic and OpenAI use their own words for the same jobs.",
           "This split is a way to look at agents, not a standard. Anthropic and Open A I use their own words for the same jobs.",
           panel="vendors"),
     ]},
    # ---------------- part 2: the run contract
    {"part": 1, "beat": "TURN", "title": "The order form says what done means first",
     "base": {"names": by("story", "story", "code", "code"), "form": by("blank", "ticked")},
     "beats": [
         B("Before Mia starts, you pin an order form to the wall.", mark=["form"], move=[["fm", "write", 300]]),
         B("It says what to make, and how Sam checks each pot. It also says what Mia must never do, and how many tries she gets.",
           mark=["form"], notes=[["tr1", "What to make, how to check", "mint"], ["tr2", "Forbidden moves, 3 tries", "sand"]]),
         B("In your code, the form is the run contract. You write it before the run, and the harness loads it at the start.",
           mark=["form"], notes=[["tr3", "Run contract: loaded at the start", "ink"]], move=[["fm", "write", 300]]),
         B("This is the real contract of the lab. Its required checks decide when the task is done, not the model.",
           panel="contract"),
     ]},
    {"part": 1, "beat": "MAP", "title": "Each run ends accepted, blocked or exhausted",
     "base": {"names": "code", "form": by("ticked", "blocked", "blocked", "ticked")},
     "beats": [
         B("A run ends in one of three states. Accepted means that each required check passed.",
           mark=["sam"], move=[["sb", "msg", 300]], notes=[["tl1", "Accepted: each check passes", "mint"]]),
         B("One order asks for a glaze that nobody has. That run stops at once, blocked, before the first try.",
           mark=["form"], notes=[["tl2", "Blocked: it cannot get what it needs", "danger"]]),
         B("Exhausted means that the tries ran out. The last answer is not accepted, even when it looks good.",
           mark=["kiln"], notes=[["tl3", "Exhausted: the tries ran out", "sand"]]),
         B("The lab got all three in 1,000 simulated runs. A payment that no tool knows stops the run before the first attempt.",
           "The lab got all three in a thousand simulated runs. A payment that no tool knows stops the run before the first attempt.",
           panel="ends"),
     ]},
    {"part": 1, "beat": "SHOW + LIMIT", "title": "Accepted means the checks passed, not the truth",
     "base": {"names": "code", "back": by(False, True, True, False)},
     "beats": [
         B("Follow one run. The harness reads the contract, and it calls the tools for each payment.",
           mark=["kiln"], move=[["fm", "write", 0], ["km", "req", 900]]),
         B("The first answer leaves out one payment. Sam sends it back with the reason, and the second answer passes.",
           mark=["sam"], move=[["sm", "kill", 300]]),
         B("This is seed three of the simulator, so your run gives the same lines.", panel="seed3"),
         B("But accepted means only that the answer passed your checks. The simulator can write that a payment failed because the card expired.",
           mark=["sam"], notes=[["tr1", "Accepted is not true", "danger"]]),
     ]},
    # ---------------- part 3: build in order
    {"part": 2, "beat": "OBVIOUS FIX", "title": "A new helper wants five stations at once",
     "base": {"names": "story", "board": by("five", "one")},
     "beats": [
         B("Now a new helper wants to fill the whole order at once, with a plan for five stations. You say no.",
           mark=["board"], notes=[["tl1", "Five stations at once?", "danger"]]),
         B("First comes one pot, from the order form to the stamp. In your code, that is one task end to end, with a contract.",
           panel="order"),
         B("Next come validators for the failures that you can detect reliably.", panel="order"),
         B("Then a repair loop. The problems go back to the model, with a limit and an end state.", panel="order"),
         B("Only then a graph: a new step only for a real dependency, a separate branch or a different context.", panel="order"),
     ]},
    {"part": 2, "beat": "RULE", "title": "Each layer needs the layer before it",
     "base": {"names": "code", "show": ["gate"]},
     "beats": [
         B("Last come scheduling and approval gates. The owner signs only the big orders, so the gate matches the cost of an error.",
           mark=["gate"], move=[["gb", "msg", 300]], notes=[["tl1", "Gates: matched to the error cost", "mint"]]),
         B("A validator needs real failed answers to aim at. A repair loop needs the message of the validator, or it repairs blind.",
           mark=["sam"], move=[["ps", "msg", 300]], notes=[["tr1", "Repair needs the check message", "mint"]]),
         B("A graph adds places where a run can fail. A gate costs the time of a person, so put it where the checks still miss errors.",
           mark=["board", "gate"], notes=[["tr2", "A graph adds places to fail", "sand"]]),
         B("This order is advice from practitioners, not a tested law. We found no controlled study that tested it.",
           mark=["board"], notes=[["tr3", "Advice, not a tested law", "sand"]]),
     ]},
    {"part": 2, "beat": "BREAK + TURN", "title": "The local model showed why the form comes first",
     "base": {"names": "code", "back": by(False, True, False)},
     "beats": [
         B("Our first prompt gave the local model the tool results, but not the names of the allowed sources.",
           mark=["mia"], move=[["km", "req", 300]]),
         B("So it wrote its own source names, such as Tool results, and the sources check failed. One run ended exhausted after three attempts.",
           mark=["sam"], move=[["sm", "kill", 300]], notes=[["tl1", "Its own name: \"Tool results\"", "danger"]]),
         B("Then we put the sources and the forbidden actions of the contract in the prompt. All 3 runs passed at the first attempt.",
           "Then we put the sources and the forbidden actions of the contract in the prompt. All three runs passed at the first attempt.",
           mark=["form", "mia"], move=[["fm", "write", 300]], notes=[["tr1", "Contract in the prompt: 3 of 3", "mint"]]),
         B("Each run took 12 to 13 seconds. The validator found the problem, and the fix was in the contract.",
           "Each run took twelve to thirteen seconds. The validator found the problem, and the fix was in the contract.",
           panel="local"),
     ]},
    # ---------------- part 4: a verifier makes two kinds of errors
    {"part": 3, "beat": "BREAK + PREDICT", "title": "Sam's checklist reads only the shape and colour",
     "base": {"names": by("story", "story", "code", "story", "code"), "pot": by("white", "blue", "blue", "crack", "crack"),
              "stampUp": by(False, True, True, False), "back": by(False, True, True, False)},
     "beats": [
         B("Now look at Sam. His checklist reads only the shape and the colour of each pot.",
           mark=["sam"], notes=[["tl1", "Checklist: shape and colour", "sand"]]),
         B("A good pot arrives in blue, not white. Sam throws it back, and Mia makes it again.",
           mark=["pot"], move=[["sm", "kill", 300]]),
         B("That is a false rejection. It costs another attempt, with more tokens and more time.",
           mark=["pot"], notes=[["tl2", "False rejection: one more attempt", "danger"]]),
         B("Then a white pot with a hidden crack arrives. Each box on the list has a tick, so Sam stamps it.",
           mark=["pot", "sam"], move=[["ps", "msg", 300]]),
         B("The hotel gets the cracked pot: a false acceptance. Make a guess: how many of 20 bad answers did our rules reject?",
           "The hotel gets the cracked pot: a false acceptance. Make a guess: how many of twenty bad answers did our rules reject?",
           mark=["buyer"], move=[["sb", "msg", 0]], notes=[["tr1", "False acceptance: the user gets it", "danger"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "The rules rejected good answers and passed bad ones",
     "base": {"names": "code", "show": ["book"]},
     "beats": [
         B("We wrote 40 answers to the bill-pay question, and labeled each one good or bad against the tool results.",
           "We wrote forty answers to the bill pay question, and labeled each one good or bad against the tool results.",
           mark=["book"], move=[["bs", "write", 300]], notes=[["tr1", "40 answers: 20 good, 20 bad", "violet"]]),
         B("The rules rejected only 8 of the 20 bad answers. They also rejected all 6 good answers in an odd format, such as a JSON code fence.",
           "The rules rejected only eight of the twenty bad answers. They also rejected all six good answers in an odd format, such as a JSON code fence.",
           panel="errors"),
         B("They passed all 12 bad answers with right fields and a wrong summary. One said: pay $41.75 to City Power.",
           "They passed all twelve bad answers with right fields and a wrong summary. One said: pay forty-one dollars and seventy-five cents to City Power.",
           panel="errors"),
         B("The bill is from Metro Water. The rules read the fields, and they do not read the sentence.", panel="errors"),
     ]},
    # ---------------- part 5: measure the gate on labeled answers
    {"part": 4, "beat": "NAME", "title": "Read two rates, not one agreement number",
     "base": {"names": "code", "show": ["book"]},
     "beats": [
         B("So you test Sam on pots that a master potter labeled, good or bad.",
           mark=["book"], move=[["bs", "write", 300]]),
         B("Then you count two rates. TPR is the share of good answers that the gate accepts.",
           "Then you count two rates. T P R is the share of good answers that the gate accepts.",
           mark=["sam"], notes=[["tl1", "TPR: good answers accepted", "mint"]]),
         B("TNR is the share of bad answers that it rejects. Balanced accuracy is the mean of the two rates.",
           "T N R is the share of bad answers that it rejects. Balanced accuracy is the mean of the two rates.",
           mark=["sam"], notes=[["tl2", "TNR: bad answers rejected", "mint"], ["tl3", "Balanced: the mean of the two", "ink"]]),
         B("Why two rates? If 5% of the answers fail, a judge that always passes agrees 95% of the time.",
           "Why two rates? If five percent of the answers fail, a judge that always passes agrees ninety-five percent of the time.",
           mark=["sam"], notes=[["tr1", "Always pass: 95% agreement", "danger"], ["tr2", "It catches no bad answer", "danger"]]),
     ]},
    {"part": 4, "beat": "OBVIOUS FIX + SHOW", "title": "A model judge makes errors of its own",
     "base": {"names": "story", "show": ["book"]},
     "beats": [
         B("So Sam also taps each pot, and he gives it a score from 1 to 5. A pot needs 4 or more to pass.",
           "So Sam also taps each pot, and he gives it a score from one to five. A pot needs four or more to pass.",
           mark=["sam"], notes=[["tl1", "A score from 1 to 5", "sand"], ["tl2", "A pass at 4 or more", "sand"]]),
         B("In the code, the local model is the judge. In the first run, its TPR was 0.90, and its TNR only 0.50.",
           "In the code, the local model is the judge. In the first run, its T P R was zero point nine, and its T N R only zero point five.",
           panel="rates"),
         B("The rules alone stopped only 8 of the 20 bad answers.",
           "The rules alone stopped only eight of the twenty bad answers.",
           panel="rates"),
         B("Over three runs, the TNR of the judge stayed between 0.50 and 0.65.",
           "Over three runs, the judge stopped between half and sixty-five percent of the bad answers.",
           panel="rates"),
     ]},
    {"part": 4, "beat": "LIMIT", "title": "The pass mark moves the errors",
     "base": {"names": "code", "show": ["book"]},
     "beats": [
         B("The rules, then the judge, shipped 6 bad answers in the first run, and 3 to 6 over three runs.",
           "The rules, then the judge, shipped six bad answers in the first run, and three to six over three runs.",
           panel="rates2"),
         B("The judge also passed an amount of $84.20 for a bill of $41.75.",
           "The judge also passed an amount of eighty-four dollars twenty for a bill of forty-one dollars seventy-five.",
           mark=["sam"], notes=[["tl1", "$84.20 for a $41.75 bill: passed", "danger"]]),
         B("Now move the pass mark. At 4 or more, the judge rejected 2 good answers and shipped 10 bad ones.",
           "Now move the pass mark. At four or more, the judge rejected two good answers and shipped ten bad ones.",
           panel="sweep"),
         B("At 5, it shipped only 4 bad answers, and it threw away more good ones.",
           "At five, it shipped only four bad answers, and it threw away more good ones.",
           panel="sweep"),
         B("So choose the pass mark from the cost of each error. A strict gate also makes each good answer more expensive.",
           mark=["sam"], notes=[["tr1", "Choose it from the cost of errors", "ink"]]),
     ]},
    # ---------------- part 6: label first, then trust the judge
    {"part": 5, "beat": "TURN", "title": "A judge earns trust on pots it never saw",
     "base": {"names": "story", "show": ["book"]},
     "beats": [
         B("Who checks Sam? The master potter does, on a pile of pots that Sam never saw.",
           mark=["book"], move=[["bs", "write", 300]]),
         B("First, one expert labels each answer pass or fail, with a short reason. Label about 100 examples.",
           "First, one expert labels each answer pass or fail, with a short reason. Label about one hundred examples.",
           panel="label"),
         B("Below 60, the confidence intervals are often too wide. Then split the set into three parts: prompt examples, dev and test.",
           "Below sixty, the confidence intervals are often too wide. Then split the set into three parts: prompt examples, dev and test.",
           panel="label"),
         B("Tune the judge prompt on the dev part only.", panel="label"),
         B("Run the test part one time, on the frozen prompt. Then report the two rates, each one alone.", panel="label"),
     ]},
    {"part": 5, "beat": "LIMIT", "title": "Big judges have biases, and labels drift",
     "base": {"names": "code", "show": ["book"]},
     "beats": [
         B("In one study, GPT-4 agreed with people 85% of the time. People agreed with each other 81% of the time.",
           "In one study, G P T four agreed with people eighty-five percent of the time. People agreed with each other eighty-one percent of the time.",
           panel="mtbench"),
         B("After a swap of the two answers, GPT-4 kept its verdict only 65% of the time.",
           "After a swap of the two answers, G P T four kept its verdict only sixty-five percent of the time.",
           panel="mtbench"),
         B("People change their criteria while they grade. So label in rounds, and write the reason each time.",
           mark=["book"], notes=[["tr1", "Criteria drift: label in rounds", "sand"]]),
         B("The workshop picture fails at one point. A crack stays the same, but a model writes a different answer in each run.",
           mark=["mia"], notes=[["tl1", "A new answer in each run", "danger"]]),
     ]},
    # ---------------- how to do it
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"names": "code"},
     "beats": [
         B("To try it, run the verifier grid with the misses. This run needs no model, because its judge is a seeded simulator.",
           panel="howrun"),
         B("The rules use no model, so your rules line is the same. For the local judge, add the ollama flag.", panel="howrun"),
         B("The grid counts four cases for each gate, and it divides them to get the two rates.", panel="howcode"),
         B("Then do the task. Remove a JSON code fence before this schema check, and run the grid again.", panel="howfix"),
         B("The TPR of the rules goes from 0.70 to 0.75. The TNR stays at 0.40.",
           "The T P R of the rules goes from zero point seven to zero point seven five. The T N R stays at zero point four.",
           panel="howfix"),
     ]},
    {"part": 5, "beat": "RETURN", "title": "The next order reaches the hotel with honest stamps",
     "base": {"names": "story", "show": ["book"]},
     "beats": [
         B("Back to the workshop. The order form hangs on the wall, and Sam passed his test.",
           mark=["form", "sam"]),
         B("The next order reaches the hotel. This time, each stamp tells the truth about its pot.",
           mark=["buyer"], move=[["ps", "msg", 0], ["sb", "msg", 1300]]),
         B("In your own agent, label 10 answers, pass or fail, with one reason each. Then measure the two rates of your check before you trust it.",
           "In your own agent, label ten answers, pass or fail, with one reason each. Then measure the two rates of your check before you trust it.",
           mark=["sam"], notes=[["tr1", "Label 10 answers, then measure", "ink"]]),
     ]},
]

STORY = {
    "slug": "w08d14-concept", "lesson": "w08d14", "kind": "concept",
    "title": "Harness, loop and graph: build an agent in order",
    "claim": "Write what done means before the run, add one layer at a time, and measure your verifier on labeled answers before you trust it.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w08d14.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
