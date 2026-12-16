# tests/test_pg_queue.py
"""The ingest queue in Postgres: rag/pg_queue.py, rag/pg_worker.py and the demos in w06/.
The tests with a database use their own schema, ingest_test, and drop it at the end. With no Postgres they are skipped.
Toy embeddings: no model and no key. Run from the repo root: uv run pytest tests/test_pg_queue.py -q
"""
import psycopg
import pytest

from ft_data.near_dupes import minhash, similarity
from rag import ingest_events, pg_queue, pg_worker
from w06 import crash_twice, near_copies, two_workers

PAGE = "# Late fees\n## Fee amount\nThe late fee is {}.\n## Courtesy waiver\nYou can ask us to waive one late fee a year.\n"


@pytest.fixture(autouse=True)
def toy(monkeypatch):
    monkeypatch.setattr(ingest_events, "EMBED", "toy")
    monkeypatch.setattr(pg_worker, "NEAR", 0.7)


@pytest.fixture
def conn(monkeypatch):
    try:
        psycopg.connect(pg_queue.DSN, connect_timeout=2).close()
    except psycopg.OperationalError:
        pytest.skip("no Postgres: run make up")
    monkeypatch.setattr(pg_queue, "SCHEMA", pg_queue.SCHEMA.replace("ingest_lab", "ingest_test"))
    with pg_queue.connect() as c:
        pg_queue.reset(c)
        yield c
        c.execute("DROP SCHEMA ingest_test CASCADE")


def one(conn, sql):
    return conn.execute(sql).fetchone()[0]


def quiet(*_):
    pass


def test_facts_see_the_words_that_minhash_does_not():
    a, b = near_copies.CANCEL.format("can"), near_copies.CANCEL.format("cannot")
    assert similarity(minhash(a), minhash(b)) >= 0.7
    assert pg_worker.facts(a) != pg_worker.facts(b)
    assert pg_worker.facts("The fee is $30.") != pg_worker.facts("The fee is $25.")


def test_upload_saves_the_file_and_the_job_together(conn):
    assert pg_queue.upload(conn, "a.md", b"one") == 1
    assert pg_queue.upload(conn, "a.md", b"two") == 2
    assert one(conn, "SELECT count(*) FROM jobs") == 2
    with pytest.raises(psycopg.errors.NotNullViolation):
        pg_queue.upload(conn, "b.md", None)
    assert one(conn, "SELECT count(*) FROM jobs") == 2


def test_four_workers_take_each_job_one_time(conn):
    assert two_workers.run(pg_queue.claim) == (two_workers.JOBS, 0)


def test_a_claimed_job_is_hidden_until_its_lease_ends(conn):
    pg_queue.upload(conn, "a.md", b"x")
    assert pg_queue.claim(conn, lease=60)[3] == 1
    assert pg_queue.claim(conn) is None
    conn.execute("UPDATE jobs SET visible_at = now()")       # the lease ended: the first worker is gone
    assert pg_queue.claim(conn)[3] == 2


def test_a_second_run_changes_nothing(conn, capsys):
    crash_twice.two_runs(conn, crash_twice.plain_insert)
    assert one(conn, "SELECT count(*) FROM chunks") == 6
    crash_twice.two_runs(conn, crash_twice.upsert)
    assert one(conn, "SELECT count(*) FROM chunks") == 3


def test_a_bad_file_goes_to_the_dead_letters_and_the_rest_goes_in(conn):
    pg_queue.upload(conn, "bad.md", "# é\n## é\né".encode("latin-1"))
    pg_queue.upload(conn, "good.md", PAGE.format("$30").encode())
    while one(conn, "SELECT count(*) FROM jobs"):
        pg_worker.work(conn, wait=0, log=quiet)
    assert one(conn, "SELECT count(*) FROM chunks") == 2
    assert conn.execute("SELECT name, tries FROM dead_jobs").fetchall() == [("bad.md", pg_queue.MAX_TRIES)]
    assert pg_queue.redrive(conn) == 1
    assert conn.execute("SELECT name, tries FROM jobs").fetchall() == [("bad.md", 0)]


def test_a_late_event_for_an_old_version_writes_nothing(conn):
    pg_queue.upload(conn, "fee.md", PAGE.format("$25").encode())
    pg_queue.upload(conn, "fee.md", PAGE.format("$30").encode())
    conn.execute("UPDATE jobs SET visible_at = now() - interval '1 hour' WHERE version = 2")   # the new one comes first
    pg_worker.work(conn, log=quiet)
    assert "$30" in one(conn, "SELECT body FROM chunks WHERE id = 'fee.md#0'")
    assert one(conn, "SELECT min(version) FROM chunks") == 2


def test_an_edit_embeds_only_the_changed_chunk_and_removes_lost_parts(conn):
    pg_queue.upload(conn, "fee.md", PAGE.format("$25").encode())
    pg_worker.work(conn, log=quiet)
    pg_queue.upload(conn, "fee.md", PAGE.format("$30").encode())
    assert pg_worker.ingest(conn, pg_queue.claim(conn)) == (1, 1, 0)
    pg_queue.upload(conn, "fee.md", PAGE.format("$30").split("## Courtesy")[0].encode())
    assert pg_worker.ingest(conn, pg_queue.claim(conn)) == (0, 1, 0)
    assert one(conn, "SELECT count(*) FROM chunks") == 1


def test_a_copy_has_no_vector_until_its_first_chunk_changes(conn):
    text = near_copies.FEE.format("$30", "")
    pg_queue.upload(conn, "a.md", text.encode())
    pg_queue.upload(conn, "b.md", (text + "Thank you.").encode())
    pg_worker.work(conn, log=quiet)
    assert conn.execute("SELECT id, same_as FROM chunks WHERE embedding IS NULL").fetchall() == [("b.md#0", "a.md#0")]
    pg_queue.upload(conn, "a.md", near_copies.FEE.format("$35", "").encode())
    pg_worker.work(conn, log=quiet)                          # the edit gives b.md a new job
    assert one(conn, "SELECT count(*) FROM chunks WHERE embedding IS NULL") == 0
