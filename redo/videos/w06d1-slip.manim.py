"""3Blue1Brown-style twin of "Why vector search misses R03" (w06d1-slip), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w06d1-slip.timeline.json manim -r 2560,1440 --fps 30 w06d1-slip.manim.py VectorSlip"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$25" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class VectorSlip(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        cust, bot, vs = node("Customer", BLUE), node("Support bot", GOLD), node("Vector search", VIOLET, w=2.8)
        VGroup(cust, bot, vs).arrange(RIGHT, buff=1.5).shift(DOWN * 0.3)
        a1, a2 = arrow(cust, bot), arrow(bot, vs)
        self.go(s, 0, FadeIn(cust, shift=UP * 0.2), FadeIn(bot, shift=UP * 0.2), FadeIn(vs, shift=UP * 0.2))
        q = T("“What does R03 mean?”", 36).next_to(cust, UP, buff=0.6).shift(RIGHT * 0.8)
        self.go(s, 1, Write(q), GrowArrow(a1), GrowArrow(a2))
        self.travel(a2)
        rank = T("1st: R01    3rd: R03", 30, RED).next_to(vs, DOWN, buff=0.4)
        self.play(FadeIn(rank), run_time=0.5)
        ans = T("“R01: not enough money in the account.”", 34, RED).next_to(bot, DOWN, buff=1.2)
        self.go(s, 2, Write(ans), bot[0].animate.set_stroke(RED))
        truth = T("R03 = no account found", 32, GREEN).next_to(cust, DOWN, buff=0.5)
        self.go(s, 3, Write(truth))
        qm = T(r"How can a search that understands meaning get this wrong?", 38).to_edge(DOWN, buff=0.6)
        self.go(s, 4, Write(qm), Indicate(ans, color=RED))
        self.close(s)

        # 2 · The gist of a chunk
        s = "gist"; self.title(2, "The gist of a chunk")
        chunk = VGroup(T("<b>R03 No account found</b>", 30), T("The bank found no account", 26, DIM), T("with that number. Check the", 26, DIM),
                       T("routing and account numbers.", 26, DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        cbox = SurroundingRectangle(chunk, color=VIOLET, buff=0.25, corner_radius=0.15)
        card = VGroup(cbox, chunk).shift(LEFT * 3.6 + UP * 0.6)
        self.go(s, 0, FadeIn(card))
        emb = node("embedding", GREEN, w=2.4).shift(RIGHT * 0.6 + UP * 0.6)
        vec = T("[0.87, 0.13, 0.11]", 34, GOLD).next_to(emb, RIGHT, buff=0.9)
        e1, e2 = arrow(card, emb), Arrow(emb.get_right(), vec.get_left(), buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.2)
        self.go(s, 1, FadeIn(emb), GrowArrow(e1))
        self.play(GrowArrow(e2), Write(vec), run_time=0.8)
        gist = T("the gist of the chunk", 30, GOLD).next_to(vec, UP, buff=0.35)
        self.go(s, 2, FadeIn(gist, shift=UP * 0.15))
        words = VGroup(*[SurroundingRectangle(m, color=GOLD, buff=0.05) for m in chunk[1:]])
        self.go(s, 3, Create(words))
        r03 = SurroundingRectangle(chunk[0][0][0:3], color=RED, buff=0.06)
        small = T("one small piece", 28, RED).next_to(cbox, UP, buff=0.25)
        self.go(s, 4, FadeOut(words), Create(r03), FadeIn(small))
        vec1 = T("R01 → [0.90, 0.10, 0.10]", 34, GOLD)
        vec3 = T("R03 → [0.87, 0.13, 0.11]", 34, GOLD)
        pair = VGroup(vec3, vec1).arrange(DOWN, aligned_edge=LEFT, buff=0.3).to_edge(DOWN, buff=1.0)
        same = T("almost the same gist", 32, RED).next_to(pair, RIGHT, buff=0.8)
        self.go(s, 5, FadeIn(pair, shift=UP * 0.2))
        self.play(Write(same), run_time=0.7)
        self.close(s)

        # 3 · A map of meaning
        s = "map"; self.title(3, "A map of meaning")
        plane = NumberPlane(x_range=[-5, 5, 1], y_range=[-3, 3, 1], x_length=8.4, y_length=5.0,
                            background_line_style={"stroke_color": DIM, "stroke_width": 1, "stroke_opacity": 0.35}, axis_config={"stroke_opacity": 0}).shift(DOWN * 0.3)
        self.go(s, 0, Create(plane), rt=1.0)

        def pin(x, y, color, label=None, size=26, dx=0.0):
            d = Dot(plane.c2p(x, y), radius=0.1, color=color)
            return VGroup(d, T(label, size, color).next_to(d, UP, buff=0.12).shift(RIGHT * dx)) if label else VGroup(d)
        late, auto, refund = pin(-3, 2, BLUE, "late fees"), pin(3, 1.6, GREEN, "AutoPay"), pin(1.5, -2.2, VIOLET, "refunds")
        d1 = SC[s]["lines"][1]["end"] - self.line(s, 1)
        self.go(s, 1, FadeIn(late, scale=0.5), rt=0.5)
        self.until(self.line(s, 1) + d1 / 3); self.play(FadeIn(auto, scale=0.5), run_time=0.5)
        self.until(self.line(s, 1) + 2 * d1 / 3); self.play(FadeIn(refund, scale=0.5), run_time=0.5)
        codes = VGroup(pin(-2.4, -0.3, RED, "R01", 24), pin(-1.2, -0.5, RED, "R02", 24), pin(-2.6, -1.4, RED, "R03", 24),
                       pin(-1.3, -1.5, RED, "R04", 24))
        for c in (codes[2], codes[3]):
            c[1].next_to(c[0], DOWN, buff=0.1)
        self.go(s, 2, LaggedStart(*[FadeIn(c, scale=0.5) for c in codes], lag_ratio=0.35), rt=1.6)
        ring = Circle(radius=1.3, color=RED, stroke_width=3).move_to(plane.c2p(-1.9, -0.9))
        sent = T("all mean: the bank sent it back", 30, RED).next_to(ring, DOWN, buff=0.15)
        self.go(s, 3, Create(ring), FadeIn(sent))
        guess = T(r"Where does the question land?", 40).to_edge(UP, buff=1.0)
        self.go(s, 4, Write(guess))
        qd = Dot(plane.c2p(-2.0, -0.75), radius=0.13, color=GOLD)
        ql = T("question", 26, GOLD).move_to(plane.c2p(0.4, 0.9))
        ql_line = Line(ql.get_left(), qd.get_center(), color=GOLD, stroke_width=2, buff=0.12)
        toss = T("closest point: a coin toss", 30, GOLD).to_edge(DOWN, buff=0.35).shift(RIGHT * 3)
        self.go(s, 5, FadeIn(qd, scale=0.4), FadeIn(ql), Create(ql_line), FadeOut(guess))
        self.play(FadeIn(toss), run_time=0.5)
        near = DashedLine(qd.get_center(), codes[0][0].get_center(), color=RED, dash_length=0.06, stroke_width=4)
        first = T("1st: R01, a little nearer", 32, RED).to_edge(UP, buff=1.0)
        self.go(s, 6, Create(near), Indicate(codes[0], color=RED), Write(first))
        self.close(s)

        # 4 · Two clerks
        s = "clerks"; self.title(4, "Two clerks")
        c1, c2 = person(GOLD), person(GREEN)
        VGroup(c1, c2).arrange(RIGHT, buff=5.2).shift(UP * 0.7)
        n1, n2 = T("clerk 1", 30, GOLD).next_to(c1, DOWN, buff=0.2), T("clerk 2", 30, GREEN).next_to(c2, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(c1), FadeIn(c2), FadeIn(n1), FadeIn(n2))
        k1 = VGroup(T("reads labels letter by letter", 30), T("R03 is R03, never R01", 30, GREEN)).arrange(DOWN, buff=0.25).next_to(n1, DOWN, buff=0.5)
        self.go(s, 1, Indicate(c1, color=GOLD), FadeIn(k1, shift=UP * 0.15))
        m1 = T("money back = refund?", 30, RED).next_to(k1, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(m1, shift=UP * 0.15))
        k2 = VGroup(T("understands what you mean", 30), T("fuzzy on codes", 30, GOLD)).arrange(DOWN, buff=0.25).next_to(n2, DOWN, buff=0.5)
        self.go(s, 3, Indicate(c2, color=GREEN), FadeIn(k2, shift=UP * 0.15))
        only = T(r"Your bot so far: only clerk 2 (vector search)", 36).to_edge(UP, buff=1.1)
        self.go(s, 4, VGroup(c1, n1, k1, m1).animate.set_opacity(0.25), Write(only))
        self.close(s)

        # 5 · A plain word match
        s = "word"; self.title(5, "A plain word match")
        rows = ["R01 Insufficient funds", "R02 Account closed", "R03 No account found", "R04 Invalid account number"]
        lst = VGroup(*[T(r, 34) for r in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(RIGHT * 1.6 + UP * 0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in lst], lag_ratio=0.2), rt=1.2)
        look = T("look for: <tt>r03</tt>", 34, VIOLET).next_to(lst, LEFT, buff=1.2)
        scan = SurroundingRectangle(lst[0], color=VIOLET, buff=0.1)
        self.go(s, 1, FadeIn(look), Create(scan))
        for k in (1, 2):
            self.play(scan.animate.become(SurroundingRectangle(lst[k], color=VIOLET, buff=0.1)), run_time=0.35)
        hit = SurroundingRectangle(lst[2], color=GREEN, buff=0.1)
        self.go(s, 2, ReplacementTransform(scan, hit), lst[0].animate.set_opacity(0.35), lst[1].animate.set_opacity(0.35), lst[3].animate.set_opacity(0.35))
        never = T("never confused with R01", 32, GREEN).next_to(lst, DOWN, buff=0.6)
        self.go(s, 3, FadeIn(never, shift=UP * 0.15))
        nm = T(r"<b>Keyword search</b>  ·  BM25", 48).to_edge(UP, buff=1.0)
        rare = T("rare words weigh more", 32, GOLD).next_to(never, DOWN, buff=0.35)
        self.go(s, 4, Write(nm), rt=1.0)
        self.play(FadeIn(rare), run_time=0.5)
        self.close(s)

        # 6 · Where the blur hurts
        s = "where"; self.title(6, "Where the blur hurts")
        hd = T(r"Where the blur hurts", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [("Bank return codes: R01, R02, R03, R04", INK), ("Card decline codes: 05 Do Not Honor", INK), ("Plan names, fee names, rule ids", INK),
                 ("Numbers: $25, 8 pm", GOLD)]
        lst = VGroup(*[T(t, 36, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.45).shift(DOWN * 0.2)
        for k in range(4):
            self.go(s, 1 + k, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        little = T("little meaning on their own", 30, RED).next_to(lst[3], RIGHT, buff=0.5)
        self.play(FadeIn(little), run_time=0.5)
        self.close(s)

        # 7 · The other blind spot
        s = "bounced"; self.title(7, "The other blind spot")
        q = T(r"Do you drop vector search now?", 40).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        msg = T("“My payment bounced.”", 40, GOLD).shift(UP * 1.4)
        self.go(s, 1, FadeOut(q), FadeIn(msg, shift=DOWN * 0.2))
        docs = T("the docs say: <i>returned</i>", 32, DIM).next_to(msg, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(docs))
        wm, vs = node("Word match", VIOLET, w=2.8), node("Vector search", BLUE, w=2.8)
        VGroup(wm, vs).arrange(RIGHT, buff=3.2).shift(DOWN * 0.9)
        none = T("no shared word: nothing", 30, RED).next_to(wm, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(wm), Write(none))
        found = T("1st: failed-payments.md", 30, GREEN).next_to(vs, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(vs), Write(found))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T(r"How can a search that understands meaning get a code wrong?", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T(r"Vector search keeps the gist, and blurs short codes.", 36, BLUE).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T(r"A word match keeps exact words, and misses meaning.", 36, VIOLET).next_to(m1, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(m2, shift=UP * 0.2))
        m3 = T(r"Each search fails where the other one works.", 40, GOLD).next_to(m2, DOWN, buff=0.7)
        self.go(s, 3, Write(m3), rt=1.0)
        nx = T(r"Next: BM25, then the merge of the two lists", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
