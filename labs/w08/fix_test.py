# w08/fix_test.py: a very small coding agent. One loop, three tools, one red test. (Ollama, free)
import subprocess
import sys
import tempfile
from pathlib import Path

import llm

MAX_STEPS = 8
APP = Path(tempfile.mkdtemp())          # the agent works only in this new folder
(APP / "fees.py").write_text('''def late_fee(days_late):
    if days_late > 0:
        return 30
    return 0
''')
(APP / "test_fees.py").write_text('''from fees import late_fee


def test_no_fee_for_two_days():
    assert late_fee(2) == 0


def test_fee_after_three_days():
    assert late_fee(4) == 30
''')
TASK = "The tests of the late fee are red. Repair the code, not the tests. Run the tests before you say that you are done."


def tool(name, description, **fields):
    props = {k: {"type": "string", "description": v} for k, v in fields.items()}
    return {"name": name, "description": description,
            "input_schema": {"type": "object", "properties": props, "required": list(fields)}}


TOOLS = [tool("run_tests", "Run all tests with pytest, and get the output."),
         tool("read_file", "Read one file of the app.", file="fees.py or test_fees.py"),
         tool("edit_file", "Replace one text in fees.py.", old="the exact old text", new="the new text")]


def run_tool(name, args):
    if name == "run_tests":
        out = subprocess.run([sys.executable, "-B", "-m", "pytest", "-q", "--no-header", "--tb=short", "-p", "no:cacheprovider"],
                             cwd=APP, capture_output=True, text=True).stdout
        return out[-900:]
    if name == "read_file" and args.get("file") in ("fees.py", "test_fees.py"):
        return (APP / args["file"]).read_text()
    if name == "edit_file":
        code = (APP / "fees.py").read_text()
        if code.count(args.get("old", "")) != 1:
            return "Not changed: the old text must be in fees.py one time."
        (APP / "fees.py").write_text(code.replace(args["old"], args["new"]))
        return "Changed."
    return "Unknown tool or file."


messages = [{"role": "user", "content": TASK}]
for step in range(1, MAX_STEPS + 1):
    reply = llm.claude_client().messages.create(model=llm.claude_model(), max_tokens=1024, tools=TOOLS,
                                                messages=messages, **llm.claude_extras())
    messages.append({"role": "assistant", "content": reply.content})
    if reply.stop_reason != "tool_use":
        print("answer:", "".join(b.text for b in reply.content if b.type == "text"))
        break
    results = []
    for b in (b for b in reply.content if b.type == "tool_use"):
        text = run_tool(b.name, b.input)
        print(f"step {step}: {b.name} {b.input or ''}\n    {text.strip().splitlines()[-1]}")
        results.append({"type": "tool_result", "tool_use_id": b.id, "content": text})
    messages.append({"role": "user", "content": results})
else:
    print(f"Stopped: no answer after {MAX_STEPS} steps.")
print("--- the tests, run by our code, not by the model:", run_tool("run_tests", {}).strip().splitlines()[-1])
