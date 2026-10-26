# w10/Dockerfile (Lesson 9 version). Build from the repo root, so the context holds llm.py, rag/ and w10/:
#   docker build -f w10/Dockerfile -t billpay-bot .                                  (your Mac: arm64)
#   docker buildx build --platform linux/amd64 -f w10/Dockerfile -t billpay-bot .   (for Cloud Run)
FROM python:3.13-slim
COPY --from=ghcr.io/astral-sh/uv:0.13.5 /uv /uvx /bin/
WORKDIR /app
COPY w10/requirements.txt .
RUN uv pip install --system --no-cache -r requirements.txt
# Since Lesson 8, w10/app.py imports these. rag/index must match the embedding model the service will use.
COPY llm.py ./
COPY rag/ rag/
COPY w10/app.py w10/pii.py w10/
# Inside a container, "localhost" is the container itself. This name reaches Ollama on your Mac.
ENV OLLAMA_URL=http://host.docker.internal:11434/v1
EXPOSE 8000
# 0.0.0.0 is right inside a container. Publish it as -p 127.0.0.1:8000:8000, so only your Mac can reach it.
CMD ["uvicorn", "w10.app:app", "--host", "0.0.0.0", "--port", "8000"]
