# src/billsum/__init__.py: `uv run billsum` calls main() here ([project.scripts] in pyproject.toml)
from billsum.cli import main

__all__ = ["main"]
