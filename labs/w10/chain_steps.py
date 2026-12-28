# w10/chain_steps.py
# The chain of codes in an audit log, by hand. Small made-up numbers; the real codes are hashes: w10/audit_log.py
#   uv run python w10/chain_steps.py

LOG = [4, 7, 2]                    # three lines of a log


def codes(lines):
    """New code: the old code times three, plus the line, and only the last digit."""
    out, code = [], 0
    for line in lines:
        code = (code * 3 + line) % 10
        out.append(code)
    return out


def first_fault(lines, written):
    """Calculate the codes again. The number of the first line that does not fit, or None."""
    before = 0
    for n, (line, code) in enumerate(zip(lines, written), 1):
        if (before * 3 + line) % 10 != code:
            return n
        before = code
    return None


def fits_second_place(written, kept):
    """The second place keeps the number of the newest line and its code."""
    n, code = kept
    return len(written) >= n and written[n - 1] == code


if __name__ == "__main__":
    good = codes(LOG)
    kept = (len(good), good[-1])
    print("lines", LOG, "codes", good, "second place: line", kept[0], "code", kept[1])
    for what, lines, written in (("line 1 is now 5", [5, 7, 2], good), ("and its code too", [5, 7, 2], [5, *good[1:]]),
                                 ("the last line is gone", LOG[:2], good[:2]), ("all written again", [5, 7, 2], codes([5, 7, 2]))):
        print(f"{what:22} lines {lines} codes {written}  first fault: line {first_fault(lines, written)}"
              f"  second place fits: {fits_second_place(written, kept)}")
