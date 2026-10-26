# w02/claude_count.py
# Count tokens with Claude's own tokenizer before sending anything.
# The counting endpoint is free, but it needs ANTHROPIC_API_KEY. Nothing is generated.
import anthropic

MODEL = "claude-haiku-5-5"   # counts depend on the model you name
TEXTS = {
    "English": "In one sentence, what is a payment due date?",
    "Hindi": "एक वाक्य में बताइए, भुगतान की आखिरी तारीख क्या होती है?",
    "Bengali": "এক বাক্যে বলুন, পেমেন্টের শেষ তারিখ কী?",
}

client = anthropic.Anthropic()   # reads ANTHROPIC_API_KEY

for language, text in TEXTS.items():
    result = client.messages.count_tokens(
        model=MODEL,
        messages=[{"role": "user", "content": text}],
    )
    # The count includes a few tokens for the message wrapper, so compare languages, not exact sizes.
    print(f"{language:8} {len(text):3d} chars  {result.input_tokens:3d} input tokens")
