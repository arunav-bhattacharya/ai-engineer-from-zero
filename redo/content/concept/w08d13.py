#!/usr/bin/env python3
"""The concept video of w08d13, "Know when a repair loop is stuck": writes redo/content/concept/w08d13.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a small tailor shop, before a wedding. The same floor as the lesson diagram: the suit on its stand, Ben at his
  sewing table, Anna with her checklist, the hourglass of fittings, the gate and the groom.
- The people: Ben, the tailor (the model, the fixer), and Anna, the fitter (the check in your code). The groom waits at the
  front, and only he can pick the buttons (the approval).
- The stake: the suit fails its fitting again and again, each fitting costs time, and the wedding does not move.
- The steps of the idea: count the open defects after each round, from a check in code; stop when a defect comes back or
  the count stays flat; give the fixer a defect list with its last draft; end each run as accepted, blocked or
  exhausted; compare the three kinds of feedback on your model (the five parts of the lesson, in order).
- The first fix that fails: one line, "It is wrong, fix it". The marks go 5, 3, 2, 3, and the hem mark comes back. A new
  suit from the start goes 5, 3, 3, 3.
- The turn: a list with the place, the rule, what Anna saw and the right size, next to the last suit. One fitting takes
  the count from 5 to 1. The last mark is the colour of the buttons, so Ben stops and asks: blocked.
- The cost or the limit: a wrong hint misleads the fixer; after 2 or 3 rounds a fresh start can do better; the counts
  differ from run to run, because the model samples; the SDKs have no blocked state, so your code adds it.
- The return: the groom picks gold, the gate opens, and the suit leaves the shop. In your code, count the open defects
  after each round, stop on a rule, and end each run in one of three states.

Real panels: each line is copied from the lesson text (content/w08d13.json: the traces of part 1 and part 2, the record
of the worked example, the table of tool names, the resume trace), from the lesson code (labs/w08/loop_progress.py,
repair()) or from a run of the lab on this Mac (`uv run python w08/loop_progress.py`, the scripted fixer: the end
table). A line can be shortened (lines, columns or the end of a string left out), never typed new. The flat figures
count, stuck, record, ends and modes are the figures of the lesson page; swe and feedback (w08d13.figs.js) draw numbers of
the lesson text.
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


ALL = [0, 1, 2, 3, 4]
R0 = "  round 0: 5 open  R2:amount_cents R3:pay_date R4:memo R5:from_account R6:approved_by"

PANELS = {
    "count": {"title": "One round of repair()", "kind": "figure", "kindof": "flow", "fig": "count", "from": "lesson", "alone": True,
              "src": "the lesson figure count (part 1)"},
    "list": {"title": "w08/loop_progress.py", "kind": "output",
             "src": "lesson part 1: the trace of the scripted fixer with the defect list, on the test Mac (the same lines on this Mac)",
             "lines": ["$ uv run python w08/loop_progress.py",
                       "defect list + draft",
                       R0,
                       "  round 1: 3 open  R4:memo R5:from_account R6:approved_by",
                       "  round 2: 1 open  R6:approved_by",
                       "  BLOCKED: needs: approved_by (only a person can approve: leave it null and ask)"]},
    "line": {"title": "w08/loop_progress.py --ollama", "kind": "output",
             "src": "lesson part 2: one run with one line of feedback, qwen3.5:4b on the test Mac (the command from the try box)",
             "lines": ["$ uv run python w08/loop_progress.py --ollama",
                       "one line: fix it",
                       R0,
                       "  round 1: 3 open  R3:pay_date R4:memo R6:approved_by",
                       "  round 2: 2 open  R4:memo R6:approved_by",
                       "  round 3: 3 open  R3:pay_date R4:memo R6:approved_by  BACK: R3:pay_date",
                       "  EXHAUSTED: stuck: R3:pay_date came back. Change the approach or ask a person"]},
    "stuck": {"title": "Two runs with one line of feedback", "kind": "figure", "kindof": "compare", "fig": "stuck", "from": "lesson", "alone": True,
              "src": "the lesson figure stuck (part 2): runs 2 and 3 of the one-line mode, qwen3.5:4b"},
    "swe": {"title": "SWE-agent", "kind": "figure", "kindof": "chart", "fig": "swe", "alone": True, "label": "From the paper",
            "src": "lesson part 2: SWE-agent, 90.5% in the end, 57.2% after one failed edit (not measured)"},
    "record": {"title": "One defect record", "kind": "figure", "kindof": "anatomy", "fig": "record", "from": "lesson", "alone": True,
               "src": "the lesson figure record (part 3): the fields of Defect in w08/loop_progress.py"},
    "recjson": {"title": "check(): the record of R3", "kind": "output",
                "src": "lesson, the worked example: the record for R3 that the loop sends",
                "lines": ["{\"id\": \"R3:pay_date\", \"location\": \"pay_date\", \"rule\": \"R3\",",
                          " \"evidence\": \"'2027-01-03'\", \"fix_hint\": \"a date on or before 2027-01-01\",",
                          " \"blocking\": false}"]},
    "feedback": {"title": "One line or specific feedback", "kind": "figure", "kindof": "chart", "fig": "feedback", "alone": True, "label": "From the papers",
                 "src": "lesson part 3, the table of studies: Self-Debugging (GPT-4, TransCoder) and Self-Refine (Sentiment Reversal), not measured"},
    "ends": {"title": "The last check of a run", "kind": "figure", "kindof": "flow", "fig": "ends", "from": "lesson", "alone": True,
             "src": "the lesson figure ends (part 4)"},
    "states": {"title": "Names of the end states in the tools", "kind": "table", "alone": True,
               "src": "lesson part 4, the table of names (shortened: one name for each tool, A2A TASK_STATE_AUTH_REQUIRED left out)",
               "head": ["State", "Names in the tools"],
               "rows": [["accepted", "Claude success; A2A TASK_STATE_COMPLETED; GitHub success"],
                        ["blocked", "A2A TASK_STATE_INPUT_REQUIRED; GitHub action_required; no name in the SDKs"],
                        ["exhausted", "Claude error_max_turns; OpenAI MaxTurnsExceeded; LangGraph GraphRecursionError"]]},
    "modes": {"title": "Three kinds of feedback, three runs each", "kind": "figure", "kindof": "chart", "fig": "modes", "from": "lesson", "alone": True,
              "src": "the lesson figure modes (part 5): qwen3.5:4b, three runs of each kind on the test Mac"},
    "scripted": {"title": "w08/loop_progress.py", "kind": "output",
                 "src": "labs/w08/loop_progress.py with the scripted fixer, run on this Mac (the three blocks left out; the lesson text gives the same counts: 5 4 4, 5 4 4 4, 5 3 1)",
                 "lines": ["$ uv run python w08/loop_progress.py",
                           "",
                           "feedback             open per round   end state",
                           "one line: fix it     5 4 4            EXHAUSTED",
                           "fresh start          5 4 4 4          EXHAUSTED",
                           "defect list + draft  5 3 1            BLOCKED"]},
    "code": {"title": "w08/loop_progress.py · repair()", "kind": "code",
             "src": "labs/w08/loop_progress.py, lines of repair() (the indent, the log line and the end of two return strings left out)",
             "lines": ["defects = check(draft, approval)",
                       "ids = {x.id for x in defects}",
                       "back = sorted(ids & gone)       # fixed in an earlier round, open again: a regression",
                       "gone |= last_ids - ids",
                       "counts.append(len(ids))",
                       "if back:",
                       "    return \"EXHAUSTED\", f\"stuck: {back[0]} came back. ...\"",
                       "if len(counts) > PATIENCE and min(counts[-PATIENCE:]) >= min(counts[:-PATIENCE]):"]},
    "approve": {"title": "w08/loop_progress.py --approve Anna", "kind": "output",
                "src": "lesson part 4: the resume of a blocked run (the same lines on this Mac)",
                "lines": ["$ uv run python w08/loop_progress.py --approve Anna",
                          "before: BLOCKED. Anna approves.",
                          "  round 0: 0 open",
                          "after: ACCEPTED, all rules pass"]},
}

STEPS = [
    # ---------------- part 1: count the open defects after each round
    {"part": 0, "beat": "QUESTION", "title": "One suit must leave right, or not at all",
     "base": {"names": "story", "open": by(None, None, ALL), "glass": .9},
     "beats": [
         B("This is a small tailor shop. A wedding is near, and one suit must leave the shop right, or not at all.",
           mark=["suit"]),
         B("Ben, the tailor, sews and fixes the suit. Anna, the fitter, checks it after each fitting.",
           mark=["ben", "anna"], move=[["bs", "msg", 300], ["as", "req", 1300]]),
         B("After the first fitting, Anna marks 5 problems on her checklist.",
           "After the first fitting, Anna marks five problems on her checklist.",
           mark=["list"], move=[["af", "write", 300]], notes=[["tr1", "After fitting 1: 5 marks", "danger"]]),
         B("Each fitting costs time, and the wedding does not move. So how does Anna know that the fittings help?",
           mark=["glass"], notes=[["tl1", "The wedding does not move", "sand"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "Ben is the model, and Anna is your check",
     "base": {"names": "code", "open": ALL, "glass": .9},
     "beats": [
         B("In your code, Ben is the model. He writes a draft, and then he fixes it.",
           mark=["ben"], move=[["bs", "msg", 300]]),
         B("The suit is the draft. Here, the draft is a payment request for one water bill.",
           mark=["suit"], notes=[["tl1", "Draft: pay BILL-1002", "sand"]]),
         B("Anna is the check in your code. A loop of check, fix and check again is a repair loop.",
           mark=["anna"], move=[["as", "req", 300]], notes=[["tl2", "Repair loop: check, fix, check", "ink"]]),
         B("Each mark on the checklist is a defect: one rule of the check that failed.",
           mark=["list"], notes=[["tr1", "Defect: one failed rule", "ink"]]),
         B("The first draft has 5 defects. Only a person can fix one of them: the approval.",
           "The first draft has five defects. Only a person can fix one of them: the approval.",
           mark=["list", "groom"], notes=[["tr2", "1 of 5: only a person", "sand"]]),
     ]},
    {"part": 0, "beat": "MAP + SHOW", "title": "Each defect has an id that stays the same",
     "base": {"names": "code", "open": ALL, "glass": .9},
     "beats": [
         B("The checker has house rules. The amount is a whole number of cents, and the pay date is 2 days early.",
           "The checker has house rules. The amount is a whole number of cents, and the pay date is two days early.",
           mark=["anna"], notes=[["tl1", "Amount: whole cents", "mint"], ["tl2", "Pay date: 2 days early", "mint"]]),
         B("The memo holds the bill id, in 30 characters or fewer. The account is a real account id.",
           "The memo holds the bill id, in thirty characters or fewer. The account is a real account id.",
           mark=["anna"], notes=[["tr1", "Memo: 30 characters or fewer", "mint"], ["tr2", "Account: such as ACC-1001", "mint"]]),
         B("Each defect gets an id: the rule and the field. The id stays the same from round to round.",
           mark=["list"], notes=[["tr3", "id: R3:pay_date", "violet"]], move=[["af", "write", 300]]),
         B("So the loop counts the open defects after each round, and it sees which ones are new.",
           panel="count"),
         B("With a scripted fixer and a defect list, the count went 5, 3, 1. That is progress you can see.",
           "With a scripted fixer and a defect list, the count went five, three, one. That is progress you can see.",
           panel="list"),
     ]},
    {"part": 0, "beat": "PAIN", "title": "Never let the model grade its own draft",
     "base": {"names": "code", "open": ALL, "glass": .9},
     "beats": [
         B("Why must the count come from code? Ben cannot grade his own work well.",
           mark=["ben"]),
         B("In one study, a model checked its own answers with no outside signal. The scores went down.",
           mark=["ben"], notes=[["tl1", "Self-check: no outside signal", "sand"]]),
         B("On math, the score went from 75.9 to 74.7. On common sense questions, it fell from 75.8 to 38.1.",
           "On math, the score went from seventy-five point nine to seventy-four point seven. On common sense questions, it fell from seventy-five point eight to thirty-eight point one.",
           mark=["ben"], notes=[["tr1", "Math: 75.9 to 74.7", "danger"], ["tr2", "Common sense: 75.8 to 38.1", "danger"]]),
         B("The model changed more right answers to wrong ones than wrong answers to right ones.",
           mark=["ben"]),
         B("So the count comes from rules, tests, a schema or a linter. Never ask the model if its draft is good now.",
           mark=["anna", "list"], move=[["af", "write", 300]], notes=[["bl1", "Count: from rules in code", "mint"]]),
     ]},
    # ---------------- part 2: stop when a defect comes back or the count stays flat
    {"part": 1, "beat": "OBVIOUS FIX + PREDICT", "title": "Anna gives Ben only one line: fix it",
     "base": {"names": by("story", "code", "story"), "open": ALL, "glass": .9},
     "beats": [
         B("One afternoon, Anna has little time. She gives Ben only one line.",
           mark=["anna"], bubble=["anna", "Anna", "It is wrong. Fix it."]),
         B("In code, the fixer gets its draft and one line: the draft is wrong, fix it.",
           mark=["ben"], move=[["bs", "msg", 300]], notes=[["tl1", "Feedback: one line", "sand"]]),
         B("The house rules are not in that line. Make a guess: does the count drop to one?",
           mark=["list"]),
     ]},
    {"part": 1, "beat": "BREAK + NAME", "title": "A fixed mark came back in the third fitting",
     "base": {"names": by("story", "story", "code", "code", "code"), "open": [1, 2, 4], "glass": by(.6, .6, .6, .6, .45)},
     "beats": [
         B("Ben guesses. The marks go 5, 3, 2, and then 3 again.",
           "Ben guesses. The marks go five, three, two, and then three again.",
           mark=["list"], move=[["bs", "msg", 300]], notes=[["tr1", "Marks: 5, 3, 2, 3", "danger"]]),
         B("The hem mark was gone after the second fitting, and now it is back. Ben broke what he fixed.",
           mark=["list"], notes=[["tr2", "Hem: fixed, then back", "danger"]]),
         B("In code, that is a regression: a defect that was fixed in an earlier round and is open again.",
           mark=["list"], notes=[["tl1", "Regression: fixed, then back", "ink"]]),
         B("This is a real run with the local model. Look for the word BACK in round 3.",
           "This is a real run with the local model. Look for the word back in round three.",
           panel="line"),
         B("The loop stops at once, with rounds still left in the budget.",
           mark=["glass"], notes=[["tl2", "Stop: rounds still left", "mint"]]),
     ]},
    {"part": 1, "beat": "BREAK", "title": "A new suit from the start stays flat",
     "base": {"names": by("story", "story", "code", "code"), "suits": by(0, 1), "open": by(None, [0, 1, 4]), "glass": .45},
     "beats": [
         B("So Ben tries another way. He throws the suit away, and he starts a new one.",
           mark=["suit"]),
         B("A new suit forgets each fix and each mark. The marks go 5, 3, 3, 3.",
           "A new suit forgets each fix and each mark. The marks go five, three, three, three.",
           mark=["list"], move=[["bs", "msg", 300]], notes=[["tr1", "Marks: 5, 3, 3, 3", "danger"]]),
         B("That is a flat count: the count does not drop for 2 rounds.",
           "That is a flat count: the count does not drop for two rounds.",
           mark=["list"], notes=[["tr2", "Flat: no drop for 2 rounds", "danger"]]),
         B("In the lab, a fresh start sends the task only. It sends no draft and no feedback.",
           mark=["ben"], notes=[["tl1", "Fresh start: the task only", "sand"]]),
     ]},
    {"part": 1, "beat": "NAME + SHOW", "title": "A mark back or a flat count means stop",
     "base": {"names": "code", "open": [0, 1, 4], "glass": .45},
     "beats": [
         B("Anna stops both ways. A defect that comes back, or 2 rounds with no drop, means stop.",
           "Anna stops both ways. A defect that comes back, or two rounds with no drop, means stop.",
           panel="stuck"),
         B("Then more rounds of the same thing are waste. Change the approach, or give the run to a person.",
           panel="stuck"),
         B("Research shows the same shape. For one agent that fixes code, an edit fixed its problem 90.5% of the time in the end.",
           "Research shows the same shape. For one agent that fixes code, an edit fixed its problem ninety point five percent of the time in the end.",
           panel="swe"),
         B("After one failed edit, that fell to 57.2%.",
           "After one failed edit, that fell to fifty-seven point two percent.",
           panel="swe"),
         B("Aider stops after 3 rounds of lint or test fixes. Most SDKs give you only a cap on turns.",
           "Aider stops after three rounds of lint or test fixes. Most S D Ks give you only a cap on turns.",
           mark=["glass"], notes=[["tl1", "Aider: 3 rounds", "violet"], ["tl2", "Your code: the progress check", "ink"]]),
     ]},
    # ---------------- part 3: give the fixer a defect list and its last draft
    {"part": 2, "beat": "TURN", "title": "One list fixes four marks in one fitting",
     "base": {"names": by("story", "story", "story", "code"), "list": True, "open": by(ALL, ALL, [4]), "glass": .45},
     "beats": [
         B("So Anna writes a list. Each line has the place, the rule, what she saw, and the right size.",
           mark=["list"], move=[["af", "write", 300]]),
         B("She puts the list next to the last suit. At the end, she writes: change only these.",
           mark=["suit", "list"], move=[["as", "req", 300]]),
         B("Ben fixes 4 marks in one fitting. The count drops from 5 to 1.",
           "Ben fixes four marks in one fitting. The count drops from five to one.",
           mark=["list"], move=[["bs", "msg", 300]], notes=[["tr1", "One fitting: 5 to 1", "mint"]]),
         B("With the local model, one call fixed all four. The run stopped at the approval.",
           mark=["list"], notes=[["tr2", "Local model: 1 call", "mint"]]),
     ]},
    {"part": 2, "beat": "NAME + SHOW", "title": "A defect record says where, what and how",
     "base": {},
     "beats": [
         B("In your code, each line of the list is a defect record. It has six fields.", panel="record"),
         B("The id names the rule and the field. The location is the field to change.", panel="record"),
         B("The rule is the rule that failed. The evidence is the value that the check saw.", panel="record"),
         B("The fix hint says what a good value looks like. One line of feedback never gives this part.", panel="record"),
         B("Blocking is true when only a person can fix it. Here it is false, so this record goes to the fixer.", panel="recjson"),
     ]},
    {"part": 2, "beat": "SHOW + LIMIT", "title": "Specific feedback wins, and a wrong hint misleads",
     "base": {"names": "code", "list": True, "open": [4], "glass": .45},
     "beats": [
         B("Papers agree. With unit test results as feedback, one model scored 88.8, against 80.9 with one line.",
           "Papers agree. With unit test results as feedback, one model scored eighty-eight point eight, against eighty point nine with one line.",
           panel="feedback"),
         B("In another study, specific feedback raised a score from 31.2 to 43.2.",
           "In another study, specific feedback raised a score from thirty-one point two to forty-three point two.",
           panel="feedback"),
         B("But a wrong hint misleads the fixer. Human feedback fixed 52.6% of programs, and GPT-4 feedback fixed 33.3%.",
           "But a wrong hint misleads the fixer. Human feedback fixed fifty-two point six percent of programs, and G P T four feedback fixed thirty-three point three percent.",
           mark=["anna"], notes=[["tl1", "Human hints: 52.6% fixed", "mint"], ["tl2", "GPT-4 hints: 33.3% fixed", "danger"]]),
         B("So write each hint from the rule in code, and test it.",
           mark=["list"], notes=[["tr1", "Hints: from the rules in code", "ink"]]),
         B("After 2 or 3 rounds, a fresh start can do better. When you restart, keep the defect list.",
           "After two or three rounds, a fresh start can do better. When you restart, keep the defect list.",
           mark=["suit"], notes=[["tr2", "Restart: 72.56 to 82.32", "violet"]]),
     ]},
    # ---------------- part 4: end each run as accepted, blocked or exhausted
    {"part": 3, "beat": "TURN", "title": "The last mark needs the groom, so Ben stops",
     "base": {"names": by("story", "story", "story", "code"), "list": True, "open": [4], "glass": .7},
     "beats": [
         B("One mark is left: the colour of the buttons. More fittings cannot fix it.",
           mark=["list"]),
         B("So Ben stops, and the shop asks the groom. That state is blocked, and blocked is not a failure.",
           mark=["gate", "groom"], notes=[["tl1", "Blocked: stop and ask", "mint"]]),
         B("Ben does not pick a colour for the groom. In your code, never fill in an approval yourself.",
           mark=["ben"], notes=[["tl2", "Never fill an approval", "danger"]]),
         B("In our runs, a fresh start wrote a name itself, such as customer or system. With the defect list, the field stayed empty in 6 of 6 runs.",
           "In our runs, a fresh start wrote a name itself, such as customer or system. With the defect list, the field stayed empty in six of six runs.",
           mark=["list"], notes=[["tr1", "Fresh start: invented a name", "danger"], ["tr2", "Defect list: empty, 6 of 6", "mint"]]),
     ]},
    {"part": 3, "beat": "NAME + SHOW", "title": "A run ends in one of three states",
     "base": {"names": "story", "list": True, "open": [], "gold": True, "gate": "open", "glass": .7},
     "beats": [
         B("The groom picks gold, and the gate opens. The suit passes each line, and that is accepted.",
           mark=["groom", "suit"], bubble=["groom", "Groom", "Gold buttons, please."]),
         B("A run ends in one of three states. Accepted means that no defect is open, and the draft ships.", panel="ends"),
         B("Blocked means that only defects for a person are open. The run names the item that it needs, asks, and resumes later.", panel="ends"),
         B("Exhausted means that the rounds or the budget are used up, or the loop is stuck. The last draft does not ship.", panel="ends"),
     ]},
    {"part": 3, "beat": "MAP", "title": "The SDKs have no name for blocked",
     "base": {},
     "beats": [
         B("The tools that you use have names for these states.", panel="states"),
         B("Each SDK has a name for accepted and for exhausted.",
           "Each S D K has a name for accepted and for exhausted.", panel="states", row=[0, 2]),
         B("The three SDKs have no name for blocked. A2A and GitHub have one, so your code adds it.",
           "The three S D Ks have no name for blocked. A to A and GitHub have one, so your code adds it.", panel="states", row=1),
     ]},
    # ---------------- part 5: compare three kinds of feedback on your model
    {"part": 4, "beat": "SHOW", "title": "Only the defect list reached the human step",
     "base": {"names": by("story", "code", "code", "code", "code"), "list": True, "open": [4], "glass": .7},
     "beats": [
         B("Later, Anna tests the three ways on the same first suit, three times each.",
           mark=["anna", "list"], notes=[["tl1", "3 ways, 3 runs each", "violet"]]),
         B("With one line, each run stopped with two or three defects open, after three or four fix calls.", panel="modes"),
         B("A fresh start stopped with three open, after three calls in each run.", panel="modes"),
         B("The defect list ended blocked after one call, in three of three runs. The one open defect was the approval.", panel="modes"),
         B("A second set of runs, also on a larger model, gave the same order. The list ended blocked in 6 of 6 runs.",
           "A second set of runs, also on a larger model, gave the same order. The list ended blocked in six of six runs.",
           mark=["list"], notes=[["tr1", "Second set: blocked, 6 of 6", "mint"]]),
     ]},
    {"part": 4, "beat": "PAIN + MORAL", "title": "The house rules were only in the list",
     "base": {"names": "code", "list": True, "open": [4], "glass": .7},
     "beats": [
         B("The task gives the bill and the account. So each kind fixed the amount and the account in round 1.",
           "The task gives the bill and the account. So each kind fixed the amount and the account in round one.",
           mark=["suit"], notes=[["tl1", "$41.75 is 4175 cents", "sand"]]),
         B("The rules for the pay date and the memo are not in the task. One line does not say them.",
           mark=["list"], notes=[["tl2", "Date and memo: house rules", "sand"]]),
         B("A fresh start throws all feedback away. So those runs stayed at 2 or 3 open.",
           "A fresh start throws all feedback away. So those runs stayed at two or three open.",
           mark=["ben"], notes=[["tr1", "Stuck at 2 or 3 open", "danger"]]),
         B("Only the defect list named those rules, with their hints. Your counts can differ, but the shape stays the same.",
           mark=["list"], notes=[["tr2", "The list: 1 call", "mint"]]),
     ]},
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {},
     "beats": [
         B("To try it, run the lab with no flag. A scripted fixer gives the same lines in each run.", panel="scripted"),
         B("The work happens in a function called repair. After each round, it checks the draft and counts the defect ids.", panel="code"),
         B("It keeps the ids that went away. An id that comes back, or a flat count, ends the run as exhausted.", panel="code"),
         B("Then add the Ollama flag, and your local model fixes the draft. Find the line that starts with EXHAUSTED.",
           "Then add the Ollama flag, and your local model fixes the draft. Find the line that starts with exhausted.", panel="line"),
         B("Last, run it with the approve flag and a name. The blocked run goes on, and it ends accepted.", panel="approve"),
     ]},
    {"part": 4, "beat": "RETURN", "title": "The suit leaves the shop, and it is right",
     "base": {"names": "story", "list": True, "open": [], "gold": True, "gate": "open", "glass": .7},
     "beats": [
         B("Back to the tailor shop. The groom picked gold buttons, and the suit leaves through the gate.",
           mark=["suit", "gate"]),
         B("Anna counted the marks, stopped the stuck ways, and gave Ben a list with the last suit.",
           mark=["anna", "list"], move=[["af", "write", 300]]),
         B("In your code, count the open defects after each round. Stop when a defect comes back or the count stays flat.",
           mark=["list"], notes=[["tl1", "Count, then stop on a rule", "ink"]]),
         B("End each run as accepted, blocked or exhausted. What does your loop count after each round?",
           mark=["list"], notes=[["tl2", "Accepted, blocked or exhausted", "mint"]]),
     ]},
]

STORY = {
    "slug": "w08d13-concept", "lesson": "w08d13", "kind": "concept",
    "title": "Know when a repair loop is stuck",
    "claim": "Count the open defects after each round, stop when a defect comes back or the count stays flat, send a defect list, and end each run as accepted, blocked or exhausted.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w08d13.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
