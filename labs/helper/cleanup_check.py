# helper/cleanup_check.py
"""Compare two resource inventories: one saved before a release, one taken after the recovery.
Every difference is a problem, except the ones that you allow by name.
Run from the repo root: uv run python -m helper.cleanup_check before.json after.json --allow revisions.helper-00002=0
An inventory is a JSON object of sections, each a map of names to values (helper.release.Service.inventory()).
"""
import argparse
import json
import sys


def compare(before, after, allowed=None):
    """Return the differences as sentences. allowed maps "section.name" to the one value that it may have."""
    allowed = allowed or {}
    problems = []
    for section in sorted(set(before) | set(after)):
        old, new = before.get(section, {}), after.get(section, {})
        for name in sorted(set(old) | set(new)):
            key = f"{section}.{name}"
            if old.get(name) == new.get(name) and (name in old) == (name in new):
                continue
            if key in allowed and name in new and new[name] == allowed[key]:
                continue                                       # an allowed difference, with the allowed value
            if name not in old:
                problems.append(f"left over: {key} = {new[name]!r} (it was not there before the release)")
            elif name not in new:
                problems.append(f"missing: {key} (it was {old[name]!r} before the release)")
            else:
                problems.append(f"changed: {key} was {old[name]!r}, now {new[name]!r}")
    return problems


def parse_allow(items):
    out = {}
    for item in items or []:
        key, _, value = item.partition("=")
        out[key] = json.loads(value) if value else None
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[1])
    ap.add_argument("before")
    ap.add_argument("after")
    ap.add_argument("--allow", action="append", help="section.name=JSON value that may differ")
    a = ap.parse_args(argv)
    with open(a.before) as f:
        before = json.load(f)
    with open(a.after) as f:
        after = json.load(f)
    problems = compare(before, after, parse_allow(a.allow))
    for p in problems:
        print(p)
    print("inventories match" if not problems else f"{len(problems)} difference(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
