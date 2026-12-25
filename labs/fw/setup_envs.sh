# fw/setup_envs.sh
# Two separate uv projects for the frameworks, with the versions that the lesson tested.
# langchain-anthropic 1.7.6 needs anthropic<2, and llama-index-llms-openai 0.8.3 needs openai<3.
# llm.py needs newer SDKs, so these versions cannot live in the main project.
# Run once from the repo root: zsh fw/setup_envs.sh   (safe to run again; about 300 MB on disk)
set -e
[ -f envs/langchain/pyproject.toml ] || uv init --bare --no-workspace --name env-langchain envs/langchain
uv add --project envs/langchain "langchain==1.4.7" "langchain-text-splitters==1.1.3" "langchain-ollama==1.1.0" \
  "langchain-anthropic==1.7.6" "langchain-openai==1.7.2" "numpy>=2.3"
[ -f envs/llamaindex/pyproject.toml ] || uv init --bare --no-workspace --name env-llamaindex envs/llamaindex
uv add --project envs/llamaindex "llama-index-core==0.14.25" "llama-index-embeddings-ollama==0.10.0" \
  "llama-index-llms-ollama==0.11.0" "llama-index-llms-anthropic==0.12.3" "llama-index-llms-openai==0.8.3"
