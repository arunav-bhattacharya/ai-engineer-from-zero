# w02/sdk_knobs.py
# Which sampling knobs do the installed SDKs still accept? No API call and no key needed.
import inspect

import anthropic
import openai
from anthropic.resources.messages import Messages
from openai.resources.chat.completions import Completions

KNOBS = ["temperature", "top_p", "top_k", "logprobs", "reasoning_effort", "output_config"]
for name, version, create in [
    ("anthropic", anthropic.__version__, Messages.create),
    ("openai", openai.__version__, Completions.create),
]:
    params = inspect.signature(create).parameters
    print(f"{name:9} {version:7} " + "  ".join(f"{k}={'yes' if k in params else 'no'}" for k in KNOBS))
