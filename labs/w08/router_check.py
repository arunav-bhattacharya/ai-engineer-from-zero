# w08/router_check.py: how does the rag_agent router label these messages? (Ollama, free)
from rag_agent.agent import route

MESSAGES = ["Hi there!", "How much is the late fee?", "Did PAY-0042 clear?", "Is my water bill late?",
            "How do I download a statement?", "Who won the World Cup?"]
for message in MESSAGES:
    print(f"{route(message):8} {message}")
