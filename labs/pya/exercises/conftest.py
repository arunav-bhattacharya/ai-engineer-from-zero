# pya/exercises/conftest.py: lets the same tests check your files or the model answers.
#   uv run pytest pya/exercises/test_ex1.py -q                      your code, in pya/exercises/
#   PYA=solutions uv run pytest pya/exercises/test_ex1.py -q        the model answers, in pya/solutions/
import importlib.util
import os
import sys
from pathlib import Path

HERE = Path(__file__).parent
FOLDER = HERE.parent / "solutions" if os.getenv("PYA") == "solutions" else HERE
for name in ("ex1", "ex2", "ex3", "ex4", "ex5"):
    spec = importlib.util.spec_from_file_location(name, FOLDER / f"{name}.py")
    sys.modules[name] = importlib.util.module_from_spec(spec)     # `import ex1` now finds this one
    spec.loader.exec_module(sys.modules[name])
