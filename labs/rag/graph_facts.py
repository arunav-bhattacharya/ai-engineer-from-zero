# rag/graph_facts.py
"""A FAKE payment world for the graph lesson: 24 payees, 8 networks, 5 banks, and 106 short notes about them.
A payee is paid through a network, and a network settles at a bank. No note names a payee and its bank together.
"""
TOWNS = ["Northfield", "Eastport", "Westbrook", "Southgate", "Lakeview", "Hillcrest"]
KINDS = [("Water", "water company"), ("Power", "power company"), ("Gas", "gas company"), ("Fiber", "internet company")]
FIRST = ["Metro", "Blue", "Summit", "Coral", "Pioneer", "Juniper", "Falcon", "Harvest", "Crescent", "Maple", "Anchor", "Granite",
         "Beacon", "Willow", "Copper", "Meadow", "Orchard", "Canyon", "Ember", "Prairie", "Silver", "Tundra", "Violet", "Zephyr"]
NETWORKS = ["RiverPay", "QuickRail", "ClearPath", "NovaSend", "TrustWire", "PayLoop", "BrightLink", "OpenLane"]
BANKS = ["Harbor Bank", "Cedar Bank", "Union Crest Bank", "First Plains Bank", "Lantern Bank"]

PAYEES = [{"name": f"{FIRST[i]} {KINDS[i % 4][0]}", "what": f"the {KINDS[i % 4][1]} of {TOWNS[i // 4]}",
           "network": NETWORKS[(i * 5 + i // 8) % 8]} for i in range(24)]
BANK_OF = {n: BANKS[(i * 3) % 5] for i, n in enumerate(NETWORKS)}


def notes():
    """All the notes, as (id, text, links). links are the true links of the note, for the test of the extraction."""
    out = []
    for p in PAYEES:
        out.append((f"{p['name']} is {p['what']}.", []))
        out.append((f"Payments to {p['name']} go through {p['network']}.", [(p["name"], "PAID_THROUGH", p["network"])]))
        out.append((f"{p['name']} sends its bills on paper and by email.", []))
    for n in NETWORKS:
        out.append((f"{n} settles its payments at {BANK_OF[n]}.", [(n, "SETTLES_AT", BANK_OF[n])]))
        out.append((f"{n} sends a status file each hour.", []))
        out.append((f"The support desk of {n} answers by phone and by chat.", []))
    for b in BANKS:
        out.append((f"{b} publishes a list of its closing days.", []))
        out.append((f"{b} sends its reports at 6 pm Eastern.", []))
    return [(i + 1, text, links) for i, (text, links) in enumerate(out)]


def questions():
    """(kind, question, the true answer as a set of names)."""
    out = []
    for p in PAYEES:
        out.append(("one hop", f"Which network carries the payments to {p['name']}?", {p["network"]}))
        out.append(("two hops", f"Which bank settles the payments to {p['name']}?", {BANK_OF[p["network"]]}))
        out.append(("two hops, no name", f"Which bank settles the payments to {p['what']}?", {BANK_OF[p["network"]]}))
    for b in BANKS:
        out.append(("all payees of a bank", f"{b} is closed today. Which payees does this stop?",
                    {p["name"] for p in PAYEES if BANK_OF[p["network"]] == b}))
    return out
