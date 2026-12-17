#!/usr/bin/env python3
"""The concept video of w11d8, "Inference optimization": writes redo/content/concept/w11d8.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: one GPU server that hosts an 8B support model for the customers of a payments app. The same floors as the
  lesson diagram: the prompt, GPU memory and the model; the two stopwatches and the goodput gauge; the cheap draft;
  the belt of waiting users and the batch; the load test with its chart.
- The people: Nina, a platform engineer who runs the server, and the customers who wait for replies.
- The stake: Nina must say how many customers the server can take. A wrong number means slow replies on a busy day,
  and a GPU bill for answers that come too late.
- The steps of the idea: two phases, and why memory decides; the four numbers and goodput; a cheaper model (fewer
  bytes, fewer steps); a cheaper service (batching); the load test and its knee (the parts of the lesson, in order).
- The first fix that fails: Nina tests with one user and one short prompt, and quotes the best tokens per second as the
  capacity. The number hides the queue.
- The turn: decode waits on memory, so read fewer bytes or take fewer steps, and let one read of the weights serve many
  users. Then ramp the users, find the knee, and count goodput.
- The return: the same server and the same customers. Nina plans to run below the knee, and the cost uses good tokens
  only. In your own load test, ramp the users and report p95 TTFT, p95 TPOT and goodput.

Real panels: each line is copied from a lab run on the test Mac (labs/w11/batching_sim.py, spec_speedup.py, and
bench_stream.py against fake_server.py) or from the worked example of the lesson. A long line can be split or
shortened, never typed new.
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
    "spec": {"title": "w11/spec_speedup.py", "kind": "output",
             "src": "labs/w11/spec_speedup.py, run on the test Mac (the first table)",
             "lines": ["$ uv run python w11/spec_speedup.py",
                       "alpha gamma     c  tokens/step  speedup",
                       "  0.8     5  0.05         3.69    2.95x",
                       "  0.8     5  0.20         3.69    1.84x",
                       "  0.5     5  0.20         1.97    0.98x  slower than no draft"]},
    "batching": {"title": "w11/batching_sim.py", "kind": "output",
                 "src": "labs/w11/batching_sim.py, run on the test Mac; lesson part 4 try box",
                 "lines": ["$ uv run python w11/batching_sim.py",
                           "    static:  1500 steps, slots busy  22%, mean finish    900, p95 finish   1500",
                           "continuous:   490 steps, slots busy  68%, mean finish    128, p95 finish    369"]},
    "bench": {"title": "w11/bench_stream.py against w11/fake_server.py", "kind": "output",
              "src": "labs/w11/bench_stream.py against labs/w11/fake_server.py (8 slots), run on the test Mac; lesson part 5 try box",
              "lines": ["users  p50 ttft  p95 ttft  p95 tpot  p95 e2e   tok/s  good/s  ok % errors",
                        "    1     0.19s     0.20s      25ms    1.74s      37    0.58  100%      0",
                        "    2     0.20s     0.26s      26ms    1.91s      69    1.08  100%      0",
                        "    4     0.20s     0.22s      30ms    2.11s     123    1.92  100%      0",
                        "    8     0.22s     0.23s      38ms    2.62s     196    3.07  100%      0",
                        "   16     2.78s     2.81s      38ms    5.20s     198    0.52   17%      0",
                        "   32     7.94s     8.02s      38ms   10.43s     197    0.32   10%      0"]},
    "cost": {"title": "the worked example: price it at a batch size of 32", "kind": "output",
             "src": "the worked example of the lesson, steps 4 and 5 (example numbers)",
             "lines": ["32 tokens per step / 0.012 s = about 2,670 tokens per second",
                       "2,670 x 3,600                = about 9.6 million tokens per hour",
                       "$3 / 9.6 million             = about $0.31 per million",
                       "",
                       "2,670 x 0.9 = about 2,400 good tokens per second",
                       "$3 / 8.6 million per hour = about $0.35 per million"]},
}

CHECK = [["your", "ok"], ["bill", "ok"], ["is", "ok"], ["due", "ok"], ["Friday → Monday", "bad"]]

STEPS = [
    # ---------------- part 1: two phases, and why memory decides
    {"part": 0, "beat": "QUESTION", "title": "How many customers can one GPU take?",
     "base": {"lay": "phases", "outOn": True},
     "beats": [
         B("Nina hosts an 8B support model on one GPU for the customers of a payments app.",
           "Nina hosts a support model on one GPU for the customers of a payments app.",
           mark=["model"], move=[["pm", "req", 0], ["mo", "back", 1100]]),
         B("She sends one short question, and the reply streams back fast. Her manager asks how many customers the server can take.",
           mark=["out"], notes=[["l1", "one user: fast", "mint"], ["r1", "how many customers?", "sand"]]),
     ]},
    {"part": 0, "beat": "NAME + PREDICT", "title": "Prefill reads the prompt, decode writes the reply",
     "base": {"lay": "phases", "outOn": by(False, True, True)},
     "beats": [
         B("Every request runs in two phases. In prefill, the model reads the whole prompt in one pass.",
           mark=["prompt"], move=[["pm", "req", 0]], notes=[["l1", "prefill: the whole prompt, one pass", "mint"]]),
         B("In decode, it writes the reply one token per pass. Each pass reads every weight from GPU memory again.",
           mark=["gpu"], move=[["gm", "mine", 0], ["mo", "back", 1100], ["gm", "mine", 1500]], notes=[["r1", "decode: one token per pass", "violet"]]),
         B("Make a guess: what mostly limits how fast the words of the reply appear?", mark=["model"]),
     ]},
    {"part": 0, "beat": "RULE", "title": "Memory sets the ceiling of decode",
     "base": {"lay": "ceiling", "busy": by(False, True, True, True)},
     "beats": [
         B("The speed of the memory. An H100 can do about 300 operations for every byte that it reads.",
           "The speed of the memory. A big data centre GPU can do about three hundred operations for every byte that it reads.",
           mark=["gpu"], move=[["gm", "mine", 0]], notes=[["l1", "the chip: about 300 operations per byte", "ink"]]),
         B("Decode for one user does about 1 operation per byte. So the math units wait for the memory most of the time.",
           "Decode for one user does about one operation per byte. So the math units wait for the memory most of the time.",
           mark=["model"], move=[["gm", "mine", 0]], notes=[["r1", "decode: about 1 operation per byte", "danger"]]),
         B("For an 8B model in bf16, 3.35 TB/s over 16 GB gives about 210 tokens per second. That is the ceiling for one user.",
           "For this model, the bandwidth divided by the bytes of the weights gives about two hundred tokens per second. That is the ceiling for one user.",
           mark=["sw"], move=[["ms", "back", 0]], notes=[["l2", "3.35 TB/s ÷ 16 GB = about 210 tokens/s", "mint"]]),
         B("Decode waits on memory. To make it faster, read fewer bytes per step, or take fewer steps.",
           mark=["sw"], notes=[["r2", "fewer bytes, or fewer steps", "ink"]]),
     ]},
    # ---------------- part 2: the numbers
    {"part": 1, "beat": "NAME", "title": "TTFT, TPOT and goodput",
     "base": {"lay": "numbers", "tpot": by(False, True, True, True), "good": by(False, False, True, True)},
     "beats": [
         B("A customer asks a question. The time to the first token, TTFT, is the wait in the queue plus prefill.",
           "A customer asks a question. The time to the first token, T T F T, is the wait in the queue plus prefill.",
           mark=["ttft"], bubble=["cust", "Customer", "Why was I charged twice?"], move=[["cm", "req", 0], ["mf", "back", 1100]]),
         B("The time per output token, TPOT, is the gap between later tokens. It is the decode speed that one user feels.",
           "The time per output token, T P O T, is the gap between later tokens. It is the decode speed that one user feels.",
           mark=["tpot"], bubble=None, move=[["mp", "back", 0]]),
         B("Throughput alone can fool you. More users can raise it a little, while each user waits much longer.",
           mark=["gp"], notes=[["l1", "throughput alone can fool you", "danger"]]),
         B("So count goodput, the requests per second that meet the targets for both TTFT and TPOT. A late answer is wasted work.",
           "So count goodput, the requests per second that meet the targets for both numbers. A late answer is wasted work.",
           mark=["gp"], move=[["fg", "back", 0], ["pg", "back", 0]], notes=[["r1", "a late answer is wasted work", "mint"]]),
     ]},
    # ---------------- part 3: a cheaper model
    {"part": 2, "beat": "SHOW", "title": "Fewer bytes: a smaller model",
     "base": {"lay": "draft", "q": by(False, True, True)},
     "beats": [
         B("First, read fewer bytes per step. Weights in 4-bit are a quarter of bf16, so decode reads a quarter as much.",
           "First, read fewer bytes per step. Weights in four bit are a quarter of sixteen bit, so decode reads a quarter as much.",
           mark=["gpu"], move=[["gb", "mine", 0]], notes=[["l1", "quantize: a quarter of the bytes", "mint"]]),
         B("Distillation trains a small student to copy a big teacher. DistilBERT was 40% smaller and 60% faster.",
           "Distillation trains a small student to copy a big teacher. One student model was forty percent smaller and sixty percent faster.",
           mark=["big"], notes=[["r1", "distill: 40% smaller, 60% faster", "mint"]]),
         B("Pruning cuts the parts that matter least, and then it trains briefly to recover. Run your evals again after each change.",
           mark=["big"], notes=[["l2", "prune, then run the evals again", "sand"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "Fewer steps: a cheap draft, one check",
     "base": {"lay": "draft", "q": True, "draftOn": True, "check": by(None, CHECK, CHECK)},
     "beats": [
         B("Second, take fewer steps. A cheap draft model writes a few tokens: your bill is due Friday.",
           mark=["draft"], move=[["db", "req", 0]], notes=[["l1", "draft: your bill is due Friday", "sand"]]),
         B("The big model checks all of them in one pass. It agrees up to due, and it writes its own Monday.",
           mark=["chk"], move=[["bc", "back", 0]], notes=[["r1", "keeps 4 draft tokens, adds Monday", "mint"]]),
         B("That is five tokens from one pass, at about the cost of one, because decode waits on memory anyway.",
           mark=["big"], notes=[["r2", "5 tokens from one pass", "mint"]]),
     ]},
    {"part": 2, "beat": "BREAK", "title": "A draft that is often wrong costs time",
     "base": {"lay": "draft", "q": True, "draftOn": True, "check": [["your", "ok"], ["bill", "bad"], ["is", "bad"], ["due", "bad"]]},
     "beats": [
         B("The draft pays only when it is cheap and usually right. The lab computes the speedup from the formula of the paper.",
           mark=["draft"], panel="spec"),
         B("When the big model accepts only half of the draft tokens, the result is slower than no draft at all. Measure this on your own traffic first.",
           mark=["chk"], notes=[["l1", "half accepted: 0.98 times, slower", "danger"]]),
     ]},
    # ---------------- part 4: a cheaper service
    {"part": 3, "beat": "TURN", "title": "One read of the weights, many users",
     "base": {"lay": "batch", "slots": by("static", "static", "cont", "cont")},
     "beats": [
         B("Decode leaves the math units idle. So one read of the weights can serve many users in the same step, in a batch.",
           mark=["gpu"], move=[["gm", "mine", 0], ["bm", "back", 1100, "back"]], notes=[["l1", "one read serves the whole batch", "violet"]]),
         B("A static batch runs a fixed group until the longest reply ends. Short replies wait, and finished slots sit idle.",
           mark=["batch"], notes=[["r1", "static: finished slots sit idle", "danger"]]),
         B("A continuous batch lets finished requests leave and waiting requests join after every step.",
           mark=["queue"], move=[["qb", "req", 0], ["qb", "req", 500]], notes=[["l2", "continuous: leave and join every step", "mint"]]),
         B("The lab runs the same replies both ways.", mark=["batch"], panel="batching"),
     ]},
    # ---------------- part 5: the load test
    {"part": 4, "beat": "OBVIOUS FIX FAILS", "title": "One user hides the queue",
     "base": {"lay": "knee", "chart": "tok", "pick": False, "swText": "p95 TTFT: 0.20 s"},
     "beats": [
         B("Nina first quotes her one-user test as the capacity. The best tokens per second from one user tell nothing about the queue.",
           mark=["eng"], move=[["es", "req", 0], ["sw", "back", 1100]], notes=[["l1", "one user hides the queue", "danger"]]),
         B("So she ramps the users against a pretend server with 8 batch slots: 1, 2, 4, 8, 16 and 32 users.",
           "So she ramps the users against a pretend server with eight batch slots, from one user up to thirty-two.",
           mark=["chart"], move=[["es", "req", 0], ["es", "req", 400], ["es", "req", 800]], notes=[["r1", "ramp: 1, 2, 4, 8, 16, 32 users", "ink"]]),
     ]},
    {"part": 4, "beat": "SHOW", "title": "Find the knee",
     "base": {"lay": "knee", "chart": by("tok", "tok", "tok", "good"), "pick": by(False, False, True, True),
              "swText": by("p95 TTFT: 0.23 s", "p95 TTFT: 0.23 s", "p95 TTFT: 2.81 s", "p95 TTFT: 2.81 s")},
     "beats": [
         B("The table shows one row per level of users.", mark=["chart"], panel="bench"),
         B("Up to 8 users, tokens per second climb, and the first token stays near 0.2 seconds.",
           "Up to eight users, tokens per second climb, and the first token stays near a fifth of a second.",
           mark=["chart"], notes=[["l1", "up to 8 users: p95 TTFT near 0.2 s", "mint"]]),
         B("Past 8 users, tokens per second stop rising, and at 16 users the first token takes about 3 seconds. The knee sits at the 8 slots.",
           "Past eight users, tokens per second stop rising, and at sixteen users the first token takes about three seconds. The knee sits at the eight slots.",
           mark=["sw"], move=[["es", "req", 0], ["es", "req", 300], ["es", "req", 600]], notes=[["r1", "the knee: at the 8 slots", "danger"]]),
         B("Past the knee, goodput falls. Only about 1 request in 5 meets the targets, so the extra users only wait.",
           "Past the knee, goodput falls. Only about one request in five meets the targets, so the extra users only wait.",
           mark=["chart"], notes=[["r2", "past the knee: goodput falls", "danger"]]),
     ]},
    {"part": 1, "beat": "RULE", "title": "Price good tokens, not all tokens",
     "base": {"lay": "knee", "chart": "good", "pick": True, "swText": "plan below the knee"},
     "beats": [
         B("The cost per million tokens is the GPU price per hour, divided by the millions of good tokens per hour.",
           mark=["chart"], notes=[["l1", "cost: GPU price ÷ good tokens", "ink"]]),
         B("The worked example prices a busy GPU at three dollars an hour, with example numbers.", mark=["chart"], panel="cost"),
         B("When a tenth of the requests miss the target, those tokens do not count, and the cost per million rises.",
           mark=["chart"], notes=[["r1", "late tokens do not count", "danger"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Run below the knee",
     "base": {"lay": "knee", "chart": "good", "pick": True, "swText": "plan below the knee"},
     "beats": [
         B("Back to the manager of Nina. Her answer is now the knee, not the best number from one user.",
           mark=["eng"], notes=[["l1", "capacity: the knee, not one user", "mint"]]),
         B("She plans to run below the knee, and she prices only the good tokens.",
           mark=["chart"], notes=[["r1", "run below the knee", "mint"]]),
         B("In your own load test, ramp the users with real lengths. Report p95 TTFT, p95 TPOT and goodput at your targets.",
           "In your own load test, ramp the users with real lengths. Report the slow end of both times, and the goodput at your targets.",
           mark=["sw"], notes=[["r2", "report: p95 TTFT, p95 TPOT, goodput", "ink"]]),
     ]},
]

STORY = {
    "slug": "w11d8-concept", "lesson": "w11d8", "kind": "concept",
    "title": "Inference optimization",
    "claim": "Decode waits on memory, so serving gets cheap by reading fewer bytes and batching users, and capacity is the knee of a load test, counted in goodput.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w11d8.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
