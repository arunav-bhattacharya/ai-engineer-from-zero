# src/billsum/cli.py (starter, pyd7): copy into pya/billsum/src/billsum/, then type the body.
import argparse
from pathlib import Path


def build_parser() -> argparse.ArgumentParser:
    """Arguments: file (a Path), --json (a flag), --post URL, --timeout (float, default 2.0)."""
    parser = argparse.ArgumentParser(prog="billsum", description="Summarize a JSON file of fake bill payments.")
    parser.add_argument("file", type=Path, help="JSON file with a list of payments")
    # TODO: --json, --post and --timeout
    return parser


def main(argv: list[str] | None = None) -> int:
    """1. Parse the arguments.  2. load_payments, and print each problem to stderr as "skipped row ...".
    3. summarize.  4. Print the report (or the JSON with --json).  5. With --post, call post_summary with a
    key made from the file's bytes (hashlib.sha256), print "posted: S-0001 (duplicate: False)", and
    return 1 with a message on stderr if the post fails.  Return 0 at the end."""
    build_parser().parse_args(argv)
    raise NotImplementedError
