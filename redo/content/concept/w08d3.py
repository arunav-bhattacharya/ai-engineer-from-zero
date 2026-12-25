#!/usr/bin/env python3
"""The concept video of w08d3, "The agent loop": writes redo/content/concept/w08d3.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the chat of your bill-payment app. The same floor as the lesson diagram: the user, your app, the model,
  the payment and bill tools, the data, and on the last step a repeat check.
- The people: Lena, a customer with two payments. You write the loop.
- The stake: one payment failed, and Lena must know how much is still due. A wrong amount costs her money.
- The steps of the idea: one question needs an unknown number of calls; the loop and its list of messages; every way
  a loop can stop; guards that the model cannot talk past; what long loops cost (the parts of the lesson, in order).
- The first fix that fails: plan the calls in code. The second call depends on the first result, so no plan fits. Later,
  trust a normal end: the stop reason says end_turn, and the amount is still invented.
- The turn: the model picks the next step, and your code owns the loop: the stop reasons, a check of the answer, and
  four limits for the run.
- The cost or the limit: each call sends the full list again; a hint helps only a little; long chains cost more tokens
  and give fewer right answers.
- The return: Lena gets $41.75 from the bill, or an honest text with no amount. In your code, write the limits
  yourself, also when a framework has one.

Real panels: each line is copied from the lesson text (content/w08d3.json) or from a lab run with the local model
qwen3.5:4b on the 32 GB test Mac (labs/w08/agent_loop.py with --trace, --steps 1 and --reply 10). A line can be
shortened (columns or lines left out), never typed new. The pictures are the stage of the lesson
(redo/site/scenes/w08d3.js), drawn by the scene file with its own notes.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def SB(s, b): return {"s": s, "b": b}


PANELS = {
    "trace": {"title": "w08/agent_loop.py --trace", "kind": "output",
              "src": "labs/w08/agent_loop.py --trace, run on the test Mac with qwen3.5:4b (the tool results shortened)",
              "lines": ["$ uv run python w08/agent_loop.py --trace",
                        "  call 1: 1 messages, 495 tokens, 495 in the run",
                        "step 1: get_payment_status({\"payment_id\": \"PAY-0042\"}) -> {... \"status\": \"POSTED\"}",
                        "step 1: get_payment_status({\"payment_id\": \"PAY-0043\"}) -> {... \"status\": \"FAILED\", ...}",
                        "  call 2: 3 messages, 674 tokens, 1169 in the run",
                        "step 2: get_bill({\"bill_id\": \"BILL-1002\"}) -> {... \"amount_due_usd\": 41.75, ...}",
                        "  call 3: 5 messages, 785 tokens, 1954 in the run"]},
    "loop": {"title": "w08/agent_loop.py", "kind": "code",
             "src": "labs/w08/agent_loop.py, the heart of run_agent (left out: the time check, the trace and the tool calls)",
             "lines": ["for step in range(1, steps + 1):",
                       "    if used > budget:",
                       "        return f\"Stopped: the run used {used} tokens, over its budget of {budget}.\"",
                       "    reply = model(messages)",
                       "    messages.append({\"role\": \"assistant\", \"content\": reply.content})",
                       "    if reply.stop_reason != \"tool_use\":",
                       "        return text if reply.stop_reason == \"end_turn\" else f\"[{reply.stop_reason}] {text}\"",
                       "return f\"Stopped: no answer after {steps} steps.\""]},
    "invent": {"title": "A real answer of qwen3.5:4b", "kind": "output",
               "src": "the worked example of the lesson",
               "lines": ["step 1: get_payment_status({\"payment_id\": \"PAY-0043\"}) -> {\"id\": \"PAY-0043\",",
                         "        \"bill_id\": \"BILL-1002\", \"status\": \"FAILED\", \"reason\": \"bank account closed\"}",
                         "",
                         "PAY-0042 went through. PAY-0043 failed due to a closed bank account.",
                         "For the failed payment, the amount still due is $100."]},
    "check": {"title": "w08/early_stop.py", "kind": "code",
              "src": "labs/w08/early_stop.py, checked_run (the docstring left out)",
              "lines": ["def checked_run(question):",
                        "    for note in (\"\", \" Read the bill before you give an amount.\"):",
                        "        answer, results = one_run(question + note)",
                        "        known = {float(n) for n in re.findall(r\"\\d+\\.\\d+\", results)}",
                        "        if amounts(answer) <= known:",
                        "            return answer",
                        "    return \"I could not read the amount.\""]},
    "early": {"title": "w08/early_stop.py --check", "kind": "output",
              "src": "labs/w08/early_stop.py, 10 runs each, on the test Mac with qwen3.5:4b (the invented lines of the first run left out)",
              "lines": ["$ uv run python w08/early_stop.py",
                        "10 runs: 3 with the right amount, 6 with an invented amount, 1 with none",
                        "",
                        "$ uv run python w08/early_stop.py --check",
                        "10 runs: 8 with the right amount, 0 with an invented amount, 2 with none"]},
    "limits": {"title": "w08/agent_loop.py", "kind": "output",
               "src": "labs/w08/agent_loop.py with --steps 1 and --reply 10, run on the test Mac (the step lines left out)",
               "lines": ["$ uv run python w08/agent_loop.py --steps 1",
                         "Stopped: no answer after 1 steps.",
                         "",
                         "$ uv run python w08/agent_loop.py --reply 10",
                         "[max_tokens]"]},
}

STEPS = [
    # ---------------- part 1: one question, an unknown number of calls
    {"part": 0, "beat": "QUESTION", "title": "Two payments, and one question",
     "base": {"show": [], "parts": SB(0, 0)},
     "beats": [
         B("Lena opens the chat of your bill-payment app. She asks: did payments PAY-0042 and PAY-0043 go through?",
           "Lena opens the chat of your bill-payment app. She asks: did payments pay zero zero four two and pay zero zero four three go through?"),
         B("And if one failed, how much is still due? A wrong amount costs her money.",
           parts=SB(0, 1)),
         B("How many tool calls does that take? Make a guess before the model answers.",
           parts=SB(0, 1)),
     ]},
    {"part": 0, "beat": "PAIN + BREAK", "title": "No plan fits",
     "base": {"show": [], "parts": SB(0, 1)},
     "beats": [
         B("The model must check the payments first. Only the result tells it that one failed, and which bill to read."),
         B("If both payments are good, it needs no bill at all.",
           parts=SB(0, 2)),
         B("So your code cannot plan the calls. The next call depends on the last result.",
           parts=SB(0, 2)),
     ]},
    {"part": 0, "beat": "NAME + MORAL", "title": "The model picks, your code loops",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("So you put the model in a loop. Call the model, run the tools that it asks for, and send the results back."),
         B("Stop when the model answers in text, or when your code says stop.",
           parts=SB(1, 1)),
         B("That is an agent: an LLM that runs tools in a loop to reach a goal. The model picks the next step, and your code owns the loop.",
           "That is an agent: an L L M that runs tools in a loop to reach a goal. The model picks the next step, and your code owns the loop.",
           parts=SB(1, 3), notes=[["t", "the model picks, your code loops", "ink"]]),
     ]},
    # ---------------- part 2: walk through the loop
    {"part": 1, "beat": "SHOW", "title": "Read the loop",
     "base": {"show": [], "parts": SB(1, 1)},
     "beats": [
         B("The full loop has about 30 lines. It puts the question in a list of messages.",
           "The full loop has about thirty lines. It puts the question in a list of messages.",
           panel="loop"),
         B("Then it checks the limits, calls the model, and adds the reply to the list.",
           panel="loop"),
         B("If the stop reason is not tool use, it returns the text. Otherwise it runs each tool, and adds all the results as one message.",
           panel="loop"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "One step checks both payments",
     "base": {"show": [], "parts": SB(2, 0)},
     "beats": [
         B("In the first step, the model asks for both payments at once. The two reads do not depend on each other."),
         B("Both results go back in one message.",
           parts=SB(2, 1)),
         B("PAY-0043 failed: the bank account is closed, and the result names bill BILL-1002.",
           "Pay zero zero four three failed: the bank account is closed, and the result names bill one thousand and two.",
           parts=SB(2, 2)),
     ]},
    {"part": 1, "beat": "SHOW + MAP", "title": "Each call sends the full list again",
     "base": {"show": [], "parts": SB(3, 0)},
     "beats": [
         B("No code planned the next step. The model reads BILL-1002 on its own, and $41.75 is due.",
           "No code planned the next step. The model reads bill one thousand and two on its own, and forty-one dollars seventy-five is due."),
         B("The list is the memory of the run. The model keeps nothing between two calls, so each call sends the full list again.",
           parts=SB(3, 1)),
         B("In the lesson run, the calls grew from 507 to 680 to 816 tokens. The run on the test Mac is close, and you pay for the list each time.",
           "In the lesson run, the calls grew from five hundred seven to six hundred eighty to eight hundred sixteen tokens. The run on the test Mac is close, and you pay for the list each time.",
           panel="trace"),
         B("One more trap: a server can cache the start of the list, and report those tokens in another field. Count them in your budget too.",
           parts=SB(3, 2), notes=[["u", "count the cached tokens too", "ink"]]),
     ]},
    # ---------------- part 3: every way a loop can stop
    {"part": 2, "beat": "MAP", "title": "Read the stop reason first",
     "base": {"show": [], "parts": SB(4, 0)},
     "beats": [
         B("Each reply has a stop reason. While it says tool use, the loop goes round again."),
         B("End turn means the model finished, so read its text.",
           parts=SB(4, 1)),
         B("Max tokens means the reply is cut off. Do not use that text as an answer.",
           parts=SB(4, 2)),
         B("Refusal means the model declined. Do not send the same request again and again.",
           parts=SB(4, 3)),
     ]},
    {"part": 2, "beat": "BREAK + SHOW", "title": "A normal end, and an invented amount",
     "base": {"show": [], "parts": SB(4, 3)},
     "beats": [
         B("Now the problem that no stop reason shows. The lesson ran the question 30 times with a small local model.",
           "Now the problem that no stop reason shows. The lesson ran the question thirty times with a small local model."),
         B("Each run ended normally. In 12 runs, the model did not read the bill, and it invented an amount.",
           "Each run ended normally. In twelve runs, the model did not read the bill, and it invented an amount.",
           notes=[["r", "12 of 30 runs: an invented amount", "danger"]]),
         B("Here is a real answer. The stop reason is end turn, and the bot tells Lena that $100 is due.",
           "Here is a real answer. The stop reason is end turn, and the bot tells Lena that one hundred dollars is due.",
           panel="invent"),
     ]},
    {"part": 2, "beat": "FIX + MORAL", "title": "Check the answer before the user sees it",
     "base": {"show": [], "parts": SB(4, 3)},
     "beats": [
         B("A hint in the tool result helped a little. Still, 7 runs invented an amount.",
           "A hint in the tool result helped a little. Still, seven runs invented an amount."),
         B("A check in code works better. Each amount in the answer must be in a tool result.",
           panel="check"),
         B("If not, the code asks one more time. Then it gives a text with no amount.",
           panel="check"),
         B("With the check, no invented amount came through. A normal end is not a proof.",
           panel="early"),
     ]},
    # ---------------- part 4: guards that the model cannot talk past
    {"part": 3, "beat": "PREDICT", "title": "A loop that never stops",
     "base": {"show": [], "parts": SB(5, 0)},
     "beats": [
         B("Now the other side. What if the model never stops calling tools?"),
         B("Each reply is under max tokens. Make a guess: is that limit enough?"),
     ]},
    {"part": 3, "beat": "BREAK + NAME", "title": "Limit the run, not only the reply",
     "base": {"show": [], "parts": SB(5, 0)},
     "beats": [
         B("It is not enough. Max tokens is for one reply, and fifty short replies all stay under it."),
         B("So set four limits in your code. At most 6 model calls, and at most 20,000 tokens for the run.",
           "So set four limits in your code. At most six model calls, and at most twenty thousand tokens for the run.",
           parts=SB(5, 2)),
         B("At most 60 seconds. And the same tool with the same arguments does not run a second time.",
           "At most sixty seconds. And the same tool with the same arguments does not run a second time.",
           parts=SB(5, 3)),
         B("The lab hits the limits on purpose. Each one stops the run with a clear text.",
           parts=SB(5, 3), panel="limits"),
     ]},
    {"part": 3, "beat": "SHOW + MORAL", "title": "Write the limit yourself",
     "base": {"show": [], "parts": SB(5, 3)},
     "beats": [
         B("A framework runs this loop for you, with its own limit. The OpenAI Agents SDK stops after 10 turns.",
           "A framework runs this loop for you, with its own limit. The Open A I agents S D K stops after ten turns."),
         B("LangChain4j allows 100 round trips. The loop example of Ollama has no limit.",
           "Lang chain four J allows a hundred round trips. The loop example of Ollama has no limit."),
         B("So write the limit yourself, also when a framework has one.",
           notes=[["r", "write the limit yourself", "ink"]]),
     ]},
    # ---------------- part 5: what long loops cost
    {"part": 4, "beat": "SHOW + MAP", "title": "Long chains cost more and fail more",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("Keep a run short. The lesson tested a chain of bills, where each bill names the next one."),
         B("From 2 to 13 lookups, the steps grow 6.5 times, and the tokens grow 9 times.",
           "From two to thirteen lookups, the steps grow six and a half times, and the tokens grow nine times.",
           notes=[["u", "2 to 13 lookups: tokens 1,269 to 11,577", "sand"]]),
         B("The small model got 18 of 20 right with 2 lookups, and only 14 of 20 with 13.",
           "The small model got eighteen of twenty right with two lookups, and only fourteen of twenty with thirteen."),
         B("So let the model ask for independent reads in one step, or build one tool for the full task.",
           notes=[["r", "independent reads: one step", "mint"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Lena gets the amount from the bill",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("Back to Lena. The model checks both payments, reads the bill, and the check finds $41.75 in a tool result.",
           "Back to Lena. The model checks both payments, reads the bill, and the check finds forty-one dollars seventy-five in a tool result."),
         B("If the check fails twice, she gets an honest text with no amount. Never a made-up one."),
         B("In your own loop, read the stop reason, check the answer, and limit the run.",
           notes=[["u", "stop reason, check, limits", "ink"]]),
     ]},
]

STORY = {
    "slug": "w08d3-concept", "lesson": "w08d3", "kind": "concept",
    "title": "The agent loop",
    "claim": "The model picks the next step, and your code owns the loop: read the stop reason, check the answer, and limit the run.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w08d3.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
