# w05/delete_steps.py
"""Why a deleted row gets only a mark, and how much memory one row needs. The three texts are made up.
Run: uv run python w05/delete_steps.py
"""
LINKS = {"lost card": ["blocked card"], "blocked card": ["new card"], "new card": []}
NUMBERS, LINKS_PER_ROW, LINK_BYTES = 768, 64, 4


def walk(links, start, marked=()):
    """Follow the links. Return the texts that the search visits, and the texts that it gives back."""
    visited, todo = [], [start]
    while todo:
        text = todo.pop(0)
        if text in links and text not in visited:   # a text that is gone has no links to follow
            visited.append(text)
            todo += links[text]
    return visited, [t for t in visited if t not in marked]


def erase(links, text):
    """Take the row out at once. The links to it lead to nothing."""
    return {t: near for t, near in links.items() if t != text}


def copied_rows(rows, parts):
    """All dead rows are in one part, so the cleanup copies at most this one part."""
    return rows // parts


def row_bytes(bytes_per_number):
    vector = NUMBERS * bytes_per_number
    links = LINKS_PER_ROW * LINK_BYTES
    return int(vector), links, int(vector) + links


if __name__ == "__main__":
    print("The search starts at: lost card")
    for name, result in (("no delete", walk(LINKS, "lost card")),
                         ("erased at once", walk(erase(LINKS, "blocked card"), "lost card")),
                         ("only a mark", walk(LINKS, "lost card", marked=["blocked card"]))):
        print(f"  {name:15} visits {result[0]}, gives back {result[1]}")
    print("\nRows that the cleanup looks at, if all dead rows are in one part")
    for parts in (1, 10):
        print(f"  {parts:2} part(s): {copied_rows(10_000, parts):6,}")
    print("\nMemory of one row: vector + links = together")
    for name, size in (("4 bytes", 4), ("1 byte", 1), ("1 bit", 1 / 8)):
        vector, links, both = row_bytes(size)
        print(f"  {name:8} {vector:5,} + {links} = {both:5,} bytes   1 million rows {both / 1e3:5.1f} GB"
              f"   100 million rows {both / 10:5.1f} GB")
