#!/usr/bin/env python3
"""The concept video of w10d1, "Tracing": writes redo/content/concept/w10d1.json (plan: redo/CONCEPT-VIDEOS.md,
second group).

The plan:
- The place: the floor of the lesson stage. The bill-pay bot in the middle, the customer, the model, the docs shelf,
  and a ledger at the right that gets one stamp for each step, like a parcel with a stamp at each desk.
- The people: Maya, a customer who asks about the late fee; you, the engineer on call; the bot and the model.
- The stake: the bot tells Maya a late fee of $25, and the docs say $30. A wrong answer looks just like a right one,
  so nothing tells you why, and the same mistake waits for the next customer.
- The steps of the idea: a wrong answer looks like a success; a trace and its spans; the parts of a span and the real
  span; the shared names; where traces go; prompt text (opt in, then mask); read a trace top-down; the first wrong step
  in a real run; a few numbers and alerts; how to do it on your Mac.
- The first fix that fails: read the HTTP log and the averages of the hour. They say 200 OK in two seconds and show
  nothing about the step that went wrong.
- The turn: record each step as a span under one parent, and read the trace top-down to find the first step that went
  wrong.
- The cost or the limit: a captured prompt copies card numbers into the trace store; the GenAI names can still change;
  a metric notices a change but cannot explain it.
- The return: the trace shows an old copy of the fee page; you archive it, add an eval case, and the bot says $30.

Real panels: the worked example (the trace tree, the retrieval span and the eval case) and the tables are copied from
the lesson text (content/w10d1.json). The runs of w10/trace_demo.py, w10/trace_view.py and w10/monitor.py are lab runs
on the test Mac with qwen3.5:4b on Ollama, run on copies of the lab files in a scratch folder so that the labs folder
stays as it is (output copied, lines left out). Numbers from those runs that are not in the lesson (span times such as
2657.7 ms and 3244.7 ms, token counts such as 53, 33, 49, 22, the span ids) are lab runs on the test Mac; the voice does
not say them. The figures are in redo/videos/concept/w10d1.figs.js.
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
    "records": {"title": "Three records of the same request", "kind": "table", "label": "Side by side", "alone": True,
                "src": "lesson part 1 and the guess",
                "head": ["Record", "What it shows", "Shows the cause?"],
                "rows": [["HTTP log", "200 OK in two seconds", "No: a wrong answer looks fine"],
                         ["Averages of the hour", "latency and error rate", "No: one request hides in them"],
                         ["Trace of the request", "each step, its chunks and calls", "Yes: the first step that went wrong"]]},
    "spans": {"title": "One bot question as a trace", "kind": "figure", "kindof": "chart", "fig": "spans", "alone": True,
              "src": "lesson part 1: 2.1 s = 0.3 + 0.1 + 1.7"},
    "span": {"title": "What a span records", "kind": "figure", "kindof": "anatomy", "fig": "span", "alone": True,
             "src": "lesson part 1"},
    "realspan": {"title": "w10/traces.jsonl, the newest chat span", "kind": "output",
                 "src": "lab run on the test Mac: w10/trace_demo.py, then the newest chat span as JSON (fields left out)",
                 "lines": ["\"name\": \"chat qwen3.5:4b\",",
                           "\"parent_id\": \"7e071dd0\",",
                           "\"gen_ai.operation.name\": \"chat\",",
                           "\"gen_ai.provider.name\": \"ollama\",",
                           "\"gen_ai.usage.input_tokens\": 49,",
                           "\"gen_ai.usage.output_tokens\": 22,",
                           "\"status\": \"ok\",",
                           "\"ms\": 3244.7"]},
    "names": {"title": "The OpenTelemetry GenAI names", "kind": "figure", "kindof": "anatomy", "fig": "names", "alone": True,
              "src": "lesson part 2"},
    "backends": {"title": "Where traces go", "kind": "figure", "kindof": "flow", "fig": "backends", "alone": True,
                 "src": "lesson part 4"},
    "card": {"title": "A card number in a trace", "kind": "output",
             "src": "lab run on the test Mac (scratch copy of the lab files): the try box of part 3",
             "lines": ["$ uv run python w10/trace_demo.py \"Was card 4111 1111 1111 1111 charged twice?\"",
                       "$ grep -c \"4111 1111\" w10/traces.jsonl",
                       "2"]},
    "defaults": {"title": "Content capture, by default", "kind": "table", "label": "Side by side", "alone": True,
                 "src": "lesson part 3",
                 "head": ["Library or standard", "Prompt and reply text"],
                 "rows": [["Spring AI", "off, and its docs warn"],
                          ["Quarkus Langfuse extension", "on: prompt, completion, tool arguments"],
                          ["OpenTelemetry conventions", "off unless you opt in"],
                          ["Your payments platform", "token counts and ids; text only masked"]]},
    "tree": {"title": "The trace of the late-fee question", "kind": "output",
             "src": "lesson worked example (trace_view.py output, copied from the lesson)",
             "lines": ["trace 3c9e1f20a7d4: 4 spans",
                       "invoke_agent answer  2984.6 ms  ok",
                       "  chat standalone  0.1 ms  ok",
                       "  retrieval gate1  91.3 ms  ok",
                       "  chat generate  2890.8 ms  ok"]},
    "chunk": {"title": "w10/traces.jsonl, the retrieval span", "kind": "output",
              "src": "lesson worked example (copied from the lesson)",
              "lines": ["name:   retrieval gate1",
                        "status: ok",
                        "output: [[{\"id\": 12, \"source\": \"late-fees-2025.md\", \"heading\": \"Fee amount\",",
                        "           \"text\": \"The late fee is $25 for any payment ...\"}, ...], 0.71]"]},
    "view": {"title": "w10/trace_view.py", "kind": "output",
             "src": "lab run on the test Mac (qwen3.5:4b, Ollama): the two traces of w10/trace_demo.py",
             "lines": ["$ uv run python w10/trace_view.py",
                       "invoke_agent answer  2657.7 ms  ok",
                       "  execute_tool get_payment_status  0.0 ms  ok",
                       "  chat qwen3.5:4b  2656.7 ms  ok  53 in / 33 out  $0.0",
                       "invoke_agent answer  3245.5 ms  ok",
                       "  execute_tool get_payment_status  0.0 ms  error  (KeyError)",
                       "  chat qwen3.5:4b  3244.7 ms  ok  49 in / 22 out  $0.0"]},
    "dash": {"title": "A small dashboard", "kind": "table", "label": "Checklist", "alone": True,
             "src": "lesson part 6",
             "head": ["Panel", "What to watch"],
             "rows": [["Quality", "judge pass rate on live traffic"],
                      ["Refusals and errors", "share of refusals, failures, guardrail trips"],
                      ["Latency", "p95 and the time to first token"],
                      ["Cost and tokens", "cost per request, tokens in and out"],
                      ["User feedback", "thumbs down per rated reply"]]},
    "drift": {"title": "Drift: the same name, a new model", "kind": "figure", "kindof": "chart", "fig": "drift", "alone": True,
              "src": "lesson part 6 (the 2023 study)"},
    "monitor": {"title": "w10/monitor.py", "kind": "output",
                "src": "lab run on the test Mac (scratch copy; the fake log of the lab): the ALERT lines",
                "lines": ["$ uv run python w10/monitor.py",
                          "ALERT judge_pass moved -13.0 points (limit -5)",
                          "ALERT refusal moved +7.7 points (limit +5)",
                          "ALERT thumbs_down moved +25.6 points (limit +5)",
                          "ALERT cost changed +82% (limit +/-25%)",
                          "ALERT out_words changed +82% (limit +/-30%)"]},
    "cmd": {"title": "Terminal, in the labs folder", "kind": "output", "label": "Run it",
            "src": "lesson try box of part 1: the commands that the learner runs",
            "lines": ["$ ollama list            # qwen3.5:4b",
                      "$ uv run python w10/trace_demo.py",
                      "$ uv run python w10/trace_view.py"]},
    "code": {"title": "w10/trace_demo.py", "kind": "code",
             "src": "copied from the lab file: one decorator on each step",
             "lines": ["@traced(\"execute_tool\")",
                       "def get_payment_status(payment_id):",
                       "...",
                       "@traced(\"chat\")",
                       "def call_model(messages):",
                       "...",
                       "@traced(\"invoke_agent\")",
                       "def answer(question, payment_id):"]},
    "parent": {"title": "w10/tracer.py", "kind": "code",
               "src": "copied from the lab file: how a span finds its parent",
               "lines": ["parent = _current.get()",
                         "span = {\"trace_id\": parent[\"trace_id\"] if parent else uuid.uuid4().hex[:12],",
                         "        \"span_id\": uuid.uuid4().hex[:8], \"parent_id\": parent[\"span_id\"] if parent else None,",
                         "        \"name\": f\"{operation} {fn.__name__}\", \"start\": time.time(),"]},
    "case": {"title": "A new case in the eval test set", "kind": "code",
             "src": "lesson worked example (copied from the lesson)",
             "lines": ["{\"id\": \"late-fee-stale\", \"question\": \"whats the late fee now\", \"type\": \"answer\",",
                       " \"must_include\": [\"$30\"], \"expected_sources\": [\"late-fees.md > Fee amount\"], \"tags\": [\"fees\"]}"]},
}

STEPS = [
    # ---------------- part 1: one request, many steps
    {"part": 0, "beat": "QUESTION", "title": "A wrong answer looks like a success",
     "base": {"led": "HTTP log: 200 OK", "rows": 1},
     "beats": [
         B("Maya asks the bill-pay bot about the late fee.",
           mark=["user"], move=[["ua", "req", 0]], bubble=["user", "Maya", "How much is the late fee now?", "ask"]),
         B("The bot answers at once. The late fee is $25.",
           "The bot answers at once. The late fee is twenty-five dollars.",
           mark=["app"], move=[["ad", "msg", 0], ["ad", "back", 1000, "back"], ["am", "msg", 2000], ["am", "back", 3000, "back"], ["ua", "back", 4000, "back"]],
           bubble=["bot", "Bot", "The late fee is $25.", "bad"], notes=[["l1", "the bot: the late fee is $25", "danger"]]),
         B("But your docs say $30. So the answer is wrong.",
           "But your docs say thirty dollars. So the answer is wrong.",
           mark=["docs"], notes=[["l2", "the docs: the late fee is $30", "mint"]]),
         B("You open the server log. It says 200 OK in 2 seconds, and nothing more.",
           "You open the server log. It says two hundred O K in two seconds, and nothing more.",
           mark=["led"], move=[["al", "mine", 0]], notes=[["r1", "the log: 200 OK in 2 seconds", "sand"]]),
     ]},
    {"part": 0, "beat": "OBVIOUS FIX", "title": "The log and the averages show no cause",
     "base": {"led": "HTTP log: 200 OK", "rows": 1},
     "beats": [
         B("Failures in an LLM app are quiet like this. A wrong answer looks just like a right one.",
           mark=["led"], notes=[["l1", "a wrong answer looks like a right one", "danger"]]),
         B("The HTTP log says that the request worked. It says nothing about why the answer is wrong.", panel="records", row=0),
         B("The average latency and error rate of the hour look normal too. One bad request hides in them.", panel="records", row=1),
         B("You need a record of every step that the request took, and not only the final answer.", panel="records", row=2),
     ]},
    {"part": 0, "beat": "TURN + NAME", "title": "A stamp at each desk: the trace",
     "base": {"led": by("trace: one stamp", "trace: one stamp", "trace: 4 spans", "trace: 4 spans"), "rows": by(1, 1, 4, 4), "fresh": by(False, False, True, False)},
     "beats": [
         B("Think of a parcel. Each desk that handles it adds a stamp, with a time and a place.",
           mark=["led"], move=[["al", "mine", 0]], notes=[["l1", "a parcel: a stamp at each desk", "violet"]]),
         B("When a parcel goes to the wrong door, the stamps show the first desk with a mistake.",
           mark=["led"], notes=[["l2", "read the stamps in order", "sand"]]),
         B("In your code, that record is a trace. It follows one request as it moves through your system.",
           mark=["led"], move=[["am", "msg", 0], ["ad", "msg", 1000], ["am", "msg", 2000], ["al", "mine", 3000]], notes=[["r1", "a trace: one request", "violet"]]),
         B("Each step inside the trace is a span. Unlike a parcel route, the spans make a tree.",
           mark=["led"], notes=[["r2", "a span: one step", "violet"], ["r3", "the spans make a tree", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "One question became four spans",
     "base": {"led": "trace: 4 spans", "rows": 4},
     "beats": [
         B("Here one bot question took 2.1 seconds. The span named answer is the parent of the other three.",
           "Here one bot question took two point one seconds. The span named answer is the parent of the other three.",
           panel="spans"),
         B("A rewrite call took 0.3 seconds, and the search took 0.1 seconds.",
           "A rewrite call took zero point three seconds, and the search took zero point one seconds.",
           panel="spans"),
         B("The chat call that writes the reply took 1.7 seconds, most of the time.",
           "The chat call that writes the reply took one point seven seconds, most of the time.",
           panel="spans"),
         B("All the spans of one request share one trace id, so they stay together.", panel="spans"),
     ]},
    {"part": 0, "beat": "ANATOMY", "title": "What one span records",
     "base": {"led": "trace: 4 spans", "rows": 4},
     "beats": [
         B("Every span has a name and a parent, a start and a duration, and a status with the error type.",
           panel="span"),
         B("A model span adds the model and the provider, and the tokens in and out. The prompt and the reply go in only if you choose.",
           panel="span"),
         B("Your code opens a span when a step starts. A span that opens while another is still open becomes its child.",
           panel="parent"),
         B("This is a real chat span from the lab on the test Mac. It names its parent, the model, the provider and the tokens.",
           panel="realspan"),
     ]},
    # ---------------- part 2: shared names
    {"part": 1, "beat": "NAME", "title": "Shared names that every tool reads",
     "base": {"led": "trace: 4 spans", "rows": 4},
     "beats": [
         B("OpenTelemetry is the open standard for traces. Its GenAI conventions give AI spans the same names in every tool.",
           panel="names"),
         B("A model span must carry the operation name and the provider name.", panel="names"),
         B("The conventions also recommend the model and the input and output token counts.", panel="names"),
         B("The cost field of the lab tracer is its own field. No backend knows what it means.", panel="names"),
         B("Every GenAI name is still at Development status, and the conventions moved to their own repo. So link the repo, and do not pin a version.",
           panel="names"),
     ]},
    {"part": 1, "beat": "MAP", "title": "Spans go to a backend over OTLP",
     "base": {"led": "traces.jsonl", "rows": 4},
     "beats": [
         B("On your laptop, the lab tracer writes spans to a JSONL file, with one JSON record per line.",
           mark=["led"], move=[["al", "mine", 0], ["al", "mine", 600]], notes=[["r1", "tracer.py: traces.jsonl", "ink"]]),
         B("In a team, you send spans to a shared backend over OTLP, the wire format of OpenTelemetry.",
           panel="backends"),
         B("Phoenix runs in a container on your Mac and shows a trace UI.", panel="backends"),
         B("Langfuse takes OTLP over HTTP only. A gRPC exporter sends nothing that Langfuse can read.", panel="backends"),
         B("Without the ingestion version header, traces can arrive up to 10 minutes late. LangSmith wants its API key in a header.",
           "Without the ingestion version header, traces can arrive up to ten minutes late. LangSmith wants its A P I key in a header.",
           panel="backends"),
     ]},
    # ---------------- part 3: prompt text
    {"part": 2, "beat": "PAIN", "title": "A captured prompt keeps card numbers",
     "base": {"led": by("trace: 3 spans", "trace: card number inside"), "rows": 3, "card": True, "ledBad": by(False, True)},
     "beats": [
         B("The biggest choice in tracing is whether to record the text of the prompt and the reply.",
           mark=["led"], notes=[["l1", "capture on: prompts and replies kept", "sand"]]),
         B("A customer types a card number into a question. The tracer records the text, so the number lands in the trace.",
           mark=["card", "led"], move=[["ua", "poison", 0], ["am", "poison", 1000], ["al", "poison", 2000]],
           notes=[["l2", "the card number: in 2 spans", "danger"]]),
         B("On the test Mac, two spans kept the full number: the agent span and the chat span.", panel="card"),
     ]},
    {"part": 2, "beat": "MORAL", "title": "Record text only after you mask it",
     "base": {"led": "trace: 3 spans", "rows": 3},
     "beats": [
         B("Defaults differ across frameworks, and this trips many teams up.", panel="defaults"),
         B("Spring AI keeps prompt logging off. The Quarkus Langfuse extension turns capture on for you.", panel="defaults", row=[0, 1]),
         B("The OpenTelemetry conventions keep content off unless you opt in.", panel="defaults", row=2),
         B("So decide on purpose. Always record token counts and ids, and record text only after you mask it.", panel="defaults", row=3),
     ]},
    # ---------------- part 4: read traces like a reviewer
    {"part": 3, "beat": "SHOW", "title": "Read Maya's trace from the top",
     "base": {"led": "trace: 4 spans, all ok", "rows": 4},
     "beats": [
         B("Back to the late fee. You print the trace of Maya's question as a tree.", panel="tree"),
         B("Every span says ok. That is normal for LLM bugs, because nothing crashed.", panel="tree"),
         B("So read top-down, and look for the first span that seems wrong. Start with retrieval, because an answer is only as good as its chunks.",
           mark=["docs", "led"], move=[["ad", "msg", 0], ["ad", "back", 1000, "back"]], notes=[["l1", "read top-down: retrieval first", "violet"]]),
         B("The top chunk comes from an old copy of the fee page. It says $25.",
           "The top chunk comes from an old copy of the fee page. It says twenty-five dollars.",
           panel="chunk"),
         B("The model only quoted the chunk that it got. So this is a data problem, and a prompt change does not fix it.",
           panel="chunk"),
     ]},
    {"part": 3, "beat": "SHOW", "title": "The first step that went wrong",
     "base": {"led": "trace: 3 spans", "rows": 3},
     "beats": [
         B("The lab shows a second kind of failure. One request asks about a payment id that does not exist.",
           mark=["app"], move=[["ua", "req", 0]]),
         B("The tool span ends with an error. Then the chat span still runs, and it says ok.", panel="view"),
         B("An HTTP log shows only a fast 200. The trace shows the order: the tool failed first, and the model answered anyway.",
           "An H T T P log shows only a fast two hundred. The trace shows the order: the tool failed first, and the model answered anyway.",
           panel="view"),
         B("Ask three questions of each trace. Which span went wrong first, what did it receive, and where did the time and tokens go?",
           mark=["led"], notes=[["l1", "1. which span went wrong first?", "ink"], ["l2", "2. what did it receive?", "ink"], ["l3", "3. where did time and tokens go?", "ink"]]),
     ]},
    # ---------------- part 5: watch a few numbers
    {"part": 4, "beat": "MAP", "title": "Metrics notice a change, traces explain it",
     "base": {"led": "a store of traces", "rows": 6},
     "beats": [
         B("A trace explains one request. Monitoring watches all of them, so you notice when something changes.", panel="dash"),
         B("Watch the pass rate of your judges on live traffic, and the share of refusals and errors.", panel="dash", row=[0, 1]),
         B("Watch the latency, the cost and the tokens.", panel="dash", row=[2, 3]),
         B("And watch the thumbs down from your users. Each of these numbers earns a panel.", panel="dash", row=4),
     ]},
    {"part": 4, "beat": "PAIN", "title": "Drift: alert on a change from a baseline",
     "base": {"led": "a store of traces", "rows": 6},
     "beats": [
         B("Also watch for drift. A provider can update the model behind the same name.", panel="drift"),
         B("In one study, the accuracy of GPT-4 on one task fell from 84% to 51% between March and June.",
           "In one study, the accuracy of G P T four on one task fell from eighty-four to fifty-one percent between March and June.",
           panel="drift"),
         B("So compare each number with a baseline, and alert only on a real change that users feel.", panel="monitor"),
         B("The monitor lab compares the last of eight fake periods with the seven before. The judge pass rate fell 13 points, and the cost rose 82%.",
           "The monitor lab compares the last of eight fake periods with the seven before. The judge pass rate fell thirteen points, and the cost rose eighty-two percent.",
           panel="monitor"),
         B("Treat the limits as a start. Tune them until alerts are rare and real.", panel="monitor"),
     ]},
    # ---------------- how to do it
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"led": "traces.jsonl", "rows": 4},
     "beats": [
         B("Start Ollama with the small Qwen model. Then run the trace demo, and print the trees.", panel="cmd"),
         B("The demo puts one decorator on each step. The decorator writes one span when the step ends.", panel="code"),
         B("The tool step is an execute tool span, the model call is a chat span, and the agent is the parent.",
           "The tool step is an execute tool span, the model call is a chat span, and the agent is the parent.",
           panel="code"),
         B("The output shows two trees. The second one has the error span, and you can find it in a few seconds.", panel="view"),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Fix the cause, then lock it in",
     "base": {"led": "trace: 4 spans, all ok", "rows": 4, "docs": by("docs: an old fee page inside", "The docs", "The docs"), "docsBad": by(True, False, False)},
     "beats": [
         B("Back to Maya. You archive the old fee page, and you run the ingest again.",
           mark=["docs"], move=[["ad", "msg", 0]], notes=[["l1", "archive the old file", "mint"]]),
         B("Then you add her question to your eval test set, so a stale doc fails a test and not a customer.", panel="case"),
         B("Maya asks again. The retrieval span now shows the current fee page, and the bot says $30.",
           "Maya asks again. The retrieval span now shows the current fee page, and the bot says thirty dollars.",
           mark=["app", "docs"], move=[["ad", "msg", 0], ["ad", "back", 1000, "back"], ["ua", "back", 2000, "back"]],
           bubble=["bot", "Bot", "The late fee is $30.", "good"], notes=[["r1", "the bot: $30", "mint"]]),
     ]},
]

STORY = {
    "slug": "w10d1-concept", "lesson": "w10d1", "kind": "concept",
    "title": "Tracing",
    "claim": "A wrong answer looks like a success, so record each step as a span and read the trace top-down to find the first step that went wrong.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w10d1.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
