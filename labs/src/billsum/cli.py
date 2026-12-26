# src/billsum/cli.py: the command line: parse arguments, print the report, optionally POST it
import argparse
import hashlib
import sys
from pathlib import Path

import httpx

from billsum.client import post_summary
from billsum.summary import load_payments, summarize


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="billsum", description="Summarize a JSON file of fake bill payments.")
    parser.add_argument("file", type=Path, help="JSON file with a list of payments")
    parser.add_argument("--json", action="store_true", help="print the summary as JSON")
    parser.add_argument("--post", metavar="URL", help="also POST the summary to this URL")
    parser.add_argument("--timeout", type=float, default=2.0, help="HTTP timeout in seconds (default: 2.0)")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    payments, problems = load_payments(args.file)
    for message in problems:
        print("skipped", message, file=sys.stderr)       # problems go to stderr, the report to stdout
    summary = summarize(payments, invalid=len(problems))

    if args.json:
        print(summary.model_dump_json(indent=2))
    else:
        print(f"payments: {summary.valid} valid, {summary.invalid} skipped")
        print(f"settled total: ${summary.settled_total:,.2f}")
        print("by status:", ", ".join(f"{s} {n}" for s, n in summary.by_status.items()))
        for biller, total in summary.by_biller.items():
            print(f"  {biller:<10}{total:>10,.2f}")
        print(f"largest: {summary.largest}")

    if args.post:
        key = hashlib.sha256(args.file.read_bytes()).hexdigest()[:16]   # same file, same key
        try:
            with httpx.Client(timeout=args.timeout) as client:
                reply = post_summary(client, args.post, summary, key)
        except (httpx.HTTPError, RuntimeError) as e:
            print(f"post failed: {e}", file=sys.stderr)
            return 1
        print(f"posted: {reply['id']} (duplicate: {reply['duplicate']})")
    return 0
