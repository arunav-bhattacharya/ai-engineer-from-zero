# w14/drills/conftest.py: lets the same tests check your files or the model answers.
#   uv run pytest w14/drills -q                       your code, in w14/drills/
#   DRILL=solutions uv run pytest w14/drills -q       the model answers, in w14/solutions/
import importlib.util
import os
import sys
from pathlib import Path

HERE = Path(__file__).parent
FOLDER = HERE.parent / "solutions" if os.getenv("DRILL") == "solutions" else HERE
for name in ("retry_wrap", "tiny_rag", "tool_loop", "eval_check"):
    spec = importlib.util.spec_from_file_location(name, FOLDER / f"{name}.py")
    sys.modules[name] = importlib.util.module_from_spec(spec)    # `import retry_wrap` now finds this one
    spec.loader.exec_module(sys.modules[name])
