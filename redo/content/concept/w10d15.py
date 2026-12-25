#!/usr/bin/env python3
"""The concept video of w10d15, "Cost per successful task": writes redo/content/concept/w10d15.json (plan:
redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a courier depot. The same floor as the lesson diagram: Nina at the back, the catalogue on her left, the
  fuel bill on her right, the small van and the large van, and a front door at the front.
- The people: Nina, the dispatcher (your code, which counts); Omar with the small van (the small model) and Sara with
  the large van (the large model, 20 times the price for each token). You write the report.
- The stake: the boss asks which van costs less for each parcel that arrives. A wrong count picks the wrong model, and
  the bill hides the failed runs.
- The steps of the idea: count every run and divide by the passes; each call sends everything again; a cheaper model is
  cheaper only per success; a shorter prompt, and where it stops helping; a report that nobody can fool (the five parts
  of the lesson, in order).
- The first fix that fails: a cost for each trip, or for the good trips only. The cheap van looks cheap, and the
  longest runs vanish from the bill.
- The turn: all the fuel of all the trips, divided by the parcels at the door; the catalogue stays at the depot; the
  report gives ranges from more than one run.
- The cost or the limit: a cheap model can need more tokens per success and still cost fewer dollars; a cut can go too
  far; a cache helps only when the stable part comes first.
- The return: the boss asks again, and the same report answers. In your code, count the tokens of whole runs, with every
  retry and failure, divide by the passes, and repeat the runs.

Real panels: each line is copied from the lesson text (content/w10d15.json): the output of w10/cost_per_success.py in
the worked example and in part 2 (--one), the output of w10/ollama_usage.py, and the two tables of the lesson. A line can
be shortened (columns or lines left out), never typed new.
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
    "worked": {"title": "w10/cost_per_success.py", "kind": "output",
               "src": "lesson worked example: run 3 of the small model with all help docs, on the test Mac",
               "lines": ["$ uv run python w10/cost_per_success.py",
                         "small model, all docs: 22 of 30 pass, 0 retries, 72,698 input + 2,170 output tokens",
                         "  3,403 tokens and 6.0 s per pass, $0.380 per 1,000 passes at the example price",
                         "  simple     10 of 10 pass, 2,523 tokens per pass",
                         "  messy       4 of 10 pass, 8,651 tokens per pass",
                         "  no answer   8 of 10 pass, 1,879 tokens per pass"]},
    "one": {"title": "w10/cost_per_success.py --one", "kind": "output",
            "src": "lesson part 2: the messy task one time, call by call, with all help docs",
            "lines": ["$ uv run python w10/cost_per_success.py --one",
                      "call 1: 1,208 input, 64 output",
                      "call 2: 1,375 input, 32 output",
                      "call 3: 1,451 input, 97 output"]},
    "usage": {"title": "w10/ollama_usage.py", "kind": "output",
              "src": "lesson part 2: the fields of /api/chat on Ollama, three calls with the same help docs first",
              "lines": ["$ uv run python w10/ollama_usage.py",
                        "When does AutoPay run?   input 771, of them cached 0, output 30, input read in 1.06 s",
                        "When does AutoPay run?   input 771, of them cached 767, output 30, input read in 0.05 s",
                        "Is a debit card free?    input 771, of them cached 4, output 30, input read in 1.19 s"]},
    "models": {"title": "Three runs, rules only in the prompt", "kind": "output",
               "src": "lesson part 3, the table of the two models (the column of seconds left out)",
               "lines": ["Model        Passes of 30   Tokens per pass   Example price per 1,000 passes",
                         "qwen3.5:4b   21, 21, 19     1,385 to 1,574    $0.18 to $0.20",
                         "qwen3.5:9b   21, 26, 24     1,197 to 1,316    $3.02 to $3.33"]},
    "input": {"title": "Where the tokens of one run go", "kind": "output",
              "src": "lesson part 4, the table of the two prompts (qwen3.5:4b, three runs)",
              "lines": ["Setup        Input tokens        Output tokens    Tokens per pass, 3 runs",
                        "All docs     72,462 to 76,522    2,170 to 2,710   3,403 to 3,759",
                        "Rules only   26,909 to 28,502    2,152 to 2,185   1,385 to 1,574"]},
}

STEPS = [
    # ---------------- part 1: count every run, and divide by the passes
    {"part": 0, "beat": "QUESTION", "title": "The boss asks which van costs less",
     "base": {"names": "story", "open": by(False, False, True), "parcel": by(False, False, True), "lines": 4},
     "beats": [
         B("You run a courier depot. Nina sends out each parcel, and she pays for all the fuel.",
           mark=["nina"], move=[["nb", "write", 300]]),
         B("Omar drives the small van. Sara drives the large van, and her fuel costs much more.",
           mark=["small", "large"], move=[["ns", "req", 0], ["nl", "req", 400]]),
         B("At the end of a trip, a parcel arrives at a door, or it does not.",
           mark=["door"], move=[["sd", "back", 300]]),
         B("The boss asks one question. Which van costs less for each parcel that arrives?",
           mark=["nina"], bubble=["boss", "Boss", "Which van costs less for each parcel?"]),
     ]},
    {"part": 0, "beat": "OBVIOUS FIX", "title": "Per trip, the small van looks cheap",
     "base": {"names": by("story", "story", "story", "code"), "lost": by(False, True, True, False), "lines": 4},
     "beats": [
         B("Nina first counts the fuel of each trip. The small van uses little fuel per trip, so it looks cheap.",
           mark=["small", "bill"], notes=[["tl1", "fuel per trip: it looks cheap", "danger"]], move=[["nb", "write", 300]]),
         B("But some trips end at the wrong door, and the parcel comes back.",
           mark=["small"], move=[["sd", "poison", 300]]),
         B("Those trips burned fuel too, and no parcel arrived.",
           mark=["bill"], notes=[["tl2", "a lost trip still burns fuel", "danger"]]),
         B("In your code, a cost per request has the same flaw. An agent with many cheap calls looks cheap.",
           mark=["small"], notes=[["br1", "per request: many cheap calls", "danger"]]),
     ]},
    {"part": 0, "beat": "TURN + NAME", "title": "Divide all the fuel by the parcels that arrive",
     "base": {"names": by("story", "code"), "total": by("", "", "", "3,403"), "lines": 4},
     "beats": [
         B("So Nina adds the fuel of every trip, also the lost trips. Then she divides by the parcels at the door.",
           mark=["bill", "door"], move=[["nb", "write", 0], ["sd", "back", 900]]),
         B("In your code, fuel is tokens, and a parcel at the door is a run that passes its check.",
           mark=["bill", "door"], notes=[["tl1", "fuel = tokens, parcel = a pass", "violet"]]),
         B("That is the cost per successful task: the cost of all runs, divided by the runs that pass.",
           mark=["bill"], notes=[["tr1", "cost per success = all runs / passes", "ink"]]),
         B("A local run costs no money. So the unit is tokens and seconds, the time of your hardware.",
           mark=["nina"], notes=[["tr2", "local: count tokens and seconds", "sand"]]),
         B("One study ranked agents by accuracy alone, and they became needlessly complex and costly. So report accuracy and cost side by side.",
           mark=["nina"], notes=[["br1", "accuracy and cost, side by side", "mint"]]),
     ]},
    {"part": 0, "beat": "MAP", "title": "The lab runs three tasks, ten times each",
     "base": {"names": "code", "lines": 4},
     "beats": [
         B("The lab runs three tasks, ten times each, on a small agent loop with bill tools.",
           mark=["small"], move=[["ns", "req", 0], ["sd", "back", 1200]]),
         B("The simple task asks how much is due on one bill. It passes with $84.20.",
           "The simple task asks how much is due on one bill. It passes with eighty-four dollars twenty.",
           mark=["door"], notes=[["tl1", "simple: one bill, $84.20", "mint"]]),
         B("The messy task is a sloppy message about a water payment. It passes when the answer says that the payment failed and that $41.75 is due.",
           "The messy task is a sloppy message about a water payment. It passes when the answer says that the payment failed and that forty-one dollars seventy-five is due.",
           mark=["door"], notes=[["tl2", "messy: payment failed, $41.75 due", "sand"]]),
         B("The third task asks about a gas bill, and no gas bill exists. It passes only when the answer gives no amount.",
           mark=["door"], notes=[["tl3", "no answer: a pass gives no amount", "violet"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "One success cost 3,403 tokens",
     "base": {"names": "code", "total": by("", "3,403"), "lines": 4},
     "beats": [
         B("The small model ran with all help docs in the prompt. 22 of 30 tasks passed.",
           "The small model ran with all help docs in the prompt. Twenty-two of thirty tasks passed.",
           mark=["small", "docs"], notes=[["tr1", "22 of 30 pass", "mint"]], move=[["ds", "heavy", 0], ["sd", "back", 1200]]),
         B("The 30 runs used 74,868 tokens. Divided by 22 passes, one success cost 3,403 tokens.",
           "The thirty runs used seventy-four thousand eight hundred sixty-eight tokens. Divided by twenty-two passes, one success cost three thousand four hundred three tokens.",
           mark=["bill"], notes=[["tr2", "74,868 / 22 = 3,403", "ink"]], move=[["nb", "write", 300]]),
         B("This is the real output of that run.", mark=["bill"], panel="worked"),
         B("The line of each task shows where the cost comes from. The messy task passed only 4 times in 10.",
           "The line of each task shows where the cost comes from. The messy task passed only four times in ten.",
           mark=["bill"], panel="worked"),
     ]},
    # ---------------- part 2: what one run sends
    {"part": 1, "beat": "FAMILIAR + NAME", "title": "Each stop carries the whole load again",
     "base": {"names": by("story", "story", "code"), "open": False, "parcel": False, "lines": 3},
     "beats": [
         B("Nina follows one trip. The van has three stops, and it comes back to the depot after each one.",
           mark=["small"], move=[["ns", "req", 0], ["ns", "back", 1300, "back"]]),
         B("At each stop, the van carries the full catalogue again, and the notes of the stops before.",
           mark=["docs"], move=[["ds", "heavy", 300]], notes=[["tl1", "the catalogue rides each time", "danger"]]),
         B("In your code, each model call sends the prompt, the tools, the history and each tool result again.",
           mark=["small"], notes=[["tl2", "each call: all messages again", "violet"]]),
         B("One messy run had 3 calls: 1,208, 1,375 and 1,451 input tokens.",
           "One messy run had three calls, with about twelve hundred, thirteen hundred and fourteen hundred input tokens.",
           mark=["bill"], panel="one"),
         B("The output was small next to the input each time. So a long prompt costs you again at each step.",
           "The output was small next to the input each time. So a long prompt costs you again at each step.",
           mark=["bill"], panel="one"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Read the token counts from the model server",
     "base": {"names": "code", "lines": 3},
     "beats": [
         B("Ollama gives exact token counts in each reply. Do not count with tiktoken, which uses the encodings of OpenAI.",
           "Ollama gives exact token counts in each reply. Do not count with tick token, which uses the encodings of Open A I.",
           mark=["bill"], notes=[["tl1", "count with the server, not tiktoken", "ink"]]),
         B("The input count of Ollama also includes the tokens that come from the cache.",
           mark=["bill"], notes=[["tl2", "prompt_eval_count includes the cache", "sand"]]),
         B("The same docs and the same question two times: the second call read 767 of 771 tokens from the cache.",
           "The same docs and the same question two times: the second call read seven hundred sixty-seven of seven hundred seventy-one tokens from the cache.",
           mark=["bill"], panel="usage"),
         B("A new question after the same docs read almost nothing from the cache. So test the cache on your own model.",
           mark=["bill"], panel="usage"),
     ]},
    # ---------------- part 3: a cheaper model is cheaper only per success
    {"part": 2, "beat": "PREDICT", "title": "Which van uses fewer tokens for each parcel?",
     "base": {"names": "code", "carries": False, "lines": 4},
     "beats": [
         B("Now the two vans run the same 30 tasks, with only the rules in the prompt.",
           "Now the two vans run the same thirty tasks, with only the rules in the prompt.",
           mark=["small", "large"], move=[["ns", "req", 0], ["nl", "req", 400]]),
         B("The large model costs 20 times more per token.",
           "The large model costs twenty times more per token.",
           mark=["large"], notes=[["tr1", "large: 20 times the price per token", "sand"]]),
         B("Make a guess. Which model uses fewer tokens for each task that passes?", mark=["small", "large"]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "The large van used fewer tokens per success",
     "base": {"names": "code", "carries": False, "lost": by(False, False, True, True), "lines": 4},
     "beats": [
         B("The large model used fewer tokens per pass in each of the three runs.",
           mark=["large"], panel="models"),
         B("The small model needed 1,385 to 1,574 tokens per pass, and the large one 1,197 to 1,316.",
           "The small model needed thirteen hundred eighty-five to fifteen seventy-four tokens per pass, and the large one eleven ninety-seven to thirteen sixteen.",
           mark=["large"], panel="models"),
         B("The messy task makes the difference. The small model passed it only 1, 2 and 1 times in 10.",
           "The messy task makes the difference. The small model passed it only one, two and one times in ten.",
           mark=["small"], notes=[["tl1", "messy: small model 1, 2, 1 of 10", "danger"]], move=[["sd", "poison", 300]]),
         B("Each lost trip still burns fuel. So one messy success cost the small model 13,320 tokens, and the large one 3,462.",
           "Each lost trip still burns fuel. So one messy success cost the small model thirteen thousand three hundred twenty tokens, and the large one three thousand four hundred sixty-two.",
           mark=["bill"], notes=[["tl2", "messy: 13,320 against 3,462 tokens", "sand"]], move=[["nb", "write", 300]]),
     ]},
    {"part": 2, "beat": "PAIN + MORAL", "title": "In dollars, the small van still wins",
     "base": {"names": "code", "carries": False, "lines": 4},
     "beats": [
         B("But Sara pays 20 times more for her fuel. So in dollars, the small model is still 15 to 18 times cheaper.",
           "But Sara pays twenty times more for her fuel. So in dollars, the small model is still fifteen to eighteen times cheaper.",
           mark=["large", "bill"], notes=[["tr1", "dollars: small 15 to 18 times cheaper", "mint"]]),
         B("So the cheaper model raised the tokens per success, and it lowered the dollars per success.",
           mark=["small"], notes=[["tr2", "more tokens, fewer dollars", "sand"]]),
         B("Count what you pay for: your hardware time, or a price per token.",
           mark=["nina"], notes=[["br1", "count what you pay for", "ink"]]),
         B("The rule is simple arithmetic. Cost per success is the cost per attempt divided by the success rate.",
           mark=["bill"], notes=[["tl1", "cost per try / success rate", "violet"]]),
         B("A model at 1 cent and 50% costs 2 cents per success. A model at 3 cents and 95% costs about 3.2 cents.",
           "A model at one cent and fifty percent costs two cents per success. A model at three cents and ninety-five percent costs about three point two cents.",
           mark=["bill"], notes=[["tl2", "1 cent at 50%: 2 cents per success", "sand"]]),
     ]},
    {"part": 2, "beat": "MAP", "title": "A cascade tries the small van first",
     "base": {"names": "code", "carries": False, "lines": 4},
     "beats": [
         B("A cascade uses both vans. It sends a task to the small model first, and to the large one when a check fails.",
           mark=["small", "large"], move=[["ns", "req", 0], ["sd", "poison", 1100], ["nl", "req", 2300]]),
         B("The lesson Cost control and model routing builds such a router.",
           mark=["nina"], notes=[["tl1", "cascade: small first, then large", "violet"]]),
         B("A cascade works only when your code can see the failure, and when a retry is safe.",
           mark=["nina"], notes=[["br1", "a cascade needs a check, a safe retry", "ink"]]),
     ]},
    # ---------------- part 4: a shorter prompt, and where it stops helping
    {"part": 3, "beat": "SHRINK", "title": "Leave the heavy catalogue at the depot",
     "base": {"names": by("story", "code"), "carries": by(True, False), "lines": 4},
     "beats": [
         B("Nina looks in the van of Omar. A heavy catalogue rides along on each trip, and no stop needs it.",
           mark=["docs"], move=[["ds", "heavy", 300]]),
         B("The first setup put all seven help docs in the prompt. The second setup kept only three rules.",
           mark=["docs"], notes=[["tl1", "setup 2: rules only, no docs", "mint"]]),
         B("The input fell by more than half, and the passes stayed about the same.",
           mark=["small"], notes=[["tl2", "input: less than half", "mint"]], move=[["ns", "req", 300]]),
         B("These are the token counts of the three runs of each setup.", mark=["bill"], panel="input"),
         B("So the tokens per pass fell by more than half too.", mark=["bill"], panel="input"),
     ]},
    {"part": 3, "beat": "LIMIT", "title": "A cut too far makes a stop fail",
     "base": {"names": "code", "carries": False, "lost": by(True, True, False), "lines": 4},
     "beats": [
         B("But a cut can go too far. Take out a fact that a task needs, and that task fails more.",
           mark=["small"], move=[["sd", "poison", 300]]),
         B("Each failure adds tokens and no pass. So run the whole task set after each cut.",
           mark=["nina"], notes=[["tl1", "run the task set after each cut", "ink"]]),
         B("A prompt cache also lowers the cost of a long start that does not change.",
           mark=["docs"], notes=[["tr1", "a cache: for a start that stays", "mint"]]),
         B("On a paid API, a cache read costs a tenth of the input price. It helps only when the stable part comes first.",
           "On a paid A P I, a cache read costs a tenth of the input price. It helps only when the stable part comes first.",
           mark=["bill"], notes=[["tr2", "paid cache read: a tenth of the price", "sand"]]),
     ]},
    # ---------------- part 5: report it so that nobody can fool you
    {"part": 4, "beat": "BREAK", "title": "Two easy reports make the runs look cheaper",
     "base": {"names": "code", "total": by("", "2,496", "2,330", "3,403"), "lines": 4},
     "beats": [
         B("Now Nina writes the report for the boss. The same 30 runs give three different numbers.",
           "Now Nina writes the report for the boss. The same thirty runs give three different numbers.",
           mark=["nina"], move=[["nb", "write", 300]]),
         B("Per run, the cost is 2,496 tokens. That hides the failed tasks.",
           "Per run, the cost is two thousand four hundred ninety-six tokens. That hides the failed tasks.",
           mark=["bill"], notes=[["tl1", "per run: 2,496", "danger"]]),
         B("Per pass with the failed runs dropped, it is 2,330. The failed runs were the longest, so they vanish from the bill.",
           "Per pass with the failed runs dropped, it is two thousand three hundred thirty. The failed runs were the longest, so they vanish from the bill.",
           mark=["bill"], notes=[["tl2", "failed runs dropped: 2,330", "danger"]]),
         B("With every run counted, one pass cost 3,403 tokens. That is the honest number.",
           "With every run counted, one pass cost three thousand four hundred three tokens. That is the honest number.",
           mark=["bill"], notes=[["tl3", "every run counted: 3,403", "mint"]]),
         B("A study of coding agents found the same thing. A failed run is often the longest run.",
           mark=["small"], notes=[["br1", "a failed run is often the longest", "ink"]]),
     ]},
    {"part": 4, "beat": "MORAL", "title": "One run is not enough, so write ranges",
     "base": {"names": "code", "total": "3,403", "lines": 4},
     "beats": [
         B("One run is not enough. Three runs of the same setup gave 3,403 to 3,759 tokens per pass.",
           "One run is not enough. Three runs of the same setup gave three thousand four hundred three to three thousand seven hundred fifty-nine tokens per pass.",
           mark=["bill"], notes=[["tr1", "3 runs: 3,403 to 3,759 per pass", "sand"]]),
         B("The messy task passed 1 to 4 times in 10. With 1 pass, its cost per success was 36,315 tokens.",
           "The messy task passed one to four times in ten. With one pass, its cost per success was thirty-six thousand three hundred fifteen tokens.",
           mark=["small"], notes=[["tr2", "messy, 1 pass: 36,315 tokens", "danger"]]),
         B("So the report gives the pass rate as a range, and the tokens per pass with every run counted.",
           mark=["nina"], notes=[["tl1", "1. the pass rate, as a range", "mint"], ["tl2", "2. tokens per pass, every run", "mint"]]),
         B("It gives the seconds per pass on a named machine, and dollars only at a named price and its date.",
           mark=["nina"], notes=[["tl3", "3. seconds per pass, named machine", "mint"], ["br1", "4. dollars: a named price and date", "mint"]]),
         B("Prices change. The price of one model fell 80% after its launch.",
           "Prices change. The price of one model fell eighty percent after its launch.",
           mark=["bill"], notes=[["br2", "a price fell 80% after its launch", "sand"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "The boss gets the same answer each time",
     "base": {"names": "code", "total": "3,403", "lines": 4},
     "beats": [
         B("Back to the depot. The boss asks again, and the report answers with ranges and every trip counted.",
           mark=["nina", "bill"], bubble=["boss", "Boss", "Every trip counted. Now I can compare.", "good"], move=[["nb", "write", 300]]),
         B("In your code, count the tokens of whole runs, with every retry and every failure.",
           mark=["bill"], notes=[["tl1", "count whole runs, failures too", "ink"]]),
         B("Divide by the runs that pass, and repeat the runs before you trust a difference.",
           mark=["door"], notes=[["tl2", "divide by passes, repeat the runs", "mint"]], move=[["sd", "back", 0], ["ld", "back", 400]]),
     ]},
]

STORY = {
    "slug": "w10d15-concept", "lesson": "w10d15", "kind": "concept",
    "title": "Cost per successful task",
    "claim": "Count the tokens of every run, the failed ones too, and divide by the runs that pass: a cheaper model is cheaper only per success.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w10d15.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
