"""Local stand-in for site/tools/compile.py: same lesson() and week logic, with md/inline/plain
reimplemented, and anims and voices carried over from an existing compiled course.
Usage: compile_local.py CONTENT_DIR INDEX_JSON OLD_FULL_JSON OUT_JSON"""
import html, json, pathlib, re, sys
from pygments import highlight
from pygments.lexers import get_lexer_by_name
from pygments.formatters import HtmlFormatter

FMT = HtmlFormatter(nowrap=True)
ALIAS = {"sh": "bash", "shell": "bash", "console": "bash", "text": "text", "jsonl": "json", "env": "bash", "dockerfile": "docker", "yml": "yaml"}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def inline(s):
    s = s or ""
    links = []
    def keep(m):
        u = m.group(2)
        attrs = "" if u.startswith("#") else ' target="_blank" rel="noopener"'
        links.append(f'<a href="{u}"{attrs}>{inline(m.group(1))}</a>')
        return f"\x00{len(links) - 1}\x00"
    # A code span that stands alone goes first, so a link inside it stays as it is written.
    s = re.sub(r"\[((?:[^\[\]`]|`[^`]*`)+)\]\((https?://[^)\s]+|#[\w-]+)\)|`[^`]+`", lambda m: keep(m) if m.group(2) else m.group(0), s)
    return re.sub(r"\x00(\d+)\x00", lambda m: links[int(m.group(1))], _inline(s))


def _inline(s):
    out, pos = [], 0
    for m in re.finditer(r"`([^`]+)`", s):
        out.append(_spans(s[pos:m.start()]))
        out.append("<code>" + esc(m.group(1)) + "</code>")
        pos = m.end()
    out.append(_spans(s[pos:]))
    return "".join(out)


