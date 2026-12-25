# w09/graph_repair.py: fix one branch of an agent graph, and keep the rest. (a fake model by default; Ollama is free)
#   A  mark the failed node and its downstream nodes stale, and rerun only those nodes
#   B  a verdict holds the hashes of what it checked, so ship() refuses a stale pass
#   C  two branches edit one memo: a shared write loses an edit, drafts with a merge step do not
# Run: uv run python w09/graph_repair.py            the fake model: exact counts, no Ollama needed
#      uv run python w09/graph_repair.py --ollama   qwen3.5:4b on Ollama (MODEL=qwen3.5:9b to change it)
import argparse
import hashlib
import json
import os
import time
import urllib.request
from collections import deque
from dataclasses import dataclass

MODEL = os.getenv("MODEL", "qwen3.5:4b")
OLLAMA = os.getenv("OLLAMA_URL", "http://localhost:11434")
STATS = {"calls": 0, "tokens": 0, "real": False}
QUESTION = "Does the bill-pay helper charge a late fee when a payment is one day late?"
GRAPH = {  # node: (prompt template, parents). Written in topological order: each parent comes before its children.
    "plan": ("List two facts to check for this question: {question}", []),
    "evidence_for": ("Give one source that says yes, from any year. Facts: {plan}", ["plan"]),
    "evidence_against": ("Give one source that says no. Facts: {plan}", ["plan"]),
    "fee_table": ("Give the late fee and the grace period in one line. Facts: {plan}", ["plan"]),
    "draft": ("Write a memo of 3 sentences. For: {evidence_for} Against: {evidence_against} Fees: {fee_table}",
              ["evidence_for", "evidence_against", "fee_table"]),
    "verify": ("Check the memo against its sources. Answer PASS or FAIL, and one reason. Memo: {draft}", ["draft"]),
}
FIX = "Give one source that says yes, from this year only. Facts: {plan}"   # the check found an old source

def sha(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True).encode()).hexdigest()[:12]

