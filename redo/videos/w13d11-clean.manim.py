"""Manim version of "Portfolio check: run each project the way a reviewer meets it" (w13d11-clean).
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


CHK = ["deps", "results", "tests", "docs", "secrets"]


def chain3():
    """The check, as on the lesson stage: the repo, the manifest, the clean folder, and the report under them."""
    n = {"repo": node("your repo", VIOLET, w=2.3, size=26), "man": node("manifest", GOLD, w=2.2, size=26), "cf": node("clean folder", GREEN, w=2.6, size=26)}
    VGroup(n["repo"], n["man"], n["cf"]).arrange(RIGHT, buff=1.2).shift(UP * 1.2)
    a = {"rm": link(n["repo"], n["man"]), "mc": link(n["man"], n["cf"])}
    return n, a


def report(marks=None, size=26):
    marks = marks or [None] * 5
    return VGroup(*[mark(m or "dot", c, size, GREEN if m == "ok" else RED if m == "bad" else INK) for c, m in zip(CHK, marks)]).arrange(RIGHT, buff=0.55)


class CleanFolder(Scene):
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

    def show(self, n, a):
        return [FadeIn(m) for m in n.values()] + [GrowArrow(m) for m in a.values()]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        rp, rv, rn = node("your repo", VIOLET, w=2.3, size=26), node("a reviewer", INK, w=2.2, size=26), node("README command", BLUE, w=3.1, size=26)
        VGroup(rp, rv, rn).arrange(RIGHT, buff=1.2).shift(UP * 0.9)
        self.go(s, 0, FadeIn(rp), FadeIn(rv), GrowArrow(link(rp, rv)), rt=0.8)
        er = T("ModuleNotFoundError", 30, RED).next_to(rn, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(rn), GrowArrow(link(rv, rn)), rt=0.7)
        self.at(s, 1, 2.6, FadeIn(er), rn[0].animate.set_stroke(RED), rt=0.6)
        sc = VGroup(T("your laptop: all tests pass", 28, GREEN), T("the reviewer: an error", 28, RED)).arrange(RIGHT, buff=1.4).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(sc))
        q = T("So what failed?", 34, GOLD).to_edge(DOWN, buff=0.6)
        self.at(s, 2, 2.6, FadeIn(q, shift=UP * 0.2))
        self.close(s)

        # 2 · The trap is your laptop
        s = "laptop"; self.title(2, "The trap is your laptop")
        hd = T("Your laptop", 34).to_edge(UP, buff=1.1)
        p1 = mark("dot", "years of installed packages", 30, INK)
        p2 = mark("dot", "an editable install: every course file imports from anywhere", 30, GOLD)
        VGroup(p1, p2).arrange(DOWN, buff=0.35, aligned_edge=LEFT).shift(UP * 0.5)
        self.go(s, 0, FadeIn(hd), FadeIn(p1), rt=0.8)
        self.go(s, 1, FadeIn(p2))
        fg = mark("bad", "a forgotten file still passes on your machine", 30, RED).shift(DOWN * 1.0)
        rv = T("The reviewer has only what the repo lists.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(fg))
        self.at(s, 2, 2.6, FadeIn(rv))
        self.close(s)

        # 3 · A recipe card
        s = "show"; self.title(3, "A recipe card")
        hd = T("A cooking show sends a recipe card to its viewers", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("the studio", "your laptop"), ("the recipe card", "the manifest"), ("the empty test kitchen", "the clean folder"),
                    ("the photo on the card", "the result line")], 30).shift(UP * 0.1)
        self.go(s, 1, FadeIn(tb[0], shift=RIGHT * 0.2))
        self.at(s, 2, 0.2, FadeIn(tb[2], shift=RIGHT * 0.2))
        self.go(s, 3, FadeIn(tb[1], shift=RIGHT * 0.2))
        self.at(s, 3, 4.6, FadeIn(tb[3], shift=RIGHT * 0.2))
        br = mark("bad", "a missing file stops the program at once", 30, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 4, FadeIn(br, shift=UP * 0.2))
        self.close(s)

        # 4 · The manifest is the contract
        s = "manifest"; self.title(4, "The manifest is the contract")
        n, a = chain3()
        self.go(s, 0, FadeIn(n["repo"]), FadeIn(n["man"]), GrowArrow(a["rm"]), rt=0.8)
        ls = T("files · pinned deps · result commands · tests · README", 28, GOLD).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(ls))
        ct = T("What it lists is the project. Nothing else is.", 30, VIOLET).next_to(ls, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(ct))
        pj = VGroup(mark("ok", "helper: the capstone, always in", 28, GREEN), mark("ok", "retrieval: a smaller piece", 28, GREEN)).arrange(RIGHT, buff=1.0).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 1.6, FadeIn(pj[0]))
        self.at(s, 3, 3.2, FadeIn(pj[1]))
        self.close(s)

        # 5 · A clean folder
        s = "clean"; self.title(5, "A clean folder")
        n, a = chain3()
        self.go(s, 0, *[FadeIn(m) for m in n.values()], *[GrowArrow(m) for m in a.values()], rt=0.9)
        f1 = T("python -S: no site setup, the editable install never loads", 28, GREEN).shift(DOWN * 0.1)
        self.at(s, 1, 0.6, FadeIn(f1))
        f2 = T("path: the clean folder + the installed packages", 28, GREEN).next_to(f1, DOWN, buff=0.35)
        self.at(s, 2, 0.3, FadeIn(f2))
        fg = T("A forgotten file fails here, as for a reviewer.", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(fg, shift=UP * 0.2))
        self.close(s)

        # 6 · A scan is not enough
        s = "helper"; self.title(6, "A scan is not enough")
        n, a = chain3()
        n["repo"].become(node("helper", VIOLET, w=2.3, size=26).move_to(n["repo"]))
        self.go(s, 0, *[FadeIn(m) for m in n.values()], *[GrowArrow(m) for m in a.values()], rt=0.9)
        sc = mark("ok", "dependency scan: ok", 28, GREEN).shift(DOWN * 0.2)
        self.at(s, 0, 1.2, FadeIn(sc))
        rp = report(["ok", "ok", "bad", "ok", "ok"]).shift(DOWN * 1.1)
        rf = T("tests: 1 failed, 13 passed", 28, RED).next_to(rp, DOWN, buff=0.3)
        self.at(s, 1, 0.6, FadeIn(rp), FadeIn(rf), rt=0.6)
        dy = T("a dynamic import: a scan cannot see it", 28, GOLD).to_edge(DOWN, buff=0.35)
        self.at(s, 2, 0.3, FadeIn(dy))
        ok = report(["ok"] * 5).move_to(rp)
        ps = T("helper: PASS", 28, GREEN).move_to(rf)
        self.at(s, 3, 1.6, Transform(rp, ok), Transform(rf, ps), rt=0.6)
        self.close(s)

        # 7 · Results and docs
        s = "checks"; self.title(7, "Results and docs")
        hd = T("Three more checks finish the job", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        r1 = mark("ok", "results: each command prints its result line", 28, GREEN)
        r2 = mark("ok", "docs: Problem, Run it, Results, Limits; every result quoted", 28, GREEN)
        VGroup(r1, r2).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.6)
        self.go(s, 1, FadeIn(r1))
        self.go(s, 2, FadeIn(r2))
        cp = VGroup(T("the code prints: 8/8", 30, GREEN), T("the README says: 9/8", 30, RED)).arrange(RIGHT, buff=1.4).shift(DOWN * 0.9)
        self.at(s, 3, 0.4, FadeIn(cp))
        cl = T("A number in a README is a claim. The clean run is its evidence.", 28, INK).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 4.0, FadeIn(cl))
        self.close(s)

        # 8 · Secrets: a net
        s = "secrets"; self.title(8, "Secrets: a net")
        hd = T("The secrets check", 32).to_edge(UP, buff=1.1)
        it = VGroup(*[node(x, RED, w=w, size=24) for x, w in [("a key in the code", 3.2), ("a private key block", 3.4), ("an env file", 2.3)]]).arrange(RIGHT, buff=0.4).shift(UP * 0.6)
        self.go(s, 0, FadeIn(hd), *[FadeIn(m) for m in it], rt=0.9)
        nt = T("A net, not a guarantee: read keys from the environment", 30, GOLD).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(nt))
        sn = mark("ok", "a second net: secret scanning on the public repo", 28, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(sn))
        self.close(s)

        # 9 · A first draft fails five checks
        s = "draft"; self.title(9, "A first draft fails five checks")
        hd = T("A first draft of the retrieval project", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        d1 = VGroup(T("undeclared: rank_bm25", 28, RED), T("not included: rag.utils", 28, RED)).arrange(RIGHT, buff=1.2).shift(UP * 0.8)
        self.at(s, 1, 0.6, FadeIn(d1[0]))
        self.at(s, 1, 2.6, FadeIn(d1[1]))
        d2 = VGroup(T("a key in search.py, settings.env", 28, RED), T("README: no Run it, no Limits", 28, RED)).arrange(RIGHT, buff=1.2).next_to(d1, DOWN, buff=0.4)
        self.at(s, 2, 0.3, FadeIn(d2[0]))
        self.at(s, 2, 3.0, FadeIn(d2[1]))
        rp = report(["bad"] * 5).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(rp))
        self.close(s)

        # 10 · Fix from the top
        s = "order"; self.title(10, "Fix from the top")
        hd = T("Dependencies first: the rest needs them", 32).to_edge(UP, buff=1.1)
        rp = report(["bad"] * 5).shift(UP * 0.4)
        self.go(s, 0, FadeIn(hd), FadeIn(rp), rt=0.6)
        for k in range(1, 6):
            nw = report(["ok"] * k + ["bad"] * (5 - k)).move_to(rp)
            self.at(s, 0, 0.8 + 1.4 * (k - 1), Transform(rp, nw), rt=0.4)
        sm = T("Small fixes decide the first command.", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(sm))
        ev = T("Run the checker before every push.", 30, VIOLET).next_to(sm, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(ev))
        bs = T("A build server: a clean checkout, only pinned dependencies", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(bs))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("What failed for the reviewer?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        an = mark("bad", "something your laptop has, and your repo does not list", 30, RED).shift(UP * 0.9)
        self.go(s, 1, FadeIn(an))
        rp = report(["ok"] * 5)
        self.go(s, 2, FadeIn(rp))
        mo = T("3 of 3 projects pass. A reviewer meets what the report shows.", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)
