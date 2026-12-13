# research/claims.py
"""Twelve claims to check (w10d11). Each claim names the words that a quote must contain to support it, and the
words that show it is wrong. The checker uses them to reject a real quote that does not support the claim."""

CLAIMS = {
    "C01": {"text": "City Power charges a late fee of 1.5% after 10 days.", "supports": ["late fee", "1.5%", "10 days"], "refutes": [["late fee", "2%"], ["late fee", "15 days"]]},
    "C02": {"text": "Aqua Water charges no fee for card payments.", "supports": ["card payments", "no fee"], "refutes": [["card", "fee of"]]},
    "C03": {"text": "Metro Gas gives autopay customers a $2.00 monthly credit.", "supports": ["autopay", "$2.00"], "refutes": [["autopay", "$1.00"]]},
    "C04": {"text": "NetFast charges a reconnection fee of $35.", "supports": ["reconnection fee", "$35"], "refutes": [["reconnection fee", "$25"]]},
    "C05": {"text": "A biller must give 21 days' notice before it changes a due date.", "supports": ["21 days", "due date"], "refutes": [["notice", "14 days"]]},
    "C06": {"text": "City Power posts weekend payments the same day.", "supports": ["weekend", "same day"], "refutes": [["weekend", "next business day"]]},
    "C07": {"text": "Aqua Water waives the first late fee each year.", "supports": ["waives", "late fee"], "refutes": [["does not offer", "waivers"]]},
    "C08": {"text": "Metro Gas bills are due on the 5th of each month.", "supports": ["due on the 5th"], "refutes": [["due on the 1st"]]},
    "C09": {"text": "NetFast gives a grace period of 7 days before a late fee.", "supports": ["grace period", "7 days"], "refutes": [["grace period", "no"]]},
    "C10": {"text": "A late fee may not exceed 5% of the overdue amount.", "supports": ["may not exceed 5%"], "refutes": [["may not exceed", "10%"]]},
    "C11": {"text": "City Power sends paper bills for free.", "supports": ["paper bills", "free"], "refutes": [["paper bills cost"]]},
    "C12": {"text": "Aqua Water offers payment plans for balances over $500.", "supports": ["payment plans", "over $500"], "refutes": [["payment plans", "over $300"]]},
}
