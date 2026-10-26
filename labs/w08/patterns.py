# w08/patterns.py: routing and parallelization in plain Python.
from concurrent.futures import ThreadPoolExecutor
from llm import chat

def ask(prompt, system=None):
    return chat([{"role": "user", "content": prompt}], system=system)

# Routing: a cheap first call picks which handler (prompt, model or code) runs next.
ROUTES = {
    "billing": "You answer questions about statements, fees and interest. Be brief.",
    "payments": "You answer questions about scheduling and tracking payments. Be brief.",
    "other": "Say politely that you can only help with billing and payments.",
}

def route(question):
    label = ask(question, system="Reply with one word: billing, payments or other.")
    name = next((k for k in ROUTES if k in label.lower()), "other")
    return name, ask(question, system=ROUTES[name])

# Parallelization (sectioning): independent checks run at the same time.
CHECKS = {
    "polite": "Is this reply polite? Answer yes or no, then give one reason.",
    "promises": "Does this reply promise a refund or fee waiver? Answer yes or no.",
    "clear": "Would a non-expert understand this reply? Answer yes or no.",
}

def review(reply):
    with ThreadPoolExecutor(max_workers=len(CHECKS)) as pool:
        futures = {name: pool.submit(ask, reply, system) for name, system in CHECKS.items()}
        return {name: f.result().strip() for name, f in futures.items()}

if __name__ == "__main__":
    print(route("Why was I charged a late fee this month?"))
    for name, verdict in review("Sure! I have waived your late fee, no problem at all.").items():
        print(f"{name}: {verdict}")