def llm(prompt):
    """One model call. It counts the calls and the tokens. The fake reply changes when the prompt changes."""
    STATS["calls"] += 1
    if not STATS["real"]:
        reply = f"{prompt.split('.')[0]} [{sha(prompt)[:6]}]"
        STATS["tokens"] += len(prompt.split()) + len(reply.split())
        return reply
    body = {"model": MODEL, "prompt": prompt, "stream": False, "think": False,
            "options": {"temperature": 0, "seed": 7, "num_predict": 80}}
    req = urllib.request.Request(f"{OLLAMA}/api/generate", json.dumps(body).encode(), {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        reply = json.load(r)
    STATS["tokens"] += reply.get("prompt_eval_count", 0) + reply.get("eval_count", 0)
    return reply["response"].strip()

def run(graph, cache, question=QUESTION):
    """Run each node whose key is not in the cache. Key = hash of name, template, model, question, parent keys
    and parent outputs. So a changed parent gives a new key, and an unchanged branch is a cache hit."""
    out, keys, ran = {}, {}, []
    for name, (template, parents) in graph.items():
        keys[name] = sha([name, template, MODEL, question, [(p, keys[p], sha(out[p])) for p in parents]])
        if keys[name] not in cache:
            cache[keys[name]] = llm(template.format(question=question, **{p: out[p] for p in parents}))
            ran.append(name)
        out[name] = cache[keys[name]]
    return out, keys, ran

def downstream(graph, start):
    """The node and each node that reads from it, directly or through other nodes (a breadth-first walk)."""
    children = {n: [c for c, (_, ps) in graph.items() if n in ps] for n in graph}
    seen, todo = {start}, deque([start])
    while todo:
        for child in children[todo.popleft()]:
            if child not in seen:
                seen.add(child)
                todo.append(child)
    return [n for n in graph if n in seen]

def repair(graph, cache, keys, failed, template=None):
    """The check failed one node. Drop its result, change its template if a fix is given, and run the graph again."""
    cache.pop(keys[failed], None)
    if template:
        graph = {**graph, failed: (template, graph[failed][1])}
    return run(graph, cache)

VERIFIER = "verify-v1"            # change it when the rules of the check change: each old pass becomes stale

class Stale(Exception):
    """A pass that does not belong to this memo, these inputs or this verifier."""

@dataclass(frozen=True)
class Verdict:
    ok: bool
    artifact: str                 # the hash of the memo that the check read
    inputs: dict                  # the hash of each input that the check read
    verifier: str

def verify(memo, inputs):
    """A check in code, a stand-in for the verify node. The verdict holds the hashes of what it read."""
    ok = bool(memo.strip()) and "TODO" not in memo
    return Verdict(ok, sha(memo), {k: sha(v) for k, v in inputs.items()}, VERIFIER)

def ship(memo, inputs, v, verifier=VERIFIER):
    """Ship only a pass for this exact memo, these exact inputs and this verifier (like If-Match and a 412)."""
    if not v.ok:
        raise Stale("FAIL: the check did not pass")
    if sha(memo) != v.artifact:
        raise Stale("STALE: the memo changed after the check")
    changed = [k for k in v.inputs if sha(inputs.get(k)) != v.inputs[k]]
    if changed:
        raise Stale(f"STALE: input {changed[0]} changed after the check")
    if verifier != v.verifier:
        raise Stale(f"STALE: checked by {v.verifier}, the rules are now {verifier}")
    return f"shipped {v.artifact}"

@dataclass(frozen=True)
class Draft:
    branch: str
    base: str                     # the hash of the memo that the branch read
    changes: dict

def edit(doc, branch, key, ask):
    return Draft(branch, sha(doc), {key: llm(f"{ask}. Text: {doc[key]}")})

def merge(doc, drafts):
    """Apply each draft. A draft from an old memo, or a second change to the same section, is a conflict."""
    merged, owner, conflicts = dict(doc), {}, []
    for d in drafts:
        if d.base != sha(doc):
            conflicts.append(f"{d.branch}: read an old memo")
            continue
        for key, text in d.changes.items():
            if key in owner and merged[key] != text:
                conflicts.append(f"{key}: changed by {owner[key]} and {d.branch}")
                continue
            merged[key], owner[key] = text, d.branch
    return merged, conflicts

def part_a():
    cache, t = {}, time.monotonic()
    out, keys, ran = run(GRAPH, cache)
    print(f"A  first run: {len(ran)} calls, {STATS['tokens']} tokens")
    print(f"   check: evidence_for has an old source. Stale by graph walk: {', '.join(downstream(GRAPH, 'evidence_for'))}")
    before = dict(STATS)
    out, keys, ran = repair(GRAPH, cache, keys, "evidence_for", FIX)
    print(f"   repair: {len(ran)} calls ({', '.join(ran)}), {STATS['tokens'] - before['tokens']} tokens")
    before = dict(STATS)
    run({**GRAPH, "evidence_for": (FIX, ["plan"])}, {})
    print(f"   full rerun: {STATS['calls'] - before['calls']} calls, {STATS['tokens'] - before['tokens']} tokens"
          f"   ({time.monotonic() - t:.1f} s for part A)")
    return out

def part_b(out):
    inputs = {k: out[k] for k in ("evidence_for", "evidence_against", "fee_table")}
    memo, v = out["draft"], verify(out["draft"], inputs)
    cases = {"edit the memo": (memo + " TODO: add the fee.", inputs, VERIFIER),
             "new evidence": (memo, {**inputs, "evidence_against": "A new source."}, VERIFIER),
             "new verifier": (memo, inputs, "verify-v2")}
    print(f"B  verify: ok={v.ok}, memo {v.artifact}, {len(v.inputs)} inputs, {v.verifier}")
    for name, (m, i, ver) in cases.items():
        try:
            result = ship(m, i, v, ver)
        except Stale as e:
            result = str(e)
        print(f"   {name:14} naive: {'shipped' if v.ok else 'refused':8} bound: {result}")

def part_c(out):
    doc = {"intro": out["draft"], "body": out["fee_table"], "risks": "None known."}
    a, b = edit(doc, "A", "intro", "Make it one short sentence"), edit(doc, "B", "risks", "Add one risk")
    shared = dict(doc)
    for d in (a, b):              # each branch writes back the full memo that it read: the last writer wins
        shared = {**doc, **d.changes}
    lost = sum(shared[k] != v for d in (a, b) for k, v in d.changes.items())
    merged, conflicts = merge(doc, [a, b])
    print(f"C  shared write: {lost} of 2 edits lost. Drafts and merge: "
          f"{sum(merged[k] != v for d in (a, b) for k, v in d.changes.items())} lost, {len(conflicts)} conflicts")
    _, conflicts = merge(doc, [a, edit(doc, "B", "intro", "Add the fee to it")])
    print(f"   both branches change intro: {conflicts}")

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--ollama", action="store_true", help=f"use {MODEL} on Ollama")
    STATS["real"] = p.parse_args().ollama
    start = time.monotonic()
    out = part_a()
    part_b(out)
    part_c(out)
    print(f"total: {STATS['calls']} calls, {STATS['tokens']} tokens, {time.monotonic() - start:.1f} s, "
          f"model {MODEL if STATS['real'] else 'fake'}")
