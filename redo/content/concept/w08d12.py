#!/usr/bin/env python3
"""The concept video of w08d12, "Harness engineering: the code around the agent loop": writes
redo/content/concept/w08d12.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a busy kitchen at dinner time. The same floor as the lesson diagram: the rail of orders, Ben at his stove,
  the telephone of the supplier, Anna with the log book, and a guest at the front; later a timer, a box from the bill
  service and a camera.
- The people: Ben, the cook (the model), and Anna, the manager (your harness). A guest waits for an answer. You write the
  harness.
- The stake: the supplier takes the call and never answers. The guest waits, and nobody decided how long.
- The steps of the idea: the harness is all the code that is not the model; a tool that hangs and a tool that breaks; an
  empty ok that hides the failure; a saved state and a resume; faults made on purpose (the five parts of the lesson, in
  order).
- The first fix that fails: one clock for the whole evening, the time limit of the run. The loop reads it only before a
  model call, so a hung tool blocks the loop before the check. With no tool limit, the run did not end in 120 seconds.
- The turn: a timer on each tool call that sends FAILED, a check of each result for data, a save before each model call,
  and a fault test that breaks each part on purpose, more than one time.
- The cost or the limit: a crash in the middle of a step repeats that step, so each tool must be safe to run two times;
  a model can still invent an amount, and only a check of the answer finds it.
- The return: the supplier says nothing again, the timer rings after five seconds, and the guest gets a clear answer. In
  your code, find each tool call with no time limit, and run the fault test after each change.

Real panels: each line is copied from the lesson text (content/w08d12.json: the framework table, the normal trace, the
hang trace, the fault table), from the lesson code (labs/w08/harness.py, labs/w08/fault_grid.py) or from a lab run on
this Mac with qwen3.5:4b (the stop and the resume: `harness.py --steps 1`, then `--resume`). A line can be shortened
(columns or lines left out), never typed new.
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
    "defaults": {"title": "The default stop of each framework", "kind": "config",
                 "src": "lesson part 1, the table of default stops (the table marks left out)",
                 "lines": ["Framework           Default stop",
                           "OpenAI Agents SDK   10 turns, then MaxTurnsExceeded",
                           "Claude Agent SDK    no limit until you set max_turns or max_budget_usd",
                           "LangGraph           recursion_limit, about 10,000 steps in new versions"]},
    "normal": {"title": "w08/harness.py", "kind": "output",
               "src": "lesson part 1: a normal run on the test Mac",
               "lines": ["$ uv run python w08/harness.py",
                         "call 1: 495 tokens, stop_reason tool_use",
                         "  tool get_payment_status {\"payment_id\": \"PAY-0042\"}: 0.0 s",
                         "  tool get_payment_status {\"payment_id\": \"PAY-0043\"}: 0.0 s",
                         "call 2: 684 tokens, stop_reason tool_use",
                         "  tool get_bill {\"bill_id\": \"BILL-1002\"}: 0.0 s",
                         "call 3: 811 tokens, stop_reason end_turn",
                         "stop: answer after 3 calls, 1990 tokens, 7.5 s in this run"]},
    "guard": {"title": "w08/harness.py · guarded()", "kind": "code",
              "src": "labs/w08/harness.py, four lines of guarded() (the inner function call() left out)",
              "lines": ["def guarded(tool, seconds, loud=True):",
                        "        worker = threading.Thread(target=call, daemon=True)",
                        "        worker.start()",
                        "        worker.join(seconds or None)"]},
    "hang": {"title": "w08/harness.py --hang get_payment_status", "kind": "output",
             "src": "lesson part 2: the run with a hung tool and a limit of 5 seconds for each tool, on the test Mac",
             "lines": ["$ uv run python w08/harness.py --hang get_payment_status",
                       "call 1: 495 tokens, stop_reason tool_use",
                       "  tool get_payment_status {\"payment_id\": \"PAY-0042\"}: 5.0 s, error",
                       "  tool get_payment_status {\"payment_id\": \"PAY-0043\"}: 5.0 s, error",
                       "call 2: 607 tokens, stop_reason end_turn",
                       "stop: answer after 2 calls, 1102 tokens, 20.8 s in this run"]},
    "loud": {"title": "w08/harness.py · guarded()", "kind": "code",
             "src": "labs/w08/harness.py: no_data() without its docstring, and the check in guarded()",
             "lines": ["def no_data(text):",
                       "    with contextlib.suppress(ValueError, AttributeError):",
                       "        return set(json.loads(text)) <= {\"id\", \"status\"}",
                       "    return False",
                       "",
                       "        if loud and not err and no_data(text):"]},
    "resume": {"title": "w08/harness.py --steps 1, then --resume", "kind": "output",
               "src": "labs/w08/harness.py, run on this Mac with qwen3.5:4b (the two tool lines of call 1 and the answer left out)",
               "lines": ["$ uv run python w08/harness.py --steps 1",
                         "call 1: 511 tokens, stop_reason tool_use",
                         "stop: steps after 1 calls, 511 tokens, 1.2 s in this run",
                         "$ uv run python w08/harness.py --resume",
                         "call 2: 730 tokens, stop_reason tool_use",
                         "  tool get_bill {\"bill_id\": \"BILL-1002\"}: 0.0 s",
                         "call 3: 834 tokens, stop_reason end_turn",
                         "stop: answer after 3 calls, 2075 tokens, 3.1 s in this run"]},
    "grid": {"title": "w08/fault_grid.py", "kind": "output",
             "src": "lesson part 5, the table of the fault test (qwen3.5:4b, 5 runs each; the tokens and stop reasons left out)",
             "lines": ["Fault              Guard fired   Invented amount   Seconds per run",
                       "hang               4 of 5        1 of 5            11.1",
                       "raises             5 of 5        0 of 5             6.1",
                       "empty ok, silent   0 of 5        0 of 5             7.3",
                       "empty ok, loud     5 of 5        0 of 5             1.3",
                       "pending            0 of 5        0 of 5             7.1",
                       "crash              5 of 5        1 of 5             4.6"]},
}

STEPS = [
    # ---------------- part 1: the harness is all the code that is not the model
    {"part": 0, "beat": "QUESTION", "title": "A guest waits, and nobody knows how long",
     "base": {"show": [], "names": "story", "phone": by("down", "down", "ring", "up", "up"), "rows": 3},
     "beats": [
         B("It is dinner time in a busy kitchen. Ben, the cook, decides which dish comes next.",
           mark=["ben"], move=[["rb", "msg", 300]]),
         B("Anna, the manager, runs everything else. She keeps the orders, and she writes each step in the log book.",
           mark=["anna", "book"], move=[["ak", "write", 300]]),
         B("A guest asks for the fish. So Ben calls the fish supplier, to ask if the fish is in stock.",
           mark=["guest"], bubble=["guest", "Guest", "The fish, please."], move=[["bp", "msg", 600]]),
         B("The supplier picks up the phone, and then says nothing at all. Ben waits on the line.",
           mark=["phone"], notes=[["tr1", "the phone says nothing", "danger"]]),
         B("The guest waits too. And nobody in the kitchen decided how long to wait.",
           mark=["guest"], notes=[["br1", "no end time for the wait", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The model picks steps; the harness ends the run",
     "base": {"show": [], "names": "code", "rows": 3},
     "beats": [
         B("Ben stands for the model. It decides the next step: a tool call, or the answer.",
           mark=["ben"], notes=[["tl1", "the model picks the next step", "mint"]], move=[["rb", "msg", 300]]),
         B("Anna stands for the harness. The harness is all the code around the model.",
           mark=["anna"], notes=[["tl2", "harness: all code but the model", "ink"]], move=[["ab", "msg", 300]]),
         B("It holds the loop, the tools, the limits, the saved state, the log and the checks.",
           mark=["anna", "book"], notes=[["tr1", "loop, tools, limits, state, log, checks", "mint"]], move=[["ak", "write", 300]]),
         B("LangChain wrote it as a formula: agent equals model plus harness.",
           "Lang Chain wrote it as a formula: agent equals model plus harness.",
           mark=["ben", "anna"], notes=[["tr2", "Agent = Model + Harness", "violet"]]),
         B("So the model picks the steps, and the harness decides how a run ends.",
           mark=["anna"], notes=[["br1", "the harness decides how a run ends", "ink"]]),
     ]},
    {"part": 0, "beat": "MAP", "title": "Each framework stops a run at another point",
     "base": {"show": [], "names": "code", "rows": 3},
     "beats": [
         B("Each part of a harness is one of two kinds. Guides act before the model acts, such as a tool description.",
           mark=["anna"], notes=[["tl1", "guides: before the model acts", "mint"]]),
         B("Sensors check after the model acts, such as a test or a check in code.",
           mark=["book"], notes=[["tl2", "sensors: after the model acts", "mint"]]),
         B("Each framework also has its own closing time. The OpenAI Agents SDK stops after 10 turns.",
           "Each framework also has its own closing time. The Open A I Agents S D K stops after ten turns.",
           mark=["anna"], notes=[["tr1", "OpenAI Agents SDK: 10 turns", "sand"]]),
         B("The Claude Agent SDK has no limit until you set one. LangGraph stops after about 10,000 steps.",
           "The Claude Agent S D K has no limit until you set one. Lang Graph stops after about ten thousand steps.",
           mark=["anna"], notes=[["tr2", "Claude Agent SDK: no limit", "sand"], ["tr3", "LangGraph: about 10,000 steps", "sand"]]),
         B("Older versions of LangGraph used a much smaller limit. So read the default of your version, and set your own limit.",
           "Older versions of Lang Graph used a much smaller limit. So read the default of your version, and set your own limit.",
           mark=["anna"], panel="defaults"),
     ]},
    {"part": 0, "beat": "SHOW", "title": "A normal run writes one line for each call",
     "base": {"show": [], "names": "code", "rows": by(4, 6, 6, 6)},
     "beats": [
         B("In a normal run, the log book gets one line for each model call and one for each tool call.",
           mark=["book"], move=[["ak", "write", 300]]),
         B("The model asks for both payments, then for the bill. After three calls, it answers.",
           mark=["ben"], move=[["bp", "msg", 0], ["bp", "back", 1300, "back"]]),
         B("This is the real trace of a normal run on the test Mac.", mark=["book"], panel="normal"),
         B("It ends with a stop line: the reason, the calls, the tokens and the seconds.", mark=["book"], panel="normal"),
     ]},
    # ---------------- part 2: a tool that hangs, and a tool that breaks
    {"part": 1, "beat": "OBVIOUS FIX + PREDICT", "title": "One clock for the whole evening seems enough",
     "base": {"show": [], "names": "story", "phone": "up", "rows": 3},
     "beats": [
         B("Back to the phone that says nothing. Anna has one clock for the whole evening.",
           mark=["anna"], notes=[["tl1", "one clock for the evening", "sand"]]),
         B("In your code, that clock is the time limit of the run. Our loop has a limit of 60 seconds.",
           "In your code, that clock is the time limit of the run. Our loop has a limit of sixty seconds.",
           mark=["anna"], notes=[["tl2", "run limit: 60 s", "sand"]]),
         B("The payment service takes the call and never answers.",
           mark=["phone"], notes=[["tr1", "the call never ends", "danger"]], move=[["bp", "msg", 300]]),
         B("Make a guess. When does this run stop?", mark=["phone"]),
     ]},
    {"part": 1, "beat": "BREAK + NAME", "title": "With no tool limit, the run did not end",
     "base": {"show": [], "names": "story", "phone": "up", "rows": 3},
     "beats": [
         B("It does not stop. We stopped the run by hand after 120 seconds.",
           "It does not stop. We stopped the run by hand after one hundred twenty seconds.",
           mark=["phone"], notes=[["tr1", "no answer after 120 s", "danger"]]),
         B("Anna reads her clock only between two dishes. Ben is still on the phone, so she never reads it.",
           mark=["anna", "ben"]),
         B("The loop does the same. It reads the run clock only before a model call, and no model call comes.",
           mark=["anna"], notes=[["tl1", "run clock: read before a model call", "sand"]]),
         B("So the run clock cannot stop a hung tool. A hung tool takes the call and never answers.",
           mark=["phone"], notes=[["br1", "the run clock cannot stop a hung tool", "ink"]]),
     ]},
    {"part": 1, "beat": "TURN", "title": "A timer on each call turns silence into FAILED",
     "base": {"show": ["clock"], "names": by("story", "story", "code", "code", "code"), "phone": by("up", "down"),
              "timer": by(.99, .99, .4), "fnote": by(False, True), "rows": 3},
     "beats": [
         B("So Anna puts a timer on each call. After 5 seconds, Ben hangs up.",
           "So Anna puts a timer on each call. After five seconds, Ben hangs up.",
           mark=["clock"], move=[["bp", "kill", 300, "back"]]),
         B("Ben writes a red note: FAILED, no answer. Then he goes on with the next step.",
           "Ben writes a red note: failed, no answer. Then he goes on with the next step.",
           mark=["ben"], notes=[["tr1", "FAILED, no answer", "danger"]]),
         B("The timer stands for a tool time limit. After the limit, the harness sends the model an error result.",
           mark=["clock"], notes=[["tl1", "tool time limit: 5 s", "mint"]]),
         B("In the lab, a function called guarded runs each tool and waits only five seconds for it.",
           mark=["anna"], panel="guard"),
         B("Then the model gets a result that starts with FAILED. It does not call the tool again, and it answers.",
           "Then the model gets a result that starts with the word failed. It does not call the tool again, and it answers.",
           mark=["ben"], notes=[["tl2", "the model reads FAILED, and answers", "mint"]], move=[["rb", "msg", 300]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Five of five runs said: data not available",
     "base": {"show": ["clock"], "names": "code", "fnote": True, "rows": 4},
     "beats": [
         B("In 5 of 5 runs, the model told the user that the data was not available.",
           "In five of five runs, the model told the user that the data was not available.",
           mark=["guest"], bubble=["ben", "Model", "The system could not provide the information right now.", "good"],
           notes=[["tr1", "5 of 5: data not available", "mint"]]),
         B("No run said that a payment went through. Each run took 12.5 to 20.8 seconds.",
           "No run said that a payment went through. Each run took twelve point five to twenty point eight seconds.",
           mark=["clock"], notes=[["tr2", "each run: 12.5 to 20.8 s", "sand"]]),
         B("This is the real trace of one run with a tool that hangs.", mark=["book"], panel="hang"),
         B("Look at the stop reason: answer. Only the trace shows the two errors.", mark=["book"], panel="hang"),
         B("So count the tool errors on a dashboard, next to the stop reasons.",
           mark=["book"], notes=[["br1", "count tool errors next to stop reasons", "ink"]]),
     ]},
    {"part": 1, "beat": "MAP", "title": "A tool that breaks gets the same guard",
     "base": {"show": ["clock"], "names": "code", "fnote": True, "rows": 4},
     "beats": [
         B("A tool that raises an exception is the same problem. The guard catches it, and sends FAILED with its name.",
           "A tool that raises an exception is the same problem. The guard catches it, and sends the word failed with its name.",
           mark=["anna"], move=[["bp", "kill", 300, "back"]], notes=[["tl1", "an exception: FAILED with its name", "mint"]]),
         B("With a broken bill tool, the model gave no invented amount in 5 of 5 runs.",
           "With a broken bill tool, the model gave no invented amount in five of five runs.",
           mark=["ben"], notes=[["tl2", "broken bill tool: 5 of 5 safe", "mint"]]),
         B("The SDKs have the same part. The OpenAI Agents SDK takes a timeout for each function tool.",
           "The S D Ks have the same part. The Open A I Agents S D K takes a timeout for each function tool.",
           mark=["clock"], notes=[["tr1", "OpenAI Agents SDK: timeout=...", "violet"]]),
         B("Temporal calls the same limit a Start-To-Close Timeout.",
           "Temporal calls the same limit a start to close timeout.",
           mark=["clock"], notes=[["tr2", "Temporal: Start-To-Close Timeout", "violet"]]),
     ]},
    # ---------------- part 3: an empty ok hides the failure
    {"part": 2, "beat": "BREAK", "title": "An empty box marked ok hides the failure",
     "base": {"show": ["box"], "names": by("story", "code"), "box": "ok", "boxWarn": by(False, True), "rows": 4},
     "beats": [
         B("Next, a box arrives from the bill service. The label says ok, but the box is empty.",
           mark=["box"], move=[["xb", "empty", 300]], notes=[["tr1", "label: ok, and no amount", "danger"]]),
         B("In your code, the bill tool answered with an id and the status ok. It sent no amount.",
           mark=["box"], notes=[["tl1", "{\"id\": \"BILL-1002\", \"status\": \"ok\"}", "sand"]]),
         B("The harness sent the result as it is. The trace marked no failure in 5 of 5 runs.",
           "The harness sent the result as it is. The trace marked no failure in five of five runs.",
           mark=["book"], notes=[["tl2", "trace: no failure, 5 of 5", "danger"]], move=[["ak", "write", 300]]),
         B("The small model made up no amount in these runs. That was luck, and a study shows why.",
           mark=["ben"]),
         B("Your code, your trace and your dashboard all believe that the tool worked.",
           mark=["book"], notes=[["br1", "the dashboard believes it worked", "danger"]]),
     ]},
    {"part": 2, "beat": "NAME + SHOW", "title": "A study: an empty ok led to invented answers",
     "base": {"show": ["box"], "names": "code", "box": "ok", "boxWarn": True, "rows": 4},
     "beats": [
         B("A study tested this with 1,024 items. With an error status, the models invented an answer 0.0% of the time.",
           "A study tested this with one thousand twenty-four items. With an error status, the models invented an answer zero percent of the time.",
           mark=["box"], notes=[["tl1", "study, error status: 0.0% invented", "mint"]]),
         B("In the study, an ok with empty, old or broken data led to an invented answer 45.3% of the time.",
           "In the study, an ok with empty, old or broken data led to an invented answer forty-five point three percent of the time.",
           mark=["box"], notes=[["tl2", "study, empty ok: 45.3% invented", "danger"]]),
         B("One instruction to print OK or FAILED cut that to 0.87%.",
           "One instruction to print okay or failed cut that to zero point eight seven percent.",
           mark=["ben"], notes=[["tr1", "study, OK or FAILED: 0.87%", "mint"]]),
         B("That is a silent failure: a tool result that says ok, but has no data or wrong data.",
           mark=["box"], notes=[["br1", "silent failure: ok, and no data", "ink"]]),
     ]},
    {"part": 2, "beat": "TURN", "title": "A red FAILED note marks each empty box",
     "base": {"show": ["box"], "names": by("story", "code"), "box": by("ok", "failed"), "rows": 5},
     "beats": [
         B("So Anna checks each box. An empty box gets a red note: FAILED, no data.",
           "So Anna checks each box. An empty box gets a red note: failed, no data.",
           mark=["anna", "box"], move=[["xb", "empty", 300]]),
         B("In your code, the guard looks for data in each result. With no data, it sends FAILED and the reason.",
           "In your code, the guard looks for data in each result. With no data, it sends the word failed and the reason.",
           mark=["box"], panel="loud"),
         B("In 5 of 5 runs, the trace marked the failure. Each run took 1.3 seconds, not 7.3.",
           "In five of five runs, the trace marked the failure. Each run took one point three seconds, not seven point three.",
           mark=["book"], notes=[["tl1", "loud: 5 of 5 marked, 1.3 s", "mint"], ["tl2", "silent: 0 of 5 marked, 7.3 s", "danger"]],
           move=[["ak", "write", 300]]),
         B("An HTTP 200 with an empty body is the same case. The service does not check the data for you.",
           "An H T T P two hundred with an empty body is the same case. The service does not check the data for you.",
           mark=["box"], notes=[["br1", "HTTP 200, empty body: a failure", "ink"]]),
     ]},
    # ---------------- part 4: save the state, and resume after a crash
    {"part": 3, "beat": "BREAK + NAME", "title": "A saved board lets the next cook go on",
     "base": {"show": ["camera"], "names": by("story", "story", "story", "code", "code"), "dark": by(False, True, False),
              "orders": by(["1", "2", "3", "4"], ["1", "2", "3", "4"], ["2", "3", "4"]), "dish": by("1", "2"), "rows": 4},
     "beats": [
         B("Before each dish, Anna takes a photo of the order board.",
           mark=["camera"], move=[["cr", "write", 300]]),
         B("One evening, the power goes out in the middle of order 2. Ben goes home.",
           "One evening, the power goes out in the middle of order two. Ben goes home.",
           mark=["rail"], notes=[["tr1", "power cut at order 2", "danger"]]),
         B("The next cook reads the photo and starts at order 2. Order 1 does not run again.",
           "The next cook reads the photo and starts at order two. Order one does not run again.",
           mark=["rail", "ben"], notes=[["tr2", "go on at order 2", "mint"]], move=[["rb", "msg", 300]]),
         B("In your code, the photo is the list of messages. The harness saves it to a file before each model call.",
           mark=["camera"], notes=[["tl1", "the messages, saved before each call", "mint"]]),
         B("The save also holds the number of calls and the tokens. Such a save is a checkpoint.",
           mark=["camera"], notes=[["tl2", "checkpoint: a saved state of a run", "ink"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "The resume started at call 2, not call 1",
     "base": {"show": ["camera"], "names": "code", "orders": ["2", "3", "4"], "dish": "2", "rows": 5},
     "beats": [
         B("We stopped a run with a limit of one step. Then we resumed it from the save.",
           mark=["camera"], move=[["cr", "write", 300]]),
         B("In 3 of 3 tries, the resume never ran call 1 again.",
           "In three of three tries, the resume never ran call one again.",
           mark=["rail"], notes=[["tr1", "3 of 3: call 1 never ran again", "mint"]]),
         B("A crash test killed the run at call 2. The resume started at call 2 in 5 of 5 runs.",
           "A crash test killed the run at call two. The resume started at call two in five of five runs.",
           mark=["ben"], notes=[["tr2", "crash at call 2: resumed there, 5 of 5", "mint"]]),
         B("On this Mac, a run stops after one call. The resume starts at call two, and reads the bill.",
           mark=["book"], panel="resume"),
         B("A resume can still stop early and make up an amount. So check the answer too.",
           mark=["book"], panel="resume"),
     ]},
    {"part": 3, "beat": "PAIN + MORAL", "title": "A crash in a step runs that step again",
     "base": {"show": ["camera"], "names": by("story", "code"), "orders": ["2", "3", "4"], "dish": "2", "rows": 5},
     "beats": [
         B("A dish that is on the stove at the crash starts again.",
           mark=["ben"]),
         B("Our save comes before the model call. So a kill during a tool call repeats that model call and its tools.",
           mark=["camera"], notes=[["tr1", "a crash repeats its step", "danger"]], move=[["bp", "msg", 300]]),
         B("So make each tool safe to run two times. A read tool is safe.",
           mark=["phone"], notes=[["tl1", "each tool: safe to run two times", "mint"]]),
         B("A payment tool needs an idempotency key. The lesson Errors, retries, rate limits shows how.",
           "A payment tool needs an idem potency key. The lesson Errors, retries, rate limits shows how.",
           mark=["phone"], notes=[["tl2", "payment tool: an idempotency key", "ink"]]),
         B("LangGraph saves a checkpoint after each step. Temporal saves each step for you, as the lesson Durable agents with Temporal shows.",
           "Lang Graph saves a checkpoint after each step. Temporal saves each step for you, as the lesson Durable agents with Temporal shows.",
           mark=["camera"], notes=[["br1", "frameworks save a checkpoint too", "violet"]]),
     ]},
    # ---------------- part 5: break it on purpose, more than one time
    {"part": 4, "beat": "TURN + SHOW", "title": "Break each part on purpose, more than one time",
     "base": {"show": ["clock", "camera"], "names": by("story", "code"), "phone": by("up", "down"), "timer": by(.99, .4), "rows": 6},
     "beats": [
         B("Now and then, Anna unplugs the phone on purpose. She checks that the timer still rings.",
           mark=["anna", "phone"], move=[["bp", "kill", 300]]),
         B("That is fault injection: a test that breaks a part on purpose, to check that the right guard fires.",
           mark=["anna"], notes=[["tl1", "fault injection: break it on purpose", "ink"]]),
         B("The lab makes 6 faults, and it runs each fault 5 times on the small model.",
           "The lab makes six faults, and it runs each fault five times on the small model.",
           mark=["book"], notes=[["tl2", "6 faults, 5 runs each", "violet"]], move=[["ak", "write", 300]]),
         B("Each guard fired in four or five of five runs. The silent empty ok left no mark.",
           mark=["book"], panel="grid"),
         B("In the fifth hang run, the model did not call the payment tool. So the timer had nothing to stop.",
           mark=["book"], panel="grid"),
     ]},
    {"part": 4, "beat": "LIMIT", "title": "Two invented amounts came from the model",
     "base": {"show": ["clock", "camera"], "names": "code", "rows": 6},
     "beats": [
         B("Two answers had an amount that no tool gave, one in the hang row and one in the crash row.",
           mark=["ben"], notes=[["tr1", "2 invented amounts: hang, crash", "danger"]]),
         B("The faults did not cause them. The model guessed, and only a check of the answer finds a guess.",
           mark=["ben"], notes=[["tr2", "only a check of the answer finds it", "ink"]]),
         B("Loops are the failure that research measured best. In one study, step repetition was 15.7% of the failures.",
           "Loops are the failure that research measured best. In one study, step repetition was fifteen point seven percent of the failures.",
           mark=["book"], notes=[["tl1", "study: repeated steps, 15.7% of failures", "violet"]]),
         B("Weak models loop more, and a small local model is in that group. So keep the step limit and the repeat check.",
           mark=["anna"], notes=[["tl2", "keep the step limit and the repeat check", "mint"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "The same guest gets a clear answer",
     "base": {"show": ["clock"], "names": "story", "phone": by("up", "down"), "timer": by(.6, .99), "fnote": by(False, True), "rows": 4},
     "beats": [
         B("Back to the kitchen. The supplier picks up the phone, and says nothing again.",
           mark=["phone"], move=[["bp", "msg", 300]]),
         B("After five seconds, the timer rings. Ben tells the guest at once that the supplier gave no answer.",
           mark=["clock", "guest"], bubble=["ben", "Ben", "Sorry, the supplier gave no answer. No fish tonight.", "good"]),
         B("In your code, find each tool call with no time limit. Then run the fault test after each change, as you run your unit tests.",
           mark=["anna"], notes=[["br1", "find each tool call with no limit", "ink"]]),
     ]},
]

STORY = {
    "slug": "w08d12-concept", "lesson": "w08d12", "kind": "concept",
    "title": "Harness engineering: the code around the agent loop",
    "claim": "The model picks the steps, and the harness decides how a run ends: a limit on each tool, a loud FAILED, a saved state, and faults made on purpose.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w08d12.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
