#!/usr/bin/env python3
"""The concept video of w01d5, "Agents in one picture": writes redo/content/concept/w01d5.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the support bot of a bill-pay app, on a Tuesday afternoon. The same floor as the lesson stage: the
  customer, your app, the LLM, the tool get_payment_status and the payments database; a permission check in front of
  the tool in the later steps, and an MCP server in its place at the end.
- The people: Leo, a customer whose payment P-1003 failed, and Nina, the manager who asks for an agent at the Friday
  meeting. You build the bot.
- The stake: the bot says "Your payment is probably fine". The payment failed an hour ago.
- The steps of the idea: the live data that no doc holds; the tool with its three parts and the five steps of one
  exchange; the loop that asks again (an agent); the error that adds up over steps; workflow or agent; the guard in
  front of each action; MCP, one plug for many tools (the five parts of the lesson, in order).
- The first fix that fails: a prompt line "Never refund a payment that the user does not own". Text can talk a model
  out of a prompt rule.
- The turn: the model only writes a request, and your code decides what runs. Check permissions in code, before the
  tool runs.
- The cost or the limit: each turn sends the whole history again, so the cost grows faster than the turns; five steps
  that are each right 90% of the time are all right only 59% of the time; MCP moves messages and enforces no security.
- The return: Tuesday again, and the bot asks your code for the fact. In your code, find every function that a model
  can trigger, and find where its permission check lives.

Real panels: each line is copied from the lesson text (content/w01d5.json) or from a lab run on the 32 GB test Mac
(labs/w01/agent_toy.py, the same file with the three-payment question of the lesson, labs/w01/workflow_toy.py, all on
qwen3.5:4b). A line can be shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

HUB = ["cust", "app", "llm"]
TOOLS = ["tool", "db"]
ALL = HUB + TOOLS


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "schema": {"title": "w01/agent_toy.py", "kind": "code",
               "src": "labs/w01/agent_toy.py, the TOOLS list (lesson code box), the outer lines left out",
               "lines": ['"name": "get_payment_status",',
                         '"description": "Look up the status of one bill payment by its ID, like P-1001.",',
                         '"parameters": {',
                         '    "type": "object",',
                         '    "properties": {"payment_id": {"type": "string"}},',
                         '    "required": ["payment_id"],',
                         "},"]},
    "trace": {"title": "Trace a two-tool run by hand", "kind": "output",
              "src": "lesson worked example, steps 1, 2 and 4",
              "lines": ["tools: get_payment_status(payment_id), get_due_date(account_id)",
                        "user:  Did payment P-1003 go through, and when is my next bill due?",
                        "",
                        'model -> tool call: get_payment_status {"payment_id": "P-1003"}',
                        'code  -> runs it, gets "failed: card expired"',
                        "",
                        'model -> tool call: get_due_date {"account_id": "A-1"}   (invented)',
                        'code  -> "not found"']},
    "one": {"title": "w01/agent_toy.py", "kind": "output",
            "src": "labs/w01/agent_toy.py, run on the test Mac with qwen3.5:4b; lesson part 1 try box",
            "lines": ["$ uv run python w01/agent_toy.py",
                      "turn 1: sent 1 messages, 298 input tokens",
                      "   get_payment_status({'payment_id': 'P-1003'}) returned 'failed: card expired'",
                      "turn 2: sent 3 messages, 348 input tokens",
                      "ANSWER: Payment P-1003 did not go through because your card has expired."]},
    "three": {"title": "w01/agent_toy.py · three payments", "kind": "output",
              "src": "labs/w01/agent_toy.py with QUESTION set to the lesson's \"Check P-1001, P-1002 and P-1003 for me.\", run on the test Mac (the lines of the answer left out); lesson part 2 try box",
              "lines": ["turn 1: sent 1 messages, 309 input tokens",
                        "   get_payment_status({'payment_id': 'P-1001'}) returned 'posted'",
                        "   get_payment_status({'payment_id': 'P-1002'}) returned 'pending'",
                        "   get_payment_status({'payment_id': 'P-1003'}) returned 'failed: card expired'",
                        "turn 2: sent 5 messages, 437 input tokens",
                        "ANSWER: Here are the statuses for your requested payment IDs:"]},
    "workflow": {"title": "w01/workflow_toy.py", "kind": "output",
                 "src": "labs/w01/workflow_toy.py, run on the test Mac with qwen3.5:4b; lesson part 3 try box",
                 "lines": ["$ uv run python w01/workflow_toy.py",
                           "status: failed: card expired",
                           "ANSWER: Payment P-1003 failed because the card was expired.",
                           "model calls: 1, input tokens: 50"]},
}

STEPS = [
    # ---------------- part 1: a bot that cannot look it up
    {"part": 0, "beat": "QUESTION", "title": "The bot says probably fine, the payment failed",
     "base": {"show": HUB + ["docs"], "llm": "LLM"},
     "beats": [
         B("It is Tuesday afternoon. Leo writes to your support bot: Did payment P-1003 go through?",
           "It is Tuesday afternoon. Leo writes to your support bot: did payment P ten oh three go through?",
           mark=["cust"], bubble=["cust", "Leo", "Did payment P-1003 go through?"], move=[["ca", "req", 0]]),
         B("The bot searches the policy docs first. They explain late fees and refunds, and they say nothing about P-1003.",
           "The bot searches the policy docs first. They explain late fees and refunds, and they say nothing about P ten oh three.",
           mark=["docs"], move=[["da", "write", 0], ["al", "req", 1100]]),
         B("So the bot answers: Your payment is probably fine.",
           mark=["llm"], bubble=["bot", "Bot", "Your payment is probably fine.", "bad"], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
         B("The payment failed an hour ago.",
           mark=["llm"], notes=[["r1", "P-1003: failed an hour ago", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "Live data needs a tool",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("The status of a payment is live data. It sits in your payments database, and it changes every minute.",
           mark=["db"], notes=[["l1", "live data: changes every minute", "mint"]]),
         B("A model only writes text. It cannot open a database, so alone, it can only guess.",
           mark=["llm"], notes=[["l2", "a model only writes text", "danger"]]),
         B("The fix is tool calling. Your code describes a function, and the model can ask your code to run it.",
           mark=["tool"], notes=[["r1", "tool calling: the model asks", "ink"]]),
         B("Each tool has three parts: a name, a description in plain words, and an input schema.",
           mark=["tool"], notes=[["r2", "name · description · schema", "mint"]]),
         B("The schema uses JSON Schema. It says that payment_id is a required string.",
           "The schema uses jason schema. It says that payment I D is a required string.",
           mark=["tool"], panel="schema"),
     ]},
    {"part": 0, "beat": "MAP", "title": "One exchange in five steps",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("First, your code sends the question and the list of tools to the model.",
           mark=["app"], notes=[["l1", "1. question + tools", "mint"]], move=[["al", "req", 0]]),
         B("Second, the model replies with a tool call: the name get_payment_status and the payment ID.",
           "Second, the model replies with a tool call: the name get payment status, and the payment I D.",
           mark=["llm"], notes=[["l2", "2. tool call: get_payment_status", "mint"]], move=[["al", "back", 0, "back"]]),
         B("Third, your code runs the real function. It gets: failed, card expired.",
           mark=["tool"], notes=[["r1", "3. code runs it: \"failed: card expired\"", "mint"]], move=[["at", "req", 0], ["td", "req", 900], ["td", "back", 1800, "back"]]),
         B("Fourth, your code sends the result back in a message with the role tool.",
           mark=["app"], notes=[["r2", "4. result: a message, role tool", "mint"]], move=[["al", "msg", 0]]),
         B("Fifth, the model reads the result and answers, or it asks for another tool.",
           mark=["llm"], bubble=["bot", "Bot", "Payment P-1003 failed: the card expired.", "good"], move=[["al", "back", 0, "back"], ["ca", "back", 1000, "back"]]),
     ]},
    {"part": 0, "beat": "BREAK + MORAL", "title": "The model writes a request, your code runs it",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("Perhaps you think that the model runs your function, so look at the third step again. Your code runs it.",
           mark=["app"], notes=[["l1", "your code runs the tool", "ink"]]),
         B("The tool call is still the next-token loop. The API turns that text into a structured field for your code.",
           "The tool call is still the next-token loop. The A P I turns that text into a structured field for your code.",
           mark=["llm"], notes=[["l2", "a tool call: text in a set format", "mint"]]),
         B("So a tool call is like an RPC request that arrives at your service. Your service decides whether to run it.",
           "So a tool call is like an R P C request that arrives at your service. Your service decides whether to run it.",
           mark=["app"], notes=[["r1", "like an RPC request", "sand"]]),
         B("The model sees only the name, the description and the schema. Write them for a reader who knows nothing else.",
           mark=["tool"], notes=[["r2", "the model never sees your code", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The local model calls the tool",
     "base": {"show": ALL, "llm": "Local model (Ollama)"},
     "beats": [
         B("The lab asks the local model why payment P-1003 did not go through.",
           "The lab asks the local model why payment P ten oh three did not go through.",
           mark=["app"], move=[["al", "req", 0]]),
         B("On the first turn, the model asks for the tool, and your code returns: failed, card expired.",
           mark=["tool"], panel="one"),
         B("On the second turn, the model reads the result and gives the answer.",
           mark=["llm"], panel="one"),
     ]},
    # ---------------- part 2: a loop that asks again
    {"part": 1, "beat": "PAIN", "title": "Three payments need a loop",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("Now a busier customer writes: Check P-1001, P-1002 and P-1003 for me.",
           "Now a busier customer writes: check P ten oh one, P ten oh two, and P ten oh three for me.",
           mark=["cust"], bubble=["cust", "Leo", "Check P-1001, P-1002 and P-1003 for me."], move=[["ca", "req", 0]]),
         B("One tool call looks up one payment. So your code calls the model again after each result.",
           mark=["app"], move=[["al", "req", 0], ["al", "back", 1100, "back"]]),
         B("The loop is plain code: call the model. If the reply has no tool call, it is the final answer.",
           mark=["app"], notes=[["l1", "no tool call: the final answer", "mint"]]),
         B("If the reply asks for tools, run them, add the results to the messages, and go back.",
           mark=["tool"], notes=[["l2", "a tool call: run it, add, repeat", "mint"]], move=[["at", "req", 0], ["at", "back", 1100, "back"]]),
     ]},
    {"part": 1, "beat": "NAME", "title": "An agent runs tools in a loop",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("That is the whole trick, and now it gets its name. An LLM agent runs tools in a loop to achieve a goal.",
           mark=["llm"], notes=[["r1", "agent: tools in a loop, for a goal", "ink"]]),
         B("The short-term memory of the agent is the message list itself. It grows on every turn.",
           mark=["app"], notes=[["l1", "memory: the message list", "mint"]]),
         B("Each turn is a full model call that sends the whole history again. So the cost grows faster than the turns.",
           mark=["app"], notes=[["l2", "each turn resends the history", "danger"]], move=[["al", "msg", 0]]),
         B("The lab, with the question about three payments, shows it.",
           mark=["app"], panel="three"),
         B("The model asked for all three lookups in one turn. The second turn sent five messages and more input tokens.",
           "The model asked for all three lookups in one turn. The second turn sent five messages, and more input tokens.",
           mark=["app"], panel="three"),
     ]},
    {"part": 1, "beat": "PREDICT", "title": "Errors add up over the steps",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("A confused agent can call the same tool again and again. So cap the loop with a step limit and a cost budget.",
           mark=["app"], notes=[["l1", "cap it: a step limit, a budget", "ink"]], move=[["at", "req", 0], ["at", "req", 700], ["at", "req", 1400]]),
         B("Small local models also miss tool calls more often.",
           mark=["llm"], notes=[["l2", "small models: missed tool calls", "sand"]]),
         B("Errors also add up. Say each step is right 90 percent of the time, and the steps fail independently.",
           "Errors also add up. Say each step is right ninety percent of the time, and the steps fail independently.",
           mark=["llm"], notes=[["r1", "each step: right 90% of the time", "violet"]]),
         B("Make a guess. How often are five steps in a row all right?",
           mark=["llm"]),
     ]},
    {"part": 1, "beat": "SHOW + MORAL", "title": "Five good steps in a row: 59%",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("About 59 percent of the time. 0.9 to the fifth power is 0.59, and most people guess higher.",
           "About fifty-nine percent of the time. Zero point nine to the fifth power is zero point five nine, and most people guess higher.",
           mark=["llm"], notes=[["r1", "0.9 to the fifth power = 0.59", "danger"]]),
         B("So start with the simplest thing that works, often one model call.",
           mark=["app"], notes=[["l1", "start simple: one model call", "mint"]]),
         B("Add a loop only when you need one. The loop is flexible, and it is also slow, expensive and hard to predict.",
           mark=["app"], notes=[["l2", "a loop: only when you need one", "ink"]]),
     ]},
    # ---------------- part 3: workflow or agent
    {"part": 2, "beat": "OBVIOUS FIX", "title": "Everybody wants an agent",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("Picture the planning meeting on Friday. Nina wants a bot that answers: Why did my payment fail?",
           mark=["app"], notes=[["r2", "a bot for: why did my payment fail?", "sand"]]),
         B("Someone says: Let us build an agent. It sounds modern, and the room agrees.",
           mark=["llm"], notes=[["l1", "\"Let us build an agent.\"", "sand"]]),
         B("Stop there. The bot finds the payment ID, looks up the status, and writes one sentence.",
           "Stop there. The bot finds the payment I D, looks up the status, and writes one sentence.",
           mark=["app"], notes=[["l2", "find the ID · look up · one sentence", "mint"]]),
         B("You know every step before the customer asks.",
           mark=["app"], notes=[["r1", "every step known ahead", "ink"]]),
     ]},
    {"part": 2, "beat": "NAME + SHOW", "title": "If you can draw the flowchart, write a workflow",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("A workflow runs model calls and tools through code paths that you wrote. An agent lets the model choose its steps.",
           mark=["app"], notes=[["l1", "workflow: your code paths", "ink"], ["r1", "agent: the model chooses", "ink"]]),
         B("A workflow is cheaper, faster and easier to test. An agent is more flexible, and harder to predict.",
           mark=["app"], notes=[["l2", "workflow: cheaper, faster, testable", "mint"], ["r2", "agent: flexible, hard to predict", "sand"]]),
         B("A quick test: can you draw the flowchart before the user asks? If yes, write a workflow.",
           mark=["app"], notes=[["l1", "a flowchart ahead: a workflow", "ink"]]),
         B("The workflow version finds the ID with a regular expression and looks up the status in code. One model call writes the sentence.",
           mark=["app"], panel="workflow"),
         B("One model call, and a short prompt. There is no loop, and the model guesses nothing.",
           mark=["app"], panel="workflow"),
     ]},
    {"part": 2, "beat": "MAP", "title": "Most real systems are workflows",
     "base": {"show": ALL, "llm": "LLM"},
     "beats": [
         B("Real deployments lean the same way. A survey asked 495 enterprise decision makers in the US.",
           "Real deployments lean the same way. A survey asked four hundred ninety-five enterprise decision makers in the U S.",
           mark=["app"], notes=[["l1", "a survey: 495 decision makers", "mint"]]),
         B("Only 16 percent of the deployments that they described were true agents.",
           "Only sixteen percent of the deployments that they described were true agents.",
           mark=["llm"], notes=[["l2", "true agents: 16%", "sand"]]),
         B("Many good systems are mostly workflow, with a small agent inside one step.",
           mark=["app"], notes=[["r1", "mostly workflow, a small agent inside", "ink"]]),
         B("The trace of the worked example shows a weak spot of an agent. It can invent an input.",
           mark=["tool"], panel="trace"),
     ]},
    # ---------------- part 4: a guard in front of every action
    {"part": 3, "beat": "BREAK + OBVIOUS FIX", "title": "A prompt rule cannot guard a refund",
     "base": {"show": ALL, "llm": "LLM", "tool": "refund_payment"},
     "beats": [
         B("Next sprint, product asks for one more tool, refund_payment. Now the bot can move money.",
           "Next sprint, product asks for one more tool, refund payment. Now the bot can move money.",
           mark=["tool"], notes=[["l1", "a new tool: refund_payment", "ink"]]),
         B("A customer writes: Refund $5,000 on P-1002. That payment belongs to another customer.",
           "A customer writes: refund five thousand dollars on P ten oh two. That payment belongs to another customer.",
           mark=["cust"], bubble=["cust", "Leo", "Refund $5,000 on P-1002."], move=[["ca", "req", 0], ["al", "req", 1000]]),
         B("Your first reflex is a line in the system prompt: Never refund a payment that the user does not own.",
           mark=["app"], notes=[["l2", "prompt: never refund another user", "sand"]]),
         B("That line is only a request to the model. Text from a user or a document can talk a model out of it.",
           mark=["llm"], notes=[["r1", "a prompt rule: only a request", "danger"]], move=[["al", "back", 0, "back"], ["at", "req", 1000]]),
     ]},
    {"part": 3, "beat": "TURN + MORAL", "title": "Check permissions in code, never in the prompt",
     "base": {"show": ALL + ["gate"], "llm": "LLM", "tool": "refund_payment"},
     "beats": [
         B("Nobody can talk an if statement out of anything. So put a permission check in your code, in front of the tool.",
           mark=["gate"], notes=[["l1", "permission check: in code", "ink"]], move=[["ag", "req", 0]]),
         B("The refund for P-1002 stops at the check. The tool never runs.",
           "The refund for P ten oh two stops at the check. The tool never runs.",
           mark=["gate"], notes=[["l2", "P-1002: not your payment", "danger"]]),
         B("Give each tool the least power it needs. Ask a person to approve risky actions.",
           mark=["tool"], notes=[["r1", "least power · a person approves", "mint"]]),
         B("Make action tools idempotent, so a second identical call has no extra effect. Log every call, and check every input.",
           mark=["tool"], notes=[["r2", "idempotent · logged · inputs checked", "mint"]]),
         B("This list is your normal backend checklist. Tool design is API design for a caller that is fast and sometimes wrong.",
           "This list is your normal backend checklist. Tool design is A P I design for a caller that is fast and sometimes wrong.",
           mark=["gate"]),
     ]},
    # ---------------- part 5: MCP, one plug for many tools
    {"part": 4, "beat": "NAME + MAP", "title": "MCP: one server for many apps",
     "base": {"show": ["app", "llm", "srv", "tool", "db"], "llm": "LLM"},
     "beats": [
         B("A month later, two more apps want your payment tools. Three apps and three tools need nine pieces of glue code.",
           mark=["app"], notes=[["l1", "3 apps × 3 tools: nine pieces of glue", "danger"]]),
         B("MCP, the Model Context Protocol, is an open standard for that plug. You write one MCP server that offers your tools.",
           "M C P, the Model Context Protocol, is an open standard for that plug. You write one M C P server that offers your tools.",
           mark=["srv"], notes=[["l2", "MCP: one server, any app", "ink"]]),
         B("The host is the app that the user works in. A client is a connector inside the host, one for each server.",
           mark=["app"], notes=[["r1", "host: the app · client: its connector", "mint"]]),
         B("The host gives the tool list to the model. The server runs the function, and the model never talks to it directly.",
           mark=["srv"], move=[["al", "back", 0, "back"], ["as", "req", 1000], ["st", "req", 2000]]),
         B("MCP only moves messages. It cannot enforce security, so the guard still lives in your code.",
           "M C P only moves messages. It cannot enforce security, so the guard still lives in your code.",
           mark=["srv"], notes=[["r2", "MCP moves messages: no security", "danger"]]),
     ]},
    {"part": 4, "beat": "RECAP", "title": "The bot asks your code for the fact",
     "base": {"show": ALL + ["gate"], "llm": "LLM"},
     "beats": [
         B("Back to Tuesday. Leo asks about P-1003 again.",
           "Back to Tuesday. Leo asks about P ten oh three again.",
           mark=["cust"], bubble=["cust", "Leo", "Did payment P-1003 go through?"], move=[["ca", "req", 0], ["al", "req", 1000]]),
         B("The bot asks your code for the fact, and it tells Leo that the card expired.",
           mark=["tool"], bubble=["bot", "Bot", "P-1003 failed: your card expired.", "good"], move=[["ag", "req", 0], ["gt", "req", 900], ["td", "req", 1800]]),
         B("It loops only when it must, and a check in code guards every action.",
           mark=["gate"], notes=[["l1", "a loop only when needed", "mint"], ["l2", "a check in code on every action", "mint"]]),
         B("In your own code, find every function that a model can trigger. Then find where its permission check lives.",
           mark=["app"], notes=[["r1", "look for: tools without a check", "ink"]]),
     ]},
]

STORY = {
    "slug": "w01d5-concept", "lesson": "w01d5", "kind": "concept",
    "title": "Agents in one picture",
    "claim": "An agent is a model that asks your code to run tools in a loop; your code decides what runs, and checks it.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w01d5.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
