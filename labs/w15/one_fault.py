# w15/one_fault.py: the case C-02 with each fault, one line for each. (Ollama, free)
# Run: uv run python -m w15.one_fault
from longcase.cases import build
from longcase.faults import FAULTS
from w15.d5_faults import broken

for fault in [*FAULTS, "wrong policy, pinned"]:
    s = broken(fault)(build("C-02"), 2)
    print(f"{fault}: {s['end']}, {s['calls']} calls, {s['tokens']:,} tokens. {s['stop']} {s.get('note', '')}")
