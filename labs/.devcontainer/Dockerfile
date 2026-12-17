# .devcontainer/Dockerfile: the course's Python on Linux (Debian), for the dev container.
# The libraries come from uv.lock, so they are the same versions as on the Mac.
FROM mcr.microsoft.com/devcontainers/python:3.13

# uv, pinned to the version that wrote uv.lock (CI uses the same one).
RUN pip install --no-cache-dir uv==0.13.15

# The .venv lives in the container, not in your repo folder: a Mac .venv does not run on Linux.
ENV UV_PROJECT_ENVIRONMENT=/home/vscode/.venv-linux \
    UV_PYTHON_DOWNLOADS=never \
    UV_LINK_MODE=copy

# Install the locked libraries at build time. The project itself installs in postCreate (it is your repo).
USER vscode
WORKDIR /home/vscode/build
COPY --chown=vscode:vscode pyproject.toml uv.lock .python-version ./
RUN uv sync --locked --no-install-project && rm -rf /home/vscode/.cache/uv
WORKDIR /workspace