def _spans(s):
    s = esc(s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    return s


TABLE_RULE = re.compile(r"\s*\|[ :|-]*-[ :|-]*\|\s*$")


def cells(line):
    """The cells of one table row. A | inside backticks does not split a cell."""
    return [c.replace("\x01", "|").strip() for c in
            re.sub(r"`[^`]*`", lambda m: m[0].replace("|", "\x01"), line.strip().strip("|")).split("|")]


def table(lines):
    """A Markdown table: a head row, a rule row, then the body. A column of numbers is set to the right, but not the first column."""
    head, rows = cells(lines[0]), [cells(l) for l in lines[2:]]
    num = [i > 0 and all(re.match(r"\W{0,3}\d", r[i]) for r in rows if i < len(r)) for i in range(len(head))]
    row = lambda tag, r: "<tr>" + "".join(
        f"<{tag}{' scope=col' if tag == 'th' else ''}{' class=num' if i < len(num) and num[i] else ''}>{inline(c)}</{tag}>" for i, c in enumerate(r)) + "</tr>"
    return ('<div class="tbl" tabindex="0" role="region" aria-label="Table: ' + html.escape(plain(", ".join(c for c in head if c)).rstrip("."), quote=True)
            + '"><table><thead>' + row("th", head) + "</thead><tbody>" + "".join(row("td", r) for r in rows) + "</tbody></table></div>")


ITEM = re.compile(r"\s*(- |\d+\. )")


def text_and_lists(lines):
    """Paragraphs and lists. A list can stand directly under its sentence; an indented line belongs to the item above it."""
    parts = []   # [kind, lines]
    for l in lines:
        m = ITEM.match(l)
        kind = "p" if not m else "ul" if m.group(1) == "- " else "ol"
        if kind == "p" and parts and parts[-1][0] != "p" and l[:1].isspace():
            parts[-1][1][-1] += " " + l.strip()
        elif parts and parts[-1][0] == kind:
            parts[-1][1].append(l)
        else:
            parts.append([kind, [l]])
    out = []
    for kind, ls in parts:
        if kind == "p":
            out.append("<p>" + inline(" ".join(l.strip() for l in ls)) + "</p>")
        else:
            out.append(f"<{kind}>" + "".join("<li>" + inline(ITEM.sub("", l, count=1)) + "</li>" for l in ls) + f"</{kind}>")
    return "".join(out)


def md(text):
    blocks = re.split(r"\n\s*\n", (text or "").strip())
    out = []
    for b in blocks:
        if not b.strip():
            continue
        lines = b.split("\n")
        at = next((i for i in range(1, len(lines)) if TABLE_RULE.match(lines[i]) and lines[i - 1].strip().startswith("|")), 0)
        if at:   # text can stand directly before or after the table
            end = next((i for i in range(at, len(lines)) if not lines[i].strip().startswith("|")), len(lines))
            out += [md("\n".join(lines[:at - 1])), table(lines[at - 1:end]), md("\n".join(lines[end:]))]
        else:
            out.append(text_and_lists(lines))
    return "".join(out)


def plain(s):
    s = s or ""
    s = re.sub(r"```.*?```", "", s, flags=re.S)
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    s = s.replace("**", "").replace("`", "")
    parts = []
    for line in s.split("\n"):
        if TABLE_RULE.match(line):
            continue
        if line.strip().startswith("|"):
            line = ", ".join(c for c in (x.strip() for x in line.strip().strip("|").split("|")) if c)
        line = re.sub(r"^\s*(- |\d+\. )", "", line).strip()
        if line:
            parts.append(line if line[-1] in ".!?:" else line + ".")
    return " ".join(parts)


PYG = re.compile(r'<span class="(n|o|p|k|kn|nn|nb|nf|s|s1|s2|mi|mf|c1|w)">')


def hl(lang, src):
    # a lesson file may hold code that is already highlighted: take it back to plain text, or the page shows the tags
    if PYG.search(src or "") and (lang or "") not in ("html", "xml"):
        src = html.unescape(re.sub(r"<[^>]+>", "", src))
    try:
        lex = get_lexer_by_name(ALIAS.get(lang, lang or "text"))
    except Exception:
        lex = get_lexer_by_name("text")
    return highlight((src or "").rstrip("\n"), lex, FMT)


def md_code(text):
    parts = re.split(r"```(\w*)\n(.*?)```", text or "", flags=re.S)
    out = []
    for i in range(0, len(parts), 3):
        if parts[i].strip():
            out.append(md(parts[i]))
        if i + 2 < len(parts):
            lang = parts[i + 1] or "kotlin"
            out.append(f'<pre class="cx" data-lang="{html.escape(lang)}"><code>{hl(lang, parts[i + 2])}</code></pre>')
    return "".join(out)


def listen_text(L):
    bits = [L["title"] + ".", plain(L.get("goal", ""))]
    for i, s in enumerate(L["sections"]):
        bits.append(plain(s["h"]) + ". " + plain(s["body"]))
        if i == 0 and L.get("analogy"):
            bits.append("Here is a picture to hold on to. " + plain(L["analogy"]))
    if L.get("mistake"):
        bits.append("A common mistake. " + plain(L["mistake"]))
    bits.append("To recap. " + " ".join(plain(r) for r in L.get("recap", [])))
    return " ".join(b for b in bits if b.strip())


def lesson(L, R, week, day, old):
    v2 = "guess" in L
    KINDS = {"read", "watch", "listen", "docs"}

    def tryit(t):
        if not isinstance(t, dict) or not t.get("steps"):
            return None
        c = t.get("code") or None
        return {"minutes": t.get("minutes", 3), "title": inline(t.get("title", "")),
                "steps": [md(x) for x in t["steps"]], "expect": md(t.get("expect", "")) if t.get("expect") else "",
                "code": ({"title": c.get("title", ""), "lang": c.get("lang", "text"), "html": hl(c.get("lang") or "text", c.get("src", "")),
                          "run": c.get("run", ""), "lines": len(c.get("src", "").splitlines())} if c and c.get("src") else None)}
    # a section with a fenced block (the output of a command) goes through md_code; every other section is the same as before
    secs = [{"h": s["h"], "html": (md_code if "```" in s["body"] else md)(s["body"]),
             "refs": [{"title": inline(r["title"]), "url": r["url"], "kind": r.get("kind") if r.get("kind") in KINDS else "read"}
                      for r in s.get("refs", []) if str(r.get("url", "")).startswith("http")][:3],
             "try": tryit(s.get("try")),
             # a flat figure of the section (redo/site/figs/LID.js draws it): {"id", "title", "caption"}
             **({"fig": dict(s["fig"], title=inline(s["fig"].get("title", "")), lead=inline(s["fig"].get("lead", "")), caption=inline(s["fig"].get("caption", "")))} if s.get("fig") else {})}
            for s in L["sections"]]
    last = max(0, len(secs) - 1)
    anims = [dict(a, after=min(a["after"], last)) for a in old.get("anims", [])]
    worked = None
    if L.get("worked") and L["worked"].get("steps"):
        worked = {"title": L["worked"].get("title", ""), "steps": [
            {"say": md(s.get("say", "")), "code": hl(s.get("lang") or "text", s["code"]) if s.get("code") else "", "lang": s.get("lang") or ""}
            for s in L["worked"]["steps"]]}
    deeper = None
    if v2 and L.get("deeper", {}).get("body"):
        deeper = {"minutes": L["deeper"].get("minutes", 10), "html": md(L["deeper"]["body"])}
    task = L.get("task") or {}
    out = {
        "id": R["id"], "k": R["k"], "week": week, "day": day, "title": R["title"], "date": R["date"], "dow": R["dow"],
        "before": [dict(b, idea=inline(b.get("idea", ""))) for b in L.get("before", [])],
        "v2": v2, "minutes": L.get("minutes", 30), "goal": L.get("goal", ""),
        "guess": L.get("guess") or None,
        "terms": L.get("terms", []),
        "sections": secs, "anims": anims,
        "analogy": md(L.get("analogy", "")), "diagram": L.get("diagram", ""), "diagramCaption": inline(L.get("diagram_caption", "")),
        "worked": worked,
        "code": [{"title": c.get("title", ""), "lang": c.get("lang", ""), "html": hl(c.get("lang"), c["src"]), "run": c.get("run", ""), "lines": c["src"].count("\n") + 1} for c in L.get("code", [])],
        "kotlin": md_code(L.get("kotlin", "")), "mistake": md(L.get("mistake", "")), "tieIn": md(L.get("tie_in", "")),
        "task": {"title": task.get("title", ""), "steps": [inline(x) for x in task.get("steps", [])], "hints": [inline(x) for x in task.get("hints", [])], "doneWhen": inline(task.get("done_when") or task.get("done", ""))},
        "explainBack": L.get("explain_back") or None,
        "recap": [inline(x) for x in L.get("recap", [])],
        "check": L.get("check", []),
        "deeper": deeper,
        "sources": L.get("sources", []),
        "listen": listen_text(L),
    }
    if old.get("voices"):
        out["voices"] = old["voices"]
    return out


def build(content, index, old_full):
    INDEX = json.load(open(index))
    OLD = json.load(open(old_full))
    course = {"start": INDEX[0]["lessons"][0]["date"], "order": [], "lessons": {}, "weeks": [], "pdf": OLD.get("pdf", False)}
    for ref in INDEX:
        w = ref["week"]
        p2 = pathlib.Path(content) / f"v2/w{w:02d}.json"
        W = json.load(open(p2)) if p2.exists() else None
        ids = []
        byid = {L.get("id"): L for L in (W or {}).get("lessons", [])}
        for i, R in enumerate(ref["lessons"]):
            if ref.get("order", True):
                pass
            course["order"].append(R["id"]); ids.append(R["id"])
            if W and R["id"] in byid:
                course["lessons"][R["id"]] = lesson(byid[R["id"]], R, w, i + 1, OLD["lessons"].get(R["id"], {}))
            else:
                course["lessons"][R["id"]] = {"id": R["id"], "k": R["k"], "week": w, "day": i + 1, "title": R["title"], "date": R["date"], "dow": R["dow"], "pending": True}
        course["weeks"].append({"week": w, "title": ref["title"], "phase": ref["phase"], "ready": bool(W), "v2": p2.exists(),
                                "intro": (W or {}).get("intro", ""), "recap": [inline(x) for x in (W or {}).get("recap", [])],
                                "flashcards": (W or {}).get("flashcards", []), "quiz": (W or {}).get("quiz", []), "lessons": ids})
    return course


if __name__ == "__main__":
    content, index, old_full, out = sys.argv[1:5]
    c = build(content, index, old_full)
    pathlib.Path(out).write_text(json.dumps(c, ensure_ascii=False, separators=(",", ":")))
    print(out, round(pathlib.Path(out).stat().st_size / 1024), "KB")
