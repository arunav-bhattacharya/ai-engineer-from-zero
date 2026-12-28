# w01/agent.py
# An agent that repairs a red build: three tools and one loop. The local model: no key, no cost.
# Its tools reach only a small project in a new temporary folder, and not your own files.
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from openai import OpenAI

MODEL = "qwen3.5:4b"
MAX_TURNS = 8
JOB = "The build fails in our project. Find out why, and repair the code."
RULE = "You are a coding agent. Work with your tools until all tests pass. Do not ask questions."
FILES = {  # the project: one function with a wrong sign, and two tests
    "fees.py": """def late_fee(paid, due):
    if paid >= due:
        return 5
    return 0
""",
    "test_fees.py": """from fees import late_fee

def test_paid_on_the_due_date():
    assert late_fee(paid=10, due=10) == 0

def test_paid_late():
    assert late_fee(paid=11, due=10) == 5
""",
}
PROJECT = Path(tempfile.mkdtemp())
for name, text in FILES.items():
    (PROJECT / name).write_text(text)


def run_tests():
    command = [sys.executable, "-m", "pytest", "-q", "--tb=short"]
    return subprocess.run(command, cwd=PROJECT, check=False, capture_output=True, text=True).stdout.strip()


def read_file(path):
    return (PROJECT / path).read_text() if path in FILES else "unknown file"  # your code can say no


def edit_file(old, new):
    text = read_file("fees.py")
    if text.count(old) != 1:
        return "no edit: the old text must be in fees.py exactly one time"
    (PROJECT / "fees.py").write_text(text.replace(old, new))
    return "ok"


def tool(func, description, *inputs):  # the label of one tool, for the model
    schema = {"type": "object", "properties": {i: {"type": "string"} for i in inputs}, "required": inputs}
    return {"type": "function",
            "function": {"name": func.__name__, "description": description, "parameters": schema}}


FUNCS = {"run_tests": run_tests, "read_file": read_file, "edit_file": edit_file}
TOOLS = [tool(run_tests, "Run all the tests of the project."),
         tool(read_file, "Read one file of the project.", "path"),
         tool(edit_file, "Replace one piece of text in fees.py.", "old", "new")]

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
messages = [{"role": "system", "content": RULE}, {"role": "user", "content": JOB}]
for turn in range(1, MAX_TURNS + 1):
    resp = client.chat.completions.create(model=MODEL, messages=messages, tools=TOOLS, reasoning_effort="none")
    msg = resp.choices[0].message
    messages.append(msg)
    if not msg.tool_calls:  # no tool requested: this is the final answer
        print(f"turn {turn}: ANSWER: {msg.content}")
        break
    for tc in msg.tool_calls:
        args = json.loads(tc.function.arguments)
        print(f"turn {turn}: {tc.function.name} {args}")
        try:
            result = FUNCS[tc.function.name](**args)
        except (KeyError, TypeError) as e:  # a wrong name or a wrong input
            result = f"wrong tool call: {e}"
        print("   returned:", result.strip().split("\n")[-1])
        messages.append({"role": "tool", "tool_call_id": tc.id, "content": result})
else:
    print("Stopped: hit MAX_TURNS before a final answer")
print("The tests now:", run_tests().split("\n")[-1])
