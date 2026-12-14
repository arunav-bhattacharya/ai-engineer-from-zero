"""Manim version of "An evidence ledger: a real quote is not yet proof" (w10d11-ledger).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline)."""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)




def chain(labels, colors, w=2.6, size=26, buff=0.8, shift=ORIGIN):
    g = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff).shift(shift)
    return g, [link(g[i], g[i + 1], buff=0.06) for i in range(len(g) - 1)]


class EvidenceLedger(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        self.until(self.line(sid, k))
        if anims:
            self.play(*anims, run_time=rt)

    def at(self, sid, k, dt, *anims, rt=0.6):
        self.until(self.line(sid, k) + dt)
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def show(self, n, a, keys=None, arrows=None):
        keys = keys or list(n); arrows = arrows if arrows is not None else list(a)
        return [FadeIn(n[k]) for k in keys] + [GrowArrow(a[k]) for k in arrows]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        g, ar = chain(["research agent", "12 answers", "page P15"], [VIOLET, GOLD, BLUE], w=3.0, shift=UP * 0.9)
        self.go(s, 0, FadeIn(g[0]), GrowArrow(ar[0]), FadeIn(g[1]), rt=0.9)
        cl = T("C10: a late fee may not exceed 5% of the overdue amount", 28, GOLD).next_to(g, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(cl))
        qt = T("quote: ``The Board reviews fee rules each year.''", 28).next_to(cl, DOWN, buff=0.35)
        q = T("Does that quote support the claim?", 32, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, GrowArrow(ar[1]), FadeIn(g[2]), FadeIn(qt), rt=0.8); self.at(s, 2, 3.0, FadeIn(q))
        self.close(s)

        # 2 · Check four rows by hand
        s = "trap"; self.title(2, "Check four rows by hand")
        hd = T("The report looks finished. Check four rows by hand.", 30).to_edge(UP, buff=1.1)
        rw = VGroup(mark("bad", "not on its page: a paraphrase in quotation marks", 28, RED), mark("bad", "real, but says nothing about its claim", 28, RED),
                    mark("bad", "from an old version of the page", 28, RED), mark("bad", "two pages disagree", 28, RED)).arrange(DOWN, buff=0.26, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(hd)); self.at(s, 0, 2.0, FadeIn(rw[0]), rt=0.4)
        self.go(s, 1, FadeIn(rw[1]), rt=0.4); self.at(s, 1, 2.7, FadeIn(rw[2]), rt=0.4)
        ev = T("An answer with links is not yet evidence", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rw[3]), rt=0.4); self.at(s, 2, 1.6, FadeIn(ev))
        self.close(s)

        # 3 · The receipts folder
        s = "receipts"; self.title(3, "The receipts folder")
        hd = T("The receipts folder of an expense report", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ck = T("it exists · the current copy · the right amount", 28, GREEN).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(ck))
        lu = mark("bad", "a real receipt for lunch, on a line for a hotel", 26, RED).next_to(ck, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(lu))
        tb = table([("the report line", "the claim"), ("the receipt", "the quote"), ("the date", "the page version"), ("the finance check", "the row checker")], 28).shift(DOWN * 0.9)
        self.go(s, 3, FadeIn(tb[0]), rt=0.4)
        for i in range(1, 4):
            self.at(s, 3, 1.2 * i, FadeIn(tb[i], shift=RIGHT * 0.2), rt=0.4)
        br = mark("bad", "a web page changes: the version travels with the quote", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeOut(lu), FadeIn(br), rt=0.6)
        self.close(s)

        # 4 · The obvious check
        s = "obvious"; self.title(4, "The obvious check")
        hd = T("Is the quote on the page?", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ok = mark("ok", "it catches a quote that the agent made up", 28).shift(UP * 0.6)
        self.go(s, 1, FadeIn(ok))
        ms = VGroup(mark("bad", "the Board quote: real, and off the claim", 28, RED), mark("bad", "a stale quote: real too", 28, RED)).arrange(DOWN, buff=0.28, aligned_edge=LEFT).next_to(ok, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ms[0])); self.at(s, 2, 3.4, FadeIn(ms[1]))
        self.close(s)

        # 5 · One row per piece of evidence
        s = "row"; self.title(5, "One row per piece of evidence")
        hd = T("An evidence ledger: one row per piece of evidence", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        fl = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("claim C10", GOLD, 2.2), ("page P15", BLUE, 2.1), ("version 1", BLUE, 2.1), ("exact quote", INK, 2.4), ("stance", GREEN, 1.7)]]).arrange(RIGHT, buff=0.25).shift(UP * 0.4)
        self.go(s, 1, *[FadeIn(f) for f in fl], rt=0.8)
        ex = VGroup(T("the id ties a quote to one sentence", 26, GREEN), T("the words are true for one version only", 26, GREEN)).arrange(DOWN, buff=0.25).next_to(fl, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ex[0]), Indicate(fl[0], color=GOLD), rt=0.6); self.at(s, 2, 1.4, FadeIn(ex[1]), Indicate(fl[2], color=BLUE), rt=0.6)
        self.close(s)

        # 6 · Four checks for every row
        s = "checks"; self.title(6, "Four checks for every row")
        hd = T("check_row(): four things, in order", 30).to_edge(UP, buff=1.1)
        cs = VGroup(mark("ok", "the page and the version exist"), mark("ok", "the quote appears word for word"),
                    mark("ok", "that version is the current one"), mark("ok", "the quote carries the claim: ``may not exceed 5%''")).arrange(DOWN, buff=0.26, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(hd))
        self.go(s, 1, FadeIn(cs[0]), rt=0.4); self.at(s, 1, 1.6, FadeIn(cs[1]), rt=0.4)
        self.go(s, 2, FadeIn(cs[2]), rt=0.4); self.at(s, 2, 2.2, FadeIn(cs[3]), rt=0.4)
        bl = T("people skip the last check; a blunt word list, on purpose", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(bl), Indicate(cs[3], color=GOLD), rt=0.8)
        self.close(s)

        # 7 · Run the checker
        s = "run"; self.title(7, "Run the checker")
        hd = T("15 rows: 11 accepted, 4 rejected", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("C01", "stale: P03 is at version 2"), ("C02", "quote not found on P05"), ("C06, C10", "real sentences, off the claim")], 28).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(tb[0]), rt=0.4); self.at(s, 1, 2.6, FadeIn(tb[1]), rt=0.4)
        bq = T("the Board quote is one of them", 26, DIM).next_to(tb, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(tb[2]), rt=0.4); self.at(s, 2, 3.0, FadeIn(bq))
        self.close(s)

        # 8 · A verdict flips
        s = "flip"; self.title(8, "A verdict flips")
        hd = T("C01: City Power charges 1.5% after 10 days", 30).to_edge(UP, buff=1.1)
        v1, v2 = node("P03 v1: 1.5% after 10 days", DIM, w=5.2, size=26).move_to(LEFT * 3.2 + UP * 0.3), node("P03 v2: 2% after 15 days", GREEN, w=5.0, size=26).move_to(RIGHT * 3.2 + UP * 0.3)
        self.go(s, 0, FadeIn(hd), FadeIn(v1), rt=0.8)
        st = T("stale", 26, RED).next_to(v1, DOWN, buff=0.25); cu = T("current", 26, GREEN).next_to(v2, DOWN, buff=0.25)
        vd = T("supported", 34, GOLD).shift(DOWN * 1.6); rf = T("refuted", 34, RED).move_to(vd)
        self.go(s, 1, FadeIn(v2), FadeIn(st), FadeIn(cu), FadeIn(vd), rt=0.8)
        self.at(s, 1, 3.6, Transform(vd, rf))
        self.close(s)

        # 9 · Supported, refuted, unresolved
        s = "verdicts"; self.title(9, "Supported, refuted, unresolved")
        hd = T("One verdict per claim, from accepted rows only", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("the rows agree", "supported or refuted"), ("no row, or both sides", "unresolved")], 28).shift(UP * 0.2)
        self.go(s, 1, FadeIn(tb[0]), rt=0.4); self.at(s, 1, 2.6, FadeIn(tb[1]), rt=0.4)
        rs = VGroup(T("5 supported", 32, GREEN), T("4 refuted", 32, RED), T("3 unresolved", 32, GOLD)).arrange(RIGHT, buff=0.9).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(rs, shift=UP * 0.2))
        self.close(s)

        # 10 · A conflict goes to a person
        s = "conflict"; self.title(10, "A conflict goes to a person")
        bl, of = node("blog P20: waives the first fee", GOLD, w=5.4, size=26).move_to(LEFT * 3.3 + UP * 0.6), node("Aqua Water P06: no waivers", BLUE, w=5.0, size=26).move_to(RIGHT * 3.3 + UP * 0.6)
        self.go(s, 0, FadeIn(bl)); self.at(s, 0, 3.0, FadeIn(of))
        un = T("both real and current: C07 unresolved", 30, GOLD).shift(DOWN * 0.6)
        ps = T("a person weighs the official page against the blog", 26, VIOLET).next_to(un, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(un)); self.at(s, 1, 3.0, FadeIn(ps))
        rl = T("``Official pages win'': write it down as a rule", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(rl))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("``The Board reviews fee rules each year.'' Support for the 5% limit? No.", 28).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("on the page", BLUE, 2.6), ("the current version", BLUE, 3.6), ("carries the claim", GREEN, 3.4)]]).arrange(RIGHT, buff=0.9).shift(UP * 0.3)
        sa = [Arrow(st[i].get_right(), st[i + 1].get_left(), buff=0.06, stroke_width=4, color=INK, tip_length=0.18, max_tip_length_to_length_ratio=0.5) for i in range(2)]
        self.go(s, 1, FadeIn(st[0]), rt=0.4)
        for i in range(2):
            self.at(s, 1, 0.8 + 0.9 * i, GrowArrow(sa[i]), FadeIn(st[i + 1]), rt=0.4)
        mo = T("Copy quotes, never retype them. An unresolved claim is a result.", 28, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)   # the voice MP3 runs about 0.02 s past the timeline: keep the last frame
