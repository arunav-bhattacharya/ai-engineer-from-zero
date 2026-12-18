#!/usr/bin/env python3
"""The concept video of w01d6, "Evals in one picture": writes redo/content/concept/w01d6.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: PayRiver, a made-up bill-payment company, on a Monday. You change one line in the prompt of the FAQ bot.
  The same floor as the lesson diagram: the customer, the test set, the FAQ bot, the grader gate, and later the
  payments database, the LLM judge and a human reviewer.
- The people: Grace, a teacher who grades essays (the story picture), and a customer who asks about the late fee. You
  build the bot.
- The stake: two answers look fine, so you ship. On Wednesday, support finds three questions that the bot now gets
  wrong.
- The steps of the idea: a test for output that varies; the five parts of an eval; grade the outcome; three graders and
  the rules for a judge; count the trials with pass@k and pass^k; read the outputs before you measure (the four parts of
  the lesson, in order).
- The first fix that fails: an assertEquals on the full reply. Both replies are right, and the assert fails on one.
- The turn: a rubric applied to many cases, several trials each, graded by the cheapest grader that works, with the
  failures read first.
- The return: Monday again, and the change gets a score before it ships. In your work, find one AI feature that you test
  by hand, and write down five real inputs for it. How to do it: run w01/eval_toy.py on the local model, and build the
  task set in four steps.

Real panels: each line is copied from the lesson text (content/w01d6.json: the code of w01/eval_toy.py, w01/cases.jsonl,
the worked example) or from a lab run on the 32 GB test Mac with qwen3.5:4b (w01/pass_math.py, w01/eval_toy.py). A
line can be shortened (columns or lines left out), never typed new. Lab run on the test Mac, not in the lesson text:
the eval_toy.py output lines (3/3 for each case, 100%, 6/6) and the pass_math.py rows 0.75 5 (99.9%, 23.7%) and
0.75 10 (100.0%, 5.6%). The voice does not say them.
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
    "cases": {"title": "w01/cases.jsonl", "kind": "code",
              "src": "lesson code section, w01/cases.jsonl (four of the six lines)",
              "lines": ['{"ticket": "I paid twice by mistake, please send one back.", "label": "refund"}',
                        '{"ticket": "How do I stop automatic payments next month?", "label": "autopay"}',
                        '{"ticket": "Can I change the email on my account?", "label": "other"}',
                        '{"ticket": "my payment went thru 2x!!! need money back", "label": "refund"}']},
    "check": {"title": "w01/eval_toy.py", "kind": "code",
              "src": "lesson code section, w01/eval_toy.py (lines left out where the ... lines are)",
              "lines": ["TRIALS = 3  # outputs vary, so each case runs more than once",
                        "...",
                        "for case in CASES:",
                        "    ticket, expected = case[\"ticket\"], case[\"label\"]",
                        "    outputs = [classify(ticket) for _ in range(TRIALS)]",
                        "    results = [out == expected for out in outputs]  # code check: exact label",
                        "    any_pass += any(results)",
                        "    all_pass += all(results)"]},
    "run": {"title": "w01/eval_toy.py", "kind": "output",
            "src": "lab run on the test Mac with qwen3.5:4b (four of the six case lines left out)",
            "lines": ["$ uv run python w01/eval_toy.py",
                      "3/3  expected=refund    ticket='I paid twice by mistake, please send one'",
                      "3/3  expected=refund    ticket='my payment went thru 2x!!! need money ba'",
                      "",
                      "per-trial pass rate: 100%",
                      "pass@3 (at least one trial passed): 6/6",
                      "pass^3 (every trial passed):       6/6"]},
    "math": {"title": "w01/pass_math.py", "kind": "output",
             "src": "lab run on the test Mac (the rows for 0.90 and some rows for 0.99 left out); lesson part 3 try box",
             "lines": ["$ uv run python w01/pass_math.py",
                       "rate   k   pass@k   pass^k",
                       "0.75   1    75.0%    75.0%",
                       "0.75   3    98.4%    42.2%",
                       "0.75   5    99.9%    23.7%",
                       "0.75  10   100.0%     5.6%",
                       "0.99  10   100.0%    90.4%"]},
    "testcase": {"title": "One failure type, one test case", "kind": "code",
                 "src": "lesson worked example, the five notes (shortened) and the test case line",
                 "lines": ["1. Said the late fee is 35 dollars (docs say 25)",
                           "4. Answered a refund question with the autopay doc",
                           "5. Said the late fee is 35 dollars again",
                           "",
                           '{"question": "How much is the late fee?", "must_contain": "25", "doc": "late_fee.md"}']},
    "loop": {"title": "An eval", "kind": "figure", "kindof": "flow", "fig": "loop", "label": "Flow", "alone": True,
             "src": "the lesson diagram (test set, your app, outputs, checks, score; change one thing, run again) and part 1 (18 of 20, up from 15)"},
    "trials": {"title": "pass@k and pass^k, 1 to 10 trials", "kind": "figure", "kindof": "chart", "fig": "trials", "from": "lesson", "label": "Chart", "alone": True,
               "src": "the lesson figure trials (redo/site/figs/w01d6.js), part 3"},
    "parts": {"title": "The five parts of an eval", "kind": "table", "label": "The words", "alone": True,
              "src": "lesson part 2, the list of the five words",
              "head": ["Part", "What it is", "In the late-fee eval"],
              "rows": [["Task", "One input with a clear idea of success", "What is the late fee?"],
                       ["Trial", "One attempt at a task", "One of the three runs"],
                       ["Grader", "The logic that scores an output", "The check for \"25\""],
                       ["Transcript", "The full record of one trial", "Every tool call of one run"],
                       ["Outcome", "The real end state", "Is the payment really scheduled?"]]},
    "graders": {"title": "Three graders", "kind": "table", "label": "Side by side", "alone": True,
                "src": "lesson part 3, the three kinds of grader, and the diagram (cheapest, slowest)",
                "head": ["Grader", "Good for", "Cost"],
                "rows": [["Code check", "Valid JSON? Mentions 25 dollars?", "The cheapest"],
                         ["LLM judge", "Tone and completeness, with a rubric", "A second model"],
                         ["Human review", "New kinds of failure", "The slowest"]]},
    "judge": {"title": "Three rules for a judge", "kind": "table", "label": "Checklist", "alone": True,
              "src": "lesson part 3, the three rules of Husain and Shankar",
              "head": ["Rule", "Why"],
              "rows": [["A plain pass or fail", "A 3 means different things to graders"],
                       ["One judge per failure type", "A narrow question is easier to get right"],
                       ["Check it on 100 to 200 labels", "A judge is a model too"]]},
    "report": {"title": "Which number to report", "kind": "table", "label": "A choice", "alone": True,
               "src": "lesson part 3 and the deeper part (best of three drafts, payment assistant)",
               "head": ["Product", "Report", "Why"],
               "rows": [["A person picks the best of three drafts", "pass@k", "One good draft is enough"],
                        ["A payment assistant", "pass^k", "It must work every time"]]},
    "taskset": {"title": "Build the task set", "kind": "table", "label": "How to do it", "alone": True,
                "src": "lesson part 2, the four steps of the task set",
                "head": ["Step", "What to do"],
                "rows": [["1", "Start with 20 to 50 tasks from real failures"],
                         ["2", "Add odd ones, such as typos"],
                         ["3", "Keep the tasks in a file in git"],
                         ["4", "Use the same set on every run"]]},
}

CODE = {"show": ["cases", "app", "gate"]}

STEPS = [
    # ---------------- part 1: one passing run proves little
    {"part": 0, "beat": "QUESTION", "title": "Two answers look fine, so you ship",
     "base": {"show": ["cust", "app"]},
     "beats": [
         B("Picture a Monday at PayRiver, a made-up bill-payment company. You change one line in the prompt of the FAQ bot.",
           mark=["app"]),
         B("You try two questions, and both answers look fine. So you ship.",
           mark=["cust"], bubble=["cust", "Customer", "What is the late fee?"], move=[["ac", "req", 0], ["ac", "back", 1100, "back"]]),
         B("On Wednesday, support finds three questions that the bot now gets wrong.",
           mark=["app"], notes=[["r1", "Wednesday: 3 questions now wrong", "danger"]]),
         B("Two questions and a gut feeling missed it. So what kind of test catches a change like this?",
           mark=["app"], notes=[["l1", "2 questions and a gut feeling", "sand"]]),
     ]},
    {"part": 0, "beat": "PAIN", "title": "An exact assert fails on a right answer",
     "base": {"show": ["cust", "app"], "bubble2": by(None, ["bot", "FAQ bot", "You will pay $25 if you are late.", "good"])},
     "beats": [
         B("Ask the bot for the late fee two times. You get two different replies.",
           mark=["cust"], bubble=["cust", "Customer", "What is the late fee?"], move=[["ac", "req", 0]]),
         B("One reply says that the late fee is $25. The other says that you pay $25 if you are late.",
           "One reply says that the late fee is twenty-five dollars. The other says that you pay twenty-five dollars if you are late.",
           mark=["app"], bubble=["bot", "FAQ bot", "The late fee is $25.", "good"], move=[["ac", "back", 0, "back"]]),
         B("Both replies are right. But an assertEquals on the full reply fails on one of them.",
           "Both replies are right. But an assert equals on the full reply fails on one of them.",
           mark=["app"], notes=[["l1", "assertEquals on the full reply", "ink"], ["l2", "reply 1: pass", "mint"], ["l3", "reply 2: fail", "danger"]]),
         B("Even at temperature 0, a hosted model can reply differently on the next run. The lesson How an LLM writes text shows why.",
           "Even at temperature zero, a hosted model can reply differently on the next run. The lesson How an LLM writes text shows why.",
           mark=["app"], notes=[["r1", "temperature 0: still no promise", "sand"]]),
         B("So one passing run proves little, and one failure can be bad luck.",
           mark=["app"], notes=[["r2", "one run proves little", "mint"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR", "title": "A teacher grades many essays, not one",
     "base": {"show": ["cases", "student", "form", "teacher"], "count": 12, "names": {"cases": "Essays"}},
     "beats": [
         B("Think of Grace, a teacher. She cannot demand one exact essay from her students.",
           mark=["teacher"]),
         B("So she uses a rubric. It checks that each essay covers the key points and makes no false claims.",
           mark=["form"], move=[["ce", "msg", 0]]),
         B("The essay question is the task. One essay is one trial, and the rubric is the grader.",
           mark=["cases"], notes=[["l1", "the essay question: the task", "mint"], ["l2", "one essay: one trial", "mint"], ["l3", "the rubric: the grader", "mint"]]),
         B("The picture breaks at one point. A model writes a slightly different essay every time.",
           mark=["student"], move=[["bc", "req", 0], ["ce", "msg", 1100]]),
         B("So you grade several attempts for each question.",
           mark=["form"], notes=[["r1", "grade several attempts", "ink"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "In the code, the rubric is an eval",
     "base": CODE,
     "beats": [
         B("In the code, this rubric is an eval. An eval is a repeatable test.",
           panel="loop"),
         B("It runs many realistic inputs through your system, and it grades every output.",
           panel="loop"),
         B("A feeling becomes a number. This prompt passes 18 of 20 cases, up from 15.",
           "A feeling becomes a number. This prompt passes eighteen of twenty cases, up from fifteen.",
           panel="loop"),
         B("People who teach evals put one step before any metric. They read real outputs and sort the failures into types.",
           panel="loop"),
     ]},
    # ---------------- part 2: the five parts of an eval
    {"part": 1, "beat": "NAME + SHOW", "title": "An eval has five parts",
     "base": CODE,
     "beats": [
         B("An eval has five parts, and each part has a name. A task is one input with a clear idea of success.",
           panel="parts", row=0),
         B("A trial is one attempt at a task. Outputs vary, so you run several trials.",
           panel="parts", row=1),
         B("A grader is the logic that scores an output, such as the check for 25.",
           "A grader is the logic that scores an output, such as the check for twenty-five.",
           panel="parts", row=2),
         B("A transcript is the full record of one trial, with every tool call.",
           panel="parts", row=3),
         B("The outcome is the real end state. Did the payment really get scheduled, or did the agent only say so?",
           panel="parts", row=4),
     ]},
    {"part": 1, "beat": "PAIN + MORAL", "title": "Grade the outcome, not the claim",
     "base": {"show": ["cust", "app", "gate", "db"], "names": {"app": "Payment agent"}, "gate": by("closed", "closed", "closed", "open", "open")},
     "beats": [
         B("Now a customer asks a payment agent to pay a bill on the 15th.",
           "Now a customer asks a payment agent to pay a bill on the fifteenth.",
           mark=["cust"], bubble=["cust", "Customer", "Pay my bill on the 15th."], move=[["ac", "req", 0]]),
         B("The agent replies that the payment is scheduled. That reply is a claim, and it passes nothing yet.",
           mark=["app"], bubble=["bot", "Payment agent", "Your payment is scheduled for the 15th."], move=[["ac", "back", 0, "back"]],
           notes=[["l1", "a claim: it passes nothing yet", "sand"]]),
         B("So the grader checks the payments database. It looks for a real payment for the 15th.",
           "So the grader checks the payments database. It looks for a real payment for the fifteenth.",
           mark=["db"], move=[["ce", "msg", 0], ["ef", "req", 1000]]),
         B("The payment is there, so the trial passes. Grade the outcome, and never the claim.",
           mark=["gate"], move=[["ef", "back", 0, "back"]], notes=[["r1", "the payment exists: a pass", "mint"]]),
         B("For a RAG bot, grade the retrieval and the answer apart. Then a failing case tells you which half broke.",
           mark=["gate"], notes=[["l2", "RAG: grade retrieval and answer apart", "ink"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The real task set is a file in git",
     "base": {"show": ["cases", "app", "gate"], "count": 6},
     "beats": [
         B("In the lab, the task set is a file in git. Each line holds one support ticket and its expected label.",
           mark=["cases"], panel="cases"),
         B("One ticket is full of typos on purpose. Odd cases like that belong in the set.",
           mark=["cases"], panel="cases"),
         B("A script runs each case three times. A code check compares each output with the label.",
           mark=["gate"], move=[["bc", "write", 0], ["ce", "msg", 1100]], notes=[["l1", "each case: 3 trials", "mint"], ["r1", "code check: the exact label", "mint"]]),
     ]},
    # ---------------- part 3: three graders, and how to count the trials
    {"part": 2, "beat": "NAME", "title": "Use the cheapest grader that works",
     "base": CODE,
     "beats": [
         B("Graders come in three kinds. Use the cheapest one that can judge what you care about.",
           panel="graders"),
         B("A code check is plain code, such as a test for valid JSON or for 25 dollars.",
           "A code check is plain code, such as a test for valid JSON or for twenty-five dollars.",
           panel="graders", row=0),
         B("An LLM judge is a second model that grades against a rubric. It suits tone and completeness.",
           panel="graders", row=1),
         B("Human review is slow. It is where you find new kinds of failure.",
           panel="graders", row=2),
     ]},
    {"part": 2, "beat": "PAIN + MORAL", "title": "A judge is a model too, so check it",
     "base": CODE,
     "beats": [
         B("Experts give three rules for a judge. First, make each grade a plain pass or fail, with no 1 to 5 scale.",
           "Experts give three rules for a judge. First, make each grade a plain pass or fail, with no scale from one to five.",
           panel="judge", row=0),
         B("Second, use one judge for each failure type. A narrow question is easier to get right.",
           panel="judge", row=1),
         B("Third, check the judge against 100 to 200 of your own labels before you trust it.",
           "Third, check the judge against one hundred to two hundred of your own labels before you trust it.",
           panel="judge", row=2),
         B("Grade those outputs yourself, run the judge on the same ones, and see how often you agree.",
           panel="judge", row=2),
     ]},
    {"part": 2, "beat": "NAME + PREDICT", "title": "Count the trials with pass@k and pass^k",
     "base": {"show": ["cases", "app", "gate", "dice"], "gate": by("closed", "open", "closed", "closed"), "dice": by(5, 3, 6, 2)},
     "beats": [
         B("Outputs vary, so each task runs several times. Say that one case gives pass, pass and fail.",
           mark=["dice"], move=[["ce", "msg", 0], ["ce", "msg", 500], ["ce", "msg", 1000]],
           notes=[["u1", "trial 1: pass", "mint"], ["u2", "trial 2: pass", "mint"], ["u3", "trial 3: fail", "danger"]]),
         B("pass@k asks if at least one of k trials passed. So this case counts as a pass.",
           "Pass at k asks if at least one of k trials passed. So this case counts as a pass.",
           mark=["gate"], notes=[["l1", "pass@3: one or more passed, a pass", "mint"]]),
         B("pass^k asks if all k trials passed. Here the answer is no, so the case counts as a fail.",
           "Pass to the power k asks if all k trials passed. Here the answer is no, so the case counts as a fail.",
           mark=["gate"], notes=[["l2", "pass^3: not all passed, a fail", "danger"]]),
         B("One trial passes 75% of the time. Make a guess: what is the chance that all three pass?",
           "One trial passes seventy-five percent of the time. Make a guess: what is the chance that all three pass?",
           mark=["dice"], notes=[["l3", "one trial: 75%", "ink"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "pass@k goes up, and pass^k goes down",
     "base": {"show": ["cases", "app", "gate", "dice"], "dice": 2},
     "beats": [
         B("Treat the trials as independent. Then pass^3 is 0.75 cubed, about 42%.",
           "Treat the trials as independent. Then pass to the power three is zero point seven five cubed, about forty-two percent.",
           panel="trials"),
         B("And pass@3 is one minus the chance that all three fail, about 98%. With more trials, the two lines move apart.",
           "And pass at three is one minus the chance that all three fail, about ninety-eight percent. With more trials, the two lines move apart.",
           panel="trials"),
         B("The lab prints both numbers for a few rates. At 0.75 and three trials, it shows 98.4% and 42.2%.",
           "The lab prints both numbers for a few rates. At zero point seven five and three trials, it shows ninety-eight point four and forty-two point two percent.",
           panel="math"),
         B("Even at 0.99, pass^k with ten trials falls to 90.4%.",
           "Even at zero point nine nine, pass to the power k with ten trials falls to ninety point four percent.",
           panel="math"),
     ]},
    {"part": 2, "beat": "MORAL", "title": "Report the number that fits the product",
     "base": CODE,
     "beats": [
         B("pass@k goes up as k grows, and pass^k goes down. The product decides which one you report.",
           "Pass at k goes up as k grows, and pass to the power k goes down. The product decides which one you report.",
           panel="report"),
         B("A person who picks the best of three drafts needs only one good draft. For that person, pass@k fits.",
           "A person who picks the best of three drafts needs only one good draft. For that person, pass at k fits.",
           panel="report", row=0),
         B("A payment assistant must be right every time. For it, pass^k is the honest number.",
           "A payment assistant must be right every time. For it, pass to the power k is the honest number.",
           panel="report", row=1),
         B("The gap between the two numbers shows how consistent your system is.",
           panel="report", row=[0, 1]),
     ]},
    # ---------------- part 4: read the outputs before you measure
    {"part": 3, "beat": "TURN", "title": "Read the outputs before you measure",
     "base": {"show": ["you", "cases", "app", "lens"], "count": 5, "names": {"cases": "Last week: 5 replies"}},
     "beats": [
         B("Before you write any grader, read 30 or more real outputs. Write down every failure in plain words.",
           "Before you write any grader, read thirty or more real outputs. Write down every failure in plain words.",
           mark=["lens"], notes=[["l1", "1 · late fee: 35 dollars", "plain"], ["l2", "2 · cutoff: 6 pm", "plain"], ["l3", "3 · fine", "plain"],
                                 ["l4", "4 · the wrong document", "plain"], ["l5", "5 · late fee: 35 dollars", "plain"]]),
         B("In the worked example, three replies state a wrong number. One reply uses the wrong document.",
           mark=["cases"], notes=[["r1", "wrong number: 3 replies", "danger"], ["r2", "wrong document: 1 reply", "sand"]]),
         B("That makes two failure types. The first one is bigger, so you fix it first.",
           mark=["you"], notes=[["r3", "fix first: the wrong number", "mint"]]),
         B("Then turn each type into test cases and a grader, so that it cannot come back unseen.",
           mark=["cases"], panel="testcase"),
         B("This step is error analysis. Without it, you measure only what is easy to check.",
           mark=["lens"], notes=[["r4", "error analysis first", "ink"]]),
     ]},
    # ---------------- how to do it on your Mac
    {"part": 3, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"show": ["cases", "app", "gate"], "count": 6},
     "beats": [
         B("Now run an eval on your Mac, with the local model. These few lines of the lab do the work.",
           panel="check"),
         B("Each case runs three times, and code compares each output with its label. Then the script counts any pass and all passes.",
           panel="check"),
         B("Run the script with one command. Each case prints its score, and any misses print under it.",
           panel="run"),
         B("The last three lines give the pass rate for each trial, then pass@3 and pass^3.",
           "The last three lines give the pass rate for each trial, then pass at three and pass to the power three.",
           panel="run"),
         B("Then set TRIALS to 1, and run the script two times. The pass rate can change, and nothing in the code changed.",
           "Then set trials to one, and run the script two times. The pass rate can change, and nothing in the code changed.",
           panel="run"),
     ]},
    {"part": 3, "beat": "HOW", "title": "How to do it: build your task set",
     "base": CODE,
     "beats": [
         B("Build your own task set in four steps. Start with 20 to 50 tasks from real failures.",
           "Build your own task set in four steps. Start with twenty to fifty tasks from real failures.",
           panel="taskset", row=0),
         B("Add odd ones, such as typos and questions that your docs cannot answer.",
           panel="taskset", row=1),
         B("Keep the tasks in a file in git, next to the code.",
           panel="taskset", row=2),
         B("Use the same set on every run, so that the scores compare fairly.",
           panel="taskset", row=3),
     ]},
    {"part": 3, "beat": "RETURN", "title": "Monday again, with a score before you ship",
     "base": {"show": ["you", "cases", "app", "gate"], "gate": "open"},
     "beats": [
         B("Back to that Monday at PayRiver. With an eval, the change to the prompt gets a score before it ships.",
           mark=["gate"], move=[["bc", "write", 0], ["ce", "msg", 1100]]),
         B("So Wednesday brings no surprise.",
           mark=["app"], notes=[["r1", "a score before you ship", "mint"]]),
         B("No single eval catches everything. Several layers catch most problems together, like slices of Swiss cheese.",
           mark=["gate"], notes=[["r2", "layers, like Swiss cheese", "sand"]]),
         B("In your own work, find one AI feature that you test by hand. Write down five real inputs for it.",
           mark=["you"], notes=[["l1", "one feature: 5 real inputs", "ink"]]),
     ]},
]

STORY = {
    "slug": "w01d6-concept", "lesson": "w01d6", "kind": "concept",
    "title": "Evals in one picture",
    "claim": "One passing run proves little. Run many cases several times, grade the outcome, and read the failures before you measure.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w01d6.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
