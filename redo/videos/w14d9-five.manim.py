"""Manim version of "Design cases: five parts in twenty minutes, then say the numbers" (w14d9-five).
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


PARTS = ["assumptions", "flow", "tests", "failures", "cost"]


def chk(des="the design", score="?/10"):
    """The design check, as on the lesson stage: the design, the checker and the score."""
    n = {"des": node(des, VIOLET, w=3.0, size=26), "chk": node("checker", GOLD, w=2.0, size=26), "sc": node(score, GREEN, w=2.0, size=26)}
    n["chk"].move_to(UP * 1.7); n["des"].move_to(LEFT * 3.6 + UP * 0.4); n["sc"].move_to(RIGHT * 3.6 + UP * 0.4)
    a = {"dc": link(n["des"], n["chk"]), "cs": link(n["chk"], n["sc"])}
    return n, a


def parts(scores, size=28):
    """The five parts in one row, each with its score (None: no score yet)."""
    g = VGroup()
    for p, v in zip(PARTS, scores):
        c = DIM if v is None else RED if v == 0 else GREEN if v == 2 else GOLD
        g.add(VGroup(T(p, size, INK), T("" if v is None else str(v), size + 4, c)).arrange(DOWN, buff=0.15))
    return g.arrange(RIGHT, buff=0.6)


class FiveParts(Scene):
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
        hd = T("A prompt and a 20-minute timer", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        pr = T("``Design an assistant that reviews pull requests in the payments repo.''", 28, GOLD).shift(UP * 0.8)
        ap = T("A human approves each comment.", 28, GOLD).next_to(pr, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(pr), FadeIn(ap))
        q = T("Which part do most candidates leave out?", 32, VIOLET).shift(DOWN * 0.7)
        self.go(s, 2, FadeIn(q))
        op = VGroup(*[T(x, 28, INK) for x in ["the model name", "the drawing", "the tests", "the cost"]]).arrange(RIGHT, buff=0.8).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(op, shift=UP * 0.2))
        self.close(s)

        # 2 · Boxes and arrows
        s = "trap"; self.title(2, "Boxes and arrows")
        bx = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("get the diff", BLUE, 2.4), ("the model", VIOLET, 2.2), ("comments", BLUE, 2.2), ("a reviewer", GREEN, 2.3)]]).arrange(RIGHT, buff=0.85).shift(UP * 0.9)
        ba = [short(bx[i], bx[i + 1]) for i in range(3)]
        self.go(s, 0, FadeIn(bx[0]), rt=0.4)
        for i in range(3):
            self.at(s, 0, 0.8 + 0.8 * i, GrowArrow(ba[i]), FadeIn(bx[i + 1]), rt=0.4)
        up = VGroup(mark("bad", "tests: never said", 28, RED), mark("bad", "cost: never said", 28, RED)).arrange(RIGHT, buff=1.2).shift(DOWN * 0.5)
        self.at(s, 1, 1.4, FadeIn(up))
        an = T("The answer: tests and cost. A reviewer looks for them first.", 30, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(an, shift=UP * 0.2))
        self.close(s)

        # 3 · Five short pieces
        s = "recital"; self.title(3, "Five short pieces")
        hd = T("A pianist plays five short pieces before a recital", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        mk = T("the teacher marks the same five things every time", 28, GOLD).shift(UP * 1.2)
        self.go(s, 1, FadeIn(mk))
        tb = table([("a piece", "a design case"), ("its length", "20 minutes"), ("the recital", "a 10-minute talk"), ("five marks", "five parts")], 28).shift(DOWN * 0.3)
        self.go(s, 2, FadeIn(tb[0]), rt=0.4)
        self.at(s, 2, 1.2, FadeIn(tb[3]), rt=0.4)
        self.at(s, 2, 2.0, FadeIn(tb[1]), rt=0.4)
        self.at(s, 2, 3.6, FadeIn(tb[2]), rt=0.4)
        br = mark("bad", "where it breaks: you choose your own numbers", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(br, shift=UP * 0.2))
        self.close(s)

        # 4 · Five parts
        s = "parts"; self.title(4, "Five parts")
        hd = T("Every design: the same five headings, in the same order", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rw = VGroup(*[mark("dot", f"<b>{a}</b>: {b}", 28) for a, b in [("Assumptions", "the numbers you choose"), ("Flow", "the steps in order"), ("Tests", "how you know it works"),
                                                                     ("Failures", "what breaks, and what happens then"), ("Cost", "a number per unit, such as $ per review")]]).arrange(DOWN, buff=0.25, aligned_edge=LEFT).shift(DOWN * 0.3)
        self.at(s, 1, 0.3, FadeIn(rw[0]), rt=0.4)
        self.at(s, 1, 2.4, FadeIn(rw[1]), rt=0.4)
        self.at(s, 1, 4.6, FadeIn(rw[2]), rt=0.4)
        self.at(s, 2, 0.3, FadeIn(rw[3]), rt=0.4)
        self.at(s, 2, 2.4, FadeIn(rw[4]), rt=0.4)
        self.close(s)

        # 5 · Zero, one or two
        s = "score"; self.title(5, "Zero, one or two")
        n, a = chk()
        self.go(s, 0, *self.show(n, a), rt=0.9)
        p1 = parts([1] * 5).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(p1), Transform(n["sc"], node("5/10", GOLD, w=2.0, size=26).move_to(n["sc"])))
        g1 = T("1: the general signal, such as a number or a test", 28, GOLD).next_to(p1, DOWN, buff=0.35)
        self.at(s, 1, 0.3, FadeIn(g1))
        p2 = parts([2] * 5).move_to(p1)
        g2 = T("2: the point this case needs. Code review: a seeded bug.", 28, GREEN).move_to(g1)
        self.at(s, 2, 0.4, Transform(p1, p2), Transform(g1, g2), Transform(n["sc"], node("10/10", GREEN, w=2.0, size=26).move_to(n["sc"])), rt=0.6)
        ps = T("A pass: 7 of 10, with no part at 0", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(ps, shift=UP * 0.2))
        self.close(s)

        # 6 · A first attempt
        s = "weak"; self.title(6, "A first attempt")
        n, a = chk("a first attempt")
        q = T("``Reads the code, writes comments, uses a strong model.''", 28, GOLD).shift(DOWN * 0.8)
        self.go(s, 0, *self.show(n, a), FadeIn(q), rt=0.9)
        rt_ = T("``If it fails, we retry.'' Two headings, and nothing else.", 28, GOLD).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(rt_))
        pw = parts([0, 1, 0, 1, 0]).shift(DOWN * 1.2)
        sc = node("2/10 FAIL", RED, w=2.4, size=26).move_to(n["sc"])
        self.go(s, 2, FadeOut(q), FadeOut(rt_), FadeIn(pw), Transform(n["sc"], sc), rt=0.7)
        gn = T("flow 1 and failures 1: they say only general things", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(gn))
        self.close(s)

        # 7 · The strong design
        s = "strong"; self.title(7, "The strong design")
        hd = T("The strong code-review design", 32).to_edge(UP, buff=1.1)
        rw = VGroup(mark("ok", "assumptions: 60 pull requests per day, median diff 180 lines", 26, GREEN),
                    mark("ok", "flow: linters and tests first, at most 5 comments, a human approves", 26, GREEN),
                    mark("ok", "tests: 20 old pull requests with a known bug seeded back in, find 15", 26, GREEN),
                    mark("ok", "cost: about $0.03 per review, $1.80 per day", 26, GREEN)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.1)
        self.go(s, 0, FadeIn(hd), FadeIn(rw[0]), rt=0.6)
        self.go(s, 1, FadeIn(rw[1]))
        self.go(s, 2, FadeIn(rw[2]))
        self.go(s, 3, FadeIn(rw[3]))
        tt = T("10 of 10: PASS", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.at(s, 3, 0.6, FadeIn(tt, shift=UP * 0.2))
        self.close(s)

        # 8 · One part at zero
        s = "zero"; self.title(8, "One part at zero")
        n, a = chk("the strong design", "10/10")
        q = T("Delete the cost section. Does it still pass?", 30, VIOLET).shift(DOWN * 0.9)
        self.go(s, 0, *self.show(n, a), FadeIn(q), rt=0.9)
        pz = parts([2, 2, 2, 2, 0]).shift(DOWN * 1.0)
        sc = node("8/10 FAIL", RED, w=2.4, size=26).move_to(n["sc"])
        self.go(s, 1, FadeOut(q), FadeIn(pz), Transform(n["sc"], sc), rt=0.7)
        mo = T("One part at zero fails the whole design", 30, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)

        # 9 · Model and code
        s = "split"; self.title(9, "Model and code")
        hd = T("Three new cases share one point", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        fc = mark("ok", "fee check: code compares each claim to the fee table; no row: unresolved", 26, GOLD).shift(UP * 0.8)
        self.go(s, 1, FadeIn(fc))
        wf = mark("ok", "statements: code checks the totals; an idempotency key stops a second send", 26, BLUE).next_to(fc, DOWN, buff=0.35, aligned_edge=LEFT)
        self.go(s, 2, FadeIn(wf))
        sp = VGroup(node("model: the language", VIOLET, w=3.6, size=26), node("code: the exact part", GREEN, w=3.6, size=26)).arrange(RIGHT, buff=1.0).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(sp, shift=UP * 0.2))
        self.close(s)

        # 10 · Two earlier cases
        s = "credit"; self.title(10, "Two earlier cases")
        ec = VGroup(node("incident: Roll back a bad release", BLUE, w=5.4, size=24), node("docs bot: Write the README", BLUE, w=4.6, size=24)).arrange(RIGHT, buff=0.6).shift(UP * 1.0)
        self.go(s, 0, FadeIn(ec))
        on = T("A design that passed there counts once here, after the checker scores it again", 28, GREEN).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(on))
        tm = VGroup(T("no credit: 110 minutes", 30, INK), T("both credits: 70 minutes", 30, GREEN)).arrange(RIGHT, buff=1.4).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(tm[0]))
        self.at(s, 2, 1.2, FadeIn(tm[1]))
        self.close(s)

        # 11 · A ten-minute talk
        s = "talk"; self.title(11, "A ten-minute talk")
        hd = T("A talk about one design, in three timed parts", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tp = VGroup(node("2 min: problem, numbers", GOLD, w=3.6, size=24), node("5 min: flow, one failure", VIOLET, w=3.6, size=24),
                    node("3 min: tests, cost, next", GREEN, w=3.6, size=24)).arrange(RIGHT, buff=0.85).shift(UP * 0.6)
        ta = [short(tp[i], tp[i + 1]) for i in range(2)]
        nm = T("120,000 statements per month: say the number", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(tp[0]), FadeIn(nm), rt=0.6)
        self.go(s, 2, GrowArrow(ta[0]), FadeIn(tp[1]), rt=0.5)
        self.at(s, 2, 2.0, GrowArrow(ta[1]), FadeIn(tp[2]), rt=0.5)
        fl = mark("bad", "the checker reads the minute marks: over 10 minutes fails", 28, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(fl, shift=UP * 0.2))
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        st = VGroup(*[node(x, c, w=w, size=24) for x, c, w in [("numbers first", GOLD, 2.8), ("five minutes for failures and cost", RED, 5.6)]]).arrange(RIGHT, buff=0.5).shift(UP * 1.2)
        self.go(s, 0, FadeIn(st))
        sm = T("the same five parts; score each one before the example", 28, GREEN).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(sm))
        mo = T("Say the numbers out loud. A design without a number sounds like an opinion.", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)
