# w06/near_copies.py: the same help page for four brands. What do the copies do to a top-3 search?
# Run: uv run python w06/near_copies.py      (needs: make up, Ollama with nomic-embed-text)
import contextlib
import io

from ft_data.near_dupes import minhash, similarity
from rag import pg_queue, pg_worker

FEE = """# Late fees
## When a late fee applies
If the minimum due has not posted by the due date, we charge a late fee of {} on the next statement. {}"""
CANCEL = """# Scheduled payments
## Cancelling a payment
After 8 pm Eastern on the business day before it runs, you {} cancel a scheduled payment in the Activity tab of the app."""
FILES = {"acme.md": FEE.format("$30", ""),
         "brand-b.md": FEE.format("$30", "Thank you."),
         "brand-c.md": FEE.format("$30", "Thanks for your business."),
         "brand-d.md": FEE.format("$25", ""),                     # almost the same text, another fee
         "reports.md": "# Credit reports\n## Late payments\nWe report a late payment to credit bureaus after 30 days.\n"}
QUESTION = "What can happen if I pay late?"


def run(conn, near):
    pg_worker.NEAR = near
    pg_queue.reset(conn)
    for name, text in FILES.items():
        pg_queue.upload(conn, name, text.encode())
    with contextlib.redirect_stdout(io.StringIO()):
        pg_worker.work(conn)
    total, vectors = conn.execute("SELECT count(*), count(embedding) FROM chunks").fetchone()
    print(f"{total} chunks, {vectors} vectors. Top 3 for: {QUESTION}")
    for cid, score, body in pg_worker.search(conn, QUESTION):
        print(f"   {score}  {cid:13} {body.splitlines()[0]}")


def compare(label, a, b):
    print(f"{label:28} {similarity(minhash(a), minhash(b)):.2f} of MinHash agrees, same facts: {pg_worker.facts(a) == pg_worker.facts(b)}")


if __name__ == "__main__":
    for other in ("brand-b.md", "brand-c.md", "brand-d.md"):
        compare(f"acme.md, {other}", FILES["acme.md"], FILES[other])
    compare("you can cancel, you cannot", CANCEL.format("can"), CANCEL.format("cannot"))
    with pg_queue.connect() as db:
        print("\nNo check for copies:")
        run(db, 2.0)                                              # no pair can reach 2.0
        print("\nWith the check:")
        run(db, 0.7)
