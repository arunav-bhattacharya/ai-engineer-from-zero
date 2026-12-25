"""mas/stall_drill.py (w09d10) and w10/size_routing.py (w10d5): a time limit with retries ends the long wait but
pays twice without a key; the router keeps most of the large model's right answers for less than half its cost."""
import importlib.util
from pathlib import Path


def load(rel):
    spec = importlib.util.spec_from_file_location(Path(rel).stem, Path(__file__).parents[1] / rel)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def test_stall_policies():
    d = load("mas/stall_drill.py")
    none, retry, keyed = d.run("no limit"), d.run("limit + 2 retries"), d.run("limit + 1 retry + key")
    assert none["worst"] == d.CLIENT_GIVES_UP and none["done"] == 4
    assert retry["dup"] == 1 and keyed["dup"] == 0
    assert keyed["worst"] < retry["worst"] < none["worst"]
    assert keyed["honest"] == 1


def test_size_routing():
    r = load("w10/size_routing.py")
    small, large, router = r.run("small only"), r.run("large only"), r.run("router")
    assert (small["right"], large["right"], router["right"]) == (7, 10, 9)
    assert router["wrong_route"] == 1 and router["escalations"] == 2
    assert router["per_1000"] < large["per_1000"] / 2
