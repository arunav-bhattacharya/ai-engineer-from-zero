# w10/trace_tree.py
# How a tool makes trees from single lines: the trace id finds the lines of one question, the parent id finds the place.
#   uv run python w10/trace_tree.py
# (trace, number of the line, number of its parent, name), in the order of time. Made-up lines of two customers.
LINES = [(41, 1, None, "answer"), (52, 1, None, "answer"), (41, 2, 1, "write the question again"),
         (52, 2, 1, "write the question again"), (52, 3, 1, "search"), (41, 3, 1, "search"),
         (41, 4, 1, "write the reply"), (52, 4, 1, "write the reply")]


def one_trace(lines, trace):
    return [line for line in lines if line[0] == trace]


def tree(lines, parent=None, depth=0):
    """The lines whose parent is `parent`, each one with its own children under it."""
    rows = []
    for _, number, above, name in lines:
        if above == parent:
            rows += ["   " * depth + f"{number} {name}"] + tree(lines, number, depth + 1)
    return rows


if __name__ == "__main__":
    print("by time:", ", ".join(name for *_, name in LINES))
    for trace in (41, 52):
        print(f"trace {trace}", *tree(one_trace(LINES, trace)), sep="\n  ")
    print("a function inside the search", *tree(one_trace(LINES, 41) + [(41, 5, 3, "read a file")]), sep="\n  ")
