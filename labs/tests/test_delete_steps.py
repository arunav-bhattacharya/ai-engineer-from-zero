"""The numbers of the film "Inside a vector database"."""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location("delete_steps", Path(__file__).parents[1] / "w05/delete_steps.py")
d = importlib.util.module_from_spec(spec)
spec.loader.exec_module(d)


def test_a_mark_keeps_the_way_open():
    assert d.walk(d.erase(d.LINKS, "blocked card"), "lost card")[1] == ["lost card"]
    assert d.walk(d.LINKS, "lost card", ["blocked card"]) == (
        ["lost card", "blocked card", "new card"], ["lost card", "new card"])


def test_memory_of_one_row():
    assert d.row_bytes(4) == (3072, 256, 3328)
    assert d.row_bytes(1) == (768, 256, 1024)
    assert d.row_bytes(1 / 8) == (96, 256, 352)
    assert round(3328 * 100e6 / 1e9) == 333 and round(1024 * 100e6 / 1e9) == 102


def test_segments_make_the_copy_small():
    assert (d.copied_rows(10_000, 1), d.copied_rows(10_000, 10)) == (10_000, 1_000)
