# w02/ollama_usage.py
# Send the same question in English, Hindi and Bengali to the local model,
# and print the token counts Ollama reports (counted by Qwen's own tokenizer).
from openai import OpenAI

MODEL = "qwen3.5:4b"
PROMPTS = {
    "English": "In one sentence, what is a payment due date?",
    "Hindi": "एक वाक्य में बताइए, भुगतान की आखिरी तारीख क्या होती है?",
    "Bengali": "এক বাক্যে বলুন, পেমেন্টের শেষ তারিখ কী?",
}

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

for language, prompt in PROMPTS.items():
    resp = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        reasoning_effort="none",
    )
    used = resp.usage
    # The prompt count includes a few hidden tokens that mark the start and end of each message.
    # If the model thinks before answering, the reply count includes those thinking tokens.
    print(f"{language:8} {len(prompt):3d} chars  prompt {used.prompt_tokens:3d} tokens  "
          f"reply {used.completion_tokens:4d} tokens")
    print("         ", (resp.choices[0].message.content or "").strip()[:100])
