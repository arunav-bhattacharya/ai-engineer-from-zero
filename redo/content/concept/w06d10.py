#!/usr/bin/env python3
"""The concept video of w06d10, "Fresh answers: edits, access and caches": writes redo/content/concept/w06d10.json
(plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a help desk with a policy binder and a drawer of photocopies. The same floor as the lesson diagram: the
  customer and the agent on the left, your app (the desk) in the middle, the answer cache (the drawer) and the vector
  index (the binder) on the right, the event log (the change log) below.
- The people: Sara, a customer (cust-1001 in the lab), and Leo, a support agent (agent-7). You build the bot.
- The stake: the fee changes from $25 to $30, and the desk still reads out $25 from an old copy. Leo loses access to a
  staff page, and the old copy still shows him the staff rule. Nobody sees an error.
- The steps of the idea: four kinds of change; ingest events and the content hash; a version on each chunk and a delete
  that removes vectors; the access filter before ranking; the cache as a second copy; three checks; two thresholds; an
  audit of every reply (the six parts of the lesson, in order).
- The first fix that fails: a time-to-live on each copy. It limits how long a stale answer lives, and it does not stop
  the first wrong answer after a change.
- The turn: stamp each copy with the page and its revision, and check the binder before each hit: three checks (close
  enough, the same reader, every cited chunk live, current and readable). Then tune the threshold, and audit each reply.
- The return: Sara asks again and gets $30. In your code, store the reader scope and the cited versions with each answer,
  check them before each hit, and keep a test that fails on one leak.

Real panels: each line is copied from the lesson text (content/w06d10.json: the worked example, the try boxes) or from a
lab run on this Mac (labs/rag/ingest_events.py, rag/acl_search.py, rag/cache_probe.py, w06/threshold_sweep.py,
tests/test_fresh_rag.py; toy embeddings, no model, no network). A line can be shortened (columns or lines left out),
never typed new. Lab run on the test Mac, not in the lesson text: "9 passed in 0.24s" (the time).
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


# a question to a store and its answer back: out on link a, then b, then back on b and a
def trip(a, b, kind="back"):
    return [[a, "req", 0], [b, "req", 900], [b, kind, 1800, "back"], [a, kind, 2700, "back"]]


PANELS = {
    "stale": {"title": "rag/cache_probe.py rag.cache_starter", "kind": "output",
              "src": "labs/rag/cache_probe.py on the starter, run on this Mac (one reply of the session; the leak details cut)",
              "lines": ["$ uv run python -m rag.cache_probe rag.cache_starter",
                        "threshold 0.9   (index: 11 embedded, 4 reused)",
                        "  cust-1001 What is the late fee?                hit   1.00  WRONG HIT  LEAK",
                        "            -> The late fee is $25. [late-fees.md#0@v1]"]},
    "changes": {"title": "Four kinds of change in the lab", "kind": "table", "alone": True,
                "src": "lesson part 1 and the event log rag/fresh_events.jsonl",
                "head": ["Change", "In the lab", "What goes wrong"],
                "rows": [["Edit", "late-fees.md: $25 becomes $30", "the old fee comes from the cache"],
                         ["Copy", "autopay.md under a new name", "two slots hold the same text"],
                         ["Delete", "card-promo.md is gone", "a promo price from a gone page"],
                         ["Revoke", "agent-7 loses the staff page", "the staff rule after access ends"]]},
    "events": {"title": "rag/ingest_events.py", "kind": "output",
               "src": "lesson worked example 1, the same on this Mac (four start lines left out)",
               "lines": ["$ uv run python -m rag.ingest_events",
                         "[start] put    late-fees.md: 2 embedded, 0 reused",
                         "[mid  ] put    late-fees.md: 1 embedded, 1 reused",
                         "[mid  ] put    autopay-copy.md: 0 embedded, 3 reused",
                         "[mid  ] delete card-promo.md: chunks and vectors removed",
                         "[mid  ] revoke staff-fee-waivers.md: user:agent-7, nothing re-embedded",
                         "live chunks 12, vectors 9, embedded 11, reused 4"]},
    "acl": {"title": "rag/acl_search.py", "kind": "output",
            "src": "labs/rag/acl_search.py, run on this Mac (the lines of cust-1001 and one answer line left out)",
            "lines": ["$ uv run python -m rag.acl_search",
                      "after start events:",
                      "  agent-7   results ['staff-fee-waivers.md#0@v1', 'late-fees.md#0@v1']",
                      "after start + mid events:",
                      "  agent-7   results ['late-fees.md#0@v2', 'late-fees.md#1@v1']",
                      "            answer  The late fee is $30. [late-fees.md#0@v2]"]},
    "starter": {"title": "The starter cache matches the question only", "kind": "table", "alone": True,
                "src": "lesson part 4, the four kinds of bad answer, and worked example 2",
                "head": ["Change", "Who asks", "The starter serves"],
                "rows": [["Edit", "customer", "the old $25 fee"],
                         ["Revoke", "agent", "the staff rule, after access ends"],
                         ["Other user", "customer", "the staff rule that the agent got"],
                         ["Delete", "customer", "the promo price of a gone page"]]},
    "checks": {"title": "AnswerCache: three checks before a hit", "kind": "figure", "kindof": "flow", "fig": "checks", "alone": True,
               "src": "lesson part 4, the three checks of the reference AnswerCache; the flow of the lesson figure, the accent on the check that the voice names"},
    "sweepbars": {"title": "Hits at each threshold", "kind": "figure", "kindof": "chart", "fig": "sweep", "alone": True,
                  "src": "the counts of w06/threshold_sweep.py (the lesson's expect box), as bars on one scale"},
    "cuts": {"title": "One score line, two cuts", "kind": "figure", "kindof": "chart", "fig": "cuts", "from": "lesson", "alone": True,
             "src": "the lesson figure cuts (redo/site/figs/w06d10.js)"},
    "ref": {"title": "rag/cache_probe.py", "kind": "output",
            "src": "lesson worked example 3, the reference at 0.75 (six replies left out)",
            "lines": ["threshold 0.75   (index: 11 embedded, 4 reused)",
                      "  cust-1001 What is the late fee?                stale 1.00  stale, blocked",
                      "            -> The late fee is $30. [late-fees.md#0@v2]",
                      "  agent-7   Can staff waive a second late fee?   stale 1.00  stale, blocked",
                      "            -> The late fee is $30. [late-fees.md#0@v2]",
                      "  hits 4 (wrong 1), misses 1 (needless 1), stale blocked 3, leaks 0"]},
    "pairs": {"title": "Two pairs of questions, one score", "kind": "table", "alone": True,
              "src": "lesson part 5, the two pairs at 0.77",
              "head": ["New question", "Stored question", "Score", "Verdict"],
              "rows": [["What is the late fee amount?", "What is the late fee?", "0.77", "right hit"],
                       ["How do I turn AutoPay on?", "How do I turn AutoPay off?", "0.77", "wrong hit"]]},
    "sweep": {"title": "w06/threshold_sweep.py", "kind": "output",
              "src": "labs/w06/threshold_sweep.py, run on this Mac (the lesson's expect box gives the same rows)",
              "lines": ["$ uv run python w06/threshold_sweep.py",
                        "threshold  hits  wrong  needless misses  stale blocked  leaks",
                        "     1.00     1      0                3              3      0",
                        "     0.90     1      0                3              3      0",
                        "     0.80     2      0                2              3      0",
                        "     0.75     4      1                1              3      0",
                        "     0.60     4      1                1              3      0",
                        "     0.50     5      1                0              3      0"]},
    "run": {"title": "rag/cache_probe.py and the tests", "kind": "output",
            "src": "labs/rag/cache_probe.py on the starter and on the reference, and tests/test_fresh_rag.py, run on this Mac (the reply lines left out)",
            "lines": ["$ uv run python -m rag.cache_probe rag.cache_starter",
                      "  hits 5 (wrong 4), misses 3 (needless 0), stale blocked 0, leaks 8",
                      "  hits 8 (wrong 7), misses 0 (needless 0), stale blocked 0, leaks 12",
                      "$ uv run python -m rag.cache_probe",
                      "  hits 1 (wrong 0), misses 4 (needless 3), stale blocked 3, leaks 0",
                      "  hits 4 (wrong 1), misses 1 (needless 1), stale blocked 3, leaks 0",
                      "$ uv run pytest tests/test_fresh_rag.py -q",
                      "9 passed in 0.24s"]},
    "lookup": {"title": "rag/cache_probe.py · AnswerCache.lookup()", "kind": "code",
               "src": "labs/rag/cache_probe.py, lookup() without its docstring and the empty case; the comment of one line cut",
               "lines": ["    def lookup(self, index, user, qvec):",
                         "        mine = [e for e in self.entries if e[\"scope\"] == frozenset(principals(user))]",
                         "        ...",
                         "        if sim < self.threshold:",
                         "            return entry, sim, \"miss\"",
                         "        if not all(current(index, user, c) for c in entry[\"cites\"]):",
                         "            self.entries = [e for e in self.entries if e is not entry]",
                         "            return entry, sim, \"stale\""]},
}

STEPS = [
    # ---------------- part 1: an answer that outlives its source
    {"part": 0, "beat": "QUESTION", "title": "An old copy reads out the old fee",
     "base": {"names": "story", "rows": by(4, 4, 6, 6, 6)},
     "beats": [
         B("Sara calls a help desk and asks about the late fee. The clerk reads the policy binder: $25.",
           "Sara calls a help desk and asks about the late fee. The clerk reads the policy binder: twenty-five dollars.",
           mark=["cust", "vdb"], bubble=["cust", "Sara", "What is the late fee?"], move=trip("ca", "av")),
         B("The clerk also puts a photocopy of the answer in a drawer. The next person who asks gets the copy at once.",
           mark=["cache"], move=[["ac", "write", 0]], notes=[["tr1", "copy in the drawer: $25", "sand"]]),
         B("An hour later, an editor puts a new page in the binder. The fee is now $30.",
           "An hour later, an editor puts a new page in the binder. The fee is now thirty dollars.",
           mark=["log", "vdb"], move=[["lv", "write", 0]], notes=[["tr2", "binder: the fee is now $30", "mint"]]),
         B("Sara asks again. The clerk takes the copy from the drawer, and reads out $25.",
           "Sara asks again. The clerk takes the copy from the drawer, and reads out twenty-five dollars.",
           mark=["cache"], bubble=["app", "Help desk", "The late fee is $25.", "bad"], move=trip("ca", "ac", "poison")),
         B("The binder is right. The answer is wrong, and nobody sees an error.",
           mark=["cache"], notes=[["br1", "binder right, answer wrong", "danger"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "A cache hit skips the index",
     "base": {"names": "code", "rows": 6, "cacheWarn": by(False, False, False, True, True)},
     "beats": [
         B("In your bot, the binder is the index: the chunks, their vectors, and who can read each one.",
           mark=["vdb"], notes=[["tl1", "index: chunks, vectors, access lists", "mint"]]),
         B("The drawer is the answer cache. It holds answers built from those chunks, with their citations.",
           mark=["cache"], notes=[["tl2", "cache: answers with their citations", "mint"]]),
         B("A semantic cache finds a stored question by meaning. On a hit, it returns the stored answer, with no search and no model call.",
           mark=["cache"], notes=[["tr1", "a hit: no search, no model call", "ink"]], move=trip("ca", "ac")),
         B("This is the real reply of the starter cache after the edit. It cites a chunk version that no longer exists.",
           mark=["cache"], panel="stale"),
         B("So a fresh index does not help. The cache must check its cited chunks before it serves an answer.",
           mark=["cache"], notes=[["br1", "a fresh index does not fix the cache", "danger"]]),
     ]},
    {"part": 0, "beat": "MAP", "title": "Four kinds of change reach your documents",
     "base": {"names": "code", "rows": 6},
     "beats": [
         B("Each copy must follow four kinds of change. The first is an edit: the late fee goes from $25 to $30.",
           "Each copy must follow four kinds of change. The first is an edit: the late fee goes from twenty-five to thirty dollars.",
           panel="changes", row=0),
         B("The second is a copy of a page under a new name. The AutoPay page gets a twin.",
           "The second is a copy of a page under a new name. The Auto Pay page gets a twin.",
           panel="changes", row=1),
         B("The third is a delete. The page about a card promo goes away.", panel="changes", row=2),
         B("The fourth is a change of access. Leo, the agent, loses the right to read a staff page.",
           panel="changes", row=3),
     ]},
    # ---------------- part 2: ingest events, and embed only what changed
    {"part": 1, "beat": "NAME + SHOW", "title": "Each change is an event; embed only new text",
     "base": {"names": by("story", "code"), "rows": 8},
     "beats": [
         B("At the desk, a change log lists each new page, each removed page and each new lock.",
           mark=["log"], move=[["lv", "write", 0]]),
         B("In your code, each line is an ingest event: put, delete, grant or revoke. Your code applies it to the index.",
           mark=["log", "vdb"], move=[["lv", "write", 0]], notes=[["tl1", "put · delete · grant · revoke", "ink"]]),
         B("An embedding call costs time and money. So the index stores each vector under a content hash, a short fingerprint of the text.",
           mark=["vdb"], notes=[["tl2", "content hash: a fingerprint of the text", "mint"]]),
         B("This is the real event log on the test Mac. Read the four lines from the middle of the session.",
           mark=["log"], panel="events"),
         B("The edit embeds one chunk and reuses one. The copy reuses all three vectors, so it embeds nothing.",
           mark=["log"], panel="events"),
     ]},
    {"part": 1, "beat": "MAP", "title": "A version on each chunk; a delete removes vectors",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("Each chunk also gets a version. The version goes up only when the text of that chunk changes.",
           mark=["vdb"], notes=[["tr1", "citation: late-fees.md#0@v2", "mint"]]),
         B("A citation names the chunk and its version. Later, the cache uses it to see that an answer came from older text.",
           mark=["cache"], notes=[["tr2", "the version shows older text", "ink"]]),
         B("A delete must remove the vectors too. A vector is the text in another form.",
           mark=["vdb"], move=[["lv", "write", 0]], notes=[["tl1", "delete: chunks and vectors go", "mint"]]),
         B("One study rebuilt 92% of short test texts word for word, from their embeddings alone.",
           "One study rebuilt ninety-two percent of short test texts word for word, from their embeddings alone.",
           mark=["vdb"], notes=[["tl2", "study: 92% of short texts rebuilt", "danger"]]),
         B("An access change embeds nothing. The next search reads the new list at once.",
           mark=["log"], notes=[["br1", "revoke: nothing embedded", "mint"]]),
     ]},
    # ---------------- part 3: filter by user before ranking, at every search
    {"part": 2, "beat": "SHOW", "title": "Each search filters by user before ranking",
     "base": {"names": by("story", "code"), "rows": 8, "lock": by(False, False, False, True, True)},
     "beats": [
         B("Leo asks if staff can waive a second late fee. The staff page lists him by name, so he gets the rule.",
           mark=["agent"], bubble=["agent", "Leo", "Can staff waive a second late fee?"], move=trip("ga", "av")),
         B("In your code, each document has an access list: the users and roles that can read it. Search reads it before it ranks anything.",
           mark=["vdb"], notes=[["tr1", "access list: users and roles", "mint"]]),
         B("A denied chunk never gets a score. So it cannot reach the results, the prompt or the citations.",
           mark=["vdb"], notes=[["tr2", "a denied chunk never gets a score", "ink"]]),
         B("At noon, Leo loses access. The revoke works at the next search, with no rebuild.",
           mark=["agent", "log"], move=[["lv", "write", 0]], notes=[["tr3", "revoke: works at the next search", "mint"]]),
         B("This is the real run. After the revoke, Leo gets the late fee page, not the staff rule.",
           mark=["agent"], panel="acl"),
     ]},
    # ---------------- part 4: a cache is a second copy
    {"part": 3, "beat": "BREAK", "title": "A cache that matches the question only",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("Search is now fresh. The starter cache of the lab matches on the question only, and on a quiet index it works well.",
           panel="starter"),
         B("After the edit, it serves the old fee, with a citation to text that no longer exists.", panel="starter", row=0),
         B("After the revoke, it serves the staff rule to the agent who lost access.", panel="starter", row=1),
         B("It also serves the staff rule to the customer, because the agent asked the same question first.",
           panel="starter", row=2),
         B("After the delete, it serves the promo price from a page that is gone.", panel="starter", row=3),
     ]},
    {"part": 3, "beat": "OBVIOUS FIX + PREDICT", "title": "A time limit on each copy seems enough",
     "base": {"names": by("story", "code", "code"), "rows": 8},
     "beats": [
         B("The clerk tries a simple rule: throw away each copy after a set time.",
           mark=["cache"], notes=[["tl1", "throw each copy away after a set time", "sand"]]),
         B("In your code, that rule is a time-to-live on each cache entry.",
           "In your code, that rule is a time to live on each cache entry.",
           mark=["cache"], notes=[["tl2", "time-to-live on each entry", "sand"]]),
         B("Make a guess. Does a time-to-live stop the stale answer?",
           "Make a guess. Does a time to live stop the stale answer?", mark=["cache"]),
     ]},
    {"part": 3, "beat": "TURN", "title": "Three checks guard each cached answer",
     "base": {"names": by("code", "story", "code"), "rows": 8, "cacheWarn": by(True, False)},
     "beats": [
         B("No. The first answer after a change is still stale, so a time-to-live is only a backstop.",
           "No. The first answer after a change is still stale, so a time to live is only a backstop.",
           mark=["cache"], move=trip("ca", "ac", "poison"), notes=[["tr1", "time-to-live: only a backstop", "danger"]]),
         B("So the clerk stamps each copy with the page and its revision. Before she hands it out, she checks the binder.",
           mark=["cache", "vdb"], move=[["ac", "req", 0], ["av", "req", 900]]),
         B("In your code, the reference cache serves an entry only when three checks pass. First, the new question is close enough.",
           panel="checks"),
         B("Second, the entry belongs to the same reader scope: the same user and the same roles.", panel="checks"),
         B("Third, every cited chunk is still live, at the same version, and readable by this user.", panel="checks"),
     ]},
    {"part": 3, "beat": "SHOW", "title": "A stale copy goes, and the binder answers",
     "base": {"names": by("story", "story", "code"), "rows": 8},
     "beats": [
         B("Sara asks again. The stamp says revision one, and the binder says revision two.",
           mark=["cache"], bubble=["cust", "Sara", "What is the late fee?"],
           move=[["ca", "req", 0], ["ac", "req", 900], ["ac", "empty", 1800, "back"]], notes=[["tr1", "copy v1, binder v2: stale", "danger"]]),
         B("So the clerk throws the copy away, reads the binder, and says $30. A refusal never goes into the drawer.",
           "So the clerk throws the copy away, reads the binder, and says thirty dollars. A refusal never goes into the drawer.",
           mark=["vdb"], bubble=["app", "Help desk", "The late fee is $30.", "good"], move=trip("ca", "av")),
         B("This is the real reference cache at the loose threshold. The stale entries go, and fresh answers take their place.",
           mark=["cache"], panel="ref"),
         B("Leo gets the late fee, not the staff rule. The probe counts three stale answers blocked, and zero leaks.",
           mark=["cache"], panel="ref"),
     ]},
    # ---------------- part 5: two thresholds, wrong hits and needless misses
    {"part": 4, "beat": "NAME", "title": "Two errors pull the threshold two ways",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("The threshold decides how close a new question must be. Two errors pull in opposite directions.",
           mark=["cache"], notes=[["tl1", "threshold: how close is close enough", "ink"]]),
         B("A wrong hit serves the answer to another question. Sara asks how to turn AutoPay on, and gets the steps to turn it off.",
           "A wrong hit serves the answer to another question. Sara asks how to turn Auto Pay on, and gets the steps to turn it off.",
           mark=["cache"], bubble=["app", "Your app", "Turn it off at least 3 days before the due date.", "bad"],
           notes=[["tr1", "wrong hit: the answer to another question", "danger"]], move=trip("ca", "ac")),
         B("A needless miss answers fresh, although a stored answer fits. It costs a search and a model call, and nothing more.",
           mark=["vdb"], notes=[["tr2", "needless miss: a search and a model call", "sand"]], move=trip("ca", "av")),
     ]},
    {"part": 4, "beat": "SHOW", "title": "The same score gives two opposite verdicts",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("Look at two pairs of questions. Both pairs score 0.77.",
           "Look at two pairs of questions. Both pairs score zero point seven seven.", panel="pairs"),
         B("The late fee amount gets the same answer as the late fee. That is a right hit.", panel="pairs", row=0),
         B("AutoPay on gets the answer for AutoPay off. That is a wrong hit, with the same score.",
           "Auto Pay on gets the answer for Auto Pay off. That is a wrong hit, with the same score.", panel="pairs", row=1),
         B("So no single threshold separates them. The vCache paper learns a separate threshold for each cached question.",
           "So no single threshold separates them. The vee cache paper learns a separate threshold for each cached question.",
           panel="cuts"),
     ]},
    {"part": 4, "beat": "SHOW + MORAL", "title": "Sweep the threshold, and start strict",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("The lab sweeps the threshold from 1.0 down to 0.5. Hits rise from 1 to 5.",
           "The lab sweeps the threshold from one down to zero point five. Hits rise from one to five.",
           mark=["cache"], panel="sweepbars"),
         B("The first wrong hit appears at 0.75. Leaks stay at zero in every row, because the checks do not depend on the threshold.",
           "The first wrong hit appears at zero point seven five. Leaks stay at zero in every row, because the checks do not depend on the threshold.",
           mark=["cache"], panel="sweep"),
         B("The toy embedding of the lab matches words only. So measure with your own questions and your own embedding model.",
           mark=["vdb"], notes=[["tl1", "measure with your own questions", "ink"]]),
         B("Start strict. A needless miss costs cents, and a wrong hit costs trust.",
           mark=["cache"], notes=[["tl2", "start strict: a miss costs cents", "mint"]]),
         B("Cache questions with one stable answer, such as policy questions. Send questions about a balance or a bill to search every time.",
           mark=["vdb"], notes=[["br1", "balances and bills: search every time", "sand"]]),
     ]},
    # ---------------- part 6: audit every reply
    {"part": 5, "beat": "MORAL", "title": "Audit every reply, and keep leaks at zero",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("A cache with no leaks today can leak after the next refactor. So the probe audits every reply, from the cache or fresh.",
           mark=["app"], move=[["ac", "req", 0], ["av", "req", 0]]),
         B("It checks the results, the citations, the prompt and the answer for stale or denied text.",
           mark=["app"], notes=[["tl1", "audit: results, cites, prompt, answer", "mint"]]),
         B("The starter leaks 8 times at 0.9, and 12 times at 0.75. The reference leaks zero times.",
           "The starter leaks eight times at zero point nine, and twelve times at zero point seven five. The reference leaks zero times.",
           mark=["cache"], notes=[["tr1", "starter: 8 leaks at 0.9, 12 at 0.75", "danger"], ["tr2", "reference: 0 leaks at both", "mint"]]),
         B("On any leak, the probe exits with 1, and the tests fail in CI.",
           "On any leak, the probe exits with one, and the tests fail in C I.",
           mark=["app"], notes=[["br1", "one leak: exit 1, and CI fails", "ink"]]),
         B("Wrong hits and misses are a trade-off that you tune. Leaks must be zero.",
           mark=["cache"], notes=[["br2", "leaks must be zero", "mint"]]),
     ]},
    # ---------------- how to do it
    {"part": 5, "beat": "HOW", "title": "How to do it on your Mac",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("To try it on your Mac, run the probe on the starter cache. It leaks at both thresholds.",
           mark=["cache"], panel="run"),
         B("Then run it on the reference cache. It prints zero leaks at both thresholds, and it exits with 0.",
           "Then run it on the reference cache. It prints zero leaks at both thresholds, and it exits with zero.",
           mark=["cache"], panel="run"),
         B("Last, the tests run the same session in pytest, with exact counts. Nine tests pass.",
           "Last, the tests run the same session in pie test, with exact counts. Nine tests pass.",
           mark=["cache"], panel="run"),
     ]},
    {"part": 5, "beat": "HOW", "title": "How to do it: check each cited chunk",
     "base": {"names": "code", "rows": 8},
     "beats": [
         B("These lines of the reference cache do the work. The first line keeps only the entries of the same reader scope.",
           mark=["cache"], panel="lookup"),
         B("The last three lines are check three. A stale entry goes out of the cache, and the lookup returns stale.",
           mark=["cache"], panel="lookup"),
         B("Then the question goes to the filtered search, and the fresh answer goes into the cache.",
           mark=["vdb"], move=trip("ca", "av"), notes=[["tr1", "stale: the filtered search answers", "mint"]]),
     ]},
    {"part": 5, "beat": "RETURN", "title": "Sara gets the new fee, at once",
     "base": {"names": by("story", "story", "code"), "rows": 8},
     "beats": [
         B("Back at the help desk. Sara asks about the late fee one more time.",
           mark=["cust"], bubble=["cust", "Sara", "What is the late fee?"], move=[["ca", "req", 0], ["ac", "req", 900]]),
         B("The clerk checks the stamp against the binder, and says $30. Leo asks for the staff rule, and the desk says no.",
           "The clerk checks the stamp against the binder, and says thirty dollars. Leo asks for the staff rule, and the desk says no.",
           mark=["cache", "vdb"], bubble=["app", "Help desk", "The late fee is $30.", "good"], move=trip("ca", "av")),
         B("In your code, store the reader scope and the cited versions with each answer. Check them before every hit, and keep a test that fails on one leak.",
           mark=["app"], notes=[["br1", "check every cited chunk before a hit", "ink"]]),
     ]},
]

STORY = {
    "slug": "w06d10-concept", "lesson": "w06d10", "kind": "concept",
    "title": "Fresh answers: edits, access and caches",
    "claim": "A cache hit skips the index. Serve a cached answer only when it is close enough, for the same reader, and every cited chunk is live, current and readable.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w06d10.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
