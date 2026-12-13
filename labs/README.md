# ai-from-zero-labs

Your hands-on code for the course "AI Engineer, from zero". It is set up for a Mac with Apple Silicon (M1 or newer), macOS 14 or newer, and zsh. The full walkthrough is the course lesson "Set up your Mac".

## Quick start

1. Install the tools (Homebrew first, if you do not have it yet):

   ```zsh
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   echo 'eval "$(/opt/homebrew/bin/brew shellenv zsh)"' >> ~/.zprofile
   eval "$(/opt/homebrew/bin/brew shellenv zsh)"
   brew install git uv direnv
   brew install --cask ollama-app orbstack visual-studio-code temurin@21
   echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc
   ```

2. Get this folder to `~/code/ai-from-zero-labs`, then set it up:

   ```zsh
   cd ~/code/ai-from-zero-labs
   git init                      # if it is not a git repo yet
   cp .env.example .env
   cp .envrc.example .envrc
   direnv allow
   uv sync                       # installs Python 3.13 and the libraries into .venv
   ```

3. Start the services and pull the local models. Open the Ollama and OrbStack apps once first.

   ```zsh
   make up                       # Postgres with pgvector, and Phoenix
   make models                   # qwen3.5:4b and nomic-embed-text
   ```

4. Store your API keys in the Keychain (it prompts for the key; nothing goes in a file):

   ```zsh
   security add-generic-password -a "$USER" -s anthropic-api-key -U -w
   security add-generic-password -a "$USER" -s openai-api-key -U -w
   direnv reload
   ```

5. Check everything:

   ```zsh
   make doctor
   ```

## Everyday commands

| Command | What it does |
|---|---|
| `uv run python w03/first_call.py` | Run a lesson file with the project's Python |
| `uv add <library>` | Add a library to `pyproject.toml` and `uv.lock` |
| `make up` / `make down` | Start or stop Postgres and Phoenix |
| `make oracle` | Also start Oracle Database Free |
| `make psql` | Open a SQL prompt in Postgres |
| `make doctor` | Re-check the setup |

## Layout

```
pyproject.toml  uv.lock     the main Python project (Python 3.13)
llm.py                      your model helper (you write it in w03d1)
doctor.py  Makefile         setup checks and short commands
compose.yaml                Postgres + pgvector, Phoenix, Oracle (profile)
rag/ evals/ ... helper/     shared projects that grow across sections (list below)
prompts/ tests/ .github/    prompt files, tests, CI
w01/ ... w14/               one-off lesson scripts and notebooks
envs/<framework>/           separate uv projects for frameworks that clash
```

Shared projects live at the root under these names; one-off scripts go in `wNN/`. The lessons create each shared project when they start it:

- `rag/` (RAG basics onward)
- `evals/` (Evals)
- `fw/` (Better RAG, frameworks) and `rag_sql/` (Better RAG, RAG beyond text)
- `rag_agent/`, `lg/` and `memory/` (Tools and agents)
- `mas/` (Advanced agents)
- `ui/` and `feedback/` (Production)
- `ft_data/` (Open models and fine-tuning)
- `helper/` (the capstone, parts 1 and 2)
- `prompts/`, `tests/` and `.github/`

Rules:

- Run everything from the repo root: `uv run python w02/count_tokens.py` or `uv run python rag/ask.py`.
- Imports work from every folder, because the root is on the import path: `from llm import chat`, `from rag.retrieve import retrieve`.
- Later sections edit a shared project in place; they never copy it.
- Commit at the end of each lesson: `git add -A && git commit -m "w05d6"`.

## Frameworks with their own environment

Some frameworks pin older SDKs. For example, `langchain-anthropic` needs `anthropic<2`, and `crewai` needs `openai<3`. Installing them here would break `llm.py`, so each one gets a small separate project:

```zsh
uv init --bare --no-workspace --name env-crewai envs/crewai
uv add --project envs/crewai crewai
uv run --project envs/crewai python w09/crew_demo.py
```

A framework env does not see the repo root on its import path. If its code must import a root folder, run it as a module from the root, for example `uv run --project envs/llamaindex python -m fw.demo`.

If `uv add` in the main project fails with "No solution found", that is the sign to use `envs/`.

## Keys and safety

- API keys live only in the macOS Keychain. `.envrc` reads them when you `cd` into the repo.
- `.env` and `.envrc` are git-ignored. Never commit a key. If one leaks, revoke it in the provider's console.
- Set a monthly spend limit in the Claude Console (Billing) and the OpenAI dashboard (Limits).
- Use only fake data in this repo.
