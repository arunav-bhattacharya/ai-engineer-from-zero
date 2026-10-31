# pya/drills/conftest.py: lets the same tests check your drills or the model answers.
#   uv run pytest pya/drills -q                       your code, in pya/drills/drills.py
#   PYA=solutions uv run pytest pya/drills -q         the model answers, in pya/solutions/drills.py
import importlib.util
import os
import sys
from pathlib import Path

HERE = Path(__file__).parent
FOLDER = HERE.parent / "solutions" if os.getenv("PYA") == "solutions" else HERE
spec = importlib.util.spec_from_file_location("drills", FOLDER / "drills.py")
sys.modules["drills"] = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sys.modules["drills"])
