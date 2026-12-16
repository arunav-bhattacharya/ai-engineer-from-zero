# w08/load_handlers.py: find the Python function of each tool by its name, with importlib. No model.
#   uv run python w08/load_handlers.py                    # the table: tool -> function
#   uv run python w08/load_handlers.py os:system          # names that a changed API file could hold
import importlib
import re
import sys

from openapi_tools import load, why_not

PACKAGE = "w08.handlers"                                  # fixed in code. The API file cannot change it.
MODULES = {"bills", "payments", "autopay", "payees", "reminders", "accounts", "users"}


def snake(name):
    return re.sub(r"(?<!^)([A-Z])", r"_\1", name).lower()


def find_handler(tag, operation_id):
    """tag 'bills' and operation 'listBills' give the function list_bills of w08/handlers/bills.py."""
    if tag not in MODULES:
        raise LookupError(f"module '{tag}' is not on the list")
    module = importlib.import_module(f"{PACKAGE}.{tag}")   # this runs the file, the first time only
    function = getattr(module, snake(operation_id), None)
    if operation_id.startswith("_") or not callable(function) or function.__module__ != module.__name__:
        raise LookupError(f"{module.__name__} has no function '{snake(operation_id)}'")
    return function


def registry(ops):
    """{tool name: function} for each safe operation. A missing function stops the program at the start."""
    return {op["operationId"]: find_handler(op["tags"][0], op["operationId"]) for op in ops if why_not(op) is None}


if __name__ == "__main__":
    if sys.argv[1:]:
        for text in sys.argv[1:]:
            tag, _, name = text.partition(":")
            try:
                print(f"{text}: {find_handler(tag, name)}")
            except LookupError as e:
                print(f"{text}: refused, {e}")
        sys.exit()
    for tool, function in registry(load()).items():
        print(f"{tool:17} -> {function.__module__}.{function.__name__}")
