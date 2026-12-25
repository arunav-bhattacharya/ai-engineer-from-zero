# helper/Dockerfile: the capstone as one small image. Build from the repo root on your Mac, for Cloud Run:
#   docker buildx build --platform linux/amd64 -f helper/Dockerfile \
#     --secret id=openai,env=OPENAI_API_KEY -t bill-pay-helper:amd64 --load .
# Lint it first: hadolint helper/Dockerfile. Base images are pinned to a patch version, because tags move.

# Stage 1 builds the search index from w05d6 with OpenAI embeddings, because the service has no Ollama.
# The key is mounted for this one RUN step only, so it never lands in a layer.
FROM python:3.13.17-slim AS index
COPY --from=ghcr.io/astral-sh/uv:0.13.5 /uv /bin/
WORKDIR /app
COPY helper/requirements.txt .
RUN uv pip install --system --no-cache -r requirements.txt
COPY llm.py ./
COPY rag/ rag/
RUN --mount=type=secret,id=openai,env=OPENAI_API_KEY EMBED_PROVIDER=openai python -m rag.ingest

# Stage 2 runs the app. uv is mounted only while it installs, so it never ships either.
FROM python:3.13.17-slim
WORKDIR /app
COPY helper/requirements.txt .
RUN --mount=from=ghcr.io/astral-sh/uv:0.13.5,source=/uv,target=/bin/uv \
    uv pip install --system --no-cache -r requirements.txt \
    && useradd --create-home --uid 10001 helper
COPY llm.py ./
COPY rag/ rag/
COPY --from=index /app/rag/index/ rag/index/
COPY w08/billpay_tools.py w08/
COPY helper/ helper/
RUN mkdir -p helper/data && chown 10001 helper/data
USER 10001
# Settings only. API keys come from the host's secret store at run time: never put them in ARG or ENV.
# Inside a container, localhost is the container itself, so the deployed build uses hosted models:
# OpenAI for the router and answers, Claude Haiku for the account agent and its screen.
ENV LLM_PROVIDER=openai HELPER_AGENT=claude HELPER_TRACE_CONTENT=0 PORT=8080
EXPOSE 8080
# Fresh fake data on every start: Cloud Run's disk lives in memory and is gone when the instance stops.
CMD ["sh", "-c", "python -m helper.fakedata && exec uvicorn helper.api:app --host 0.0.0.0 --port $PORT"]
