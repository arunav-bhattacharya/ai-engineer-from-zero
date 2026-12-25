# w06/caption.py
"""Caption an image with the local vision model, so it can be searched like any text chunk.
Take a screenshot first (macOS): screencapture -i w06/shot.png
Run: uv run python w06/caption.py w06/shot.png
"""
import base64
import sys
from pathlib import Path

from llm import chat

path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / "shot.png"
data = base64.b64encode(path.read_bytes()).decode()          # Ollama takes images as base64 data URLs
content = [{"type": "text", "text": "Describe this image for a search index in 2 or 3 plain sentences. Include any numbers."},
           {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{data}"}}]
print(chat([{"role": "user", "content": content}], provider="ollama"))   # qwen3.5:4b reads images too
