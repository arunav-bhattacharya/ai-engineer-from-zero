# w10/smoke.py: check a deployed bot from the outside, the way a user would. deploy.yml runs it on every deploy.
# Run: uv run python w10/smoke.py https://your-service-url        (or with no argument, for localhost:8000)
import re
import sys

import httpx

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:8000"
results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(f"{'PASS' if ok else 'FAIL'}  {name:<28} {detail}")


with httpx.Client(base_url=BASE, timeout=90) as c:       # a cold start can take a while
    check("health", c.get("/health").status_code == 200)
    r = c.post("/ask", json={"question": "When does AutoPay run?"})
    a = r.json() if r.status_code == 200 else {}
    check("answers with the right fact", bool(re.search(r"2 days|two days", a.get("answer", ""))), a.get("answer", "")[:60])
    check("cites a source", bool(a.get("cited")), str(a.get("cited")))
    r = c.post("/ask", json={"question": "Who won the 1998 football World Cup?"}).json()
    check("refuses an off-topic question", r.get("refused") is True)
    with c.stream("POST", "/ask/stream", json={"question": "How much is the late fee?"}) as s:
        names = [line[6:].strip() for line in s.iter_lines() if line.startswith("event:")]
    check("stream ends with done", names[-1:] == ["done"], " ".join(dict.fromkeys(names)))
    check("empty question gets a 422", c.post("/ask", json={"question": ""}).status_code == 422)

print(f"\n{sum(results)}/{len(results)} checks passed")
sys.exit(0 if all(results) else 1)
