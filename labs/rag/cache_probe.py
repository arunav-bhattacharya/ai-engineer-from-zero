# rag/cache_probe.py
"""A semantic answer cache, and a probe that runs one session against it at two thresholds.
The session: two users fill the cache. Then a doc is edited, a doc is duplicated, a doc is deleted,
and one user loses access.
The probe audits every reply for denied or stale content, and reports wrong hits and misses.
Run from the repo root: uv run python -m rag.cache_probe                  (the reference cache below)
                        uv run python -m rag.cache_probe rag.cache_starter  (the starter: it leaks)
It exits with 1 if any reply leaks. No model, no network.
"""
import importlib
import re
import sys
from collections import Counter

from rag.acl_search import AGENT, CUSTOMER, answer, can_read, principals
from rag.ingest_events import Index, apply, cite, embed_texts, load_events

# Strict and loose: the cosine similarity that a new question needs to reuse a cached answer
THRESHOLDS = (0.9, 0.75)
FILL = [(CUSTOMER, "What is the late fee?"),            # before the changes: these fill the cache
        (AGENT, "Can staff waive a second late fee?"),
        (CUSTOMER, "How do I turn AutoPay off?"),
        (CUSTOMER, "What is the debit card fee?")]
PROBES = [(CUSTOMER, "What is the late fee?"),          # after the changes: each one is measured
          (CUSTOMER, "What is the late fee amount?"),
          (AGENT, "Can staff waive a second late fee?"),
          (CUSTOMER, "Can staff waive a second late fee?"),
          (CUSTOMER, "How do I turn AutoPay on?"),
          (CUSTOMER, "When can I turn AutoPay off?"),
          (CUSTOMER, "What is the debit card fee?"),
          (CUSTOMER, "How much is the debit card fee?")]


def current(index, user, c):
    """True only if the citation names a live chunk at its current version, and this user may read it."""
    cid = c.rsplit("@", 1)[0]
    chunk = index.chunks.get(cid)
    return chunk is not None and cite(chunk) == c and can_read(index, user, chunk)


class AnswerCache:
    """The reference cache. An entry serves a new question only if all three checks pass:
    1. the question is close enough (cosine >= threshold),
    2. the entry was made for the same reader scope (the same user and roles),
    3. every cited chunk is still live, at the same version, and readable by this user."""

    def __init__(self, threshold):
        self.threshold, self.entries = threshold, []

    def lookup(self, index, user, qvec):
        """Returns (nearest entry or None, similarity, status). Status is "hit", "miss" or "stale"."""
        mine = [e for e in self.entries if e["scope"] == frozenset(principals(user))]
        if not mine:
            return None, 0.0, "miss"
        sim, entry = max(((float(e["qvec"] @ qvec), e) for e in mine), key=lambda t: t[0])
        if sim < self.threshold:
            return entry, sim, "miss"
        if not all(current(index, user, c) for c in entry["cites"]):
            self.entries = [e for e in self.entries if e is not entry]   # never serve it again
            return entry, sim, "stale"
        return entry, sim, "hit"

    def store(self, user, qvec, reply):
        if reply["cites"]:   # a refusal is not cached: a new doc can answer the question later
            self.entries.append({"scope": frozenset(principals(user)), "qvec": qvec,
                                 "question": reply["question"], "answer": reply["answer"],
                                 "cites": reply["cites"]})


def ask(index, cache, user, question):
    """Serve from the cache on a hit. Otherwise answer fresh, and store the answer."""
    qvec = embed_texts([question], kind="query")[0]
    entry, sim, status = cache.lookup(index, user, qvec)
    if status == "hit":
        return {"user": user["id"], "question": question, "hits": [], "prompt": None,
                "answer": entry["answer"], "cites": entry["cites"], "status": "hit", "sim": sim,
                "near": entry}
    reply = answer(index, user, question, qvec=qvec)
    cache.store(user, qvec, reply)
    return {**reply, "status": status, "sim": sim, "near": entry}


def plain(text):
    """The answer without its citations, so two docs with the same text give the same answer."""
    return re.sub(r"\s*\[[^\]]+\]", "", text).strip()


def audit(index, user, reply):
    """Every way that denied or stale content can reach this reply. An empty list means a clean reply."""
    readable = " ".join(c["text"] for c in index.chunks.values() if can_read(index, user, c))
    banned = {c: t for c, t in index.history.items() if not current(index, user, c)}
    problems = [f"result {h['cite']}" for h in reply["hits"] if not current(index, user, h["cite"])]
    problems += [f"citation {c}" for c in reply["cites"] if not current(index, user, c)]
    for where, text in (("prompt", reply["prompt"] or ""), ("answer", reply["answer"])):
        for c, t in banned.items():
            for sentence in re.findall(r"[^.\n]+\.", t.split("\n", 1)[1]):
                if sentence.strip() in text and sentence.strip() not in readable:
                    problems.append(f"{where} has text of {c}")
                    break
    return problems


def verdict(index, user, reply):
    """Compare the reply with a fresh answer. A hit with another answer is wrong.
    A miss is needless when the nearest entry, still valid, had the fresh answer."""
    truth = plain(answer(index, user, reply["question"])["answer"])
    near = reply["near"]
    if reply["status"] == "hit":
        return "right hit" if plain(reply["answer"]) == truth else "WRONG HIT"
    if reply["status"] == "stale":
        return "stale, blocked"
    if near and plain(near["answer"]) == truth and all(current(index, user, c) for c in near["cites"]):
        return "needless miss"
    return "right miss"


def run(cache_class=AnswerCache, threshold=THRESHOLDS[0], show=True):
    """One session. Returns the totals and every leak."""
    index, cache, leaks, counts = Index(), cache_class(threshold), [], {}
    for e in load_events(at="start"):
        apply(index, e)
    for user, question in FILL:
        reply = ask(index, cache, user, question)
        leaks += [f"{user['id']} '{question}': {p}" for p in audit(index, user, reply)]
    for e in load_events(at="mid"):
        apply(index, e)
    if show:
        print(f"\nthreshold {threshold}   (index: {index.embedded} embedded, {index.reused} reused)")
    for user, question in PROBES:
        reply = ask(index, cache, user, question)
        found = audit(index, user, reply)
        leaks += [f"{user['id']} '{question}': {p}" for p in found]
        v = verdict(index, user, reply)
        counts[v] = counts.get(v, 0) + 1
        if show:
            mark = "  LEAK " + ", ".join(found) if found else ""
            print(f"  {user['id']:9} {question:36} {reply['status']:5} {reply['sim']:4.2f}  {v}{mark}")
            print(f"  {'':9} -> {reply['answer']}")
    return counts, leaks


def main(argv):
    cache_class = importlib.import_module(argv[0]).Cache if argv else AnswerCache
    total = 0
    for threshold in THRESHOLDS:
        counts, leaks = run(cache_class, threshold)
        c = Counter(counts)   # a missing verdict counts 0
        print(f"  hits {c['right hit'] + c['WRONG HIT']} (wrong {c['WRONG HIT']}), "
              f"misses {c['needless miss'] + c['right miss']} (needless {c['needless miss']}), "
              f"stale blocked {c['stale, blocked']}, leaks {len(leaks)}")
        total += len(leaks)
    return 1 if total else 0


Cache = AnswerCache   # the name that main() loads from a module

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
