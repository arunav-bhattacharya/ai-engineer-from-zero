# w02/raw_vs_chat.py
# The same text sent two ways: raw (no chat markers) and as a chat turn.
# Raw mode skips the chat template, so the model sees plain text to continue.
# This lab uses Ollama's own /api/ endpoints, so it runs on Ollama also with LLM_PROVIDER=lmstudio.
import httpx

MODEL = "qwen3.5:4b"
TEXT = "What is a credit card grace period?"
URL = "http://localhost:11434/api"

raw = httpx.post(f"{URL}/generate", timeout=120, json={
    "model": MODEL, "prompt": TEXT, "raw": True, "stream": False, "options": {"num_predict": 60}})
chat = httpx.post(f"{URL}/chat", timeout=120, json={
    "model": MODEL, "messages": [{"role": "user", "content": TEXT}], "think": False, "stream": False,
    "options": {"num_predict": 60}})
print("RAW: ", raw.json()["response"].strip())
print("\nCHAT:", chat.json()["message"]["content"].strip())
