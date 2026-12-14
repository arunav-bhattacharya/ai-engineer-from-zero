"""Manim version of "Résumé lines: a claim needs a run behind it" (w14d8-evidence).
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


def short(a, b, color=INK):
    """A short arrow between two boxes in a row, with a tip big enough to see."""
    return Arrow(a.get_right(), b.get_left(), buff=0.08, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.4, max_stroke_width_to_length_ratio=12)


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)


def chk():
    """The check, as on the lesson stage: the résumé statement and the run, compared by the checker."""
    n = {"res": node("résumé statement", VIOLET, w=3.2, size=26), "chk": node("checker", GOLD, w=2.0, size=26), "run": node("run: recall@2 8/8, MRR 0.94", GREEN, w=4.6, size=24)}
    n["chk"].move_to(UP * 1.6); n["res"].move_to(LEFT * 3.6 + UP * 0.2); n["run"].move_to(RIGHT * 3.4 + UP * 0.2)
    a = {"rc": link(n["res"], n["chk"]), "uc": link(n["run"], n["chk"])}
    return n, a


class ClaimAndRun(Scene):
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
        hd = T("An interview goes well for ten minutes", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ln = T("``Improved retrieval accuracy by 40%''", 34, GOLD).shift(UP * 0.7)
        self.go(s, 1, FadeIn(ln, shift=DOWN * 0.2))
        q = T("How did you measure that?", 32, VIOLET).next_to(ln, DOWN, buff=0.45)
        mm = VGroup(mark("dot", "a chart from three months ago", 28, DIM), mark("bad", "the data set: forgotten", 28, RED)).arrange(RIGHT, buff=1.0).next_to(q, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(q))
        self.at(s, 2, 2.4, FadeIn(mm))
        wh = T("Which answer holds up best?", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(wh, shift=UP * 0.2))
        self.close(s)

        # 2 · A claim and its evidence
        s = "claim"; self.title(2, "A claim and its evidence")
        cf, rd, rs = node("clean folder", GREEN, w=2.6, size=26), node("README", BLUE, w=2.0, size=26), node("résumé", VIOLET, w=2.0, size=26)
        VGroup(cf, rd, rs).arrange(RIGHT, buff=1.3).shift(UP * 0.8)
        self.go(s, 0, FadeIn(cf), FadeIn(rd), GrowArrow(link(cf, rd)), rt=0.8)
        rr = T("one sentence each, for a reader who never runs anything", 28, GOLD).shift(DOWN * 0.5)
        self.go(s, 1, FadeIn(rs), GrowArrow(link(rd, rs)), FadeIn(rr), rt=0.8)
        cl = VGroup(T("a résumé line: a claim", 30, GOLD), T("a run: its evidence", 30, GREEN)).arrange(RIGHT, buff=1.4).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(cl[0]))
        self.at(s, 2, 2.0, FadeIn(cl[1]))
        self.close(s)

        # 3 · A menu with photos
        s = "menu"; self.title(3, "A menu with photos")
        hd = T("A restaurant menu with photos", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("the menu", "your résumé"), ("a photo", "a statement"), ("the kitchen", "the clean folder"), ("the dish", "the run"),
                    ("``serving suggestion''", "the word synthetic")], 28).shift(UP * 0.1)
        self.go(s, 1, FadeIn(tb[0]), rt=0.4)
        self.at(s, 2, 0.6, FadeIn(tb[1]), rt=0.4)
        self.at(s, 2, 4.4, FadeIn(tb[2]), rt=0.4)
        self.at(s, 2, 6.2, FadeIn(tb[3]), rt=0.4)
        self.at(s, 3, 3.6, FadeIn(tb[4]), rt=0.4)
        br = mark("bad", "a reader sees the run only if you show it", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(br, shift=UP * 0.2))
        self.close(s)

        # 4 · Three rules
        s = "rules"; self.title(4, "Three rules")
        n, a = chk()
        self.go(s, 0, *[FadeIn(m) for m in n.values()], *[GrowArrow(m) for m in a.values()], rt=0.9)
        r = VGroup(mark("ok", "1. the run comes from a reviewed project", 28, GREEN), mark("ok", "2. every number appears in the run", 28, GREEN),
                   mark("ok", "3. synthetic data says synthetic", 28, GOLD)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 1.6)
        self.at(s, 1, 0.3, FadeIn(r[0]))
        self.at(s, 1, 2.4, FadeIn(r[1]))
        self.at(s, 2, 0.3, FadeIn(r[2]))
        self.close(s)

        # 5 · The number rule
        s = "numbers"; self.title(5, "The number rule")
        n, a = chk()
        n["res"].become(node("statement: 40%", VIOLET, w=3.2, size=26).move_to(n["res"]))
        q = T("Does the 40% line pass?", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 0, *[FadeIn(m) for m in n.values()], *[GrowArrow(m) for m in a.values()], FadeIn(q), rt=0.9)
        sd = T("{40} minus {2, 8, 8, 0.94}", 32, INK).shift(DOWN * 1.2)
        self.at(s, 1, 2.0, FadeOut(q), FadeIn(sd), rt=0.6)
        lf = T("left over: 40. FAIL", 32, RED).next_to(sd, DOWN, buff=0.35)
        self.at(s, 2, 2.4, FadeIn(lf))
        ok = T("statement: recall@2 8/8, MRR 0.94. Nothing left: PASS", 30, GREEN).move_to(lf)
        self.at(s, 3, 1.2, Transform(lf, ok), rt=0.6)
        self.close(s)

        # 6 · The draft résumé
        s = "draft"; self.title(6, "The draft résumé")
        hd = T("Four statements. One passes.", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rw = VGroup(mark("ok", "the portfolio check passes in a clean folder", 28, GREEN),
                    mark("bad", "helper, 10 of 10: synthetic data not marked", 28, RED),
                    mark("bad", "+40% accuracy: number not in the run", 28, RED),
                    mark("bad", "a team of 12 engineers: no run", 28, RED)).arrange(DOWN, buff=0.28, aligned_edge=LEFT).shift(UP * 0.1)
        self.at(s, 0, 0.8, FadeIn(rw[0]))
        self.at(s, 1, 0.4, FadeIn(rw[1]))
        self.at(s, 1, 3.6, FadeIn(rw[2]))
        self.at(s, 2, 3.8, FadeIn(rw[3]))
        fx = T("After the fixes: 5 of 5 statements link to a run", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 0.4, FadeIn(fx, shift=UP * 0.2))
        self.close(s)

        # 7 · Say synthetic
        s = "synthetic"; self.title(7, "Say synthetic")
        hd = T("Every course project runs on synthetic data", 32).to_edge(UP, buff=1.1)
        sy = VGroup(node("fake users", VIOLET, w=2.4, size=26), node("30 local pages", BLUE, w=3.0, size=26)).arrange(RIGHT, buff=1.2).shift(UP * 0.8)
        self.go(s, 0, FadeIn(hd), FadeIn(sy), rt=0.8)
        nl = mark("ok", "no private data goes into a lab", 28, GREEN).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(nl))
        st = T("10 of 10 access cases hold, on synthetic users", 30, GOLD).next_to(nl, DOWN, buff=0.4)
        self.at(s, 2, 3.0, FadeIn(st))
        hn = T("From you: an honest engineer. Found alone: a résumé that hid it.", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(hn))
        self.close(s)

        # 8 · Ten postings
        s = "map"; self.title(8, "Ten postings")
        hd = T("A second job: compare the evidence with 10 postings", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        cv = T("a required skill is covered when one run shows it", 28, GOLD).shift(UP * 0.8)
        self.go(s, 1, FadeIn(cv))
        rows = VGroup(*[T(f"P0{i}  {c}  missing: {m}", 26, DIM) for i, c, m in [(1, "3/5", "tracing, cost"), (2, "3/5", "tracing, ci"), (3, "2/4", "workflow, tracing"), (4, "3/5", "tracing, ci"), (5, "2/4", "sql, cost")]]).arrange(DOWN, buff=0.12, aligned_edge=LEFT).next_to(cv, DOWN, buff=0.35)
        self.at(s, 1, 2.0, FadeIn(rows), rt=0.8)
        gp = T("Every posting has a gap. No row is empty, and no row is full.", 28, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(gp))
        self.close(s)

        # 9 · Three gaps
        s = "gaps"; self.title(9, "Three gaps")
        hd = T("Count each missing skill across the 10 postings", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        bars = VGroup()
        for i, (nm, v) in enumerate([("tracing", 6), ("cost control", 5), ("continuous integration", 4)]):
            r = Rectangle(width=v * 0.9, height=0.5, stroke_color=RED, fill_color=RED, fill_opacity=0.3)
            bars.add(VGroup(T(nm, 26).set_width(min(3.6, T(nm, 26).width)), r, T(str(v), 26, RED)).arrange(RIGHT, buff=0.3))
        bars.arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.1)
        self.at(s, 1, 0.4, FadeIn(bars[0]))
        self.at(s, 1, 2.4, FadeIn(bars[1]))
        self.at(s, 1, 4.2, FadeIn(bars[2]))
        sm = T("Ten postings: a direction, not a market study", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(sm))
        self.close(s)

        # 10 · Four weeks, nothing sent
        s = "plan"; self.title(10, "Four weeks, nothing sent")
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("tracing run", RED, 2.5), ("cost run", RED, 2.0), ("CI run", RED, 1.7), ("review, mock", GREEN, 2.8)]]).arrange(RIGHT, buff=0.85).shift(UP * 0.9)
        sa = [short(st[i], st[i + 1]) for i in range(3)]
        self.go(s, 0, FadeIn(st[0]), rt=0.4)
        for i in range(3):
            self.at(s, 0, 0.8 + 0.8 * i, GrowArrow(sa[i]), FadeIn(st[i + 1]), rt=0.4)
        dl = T("each week ends with a run that prints a result line", 28, GREEN).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(dl))
        rd = mark("bad", "a week of reading leaves no run behind", 28, GOLD).next_to(dl, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(rd))
        ns = T("Nothing sent: a test blocks every socket. The decision to apply is yours.", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ns, shift=UP * 0.2))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("How did you measure the 40%?", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        an = mark("bad", "with no run, you did not: take it out, or use a printed number", 28, RED).shift(UP * 1.0)
        self.go(s, 1, FadeIn(an))
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("link a run", GREEN, 2.3), ("say synthetic", GOLD, 2.8), ("map postings", BLUE, 2.8), ("plan four weeks", VIOLET, 3.2)]]).arrange(RIGHT, buff=0.35).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(st[0]), rt=0.4)
        for i in range(1, 4):
            self.at(s, 2, 1.2 * i, FadeIn(st[i]), rt=0.4)
        mo = T("A résumé line is a claim. A run is its evidence.", 32, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)
