#!/usr/bin/env python3
"""The routes: smaller courses that use the lessons of the full course (the short course, retrieval, agents).

One list describes them all: "routes" in redo/site/sitepages.json. The route pages (sitepages.py), the lesson pages
(build_page.py with site/route.js) and the home page (landing.py) read it through this file, so no code names a route.

To add a lesson to a route: put its id in the "lids" of a block, in the order of the route. If it needs a lesson that is not
in the route, put that id in "extra" of the block: the page then shows its goal under "Read these summaries first".
To add a route: add one item to "routes". The first one is the short course; its page is /route/, the others are /route/ID/.
Then run: python3 redo/pipeline/routes.py   (it checks the data, and prints the lessons that each route needs and does not have)

A route: id (the word in ?course=ID), label (top bar), card (the line on its card), h1, lead and about (its page), desc (the
description of the page), start (the first button), ends (the two ends of the roadmap), and blocks: name, lids, extra, start (the start state)."""
import json, pathlib, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
DATA = REPO / "redo/site/sitepages.json"
WORDS = "zero one two three four five six seven eight nine ten".split()


class Route:
    def __init__(self, d, first=False):
        self.__dict__.update(d)
        self.path = "/route/" if first else f"/route/{self.id}/"
        self.query = f"?course={self.id}"
        self.the = "the " + self.label[0].lower() + self.label[1:]   # "the short course", in a sentence
        self.lids = [l for b in self.blocks for l in b["lids"]]
        self.pos = {l: i + 1 for i, l in enumerate(self.lids)}       # the number of a lesson is its place in the route
        self.n_blocks = WORDS[len(self.blocks)] if len(self.blocks) < len(WORDS) else str(len(self.blocks))


def load(path=DATA):
    return [Route(d, i == 0) for i, d in enumerate(json.load(open(path))["routes"])]


def problems(routes, before, known):
    """What is wrong in the data. before(lid) gives the ids that a lesson needs first; known is the set of lesson ids.
    A lesson that a route lesson needs is earlier in the route, or in the summaries of its block or of an earlier block."""
    out = []
    ids = [r.id for r in routes]
    out += [f"{i}: two routes have this id" for i in sorted({i for i in ids if ids.count(i) > 1})]
    for r in routes:
        out += [f"{r.id}: {l} is in the route two times" for l in sorted({l for l in r.lids if r.lids.count(l) > 1})]
        seen = set()
        for b in r.blocks:
            bad = [l for l in b["lids"] + b["extra"] if l not in known]
            out += [f"{r.id}, {b['name']}: {l} is not a lesson" for l in bad]
            seen |= set(b["extra"])
            for l in b["lids"]:
                if l not in bad:
                    out += [f"{r.id}, {b['name']}: {l} needs {n} first" for n in dict.fromkeys(before(l)) if n not in seen]
                seen.add(l)
    return out


if __name__ == "__main__":
    CONTENT = REPO / "redo/content"
    bad = problems(load(), lambda l: [x["id"] for x in json.loads((CONTENT / f"{l}.json").read_text()).get("before") or []],
                   set(json.load(open(REPO / "redo/course.json"))["lessons"]))
    for p in bad:
        print("FAIL", p)
    print(f"routes: {', '.join(f'{r.id} {len(r.lids)}' for r in load())} lessons, {len(bad)} problems")
    sys.exit(1 if bad else 0)
