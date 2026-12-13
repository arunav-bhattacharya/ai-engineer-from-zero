"""Manim version of "Three checks before a cached answer goes out" (w06d10-checks).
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


class ThreeChecks(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.5):
        """dt seconds into line k, but never later than 0.7 s before the next line (or the scene end)."""
        L = SC[sid]["lines"]
        nxt = L[k + 1]["start"] if k + 1 < len(L) else SC[sid]["end"] - 0.6
        self.until(min(L[k]["start"] + dt, nxt - rt - 0.2))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def system(self):
        """Customer and agent on the left, your app in the middle, the cache and the index on the right."""
        cu, ag = node("customer", GOLD, w=2.2), node("agent", GOLD, w=2.2)
        ap = node("your app", BLUE, w=2.2)
        ca, ix = node("answer cache", GOLD, w=2.8), node("index", VIOLET, w=2.8)
        cu.move_to(LEFT * 4.2 + UP * 1.2); ag.move_to(LEFT * 4.2 + DOWN * 0.6); ap.move_to(UP * 0.3)
        ca.move_to(RIGHT * 4.2 + UP * 1.2); ix.move_to(RIGHT * 4.2 + DOWN * 0.6)
        return cu, ag, ap, ca, ix

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cu, ag, ap, ca, ix = self.system()
        lg = node("event log", GOLD, w=2.4).next_to(ix, DOWN, buff=0.9)
        fr = T("fresh", 26, GREEN).next_to(ix, LEFT, buff=0.3)
        self.go(s, 0, FadeIn(ix), FadeIn(lg), GrowArrow(link(lg, ix)), FadeIn(fr), rt=0.8)
        self.at(s, 0, 1.6, FadeIn(cu), FadeIn(ag), FadeIn(ap), FadeIn(ca), GrowArrow(link(cu, ap, both=True)), GrowArrow(link(ag, ap, both=True)),
                GrowArrow(link(ap, ca, both=True)), GrowArrow(link(ap, ix, both=True)), rt=0.8)
        gs = T("Is the cache safe too? Make a guess.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(gs, shift=UP * 0.2))
        self.close(s)

        # 2 · The starter cache
        s = "starter"; self.title(2, "The starter cache")
        hd = T("The starter cache matches on the question only.", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        four = T("Four kinds of bad answer", 30, RED).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(four))
        bad = VGroup(mark("bad", "after the edit: the old $25 fee", 28), mark("bad", "after the revoke: the staff rule, to the agent", 28),
                     mark("bad", "to the customer: the staff rule", 28), mark("bad", "after the delete: the promo price", 28)
                     ).arrange(DOWN, aligned_edge=LEFT, buff=0.26).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(bad[0]), rt=0.5)
        self.at(s, 2, 2.4, FadeIn(bad[1]))
        self.go(s, 3, FadeIn(bad[2]), rt=0.5)
        self.at(s, 3, 4.6, FadeIn(bad[3]))
        self.close(s)

        # 3 · A time to live
        s = "ttl"; self.title(3, "A time to live")
        cu, ca, tt = node("customer", GOLD, w=2.2), node("answer cache", GOLD, w=2.8), node("1 hour to live", VIOLET, w=2.8)
        VGroup(cu, ca, tt).arrange(RIGHT, buff=0.9).shift(UP * 1.3)
        self.go(s, 0, FadeIn(cu), FadeIn(ca), GrowArrow(link(cu, ca, both=True)), rt=0.6)
        self.at(s, 0, 0.8, FadeIn(tt), GrowArrow(link(tt, ca)))
        r1 = mark("ok", "limits how long a stale answer lives", 28).shift(DOWN * 0.1)
        r2 = mark("bad", "does not stop the first wrong answer", 28).next_to(r1, DOWN, buff=0.28, aligned_edge=LEFT)
        self.go(s, 1, FadeIn(r1))
        self.at(s, 1, 3.0, FadeIn(r2))
        jk = T("a smoke alarm that rings an hour after the fire", 26, DIM).next_to(r2, DOWN, buff=0.4)
        self.at(s, 2, 4.6, FadeIn(jk))
        bs = T("A backstop. Then check the facts.", 30, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(bs, shift=UP * 0.2))
        self.close(s)

        # 4 · A stamp on every copy
        s = "stamp"; self.title(4, "A stamp on every copy")
        pc, hd, bd = node("stamped copy", GOLD, w=2.8), node("help desk", BLUE, w=2.4), node("policy binder", VIOLET, w=3.0)
        VGroup(pc, hd, bd).arrange(RIGHT, buff=0.9).shift(UP * 1.2)
        st = T("page number and revision", 24, DIM).next_to(pc, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(pc), FadeIn(hd), FadeIn(bd), GrowArrow(link(pc, hd)), rt=0.7)
        self.at(s, 0, 3.0, FadeIn(st))
        bin_ = T("newer revision in the binder: the copy goes to the bin", 26, RED).shift(DOWN * 0.2)
        self.go(s, 1, GrowArrow(link(hd, bd, both=True)), rt=0.6)
        self.at(s, 1, 2.6, FadeIn(bin_))
        mp = table([("stamp", "the citation, with its chunk version"), ("binder", "the index")], 28).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mp[0]))
        self.at(s, 2, 2.4, FadeIn(mp[1]))
        self.close(s)

        # 5 · Three checks
        s = "checks"; self.title(5, "Three checks")
        hd = T("Serve a cached answer only when all three pass.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ck = VGroup(mark("ok", "1. close enough: the similarity reaches the threshold", 28),
                    mark("ok", "2. the same reader scope: the same user and roles", 28),
                    mark("ok", "3. every cited chunk live, at the same version, readable", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.36).shift(DOWN * 0.2)
        for k in range(3):
            self.go(s, k + 1, FadeIn(ck[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 6 · Check three at work
        s = "stale"; self.title(6, "Check three at work")
        en, ix = node("cache entry: #0@v1", RED, w=4.0), node("index: #0@v2", GREEN, w=3.4)
        VGroup(en, ix).arrange(RIGHT, buff=1.6).shift(UP * 1.3)
        self.go(s, 0, FadeIn(en))
        self.at(s, 0, 4.0, FadeIn(ix), GrowArrow(link(en, ix, color=DIM)))
        r1 = mark("bad", "stale: the entry is removed", 28).shift(DOWN * 0.1)
        r2 = mark("ok", "the question goes to search: $30", 28).next_to(r1, DOWN, buff=0.28, aligned_edge=LEFT)
        self.go(s, 1, FadeIn(r1))
        self.at(s, 1, 3.6, FadeIn(r2))
        nr = T("Never cache a refusal.", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(nr, shift=UP * 0.2))
        self.close(s)

        # 7 · Two thresholds
        s = "threshold"; self.title(7, "Two thresholds")
        hd = T("The threshold decides: is it the same question?", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        t9 = VGroup(T("0.9", 44, GOLD), T("1 hit, 0 wrong, 3 needless misses", 26)).arrange(DOWN, buff=0.25)
        t7 = VGroup(T("0.75", 44, RED), T("4 hits, 1 of them wrong", 26)).arrange(DOWN, buff=0.25)
        VGroup(t9, t7).arrange(RIGHT, buff=2.0).shift(UP * 0.4)
        self.go(s, 1, FadeIn(t9))
        self.go(s, 2, FadeIn(t7))
        q = T("``How do I turn AutoPay on?''", 26, GOLD)
        a = T("``Turn it off at least 3 days before the due date.''", 26, RED)
        VGroup(q, a).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.7)
        self.at(s, 2, 3.6, FadeIn(q))
        self.at(s, 2, 5.4, FadeIn(a))
        self.close(s)

        # 8 · The same score
        s = "tie"; self.title(8, "The same score")
        p1 = VGroup(T("late fee amount? / late fee?", 28), T("the same answer", 26, GREEN)).arrange(DOWN, buff=0.2)
        p2 = VGroup(T("turn AutoPay on? / off?", 28), T("the opposite answer", 26, RED)).arrange(DOWN, buff=0.2)
        VGroup(p1, p2).arrange(RIGHT, buff=1.4).shift(UP * 0.9)
        self.go(s, 0, FadeIn(p1))
        self.go(s, 1, FadeIn(p2))
        sc = T("both score 0.77: the same score, opposite verdicts", 30, RED).shift(DOWN * 0.7)
        self.at(s, 2, 2.0, FadeIn(sc))
        br = T("A clerk reads the copy. The cache sees only a score.", 28, DIM).to_edge(DOWN, buff=0.7)
        self.at(s, 3, 2.0, FadeIn(br))
        self.close(s)

        # 9 · Start strict
        s = "guard"; self.title(9, "Start strict")
        hd = T("Start strict.", 36, GREEN).to_edge(UP, buff=1.1)
        cm = table([("needless miss", "a search and a model call"), ("wrong hit", "trust")], 30).shift(UP * 0.5)
        self.go(s, 0, FadeIn(hd), FadeIn(cm), rt=0.7)
        ms = mark("dot", "measure with your own questions and embedding model", 26).next_to(cm, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(ms))
        ca = VGroup(mark("ok", "cache: policy questions", 26), mark("bad", "cache: a balance (search every time)", 26)).arrange(DOWN, aligned_edge=LEFT, buff=0.24).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(ca[0]))
        self.at(s, 2, 3.6, FadeIn(ca[1]))
        self.close(s)

        # 10 · The audit
        s = "audit"; self.title(10, "The audit")
        hd = T("Wrong hits and misses: a trade-off. Leaks: zero.", 32, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        au = T("audit every reply: results, citations, prompt, answer", 28).shift(UP * 0.8)
        self.go(s, 1, FadeIn(au))
        lk = table([("starter", "8 leaks strict, 12 leaks loose"), ("reference", "0 leaks at both")], 30).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(lk[0]))
        self.at(s, 2, 4.8, FadeIn(lk[1]))
        ex = T("Any leak: the probe exits with 1, and the build fails.", 28, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(ex, shift=UP * 0.2))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("A cache hit skips the index, so the cache checks the index itself.", 30, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        rc = VGroup(mark("ok", "stamp every answer with its reader and its chunk versions", 28), mark("ok", "check all three before it goes out", 28),
                    mark("ok", "start strict, measure both errors, keep leaks at zero", 28)).arrange(DOWN, aligned_edge=LEFT, buff=0.28).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(rc[0]), FadeIn(rc[1]), rt=0.6)
        self.go(s, 2, FadeIn(rc[2]), rt=0.5)
        mo = T("A photocopy is only as good as its last look at the binder.", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.at(s, 2, 4.0, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
