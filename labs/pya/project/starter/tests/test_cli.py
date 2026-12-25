# tests/test_cli.py: run main() like the command line does, and read what it printed
import json
from pathlib import Path

from billsum.cli import main

DATA = Path(__file__).parent.parent / "data" / "payments.json"


def test_report(capsys):
    assert main([str(DATA)]) == 0
    out, err = capsys.readouterr()
    assert "payments: 8 valid, 2 skipped" in out
    assert "settled total: $1,777.45" in out
    assert "skipped row 9: bad amount" in err


def test_json_output(capsys):
    main([str(DATA), "--json"])
    summary = json.loads(capsys.readouterr().out)
    assert summary["settled_total"] == "1777.45" and summary["largest"] == "P-1003"
