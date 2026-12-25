# w08/openapi_tools.py: an OpenAPI file in, model tools out. Rules in code reject the unsafe operations. No model.
#   uv run python w08/openapi_tools.py                 # the operations that became tools, and each rejected one
#   uv run python w08/openapi_tools.py createPayment   # one tool as the model sees it
import json
import sys
from pathlib import Path

SPEC = Path(__file__).parent / "billpay_api.json"
WRITES = {"createPayment", "cancelPayment", "setAutopay", "createReminder"}   # a person chose each one
FROM_LOGIN = {"userId"}                      # your code fills these in, so the model never sees them
SECRET = {"accountNumber", "routingNumber", "password", "apiKey"}


def resolve(spec, node):
    """Replace each {"$ref": "#/a/b"} with the part of the file that it points to."""
    if isinstance(node, dict) and "$ref" in node:
        target = spec
        for key in node["$ref"].removeprefix("#/").split("/"):
            target = target[key]
        return resolve(spec, target)
    if isinstance(node, dict):
        return {k: resolve(spec, v) for k, v in node.items()}
    return [resolve(spec, v) for v in node] if isinstance(node, list) else node


def operations(spec):
    for path, item in resolve(spec, spec["paths"]).items():
        for method in ("get", "post", "put", "patch", "delete"):
            if method in item:   # a path can also hold parameters that all its operations share
                shared = item.get("parameters", [])
                yield {**item[method], "parameters": shared + item[method].get("parameters", []),
                       "method": method.upper(), "path": path}


def field_names(node):
    """Each property name in a schema, also the nested ones."""
    if isinstance(node, list):
        return set().union(*map(field_names, node))
    if not isinstance(node, dict):
        return set()
    return set(node.get("properties", {})).union(*map(field_names, node.values()))


def why_not(op):
    """The reason to keep an operation away from the model, or None if it can become a tool."""
    scopes = [s for rule in op.get("security", []) for names in rule.values() for s in names]
    reply = op["responses"]["200"]["content"]
    if op.get("deprecated"):
        return "deprecated"
    if not scopes or not all(s.startswith("user:") for s in scopes):
        return "not for a customer"
    if "application/json" not in reply:
        return "reply is not JSON"
    if SECRET & field_names([op.get("requestBody", {}), reply]):
        return "holds a secret"
    if op["method"] != "GET" and op["operationId"] not in WRITES:
        return "write, not on the list"
    return None


def to_tool(op, notes=None):
    """One operation as a tool. `notes` holds your own descriptions: {operationId: text}."""
    props, required = {}, []
    for p in op.get("parameters", []):
        if p["in"] in ("path", "query") and p["name"] not in FROM_LOGIN:   # your code sets the headers
            props[p["name"]] = {**p["schema"], "description": p.get("description", "")}
            required += [p["name"]] if p.get("required") else []
    body = op.get("requestBody", {}).get("content", {}).get("application/json", {}).get("schema", {})
    for name, schema in body.get("properties", {}).items():
        if name in props:
            raise ValueError(f"{op['operationId']}: '{name}' is in the path and in the body")
        if name not in FROM_LOGIN:
            props[name] = schema
            required += [name] if name in body.get("required", []) else []
    return {"name": op["operationId"], "description": (notes or {}).get(op["operationId"], op["summary"]),
            "input_schema": {"type": "object", "properties": props, "required": required,
                             "additionalProperties": False}}


def load(path=SPEC):
    """All operations of the file, as a list."""
    return list(operations(json.loads(Path(path).read_text())))


def safe_tools(ops, notes=None):
    return [to_tool(op, notes) for op in ops if why_not(op) is None]


if __name__ == "__main__":
    ops = load()
    if sys.argv[1:]:
        print(json.dumps(next(to_tool(op) for op in ops if op["operationId"] == sys.argv[1]), indent=1))
        sys.exit()
    groups = {}
    for op in ops:
        groups.setdefault(why_not(op) or "TOOL", []).append(op["operationId"])
    for reason, names in sorted(groups.items(), key=lambda g: g[0] != "TOOL"):
        print(f"{len(names):2}  {reason:22}  {', '.join(names)}")
    print(f"{len(ops)} operations in the file, {len(groups['TOOL'])} tools")
