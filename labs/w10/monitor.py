# w10/monitor.py: a few daily numbers for an LLM feature, compared with a baseline week, plus simple alerts.
# Input: w10/requests.jsonl, one line per request. If it is missing, the demo writes fake data first.
# Run: uv run python w10/monitor.py      (delete w10/requests.jsonl to make fresh fake data)
import json
import random
import statistics
from collections import defaultdict
from pathlib import Path

LOG = Path(__file__).parent / "requests.jsonl"
MIN_JUDGED = 30     # do not alert on a judge rate from fewer samples than this
POINTS = {"judge_pass": -0.05, "refusal": 0.05, "error": 0.02, "thumbs_down": 0.05}   # change in rate
RELATIVE = {"p95_ms": 0.30, "p95_ttft_ms": 0.30, "cost": 0.25, "in_words": 0.30, "out_words": 0.30}


def fake_log(days=8):
    """Seven normal days, then a day where the provider quietly changed the model."""
    rnd = random.Random(7)
    with open(LOG, "w", encoding="utf-8") as f:
        for day in range(1, days + 1):
            bad = day == days
            for _ in range(400):
                out = rnd.randint(60, 140) if bad else rnd.randint(30, 80)
                row = {"day": day, "status": "error" if rnd.random() < 0.01 else "ok",
                       "ms": rnd.gauss(2200 + out * 20, 400), "ttft_ms": rnd.gauss(450, 80),
                       "in_words": rnd.randint(5, 40), "out_words": out, "cost": out * 0.00002,
                       "refused": rnd.random() < (0.10 if bad else 0.03),
                       "judge_pass": (rnd.random() < (0.78 if bad else 0.91)) if rnd.random() < 0.2 else None,
                       "feedback": rnd.choice(["up"] * 8 + ["down"] * (4 if bad else 1)) if rnd.random() < 0.15 else None}
                f.write(json.dumps(row) + "\n")


def summarize(rows, days=1):
    judged = [r["judge_pass"] for r in rows if r["judge_pass"] is not None]
    rated = [r["feedback"] for r in rows if r["feedback"]]
    p95 = lambda xs: statistics.quantiles(xs, n=20)[-1]
    return {"requests": len(rows) / days, "judged": len(judged) / days,
            "judge_pass": sum(judged) / len(judged) if judged else None,
            "refusal": sum(r["refused"] for r in rows) / len(rows),
            "error": sum(r["status"] != "ok" for r in rows) / len(rows),
            "thumbs_down": rated.count("down") / len(rated) if rated else 0.0,
            "p95_ms": p95([r["ms"] for r in rows]), "p95_ttft_ms": p95([r["ttft_ms"] for r in rows]),
            "cost": statistics.mean(r["cost"] for r in rows),
            "in_words": statistics.mean(r["in_words"] for r in rows),
            "out_words": statistics.mean(r["out_words"] for r in rows)}


def alerts(base, today):
    found = []
    for name, limit in POINTS.items():
        if name == "judge_pass" and today["judged"] < MIN_JUDGED:   # too few samples to trust
            continue
        change = today[name] - base[name]
        if (limit < 0 and change <= limit) or (limit > 0 and change >= limit):
            found.append(f"{name} moved {change * 100:+.1f} points (limit {limit * 100:+.0f})")
    for name, limit in RELATIVE.items():
        change = today[name] / base[name] - 1
        if abs(change) >= limit:     # a big drop can be a problem too, such as answers getting cut short
            found.append(f"{name} changed {change:+.0%} (limit +/-{limit:.0%})")
    return found


if __name__ == "__main__":
    if not LOG.exists():
        fake_log()
    by_day = defaultdict(list)
    for line in open(LOG, encoding="utf-8"):
        row = json.loads(line)
        by_day[row["day"]].append(row)
    last = max(by_day)
    base = summarize([r for d, rows in by_day.items() if d != last for r in rows], days=len(by_day) - 1)
    today = summarize(by_day[last])
    for name in base:
        b, t = base[name], today[name]
        print(f"{name:12} baseline {b:9.4f}   day {last} {t:9.4f}")
    for line in alerts(base, today) or ["none"]:
        print("ALERT", line)
