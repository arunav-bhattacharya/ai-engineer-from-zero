#!/usr/bin/env python3
"""The concept video of w08d1, "Tool calling": writes redo/content/concept/w08d1.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the counter of a bank, with a back office behind it. The same floor as the lesson diagram: the customer,
  your app (the back office), the model (the clerk), and the tool chain: a check, the tool get_bill and the bills.
- The people: Nina, a customer, and Tom, the clerk at the counter (the model). You build the back office (your app).
- The stake: Nina asks about bill BILL-1001. Tom cannot see the records, so he can only guess, and a guess about a bill
  looks like a fact.
- The steps of the idea: a tool and its three parts; the model asks and your code runs it; one round trip in four
  messages; the id and the cost in tokens; two calls in one reply; a lost result; the error text; strict mode and
  tool_choice; three wire formats (the five parts of the lesson, in order).
- The first fix that fails: send the calls back with no result, or with a short error. The local server accepts it, and
  the model invents an amount in 8 of 20 runs.
- The turn: one result for each call, an error text that says what to do next, and a system rule that forbids an answer
  with no result (0 of 20). Strict mode checks the shape; your code checks the meaning.
- The return: Nina asks again. Tom fills in the form, the back office runs it, and the slip comes back with the same
  number: $84.20. In your code, find a decision that you read from the text of a model, and make it a tool call.

Real panels: each line is copied from the lesson text (content/w08d1.json: the tables, the worked example, the figures of
redo/site/figs/w08d1.js) or from a lab run on this Mac with qwen3.5:4b (labs/w08/call_by_hand.py, tool_claude.py,
tool_ollama.py, lost_result.py, force_tool.py, tests/test_tool_calls.py). A line can be shortened (columns or lines left
out), never typed new. Lab run on the test Mac, not in the lesson text: the invented "$45.00" and "Grocery Store" of one
lost_result.py run, and the test time "0.08s".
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
    "sees": {"title": "What the model gets, and what it does not get", "kind": "figure", "kindof": "anatomy", "fig": "sees",
             "from": "lesson", "alone": True, "src": "the lesson figure sees (redo/site/figs/w08d1.js)"},
    "byhand": {"title": "w08/call_by_hand.py", "kind": "output",
               "src": "labs/w08/call_by_hand.py, run on this Mac (the schema lines left out; the description and the content cut with ...)",
               "lines": ["$ uv run python w08/call_by_hand.py",
                         "The model sees only this:",
                         " \"name\": \"get_bill\",",
                         " \"description\": \"Look up one bill by its ID. Returns the payee, ...",
                         "Your code ran it. This goes back to the model:",
                         " \"type\": \"tool_result\",",
                         " \"tool_use_id\": \"toolu_by_hand\",",
                         " \"content\": \"{\\\"bill_id\\\": \\\"BILL-1001\\\", \\\"payee\\\": \\\"City Power\\\", ..."]},
    "controls": {"title": "The model plans, and your code decides", "kind": "table", "alone": True,
                 "src": "lesson part 1, the four controls",
                 "head": ["Control", "Who decides"],
                 "rows": [["Can this user see this bill?", "your code"],
                          ["Are the arguments correct?", "your code"],
                          ["Must a person approve the action first?", "your code"],
                          ["Is there a log of each call?", "your code"]]},
    "trip": {"title": "One round trip, two requests to the model", "kind": "figure", "kindof": "sequence", "fig": "trip", "alone": True,
             "src": "the messages of the lesson figure trip, the accent on the message that the voice names"},
    "claude": {"title": "w08/tool_claude.py", "kind": "output",
               "src": "labs/w08/tool_claude.py, run on this Mac with the local model (no key)",
               "lines": ["$ uv run python w08/tool_claude.py",
                         "stop_reason: tool_use",
                         "  block: tool_use {'bill_id': 'BILL-1001'}",
                         "stop_reason: end_turn",
                         "answer: Bill BILL-1001 is $84.20 and it is due on December 28, 2026."]},
    "tokens": {"title": "Tokens of one request on the test Mac", "kind": "figure", "kindof": "chart", "fig": "tokens", "alone": True,
               "src": "lesson part 2: 27 tokens, and 354 with one tool"},
    "two": {"title": "w08/tool_ollama.py, two bills", "kind": "output",
            "src": "labs/w08/tool_ollama.py with the question of the try box, run on this Mac",
            "lines": ["$ uv run python w08/tool_ollama.py \"What do I owe on BILL-1001 and BILL-1002?\"",
                      "model asks: get_bill {'bill_id': 'BILL-1001'}",
                      "model asks: get_bill {'bill_id': 'BILL-1002'}",
                      "answer: You owe the following amounts:",
                      "*   **BILL-1001**: $84.20 (City Power)",
                      "*   **BILL-1002**: $41.75 (Metro Water)"]},
    "lost": {"title": "One result for each call, or no result", "kind": "figure", "kindof": "compare", "fig": "lost",
             "from": "lesson", "alone": True, "src": "the lesson figure lost (redo/site/figs/w08d1.js)"},
    "lostrun": {"title": "w08/lost_result.py", "kind": "output",
                "src": "labs/w08/lost_result.py, one run of five on this Mac (the calls line and the last sentences cut)",
                "lines": ["$ uv run python w08/lost_result.py",
                          "--- each result ---",
                          "*   **BILL-1001**: $84.20 (City Power)",
                          "*   **BILL-1002**: $41.75 (Metro Water)",
                          "--- no result ---",
                          "*   **BILL-1001**: You owe **$45.00**. The payee is **Grocery Store** ...",
                          "*   **BILL-1002**: You owe **$120.00**. The payee is **Electric Company** ..."]},
    "errq": {"title": "An error result for a wrong argument name", "kind": "table", "alone": True,
             "src": "lesson part 3, the table of error texts without its last column",
             "head": ["Error text", "System rule"],
             "rows": [["\"Wrong arguments\"", "no"],
                      ["did not run; call get_bill again with bill_id", "no"],
                      ["the same text", "\"If you have no result, say so.\""]]},
    "errtable": {"title": "An error result for a wrong argument name", "kind": "table", "alone": True,
                 "src": "lesson part 3, the table of error texts (20 runs each)",
                 "head": ["Error text", "System rule", "Invented an amount"],
                 "rows": [["\"Wrong arguments\"", "no", "6 of 20"],
                          ["did not run; call get_bill again with bill_id", "no", "4 of 20"],
                          ["the same text", "\"If you have no result, say so.\"", "0 of 20"]]},
    "system": {"title": "w08/bills.py · SYSTEM", "kind": "code",
               "src": "labs/w08/bills.py, the system rule",
               "lines": ["SYSTEM = (\"You answer questions about bills. Take each number from a tool result. \"",
                         "          \"If you have no result, say that you could not look up the bill.\")"]},
    "guess": {"title": "\"How much is my water bill?\", asked 20 times", "kind": "figure", "kindof": "chart", "fig": "guess",
              "from": "lesson", "alone": True, "src": "the lesson figure guess (redo/site/figs/w08d1.js)"},
    "force": {"title": "w08/force_tool.py", "kind": "output",
              "src": "labs/w08/force_tool.py, run on this Mac with the local model (no key)",
              "lines": ["$ uv run python w08/force_tool.py",
                        "qwen3.5:4b  tool_choice=any   no tool call",
                        "qwen3.5:4b  tool_choice=none  a tool call"]},
    "formats": {"title": "Three formats, the same pieces", "kind": "figure", "kindof": "compare", "fig": "formats",
                "from": "lesson", "alone": True, "src": "the lesson figure formats (redo/site/figs/w08d1.js)"},
    "correct": {"title": "Correct calls on the test Mac", "kind": "table", "alone": True,
                "src": "lesson part 5, the table of correct calls",
                "head": ["Model", "One bill", "Two bills"],
                "rows": [["qwen3.5:4b", "49 of 50", "48 of 50"],
                         ["qwen3.5:9b", "50 of 50", "50 of 50"]]},
    "howrun": {"title": "w08/tool_ollama.py", "kind": "output",
               "src": "labs/w08/tool_ollama.py, run on this Mac with qwen3.5:4b",
               "lines": ["$ uv run python w08/tool_ollama.py",
                         "model asks: get_bill {'bill_id': 'BILL-1001'}",
                         "answer: Bill BILL-1001 is due for $84.20 and has a due date of December 28, 2026."]},
    "howcode": {"title": "w08/tool_ollama.py", "kind": "code",
                "src": "labs/w08/tool_ollama.py, the end of the file (the print line in the loop left out)",
                "lines": ["messages.append(msg)   # the assistant turn with its tool_calls",
                          "for call in calls:",
                          "    fn = call[\"function\"]",
                          "    ...",
                          "    text, _ = run_tool(fn[\"name\"], fn[\"arguments\"])",
                          "    messages.append({\"role\": \"tool\", \"tool_name\": fn[\"name\"], \"content\": text})",
                          "",
                          "print(\"answer:\", chat(messages)[\"content\"] or \"none, the model asks for a tool again\")"]},
    "testcode": {"title": "tests/test_tool_calls.py", "kind": "code",
                 "src": "labs/tests/test_tool_calls.py, the last two tests (one blank line of two)",
                 "lines": ["def test_an_unknown_tool_does_not_run():",
                           "    text, is_error = run_tool(\"pay_bill\", {\"bill_id\": \"BILL-1001\"})",
                           "    assert is_error and \"get_bill\" in text",
                           "",
                           "def test_a_wrong_argument_name_gives_an_error_text():",
                           "    # qwen3.5:4b sent this one time in 50 calls",
                           "    text, is_error = run_tool(\"get_bill\", {\"Bill_id\": \"BILL-1001\"})",
                           "    assert is_error and \"bill_id\" in text"]},
    "testrun": {"title": "tests/test_tool_calls.py", "kind": "output",
                "src": "run on this Mac",
                "lines": ["$ uv run pytest tests/test_tool_calls.py -q",
                          "4 passed in 0.08s"]},
}

STEPS = [
    # ---------------- part 1: a model that cannot look up a bill
    {"part": 0, "beat": "QUESTION", "title": "A clerk who cannot see the records",
     "base": {"names": "story", "noTool": True, "guess": by(False, False, True, True)},
     "beats": [
         B("Nina comes to the counter of a bank. She asks how much bill BILL-1001 is.",
           "Nina comes to the counter of a bank. She asks how much bill one thousand and one is.",
           mark=["user"], bubble=["user", "Nina", "How much is bill BILL-1001?"], move=[["ua", "req", 0]]),
         B("Tom, the clerk, takes the question. But the records are in the back office, and Tom cannot see them.",
           mark=["llm"], move=[["al", "req", 0]]),
         B("With no way to ask, Tom can only guess, or say that he does not know.",
           mark=["llm"], bubble=["llm", "Tom", "I do not know that bill."], notes=[["tr1", "no tool: guess, or say no", "danger"]]),
         B("A model is in the same place. The bill is in your database, and the model never saw it.",
           mark=["db"], notes=[["bl1", "the bill is in your data", "ink"]]),
     ]},
    {"part": 0, "beat": "NAME", "title": "A tool: a name, a description, a schema",
     "base": {"names": by("story", "code")},
     "beats": [
         B("So the back office gives Tom a request form. The form has a name, a short text, and boxes to fill in.",
           mark=["app", "llm"], move=[["al", "msg", 0]]),
         B("In your code, that form is a tool. You describe it in three parts: a name, a description and an input schema.",
           panel="sees"),
         B("The model gets these three parts, and nothing more. Your code and your data stay in your app.", panel="sees"),
         B("This is what the model sees, and what goes back to it, on the test Mac.", panel="byhand"),
     ]},
    {"part": 0, "beat": "TURN", "title": "The model asks, and your code runs the tool",
     "base": {"names": by("story", "story", "code"), "gate": True},
     "beats": [
         B("Tom fills in the form: get_bill, for BILL-1001. He hands it to the back office.",
           "Tom fills in the form: get bill, for bill one thousand and one. He hands it to the back office.",
           mark=["llm"], move=[["al", "msg", 0, "back"]]),
         B("The back office checks the form, opens the drawer, and runs it. Tom never touches the records.",
           mark=["app", "gate", "tool"], move=[["ag", "req", 0], ["gt", "req", 900], ["td", "req", 1800]]),
         B("The Claude docs say it in one line: the model never runs anything on its own.",
           "The Claude docs say it in one line: \"The model never runs anything on its own.\"",
           mark=["app"], notes=[["tl1", "the model writes a request", "mint"], ["tl2", "your code runs the tool", "ink"]]),
         B("So the model plans, and your code decides. Each control lives in your code.", panel="controls"),
         B("Your code checks the user, the arguments, the approval and the log.", panel="controls", row=[0, 1, 2, 3]),
     ]},
    # ---------------- part 2: one round trip, step by step
    {"part": 1, "beat": "SHOW", "title": "One round trip in four messages",
     "base": {"names": "code"},
     "beats": [
         B("One question needs two requests to the model. First, your app sends the question and the list of tools.", panel="trip"),
         B("The model stops with stop_reason tool_use. Its reply names the tool, the input and an id.",
           "The model stops with the reason tool use. Its reply names the tool, the input and an I D.", panel="trip"),
         B("Your code runs the tool. Then it sends the result back, with the same id.",
           "Your code runs the tool. Then it sends the result back, with the same I D.", panel="trip"),
         B("The model reads the result and answers. The reason is now end_turn.",
           "The model reads the result and answers. The reason is now end turn.", panel="trip"),
         B("This is the real round trip on the test Mac, with the local model and no key.", mark=["llm"], panel="claude"),
     ]},
    {"part": 1, "beat": "MAP", "title": "The model keeps nothing between two calls",
     "base": {"names": "code"},
     "beats": [
         B("Why send the reply of the model back to it? The model keeps nothing between two calls.",
           mark=["llm"], move=[["al", "req", 0]]),
         B("So the second request holds the full talk: the question, the request of the model, and the result.",
           mark=["app"], notes=[["tl1", "request 2: question, call, result", "mint"]], move=[["al", "req", 0]]),
         B("One reply can have more than one call. The id says which result belongs to which call.",
           "One reply can have more than one call. The I D says which result belongs to which call.",
           mark=["app"], notes=[["tl2", "the id pairs a result with its call", "ink"]]),
         B("The results come in the next user message, and they come first. If not, the Claude API returns a 400 error.",
           "The results come in the next user message, and they come first. If not, the Claude A P I returns a four hundred error.",
           mark=["app"], notes=[["bl1", "results first, in the next message", "mint"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Each tool costs tokens in each request",
     "base": {"names": "code"},
     "beats": [
         B("A tool also costs tokens, because its description goes with each request.",
           mark=["tool"], move=[["al", "req", 0]], notes=[["tl1", "the description goes each time", "sand"]]),
         B("On the test Mac, the question alone was 27 tokens. With one tool, it was 354.",
           "On the test Mac, the question alone was twenty-seven tokens. With one tool, it was three hundred fifty-four.",
           panel="tokens"),
         B("The Claude API also adds 286 hidden tokens on the 5.5 models.",
           "The Claude A P I also adds two hundred eighty-six hidden tokens on the five point five models.", panel="tokens"),
     ]},
    # ---------------- part 3: two bills in one question
    {"part": 2, "beat": "SHOW", "title": "Two bills, two calls in one reply",
     "base": {"names": by("story", "story", "code")},
     "beats": [
         B("Nina asks about two bills. The two lookups do not need each other.",
           mark=["user"], bubble=["user", "Nina", "What do I owe on BILL-1001 and BILL-1002?"], move=[["ua", "req", 0], ["al", "req", 900]]),
         B("So Tom fills in two forms at once. The local model did this in 48 of 50 runs.",
           "So Tom fills in two forms at once. The local model did this in forty-eight of fifty runs.",
           mark=["llm"], move=[["al", "msg", 0, "back"], ["al", "msg", 500, "back"]], notes=[["tr1", "two calls: 48 of 50 runs", "mint"]]),
         B("This is the real run. One reply holds two calls, and the answer has both amounts.", mark=["llm"], panel="two"),
     ]},
    {"part": 2, "beat": "BREAK", "title": "A lost result, and an invented bill",
     "base": {"names": by("story", "story", "code"), "guess": by(False, True)},
     "beats": [
         B("Now the back office loses both slips. Tom gets no answer for his forms.",
           mark=["app"], move=[["al", "empty", 0]]),
         B("Tom does not say that he has no data. He writes down amounts that look normal.",
           mark=["llm"], bubble=["llm", "Tom", "You owe $54.29 and $120.00.", "bad"]),
         B("In the lab, we sent the two calls back with no result. In 8 of 20 runs, the model invented an amount.",
           "In the lab, we sent the two calls back with no result. In eight of twenty runs, the model invented an amount.",
           panel="lost"),
         B("The Claude API stops this with a 400 error. The local server accepts it.",
           "The Claude A P I stops this with a four hundred error. The local server accepts it.", panel="lost"),
         B("On the test Mac, one run with no result named a grocery store and amounts that are not in the data.",
           mark=["llm"], panel="lostrun"),
     ]},
    {"part": 2, "beat": "PREDICT", "title": "Which error text stops the guess?",
     "base": {"names": "code"},
     "beats": [
         B("So send one result for each call, also when the tool fails. Then the text of the error matters.", panel="errq"),
         B("We gave the local model an error result for a wrong argument name, twenty times for each text.", panel="errq", row=[0, 1, 2]),
         B("Make a guess. Which text stops the invented amount?", panel="errq"),
     ]},
    {"part": 2, "beat": "TURN", "title": "Say what to do next, and forbid a guess",
     "base": {"names": "code"},
     "beats": [
         B("\"Wrong arguments\" gave 6 invented amounts in 20 runs. A text that says what to do next gave 4.",
           "Wrong arguments gave six invented amounts in twenty runs. A text that says what to do next gave four.",
           panel="errtable", row=[0, 1]),
         B("The same text with a system rule gave 0 of 20. The rule says: if you have no result, say so.",
           "The same text with a system rule gave zero of twenty. The rule says: if you have no result, say so.",
           panel="errtable", row=2),
         B("So say what happened, say what to do next, and forbid an answer with no result.", panel="system"),
         B("Run actions that change something one at a time. Parallel calls are for reads.",
           mark=["tool"], notes=[["tl1", "one result for each call", "mint"], ["tl2", "parallel calls: reads only", "ink"]]),
     ]},
    # ---------------- part 4: tool_choice and strict mode
    {"part": 3, "beat": "BREAK + NAME", "title": "Strict mode checks the shape, not the meaning",
     "base": {"names": by("story", "code")},
     "beats": [
         B("Nina asks: how much is my water bill? The question has no bill id.",
           "Nina asks: how much is my water bill? The question has no bill I D.",
           mark=["user"], bubble=["user", "Nina", "How much is my water bill?"], move=[["ua", "req", 0]]),
         B("In 20 runs, the model asked for the id 9 times. In 11 runs, it guessed one, and only 3 guesses were the water bill.",
           "In twenty runs, the model asked for the I D nine times. In eleven runs, it guessed one, and only three guesses were the water bill.",
           panel="guess"),
         B("The larger qwen3.5:9b asked for the id in 20 of 20 runs.",
           "The larger nine B model asked for the I D in twenty of twenty runs.", panel="guess"),
         B("Strict mode makes the arguments match the schema. But BILL-1001 is still a valid id for the water bill.",
           "Strict mode makes the arguments match the schema. But bill one thousand and one is still a valid I D for the water bill.",
           mark=["gate"], notes=[["tl1", "strict: the key and the type", "sand"]]),
         B("Strict mode checks the shape. Your code checks the meaning.",
           mark=["app"], notes=[["tl2", "your code: the meaning", "ink"]]),
     ]},
    {"part": 3, "beat": "SHOW", "title": "Test tool_choice on your own model",
     "base": {"names": "code"},
     "beats": [
         B("A second setting, tool_choice, says if the model may call a tool. It has four values: auto, any, tool and none.",
           "A second setting, tool choice, says if the model may call a tool. It has four values: auto, any, tool and none.",
           mark=["llm"], notes=[["tl1", "tool_choice: auto · any · tool · none", "ink"]]),
         B("The Claude docs say that six models return a 400 error for any and tool. So use auto.",
           "The Claude docs say that six models return a four hundred error for any and tool. So use auto.",
           mark=["llm"], notes=[["tl2", "six models: 400 for any and tool", "danger"]]),
         B("The local server ignores the setting, and it gives no error. This is the real run on the test Mac.", panel="force"),
         B("With none, the local model still called the tool. So test each setting on your own model.", panel="force"),
     ]},
    # ---------------- part 5: same idea, three wire formats
    {"part": 4, "beat": "MAP", "title": "Three formats, the same three pieces",
     "base": {"names": "code"},
     "beats": [
         B("Claude, OpenAI and Ollama use the same round trip. Only the names differ.",
           "Claude, Open A I and Ollama use the same round trip. Only the names differ.", panel="formats"),
         B("OpenAI sends the arguments as a text, so you read it with json.loads. Ollama has no id, so you send the tool name with each result.",
           "Open A I sends the arguments as a text, so you read it with jason loads. Ollama has no I D, so you send the tool name with each result.",
           panel="formats"),
         B("How good is a small local model? It made 49 correct calls in 50 for one bill, and 48 in 50 for two.",
           "How good is a small local model? It made forty-nine correct calls in fifty for one bill, and forty-eight in fifty for two.",
           panel="correct", row=0),
         B("The one bad call had a wrong key name. So your code catches a wrong name, and the program goes on.",
           panel="correct", row=0),
     ]},
    # ---------------- how to do it
    {"part": 4, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"names": "code"},
     "beats": [
         B("Start Ollama, and run the Ollama version of the round trip.", mark=["llm"], panel="howrun"),
         B("The model asks for get_bill with an object. Your code runs it, and the answer has the real amount.",
           "The model asks for get bill with an object. Your code runs it, and the answer has the real amount.",
           mark=["llm"], panel="howrun"),
         B("These lines do the work. Your code adds the turn of the model, runs each call, and adds each result with the tool name.",
           mark=["app"], panel="howcode"),
         B("Then one more chat call sends it all back, and the model answers.", mark=["app"], panel="howcode"),
     ]},
    {"part": 4, "beat": "HOW", "title": "How to do it: test the bad calls",
     "base": {"names": "code"},
     "beats": [
         B("The tests check what your code does with a bad call. No model runs.", mark=["app"], panel="testcode"),
         B("One test asks for a tool that you do not offer. The tool does not run, and the text names get_bill.",
           "One test asks for a tool that you do not offer. The tool does not run, and the text names get bill.",
           mark=["app"], panel="testcode"),
         B("Another test sends the wrong key. Your code answers with an error text, not a crash.", mark=["app"], panel="testcode"),
         B("All four tests pass on the test Mac.", mark=["app"], panel="testrun"),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Nina gets the real amount",
     "base": {"names": by("story", "story", "story", "code"), "gate": True},
     "beats": [
         B("Back at the counter. Nina asks about bill BILL-1001 again.",
           "Back at the counter. Nina asks about bill one thousand and one again.",
           mark=["user"], bubble=["user", "Nina", "How much is bill BILL-1001?"], move=[["ua", "req", 0], ["al", "req", 900]]),
         B("Tom fills in the form. The back office checks it, runs it, and sends the slip back with the same number.",
           mark=["app", "tool"], move=[["al", "msg", 0, "back"], ["ag", "req", 900], ["gt", "req", 1800], ["al", "back", 2700]]),
         B("Tom reads the slip and says $84.20.", "Tom reads the slip and says eighty-four dollars and twenty cents.",
           mark=["llm"], bubble=["llm", "Tom", "Your bill is $84.20.", "good"]),
         B("In your code, find a place where you search the text of a model for a decision. Make it a tool call.",
           mark=["app"], notes=[["bl1", "a decision in text: make it a tool call", "ink"]]),
     ]},
]

STORY = {
    "slug": "w08d1-concept", "lesson": "w08d1", "kind": "concept",
    "title": "Tool calling",
    "claim": "The model only writes a request: a tool name and its arguments. Your code checks it, runs the tool, and sends one result back for each call.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w08d1.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
