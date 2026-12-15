# w04/samples.py
# Run the structured prompt on a few messy samples, twice each, and check the shape in code.
from llm import chat
from w04.prompt_anatomy import SYSTEM, TICKET

SAMPLES = [
    TICKET,
    "autopay didnt run?? water bill. late fee now",             # typos, no amount, no reference
    "Ref BP-55120. Paid $19.99 for internet twice on the 2nd.",  # short, two facts in one line
]
FIELDS = ("Issue:", "Amount:", "Reference:", "Deadline:")


def shape_ok(reply):
    """True if the reply is exactly the four labeled lines, in order."""
    lines = [x.strip() for x in reply.strip().splitlines() if x.strip()]
    return len(lines) == 4 and all(line.startswith(f) for line, f in zip(lines, FIELDS))


def main():
    for i, ticket in enumerate(SAMPLES, start=1):
        for run in (1, 2):
            reply = chat([{"role": "user", "content": f"<ticket>\n{ticket}\n</ticket>"}], system=SYSTEM)
            lines = [x.strip() for x in reply.strip().splitlines() if x.strip()]
            amount = lines[1] if len(lines) > 1 else ""
            print(f"sample {i} run {run}: {'ok    ' if shape_ok(reply) else 'NOT OK'}  {amount}")


if __name__ == "__main__":
    main()
