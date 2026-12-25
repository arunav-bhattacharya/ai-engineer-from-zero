# w04/fill_template.py
# Fill every {{slot}} in one pass, and fail loudly if a slot has no value.
import re

TEMPLATE = "Channel: {{channel}}\n<ticket>\n{{ticket}}\n</ticket>\nReply in {{language}}."
SLOT = re.compile(r"\{\{(\w+)\}\}")


def fill(template, **values):
    missing = [name for name in SLOT.findall(template) if name not in values]
    if missing:
        raise ValueError(f"unfilled slots: {missing}")
    return SLOT.sub(lambda m: values[m.group(1)], template)  # one pass: user text is never filled again


print(fill(TEMPLATE, channel="app", ticket="I typed {{channel}} into my ticket.", language="English"))
print()
fill(TEMPLATE, channel="app", ticket="Paid twice for water.")  # language is missing
