# pya/drills/extra_checks.py: one test for each extra drill, 31 to 34. A run of all of pya/drills does not collect this file.
#   uv run pytest pya/drills/extra_checks.py -q
#   PYA=solutions uv run pytest pya/drills/extra_checks.py -q       the model answers
import json
import subprocess
import sys

import drills as d
import pytest


def test_d31():
    assert d.run_text([sys.executable, "-c", "print(' paid ')"]) == "paid"
    assert d.run_text([sys.executable, "-c", "import sys; print(sys.argv[1])", "a; echo b"]) == "a; echo b"   # no shell
    with pytest.raises(subprocess.CalledProcessError):
        d.run_text([sys.executable, "-c", "raise SystemExit(3)"])


def test_d32():
    assert d.run_or_none([sys.executable, "-c", "print('ok')"], 30) == "ok"
    assert d.run_or_none([sys.executable, "-c", "import time; time.sleep(30)"], 0.5) is None


def test_d33():
    assert d.load_function("json:dumps") is json.dumps
    with pytest.raises(ModuleNotFoundError):
        d.load_function("no_such_module:run")
    with pytest.raises(AttributeError):
        d.load_function("json:no_such_function")


def test_d34():
    assert d.load_allowed("json:loads", {"json"}) is json.loads
    sys.modules.pop("this", None)
    with pytest.raises(ValueError):
        d.load_allowed("this:d", {"json"})
    assert "this" not in sys.modules                 # the check comes before the import, so no code ran
