#!/usr/bin/env python3
"""The concept video of w09d16, "Fix one branch, keep the rest": writes redo/content/concept/w09d16.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a newsroom one hour before print. The same floor as the lesson diagram: the memo board at the back, the
  folders of Ana and Ben, Mia at the front with the print gate and the result book.
- The people: Mia, the editor (your runner and its check), and Ana and Ben, two reporters (two parallel branches).
- The stake: the check finds an old source in the folder of Ana. The memo cannot print, and the clock runs.
- The steps of the idea: the graph of six nodes and its stale set; a key for each node; what a LangGraph fork runs
  again; where the savings come from; a pass bound to what it checked; two branches and one memo (the six parts of the
  lesson, in order).
- The first fix that fails: redo every job, six calls for one old source. Then a LangGraph fork from the checkpoint, which
  still runs five of six nodes, also with the default cache.
- The turn: a walk over the graph finds the stale set; a key from the template, the model and the parent outputs keeps
  the good results (3 calls, not 6); a cache key on the read fields cuts the fork to 3; a verdict that holds the hashes;
  drafts with a base hash and one merge step.
- The cost or the limit: the repair saves half of the calls but only about 40% of the tokens; a fix at the root saves
  nothing; a model is not a pure function, so the key must name the model; a runner with a cache is more code to keep.
- The return: the memo prints on time. In your code, find each node that writes the same state key, and put the model
  name in each key.

Real panels: each line is copied from the lesson text (content/w09d16.json: the fake run of part 1, the qwen3.5:4b run
of part 2, the LangGraph output of part 3, the part B and part C output, the code of w09/graph_repair.py) or from a lab
run on this Mac with the fake model (labs/w09/graph_repair.py, the downstream() calls of the try box, and
tests/test_graph_repair.py). A line can be shortened (lines left out, a long line wrapped), never typed new.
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
    "graphmap": {"title": "w09/graph_repair.py: the research graph", "kind": "figure", "kindof": "flow", "fig": "graphmap", "alone": True,
                 "src": "the six nodes of GRAPH in w09/graph_repair.py (lesson part 1, figure dirty)"},
    "graphstale": {"title": "One old source: the stale set", "kind": "figure", "kindof": "flow", "fig": "graphstale", "alone": True,
                   "src": "lesson part 1, figure dirty: 3 of 6 stale, 3 kept"},
    "walk": {"title": "w09/graph_repair.py · downstream()", "kind": "code",
             "src": "labs/w09/graph_repair.py, downstream() without its docstring and its return line",
             "lines": ["def downstream(graph, start):",
                       "    children = {n: [c for c, (_, ps) in graph.items() if n in ps] for n in graph}",
                       "    seen, todo = {start}, deque([start])",
                       "    while todo:",
                       "        for child in children[todo.popleft()]:",
                       "            if child not in seen:",
                       "                seen.add(child)",
                       "                todo.append(child)"]},
    "fake": {"title": "w09/graph_repair.py, the fake model", "kind": "output",
             "src": "lesson part 1, the fake run (the same lines on each computer; checked on this Mac)",
             "lines": ["$ uv run python w09/graph_repair.py",
                       "A  first run: 6 calls, 250 tokens",
                       "   check: evidence_for has an old source. Stale by graph walk: evidence_for, draft, verify",
                       "   repair: 3 calls (evidence_for, draft, verify), 120 tokens",
                       "   full rerun: 6 calls, 253 tokens   (0.0 s for part A)"]},
    "key": {"title": "The key of the node draft", "kind": "figure", "kindof": "anatomy", "fig": "key", "from": "lesson", "alone": True,
            "src": "lesson part 2, figure key (redo/site/figs/w09d16.js)"},
    "ollama": {"title": "w09/graph_repair.py --ollama", "kind": "output",
               "src": "lesson part 2: run 3 of qwen3.5:4b on Ollama, on the test Mac",
               "lines": ["$ uv run python w09/graph_repair.py --ollama",
                         "A  first run: 6 calls, 1053 tokens",
                         "   check: evidence_for has an old source. Stale by graph walk: evidence_for, draft, verify",
                         "   repair: 3 calls (evidence_for, draft, verify), 634 tokens",
                         "   full rerun: 6 calls, 1066 tokens   (64.2 s for part A)"]},
    "cost": {"title": "Repair against a full rerun, on the local model", "kind": "figure", "kindof": "chart", "fig": "cost", "alone": True,
             "src": "lesson part 2: 3 runs of qwen3.5:4b, repair 3 calls and 622 to 634 tokens, full rerun 6 calls and 1,053 to 1,094 tokens"},
    "forkrun": {"title": "LangGraph 1.3.3: a fork after plan", "kind": "figure", "kindof": "compare", "fig": "forkrun", "alone": True,
                "src": "lesson part 3: the same six nodes in LangGraph 1.3.3 on the test Mac, nodes that count their runs"},
    "forkout": {"title": "LangGraph 1.3.3, forked after plan", "kind": "output",
                "src": "lesson part 3, the output of the fork test",
                "lines": ["no cache                             fork reran 5: ev_for, ev_against, fees, draft, verify",
                          "CachePolicy() with its default key   fork reran 5: ev_for, ev_against, fees, draft, verify",
                          "CachePolicy(key_func=read fields)    fork reran 3: ev_for, draft, verify"]},
    "tools": {"title": "What other tools give", "kind": "table", "alone": True,
              "src": "lesson part 3, the table of other tools (cells shortened)",
              "head": ["Tool", "What it gives"],
              "rows": [["Dagster", "code_version; a changed parent shows Unsynced"],
                       ["Prefect", "cache policies such as INPUTS + TASK_SOURCE"],
                       ["Temporal", "a reset reuses the recorded results before it"],
                       ["Bazel, Salsa", "a cache by key, and a skip"]]},
    "graphroot": {"title": "The check fails the root", "kind": "figure", "kindof": "flow", "fig": "graphroot", "alone": True,
                  "src": "lesson part 4: if the check rejects plan, the walk marks all six nodes"},
    "rootrun": {"title": "downstream() from the root and from one branch", "kind": "output",
                "src": "the try box of lesson part 4, run on this Mac in labs/w09 (the cd left out)",
                "lines": ["$ uv run python -c \"import graph_repair as g; print(g.downstream(g.GRAPH, 'plan'))\"",
                          "['plan', 'evidence_for', 'evidence_against', 'fee_table', 'draft', 'verify']",
                          "$ uv run python -c \"import graph_repair as g; print(g.downstream(g.GRAPH, 'fee_table'))\"",
                          "['fee_table', 'draft', 'verify']"]},
    "savings": {"title": "One study: input tokens for one update", "kind": "figure", "kindof": "chart", "fig": "savings", "from": "lesson", "alone": True,
                "src": "lesson part 4, figure savings: arXiv 2605.06365, not measured by us"},
    "stamp": {"title": "One memo, from the check to the ship", "kind": "figure", "kindof": "flow", "fig": "stamp", "alone": True,
              "src": "lesson part 5, figure stale: part B of w09/graph_repair.py, memo 939981dd04ce"},
    "shipcode": {"title": "w09/graph_repair.py · ship()", "kind": "code",
                 "src": "labs/w09/graph_repair.py, ship() without its docstring, the FAIL check and the return line",
                 "lines": ["def ship(memo, inputs, v, verifier=VERIFIER):",
                           "    if sha(memo) != v.artifact:",
                           "        raise Stale(\"STALE: the memo changed after the check\")",
                           "    changed = [k for k in v.inputs if sha(inputs.get(k)) != v.inputs[k]]",
                           "    if changed:",
                           "        raise Stale(f\"STALE: input {changed[0]} changed after the check\")",
                           "    if verifier != v.verifier:",
                           "        raise Stale(f\"STALE: checked by {v.verifier}, the rules are now {verifier}\")"]},
    "shipout": {"title": "w09/graph_repair.py, part B", "kind": "output",
                "src": "lesson part 5, the part B output (the same with the fake model on this Mac)",
                "lines": ["B  verify: ok=True, memo 939981dd04ce, 3 inputs, verify-v1",
                          "   edit the memo  naive: shipped  bound: STALE: the memo changed after the check",
                          "   new evidence   naive: shipped  bound: STALE: input evidence_against changed after the check",
                          "   new verifier   naive: shipped  bound: STALE: checked by verify-v1, the rules are now verify-v2"]},
    "backend": {"title": "The same rule in backend work", "kind": "table", "alone": True,
                "src": "lesson part 5, the three backend rules",
                "head": ["Where", "The rule"],
                "rows": [["GitHub commit status", "belongs to one commit SHA"],
                         ["Branch protection", "dismisses stale approvals after new commits"],
                         ["HTTP If-Match and an ETag", "a changed resource gives 412 Precondition Failed"]]},
    "merge": {"title": "Two branches change two sections of one memo", "kind": "figure", "kindof": "compare", "fig": "merge", "from": "lesson", "alone": True,
              "src": "lesson part 6, figure merge: part C of w09/graph_repair.py"},
    "mergecode": {"title": "w09/graph_repair.py · merge()", "kind": "code",
                  "src": "labs/w09/graph_repair.py, merge() without its docstring, the two continue lines and the return line",
                  "lines": ["def merge(doc, drafts):",
                            "    merged, owner, conflicts = dict(doc), {}, []",
                            "    for d in drafts:",
                            "        if d.base != sha(doc):",
                            "            conflicts.append(f\"{d.branch}: read an old memo\")",
                            "        for key, text in d.changes.items():",
                            "            if key in owner and merged[key] != text:",
                            "                conflicts.append(f\"{key}: changed by {owner[key]} and {d.branch}\")"]},
    "mergeout": {"title": "w09/graph_repair.py, part C", "kind": "output",
                 "src": "lesson part 6, the part C output (the same with the fake model on this Mac)",
                 "lines": ["C  shared write: 1 of 2 edits lost. Drafts and merge: 0 lost, 0 conflicts",
                           "   both branches change intro: ['intro: changed by A and B']"]},
    "howrun": {"title": "w09/graph_repair.py", "kind": "output",
               "src": "labs/w09/graph_repair.py with the fake model, run on this Mac (the check line and two part B lines left out)",
               "lines": ["$ uv run python w09/graph_repair.py",
                         "A  first run: 6 calls, 250 tokens",
                         "   repair: 3 calls (evidence_for, draft, verify), 120 tokens",
                         "   full rerun: 6 calls, 253 tokens   (0.0 s for part A)",
                         "B  verify: ok=True, memo 939981dd04ce, 3 inputs, verify-v1",
                         "   edit the memo  naive: shipped  bound: STALE: the memo changed after the check",
                         "C  shared write: 1 of 2 edits lost. Drafts and merge: 0 lost, 0 conflicts",
                         "total: 18 calls, 671 tokens, 0.0 s, model fake"]},
    "repaircode": {"title": "w09/graph_repair.py · repair() and run()", "kind": "code",
                   "src": "labs/w09/graph_repair.py: repair() without its docstring, and the key line of run(), wrapped",
                   "lines": ["def repair(graph, cache, keys, failed, template=None):",
                             "    cache.pop(keys[failed], None)",
                             "    if template:",
                             "        graph = {**graph, failed: (template, graph[failed][1])}",
                             "    return run(graph, cache)",
                             "",
                             "        keys[name] = sha([name, template, MODEL, question,",
                             "                          [(p, keys[p], sha(out[p])) for p in parents]])"]},
    "tests": {"title": "tests/test_graph_repair.py", "kind": "output",
              "src": "labs: uv run pytest tests/test_graph_repair.py -q, run on this Mac",
              "lines": ["$ uv run pytest tests/test_graph_repair.py -q",
                        "..............                                                           [100%]",
                        "14 passed in 0.10s"]},
}

STEPS = [
    # ---------------- part 1: mark the failed node and each node after it
    {"part": 0, "beat": "QUESTION", "title": "One old source, and the memo cannot print",
     "base": {"names": "story", "memo": "ok", "af": by("ok", "ok", "bad"), "book": 0},
     "beats": [
         B("It is one hour before print in a newsroom. The front page memo must be right.", mark=["memo"]),
         B("Ana writes the case for, and Ben writes the case against. Each reporter keeps a folder of sources.",
           mark=["ana", "ben"], move=[["ra", "write", 300], ["rb", "write", 300]]),
         B("Mia, the editor, runs the check. It finds an old source in the folder of Ana.",
           mark=["mia", "af"], move=[["am", "poison", 300]], notes=[["tr1", "Check: an old source in \"for\"", "danger"]]),
         B("The memo cannot print with an old source, and the clock runs. So which work must Mia do again?",
           mark=["memo"], notes=[["tl1", "No print with a bad source", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The newsroom is a graph of six nodes",
     "base": {"names": "code"},
     "beats": [
         B("In your code, the newsroom is an agent graph. Each job is a node, and each arrow is one read.", panel="graphmap"),
         B("The plan node lists the facts to check for one question about a late fee.", panel="graphmap"),
         B("Three branches run in parallel, and each one reads the plan. They find evidence for, evidence against and the fee table.",
           panel="graphmap"),
         B("The draft node reads the three branches and writes the memo.", panel="graphmap"),
         B("The verify node reads the memo. In the story, that is the check of Mia.", panel="graphmap"),
     ]},
    {"part": 0, "beat": "OBVIOUS FIX + PREDICT", "title": "The easy fix: redo every job",
     "base": {"names": "story", "af": "bad", "book": 0},
     "beats": [
         B("The night editor has an easy answer: redo every job.",
           mark=["mia"], notes=[["tl1", "Redo all: 6 calls", "danger"]]),
         B("That is six model calls again, for one old source. Each call costs tokens and time.",
           mark=["memo"], move=[["am", "msg", 200], ["bm", "msg", 200]]),
         B("But the folder of Ben never saw the old source.", mark=["bf"]),
         B("Make a guess. Which jobs carry the old source?", mark=["memo"]),
     ]},
    {"part": 0, "beat": "BREAK + NAME", "title": "Three nodes are stale, and three keep results",
     "base": {"names": "code"},
     "beats": [
         B("The check rejects evidence for. The walk starts at that node.", panel="graphstale"),
         B("The draft reads evidence for, so the draft carries the old source.", panel="graphstale"),
         B("The verify node reads the draft, so it carries the old source too.", panel="graphstale"),
         B("Plan, evidence against and the fee table never read it. They keep their results.", panel="graphstale"),
         B("A node whose result can be wrong is a stale node. The failed node and each node after it form the downstream set.",
           panel="graphstale"),
     ]},
    {"part": 0, "beat": "SHOW", "title": "A walk over the graph finds the stale set",
     "base": {"names": "code", "af": "bad", "memo": "stale", "book": 0},
     "beats": [
         B("You find that set with a walk. First, make a list of the children of each node.", panel="walk"),
         B("Start at the failed node. Visit each child, then each child of a child, and add each new node to the set.",
           panel="walk"),
         B("This is the real output with the fake model of the lab. The stale set is evidence for, draft and verify.",
           panel="fake"),
         B("The walk is only as good as the edges. A node that reads a file with no edge hides from the walk.",
           mark=["af"], notes=[["tr1", "Pass each input through the graph", "violet"]]),
     ]},
    # ---------------- part 2: give each node a key
    {"part": 1, "beat": "TURN", "title": "A key for each job keeps the good work",
     "base": {"names": by("story", "code", "code", "story", "story"), "af": by("bad", "bad", "bad", "bad", "fixed"),
              "memo": by("ok", "ok", "ok", "ok", "fresh"), "book": 6},
     "beats": [
         B("So Mia keeps a result book. Each finished job goes into the book under a key.",
           mark=["book"], move=[["mb", "write", 300]]),
         B("In your code, the key is a hash of each thing that can change the output of a node.", panel="key"),
         B("It holds the node name, the prompt template, the model and the question. It also holds the key and output hash of each parent.",
           panel="key"),
         B("A job whose key is in the book does not run again. Mia takes the old result from the book.",
           mark=["book"], notes=[["tl1", "Key in the book: no new call", "mint"]]),
         B("Ana fixes her source. Her new text changes the key of the draft, and then the key of the check.",
           mark=["ana", "af"], move=[["ra", "write", 0], ["am", "msg", 900]], notes=[["tr1", "New text, new key", "sand"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The repair made 3 calls, a full rerun 6",
     "base": {"names": "code", "memo": "fresh", "book": 9},
     "beats": [
         B("The fake model gives exact counts. The repair made three calls, and a full rerun made six.", panel="fake"),
         B("Then we ran the lab three times with the small local model, at temperature zero.",
           "Then we ran the lab three times with the small local model, at temperature zero.", panel="ollama"),
         B("The repair used 622 to 634 tokens. The full rerun used 1,053 to 1,094 tokens.",
           "The repair used six hundred twenty-two to six hundred thirty-four tokens. The full rerun used one thousand fifty-three to one thousand ninety-four tokens.",
           panel="cost"),
         B("So the repair saved half of the calls, but only about 40% of the tokens.",
           "So the repair saved half of the calls, but only about forty percent of the tokens.", panel="cost"),
         B("The draft and the verify prompts are the longest, and both are in the stale set.", panel="cost"),
     ]},
    {"part": 1, "beat": "LIMIT", "title": "A model is not a pure function",
     "base": {"names": by("story", "story", "code", "code"), "memo": "fresh", "book": 9},
     "beats": [
         B("A reporter who writes the same story again gives the same facts. A model can give a different text.",
           mark=["ana"]),
         B("At temperature 0 with a fixed seed, run 1 gave a different memo from runs 2 and 3.",
           "At temperature zero with a fixed seed, run one gave a different memo from runs two and three.",
           mark=["memo"], notes=[["tr1", "Run 1: a different memo", "sand"]]),
         B("So the key must hold the model name. A cached result is a choice to reuse an answer.",
           mark=["book"], notes=[["tl1", "The key names the model", "mint"]]),
         B("A rerun can also give the same text as before. Then the children keep their keys, and build tools call this early cutoff.",
           mark=["book"], notes=[["tl2", "Early cutoff: same text, walk stops", "violet"]]),
     ]},
    # ---------------- part 3: what the frameworks give you
    {"part": 2, "beat": "OBVIOUS FIX + PREDICT", "title": "LangGraph forks a run from a checkpoint",
     "base": {"names": "code", "af": "fixed", "book": 6},
     "beats": [
         B("Now the newsroom runs on LangGraph. LangGraph saves a checkpoint after each step.",
           "Now the newsroom runs on Lang Graph. Lang Graph saves a checkpoint after each step.",
           mark=["book"], move=[["mb", "write", 300]]),
         B("Mia makes a fork from the checkpoint after the plan, with the fix of Ana. Then she runs the fork.",
           mark=["mia", "af"], notes=[["tl1", "Fork after the plan, with the fix", "violet"]]),
         B("The guide says that nodes before the checkpoint do not run again.", mark=["mia"]),
         B("Make a guess. How many of the six nodes run again?", mark=["memo"]),
     ]},
    {"part": 2, "beat": "BREAK + TURN", "title": "The fork reran 5 nodes, not 3",
     "base": {"names": "code"},
     "beats": [
         B("Five of six ran again. The fork reran evidence for, but also evidence against and the fee table.", panel="forkrun"),
         B("So Mia turns on the cache, and five nodes still run.", panel="forkrun"),
         B("The default key reads the full state. The fix changed one field of the state, so the key of each branch changed.",
           panel="forkrun"),
         B("So each key reads only the fields of its own node. Now three nodes run, the same as with the result book.",
           panel="forkrun"),
         B("This is the real output with LangGraph 1.3.3 on the test Mac.",
           "This is the real output with Lang Graph one point three point three on the test Mac.", panel="forkout"),
     ]},
    {"part": 2, "beat": "MAP", "title": "Other tools give a replay or a cache",
     "base": {"names": "code"},
     "beats": [
         B("Other tools give a part of the same idea. Dagster marks an asset Unsynced when the data of its parent changes.",
           panel="tools", row=0),
         B("Prefect caches a task by its inputs and its source. Temporal reuses the recorded results before a reset.",
           panel="tools", row=[1, 2]),
         B("Bazel and Salsa keep a cache by key. None of these tools gives a stale set in one call.",
           panel="tools", row=3),
         B("So before you write your own runner, find out what your framework runs again after a fix.", panel="tools"),
     ]},
    # ---------------- part 4: where the savings come from
    {"part": 3, "beat": "LIMIT", "title": "A side branch saves much, the root nothing",
     "base": {"names": "code"},
     "beats": [
         B("Another night, the check fails the plan itself. Each other node reads the plan.", panel="graphroot"),
         B("So the walk marks all six nodes, and the repair costs as much as a full rerun.", panel="graphroot"),
         B("In the lab, the set of the plan holds all six nodes. The set of the fee table holds three.", panel="rootrun"),
         B("One study measured replay by node key. A side branch used 382 input tokens, against 11,655 for an agent loop.",
           "One study measured replay by node key. A side branch used three hundred eighty-two input tokens, against eleven thousand six hundred fifty-five for an agent loop.",
           panel="savings"),
         B("That is about 30 times fewer. A middle edit saved only 1.35 times, so count the tokens outside the stale set first.",
           "That is about thirty times fewer. A middle edit saved only one point three five times, so count the tokens outside the stale set first.",
           panel="savings"),
     ]},
    # ---------------- part 5: bind each pass to what it checked
    {"part": 4, "beat": "BREAK", "title": "A pass from before the edit still says ok",
     "base": {"names": by("story", "story", "story", "code"), "memo": by("fresh", "todo"), "pass": True,
              "gate": by("closed", "closed", "open"), "gateBad": by(False, False, True)},
     "beats": [
         B("The new memo passes the check, and Mia stamps it.", mark=["memo", "mia"]),
         B("Then Ben adds one line to the memo: add the fee.", mark=["ben", "memo"], move=[["bm", "write", 300]]),
         B("The print gate sees the stamp, and it prints a memo that nobody checked.",
           mark=["gate"], move=[["mg", "msg", 300]], notes=[["tr1", "Naive ship: printed", "danger"]]),
         B("In your code, the gate reads verdict.ok, sees true, and ships. The pass is real, but it belongs to an older memo.",
           "In your code, the gate reads verdict dot okay, sees true, and ships. The pass is real, but it belongs to an older memo.",
           mark=["memo"], notes=[["tl1", "verdict.ok = True, for an old memo", "danger"]]),
     ]},
    {"part": 4, "beat": "TURN + SHOW", "title": "A bound pass holds the hashes it checked",
     "base": {"names": "code", "memo": "todo", "pass": "stale"},
     "beats": [
         B("So the stamp now holds the memo hash, the hash of each source and the version of the check.",
           panel="stamp"),
         B("At the gate, the ship computes each hash again. A new memo hash means stale, and nothing ships.", panel="stamp"),
         B("This is the ship function of the lab. It compares the memo, each input and the verifier version.", panel="shipcode"),
         B("The naive ship published all three changes. The bound ship refused each one, with the reason.", panel="shipout"),
         B("You know this rule from backend work. A commit status belongs to one commit, and If-Match stops a lost update with a 412.",
           "You know this rule from backend work. A commit status belongs to one commit, and if match stops a lost update with a four twelve.",
           panel="backend"),
     ]},
    # ---------------- part 6: two branches, one memo
    {"part": 5, "beat": "BREAK", "title": "Two reporters write one memo, and one edit vanishes",
     "base": {"names": by("story", "story", "story", "code", "code"), "memo": by("ok", "torn")},
     "beats": [
         B("Now Ana makes the intro shorter, and Ben adds a risk. Both read the same memo.",
           mark=["ana", "ben"], move=[["ra", "write", 0], ["rb", "write", 0]]),
         B("Each one writes the full memo back. Ben writes last, so his copy has the old intro.",
           mark=["ben", "memo"], move=[["am", "write", 0], ["bm", "write", 700]]),
         B("The edit of Ana is gone, and no error says so. In the lab, the shared write lost 1 of 2 edits.",
           "The edit of Ana is gone, and no error says so. In the lab, the shared write lost one of two edits.",
           mark=["memo"], notes=[["tr1", "Shared write: 1 of 2 lost", "danger"]]),
         B("This is a lost update inside your agent. LangGraph raises an error only for two writes to one key in the same step.",
           "This is a lost update inside your agent. Lang Graph raises an error only for two writes to one key in the same step.",
           mark=["memo"]),
         B("The default reducer replaces the old value with the new one. So a node that writes back a full memo still loses an edit.",
           mark=["memo"], notes=[["tl1", "Default reducer: last write wins", "sand"]]),
     ]},
    {"part": 5, "beat": "TURN + SHOW", "title": "Drafts and one merge keep both edits",
     "base": {"names": "code", "memo": "merged"},
     "beats": [
         B("So each reporter sends a draft: the branch name, the hash of the memo it read, and only the changed sections.",
           mark=["ana", "ben", "mia"], move=[["am", "write", 0], ["bm", "write", 0]]),
         B("With a shared write, the intro of Ana is lost. With drafts and one merge step, both edits stay.", panel="merge"),
         B("A draft from an old memo is a conflict, as a 412 is. Two changes to one section are a conflict too.",
           "A draft from an old memo is a conflict, as a four twelve is. Two changes to one section are a conflict too.",
           panel="mergecode"),
         B("The merge flags each conflict, and a person or a rule picks one.", panel="mergecode"),
         B("In the lab, the merge lost no edit. Two changes to the intro gave one flagged conflict.", panel="mergeout"),
     ]},
    # ---------------- how to do it
    {"part": 5, "beat": "HOW TO DO IT", "title": "How to do it on your Mac",
     "base": {"names": "code", "memo": "merged"},
     "beats": [
         B("To try it, run the lab file with uv. The fake model needs no Ollama, and it gives the same lines on each computer.",
           "To try it, run the lab file with u v. The fake model needs no Ollama, and it gives the same lines on each computer.",
           panel="howrun"),
         B("One run shows all three parts: the repair, the stale pass and the lost edit.", panel="howrun"),
         B("The repair function does the work. It drops the result of the failed node, puts in the fix, and runs the graph again.",
           panel="repaircode"),
         B("The key line holds the template, the model and each parent output. So only the nodes with a new key run.",
           panel="repaircode"),
         B("Then run the tests. One test checks the stale set of a branch and of the root.", panel="tests"),
     ]},
    # ---------------- the return
    {"part": 5, "beat": "RETURN", "title": "The memo prints on time",
     "base": {"names": "story", "af": "fixed", "memo": by("fresh", "merged", "merged", "merged"), "book": 9,
              "pass": by(False, False, True, True), "gate": by("closed", "closed", "open", "open")},
     "beats": [
         B("Back to the newsroom. Ana fixes her source, and only her folder, the memo and the check run again.",
           mark=["af", "memo"], move=[["am", "msg", 300]], notes=[["tl1", "Repair: 3 calls, not 6", "mint"]]),
         B("Ana and Ben send drafts, Mia merges them, and the merged memo goes to the check again.",
           mark=["mia", "memo"], move=[["am", "write", 0], ["bm", "write", 0]]),
         B("The new stamp holds the new hashes. The gate compares them, and the memo prints on time.",
           mark=["gate"], move=[["mg", "msg", 300]], notes=[["tr1", "Hashes match: the memo prints", "mint"]]),
         B("In your code, find each node that writes the same state key. Give it a draft and a merge, and put the model name in each key.",
           mark=["mia"]),
     ]},
]

STORY = {
    "slug": "w09d16-concept", "lesson": "w09d16", "kind": "concept",
    "title": "Fix one branch, keep the rest",
    "claim": "When a check fails one node, rerun only that node and the nodes after it, bind each pass to the hashes that it checked, and merge parallel drafts in one step.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w09d16.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
