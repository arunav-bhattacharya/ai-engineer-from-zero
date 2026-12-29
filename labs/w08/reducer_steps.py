# w08/reducer_steps.py: what happens to the saved data when a node returns something: replace, or add?
# The small case of the video "LangGraph hands-on". Run: uv run python w08/reducer_steps.py      (no model, no key)
def replace(old, new):
    return new


def add(old, new):
    return old + new


def put(state, change, rules):
    """Put the change of one node into the state. A field with no rule of its own gets the new value."""
    return {**state, **{field: rules.get(field, replace)(state[field], value) for field, value in change.items()}}


STATE = {"messages": ["Rosa: pay my power bill", "model: search the bills"], "approved": False}
FOUND = {"messages": ["tool: one bill, City Power"]}

if __name__ == "__main__":
    print("approved returns True:      ", put(STATE, {"approved": True}, {})["approved"])
    for name, rules in (("replace", {}), ("add", {"messages": add})):
        messages = put(STATE, FOUND, rules)["messages"]
        print(f"messages, with the rule {name:8} {len(messages)}  {messages}")
