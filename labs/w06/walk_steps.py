# w06/walk_steps.py
# A walk along links, round by round, with small made-up lists. No database, no model.
#   uv run python w06/walk_steps.py

LINKS = [("Orchard Water", "ClearPath"), ("RiverPay", "Harbor Bank"), ("ClearPath", "Cedar Bank")]
NOTES = ["Payments to Orchard Water go through ClearPath",
         "ClearPath settles its payments at Cedar Bank",
         "RiverPay settles its payments at Harbor Bank"]


def points(note, words=("Orchard Water", "Bank")):
    """One point for each word of the question that is in the note."""
    return sum(word in note for word in words)


def rounds(links, start, limit=2, keep_path=True):
    """The new paths of each round. A round reads only the new paths of the round before it."""
    new, out = [[start]], []
    while new and len(out) < limit:
        new = [path + [dst] for path in new for src, dst in links
               if src == path[-1] and not (keep_path and dst in path)]
        out.append(new)
    return out


def hub_hops(people=100, links=3, limit=None):
    """At most so many new people: after one hop, after a second hop, and from one shared computer alone."""
    computer = people - 1
    return links, links * links, computer if limit is None else min(computer, limit)


if __name__ == "__main__":
    for note in NOTES:
        print(points(note), "point ", note)
    circle = LINKS + [("ClearPath", "Orchard Water")]
    longer = LINKS + [("Cedar Bank", "Lakeview")]
    for label, links, limit, path in (("three links", LINKS, 3, True), ("a circle, no path", circle, 4, False),
                                      ("a circle, with the path", circle, 4, True), ("one more link, limit 2", longer, 2, True),
                                      ("one more link, limit 3", longer, 3, True)):
        print(label)
        for n, new in enumerate(rounds(links, "Orchard Water", limit, path), 1):
            print(f"   round {n}:", "; ".join(p[-1] for p in new) or "nothing, stop")
    print("hub: hop 1, hop 2, from the computer:", hub_hops(), " with at most 10 links a step:", hub_hops(limit=10))
