# w01/ad_mapper.py
# Sort job ads with two questions: what does the person start with, and what do they ship?
# It only counts signal words, so treat its verdict as a first guess and read the ad yourself.
import re
import sys
from pathlib import Path

# Config
ADS_DIR = Path(__file__).parent / "ads"  # one .txt file per ad
BELOW_LINE = "train|retrain|pretrain|label|pytorch|research"  # building the model itself
APP = "rag|retrieval|agent|assistant|chatbot|copilot|prompt|eval"  # features on a model
SUPPORT = "gateway|platform|infra|scal|latenc|rate limit|fallback|observab"  # service around it
SKILLS = {  # skill: words that signal it
    "Python": "python",
    "SQL databases": "sql|postgres|oracle",
    "cloud": "aws|gcp|azure",
    "APIs and services": "fastapi|rest|grpc|microservice",
    "reliability": "retr(?:y|ies)|rate limit|fallback|idempoten",
    "LLM APIs": "llm|openai|anthropic|claude",
    "RAG": "rag|retrieval|vector",
    "prompts": "prompt",
    "evals": "eval",
    "agents": "agent",
    "fine-tuning": "fine-tun",
    "model training": "train|pytorch",
}
MY_SKILLS = {"Python", "SQL databases", "cloud", "APIs and services", "reliability"}  # edit me


def signals(text, pattern):
    """Distinct words in the text that start with one of the pattern's words."""
    return sorted({m.group(0) for m in re.finditer(rf"\b(?:{pattern})\w*", text)})


def verdict(text):
    below, app, support = signals(text, BELOW_LINE), signals(text, APP), signals(text, SUPPORT)
    if len(below) > max(len(app), len(support)):
        return "ML engineer (below the API line)", below
    if len(support) > len(app):
        return "AI engineer, support kind (platform and backend)", support
    return "AI engineer, app-building kind", app


paths = [Path(p) for p in sys.argv[1:]] or sorted(ADS_DIR.glob("*.txt"))
asked = {skill: 0 for skill in SKILLS}
for path in paths:
    text = path.read_text().lower()
    kind, why = verdict(text)
    found = [skill for skill, pattern in SKILLS.items() if signals(text, pattern)]
    for skill in found:
        asked[skill] += 1
    print(f"{path.name}: {kind}")
    print(f"   signal words:    {', '.join(why) or 'none'}")
    print(f"   skills you have: {', '.join(s for s in found if s in MY_SKILLS) or '-'}")
    print(f"   skills to learn: {', '.join(s for s in found if s not in MY_SKILLS) or '-'}")

print(f"\nShare of the {len(paths)} ads that ask for each skill:")
for skill, n in sorted(asked.items(), key=lambda kv: -kv[1]):
    if n:
        print(f"   {skill:<18} {n / len(paths):.0%}")
