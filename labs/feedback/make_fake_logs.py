# feedback/make_fake_logs.py
"""Write one week of FAKE Acme BillPay logs, shaped like the files of the w10d8 app, to practice on.
Run from the repo root: uv run python feedback/make_fake_logs.py
The story hidden in the data: a bad release breaks AutoPay answers on days 3 and 4 (fixed on day 5),
and from day 6 a new UI shows the thumbs only after a user copies an answer.
"""
import json
import random
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

OUT = Path(__file__).parent / "fake"
DAYS, THREADS_PER_DAY = 7, 150
START = datetime.now(timezone.utc).replace(hour=9, minute=0, second=0, microsecond=0) - timedelta(days=DAYS)
random.seed(10)

QUESTIONS = {  # topic -> (first question, the same question reworded)
    "autopay": ("when does autopay take the money", "when exactly does autopay take money from my account"),
    "late_fee": ("how much is the late fee", "what late fee do I pay if I am late"),
    "cutoff": ("what time is the payment cutoff", "what is the cutoff time to pay today"),
    "methods": ("can I pay with a debit card", "is a debit card ok for paying my bill"),
}
ANSWERS = {"autopay": "AutoPay runs 2 days before the due date. [1]", "late_fee": "The late fee is $30. [1]",
           "cutoff": "Pay by 8 pm Eastern to count for today. [1]", "methods": "Yes, a bank account or a debit card. [1]"}
BAD = {"autopay": "AutoPay runs on the due date. [1]", "other": "I am not sure. Please check the help center."}
NEXT_IF_BAD = ["that's wrong, it took the money earlier", "no, I asked something else", "can I talk to a real person"]

traces, feedback, events = [], [], []
for d in range(DAYS):
    day = START + timedelta(days=d)
    for t in range(THREADS_PER_DAY):
        thread_id, topic = f"th-{d}{t:03d}", random.choice(list(QUESTIONS))
        question, when = QUESTIONS[topic][0], day + timedelta(minutes=4 * t)
        for n in range(5):
            broken = topic == "autopay" and d in (2, 3)                 # the bad release: days 3 and 4
            good = random.random() < (0.2 if broken else 0.9)
            trace_id = uuid.UUID(int=random.getrandbits(128)).hex[:12]
            stopped = random.random() < (0.02 if good else 0.2)
            traces.append({"trace_id": trace_id, "parent_id": None, "name": "invoke_agent ask_stream",
                           "start": (when + timedelta(minutes=n)).timestamp(), "status": "stopped" if stopped else "ok",
                           "attributes": {"gen_ai.operation.name": "invoke_agent", "thread_id": thread_id},
                           "input": question, "output": ANSWERS[topic] if good else BAD.get(topic, BAD["other"])})
            acts = [a for a, p in (("copy", .35 if good else .05), ("regenerate", .03 if good else .25)) if random.random() < p]
            events += [{"ts": round(traces[-1]["start"]), "trace_id": trace_id, "event": a} for a in acts]
            can_rate = d < 5 or "copy" in acts                            # from day 6, the UI hides thumbs until a copy
            if can_rate and random.random() < (0.1 if d >= 5 else 0.06 if good else 0.2):
                score = int(random.random() < (0.9 if good else 0.2))     # 1 = thumbs up, 0 = thumbs down
                comment = "" if score or random.random() < 0.6 else random.choice(["wrong", "not my question"])
                feedback.append({"ts": round(traces[-1]["start"]), "trace_id": trace_id, "thread_id": thread_id,
                                 "score": score, "comment": comment})
            if random.random() < (0.65 if good else 0.3):
                break                                                     # the user leaves
            if good:                                                      # a new, different question
                topic = random.choice([k for k in QUESTIONS if k != topic])
                question = QUESTIONS[topic][0]
            else:                                                         # reword, complain or ask for a human
                question = random.choice([QUESTIONS[topic][1]] * 3 + NEXT_IF_BAD)

OUT.mkdir(parents=True, exist_ok=True)
for name, rows in (("traces.jsonl", traces), ("feedback.jsonl", feedback), ("events.jsonl", events)):
    (OUT / name).write_text("".join(json.dumps(r) + "\n" for r in rows), encoding="utf-8")
print(f"wrote {len(traces)} turns in {DAYS * THREADS_PER_DAY} threads, {len(feedback)} ratings, {len(events)} events")
