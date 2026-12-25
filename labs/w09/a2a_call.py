# w09/a2a_call.py: read any A2A agent's card, send it one message, print what comes back.
# Usage: uv run python w09/a2a_call.py http://localhost:8001 "My payment posted 5 days late. What is the fee?"
# (the A2A SDK is in the main project and in envs/adk, so either environment can run this file)
import asyncio
import os
import sys

import httpx
from a2a.client import A2ACardResolver, ClientConfig, create_client
from a2a.helpers import get_artifact_text, get_message_text, new_text_message
from a2a.types import Role, SendMessageRequest, TaskState

TOKEN = os.getenv("A2A_TOKEN")   # only needed when the card asks for a bearer token


async def main(url: str, question: str) -> None:
    headers = {"Authorization": f"Bearer {TOKEN}"} if TOKEN else {}
    async with httpx.AsyncClient(timeout=30, headers=headers) as http:
        # 1. Discovery: GET /.well-known/agent-card.json
        card = await A2ACardResolver(http, url).get_agent_card()
        print(f"Agent: {card.name} (card version {card.version})")
        for iface in card.supported_interfaces:
            print(f"  endpoint: {iface.url} [{iface.protocol_binding} {iface.protocol_version}]")
        for skill in card.skills:
            print(f"  skill: {skill.id}: {skill.description}")

        # 2. Send one message. The reply is a Task (with artifacts) or a plain Message.
        client = await create_client(card, client_config=ClientConfig(httpx_client=http, streaming=False))
        request = SendMessageRequest(message=new_text_message(question, role=Role.ROLE_USER))
        async for event in client.send_message(request):
            if event.HasField("task"):
                task = event.task
                print(f"Task {task.id[:8]}: {TaskState.Name(task.status.state)}")
                for art in task.artifacts:
                    print("  artifact text:", get_artifact_text(art))
            elif event.HasField("message"):
                print("Message:", get_message_text(event.message))


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2]))
