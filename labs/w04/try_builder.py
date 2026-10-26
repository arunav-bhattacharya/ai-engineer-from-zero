# w04/try_builder.py
# Call the builder, read what it returns, then hit the three traps on purpose.
from string import Template
from prompts import ticket_summary as prompt

system, messages = prompt.build("Autopay ran twice, $58.00 each time.")
print(messages[0]["content"])
print("version", prompt.VERSION, "hash", prompt.fingerprint(), "\n")

TRAPS = {
    "empty ticket": lambda: prompt.build("   "),
    "str.format": lambda: prompt.SYSTEM.format(ticket="x"),          # JSON braces look like slots
    "Template": lambda: Template("Fee is $25 for $ticket").substitute(ticket="x"),  # $25 looks like a slot
}
for name, trap in TRAPS.items():
    try:
        trap()
        print(f"{name:12} no error")
    except (ValueError, KeyError) as e:
        print(f"{name:12} {type(e).__name__}: {e}")
