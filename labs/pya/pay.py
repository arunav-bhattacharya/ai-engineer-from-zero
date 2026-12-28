# pay.py: call a service, and print the status of its answer
# The address is your own Ollama. It stands in for the payments service of the video.
import httpx

reply = httpx.get("http://127.0.0.1:11434")
print(reply.status_code, reply.reason_phrase)
