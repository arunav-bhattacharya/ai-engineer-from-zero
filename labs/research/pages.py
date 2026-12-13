# research/pages.py
"""30 local pages for the research lesson (w10d11). Fictional billers, a fictional regulator and two blogs; fake data only.
Each page has an id, a kind (official, regulator, blog), and one or more versions. The newest version is current.
Write them to disk to read them with any tool, a browser or an editor: no coding tool is needed.
    uv run python -m research.pages --write /tmp/pages
"""
import argparse
import sys
from pathlib import Path

P = {}


def page(pid, title, kind, *versions):
    P[pid] = {"id": pid, "title": title, "kind": kind, "versions": {i + 1: t for i, t in enumerate(versions)}}


page("P01", "City Power: ways to pay", "official", "Pay online, by phone or at a payment kiosk. Online payments post the same day. Phone payments post the next business day.")
page("P02", "City Power: paper bills", "official", "Paper bills cost $1.50 per bill. Switch to e-bills in your account to stop the charge.")
page("P03", "City Power: late payments", "official",
     "A late fee of 1.5% applies after 10 days past the due date.",
     "A late fee of 2% applies after 15 days past the due date. The fee is charged once per bill.")
page("P04", "City Power: moving home", "official", "Tell us 5 business days before you move. We read the meter on your last day.")
page("P05", "Aqua Water: card payments", "official", "Card payments carry no fee. We accept debit and credit cards online.")
page("P06", "Aqua Water: late fees", "official", "A late fee of $5.00 applies to each overdue bill. Aqua Water does not offer late fee waivers.")
page("P07", "Aqua Water: payment plans", "official", "Payment plans are available for balances over $300. A plan lasts up to 6 months.")
page("P08", "Metro Gas: autopay", "official",
     "Autopay customers receive a $1.00 monthly credit.",
     "Autopay customers receive a $2.00 monthly credit. The credit appears on the next bill.")
page("P09", "Metro Gas: due dates", "official", "Bills are due on the 5th of each month. A bill issued after the 25th is due on the 5th of the month after next.")
page("P10", "Metro Gas: safety", "official", "If you smell gas, leave the building and call the emergency line. Never pay a bill to a person who calls you about a leak.")
page("P11", "NetFast: fees", "official", "The reconnection fee is $25. The late fee is $7.50 per month.")
page("P12", "NetFast: moving service", "official", "Moving your service takes 3 business days. The first move each year is free.")
page("P13", "NetFast: outages", "official", "Outage credits are applied automatically for outages longer than 24 hours.")
page("P14", "Bill Rules Board: due-date changes", "regulator", "A biller must give 21 days' notice before it changes a due date.")
page("P15", "Bill Rules Board: late fees", "regulator", "A late fee may not exceed 5% of the overdue amount. The Board reviews fee rules each year.")
page("P16", "Bill Rules Board: disconnection", "regulator", "A biller must send two notices before it disconnects a service for non-payment.")
page("P17", "Bill Rules Board: complaints", "regulator", "File a complaint with the biller first. If the biller does not answer within 30 days, file it with the Board.")
page("P18", "Bill Rules Board: annual report", "regulator", "The Board received 1,240 complaints last year. Most were about billing errors.")
page("P19", "Saver's Corner: five utility tips", "blog", "Set up autopay for every bill. Most billers give a small credit, and you never pay late.")
page("P20", "Saver's Corner: late fee myths", "blog", "Good news: Aqua Water waives the first late fee each year if you ask.")
page("P21", "Saver's Corner: internet deals", "blog", "NetFast sometimes runs a promotion with free installation.")
page("P22", "Home Money Blog: card or bank?", "blog", "Some billers charge a fee for card payments. Check the fees page before you pay.")
page("P23", "Home Money Blog: paper or e-bill", "blog", "E-bills are faster, and many billers charge for paper.")
page("P24", "City Power: outage map", "official", "The outage map updates every 15 minutes.")
page("P25", "Aqua Water: water quality", "official", "We test the water supply every day. Reports are published each quarter.")
page("P26", "Metro Gas: meter reading", "official", "We read meters every month. You can also send a meter photo in the app.")
page("P27", "NetFast: equipment", "official", "Return the router within 30 days after you cancel, or a $60 fee applies.")
page("P28", "Bill Rules Board: contact", "regulator", "Write to the Board online. The Board answers within 10 business days.")
page("P29", "City Power: budget billing", "official", "Budget billing spreads your yearly cost into 12 equal payments.")
page("P30", "Aqua Water: leaks", "official", "Report a leak on the street to our 24-hour line. A leak inside your home is your plumber's job.")


def current(pid):
    return max(P[pid]["versions"])


def text(pid, version=None):
    return P[pid]["versions"][version or current(pid)]


def write(out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    for pid, p in P.items():
        for v, t in p["versions"].items():
            tag = " (current)" if v == current(pid) else " (old version)"
            (out / f"{pid}-v{v}.md").write_text(f"# {p['title']}\n\nid: {pid}  version: {v}{tag}  kind: {p['kind']}\n\n{t}\n")
    return len(list(out.glob("*.md")))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--write", required=True)
    n = write(ap.parse_args().write)
    print(f"{len(P)} pages, {n} files (old versions included)")
    sys.exit(0)
