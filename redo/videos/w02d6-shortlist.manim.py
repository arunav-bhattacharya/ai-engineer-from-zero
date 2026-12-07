"""3Blue1Brown-style twin of "Five trade-offs, then the hard limits" (w02d6-shortlist), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Prices come from the worked example of the lesson (10,000 replies a month, October 2026 list prices).
render: TIMELINE=.../w02d6-shortlist.timeline.json manim -r 2560,1440 --fps 30 w02d6-shortlist.manim.py Shortlist"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), (">", r"$>$"), ("×", r"$\times$"),
           ("·", r"\textperiodcentered{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def M(s, size=40, color=INK):
    return MathTex(s, font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def words(ws, colors=None, size=28, gap=0.14, h=0.62):
    """A sentence as a row of token boxes; colors maps an index to a colour."""
    colors = colors or {}
    g = VGroup(*[node(w, colors.get(k, VIOLET), w=max(0.7, 0.2 * len(w) + 0.45), h=h, size=size) for k, w in enumerate(ws)])
    return g.arrange(RIGHT, buff=gap)


def bars(vals, width, gap, color=VIOLET, base=DOWN * 1.2, scale=2.6, hi=None):
    g = VGroup()
    n = len(vals)
    for k, v in enumerate(vals):
        h = max(0.04, v * scale)
        c = GREEN if hi is not None and k in hi else color
        r = Rectangle(width=width, height=h, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.35)
        r.move_to(base + RIGHT * (k - (n - 1) / 2) * gap, aligned_edge=DOWN)
        g.add(r)
    return g


def over(bs, texts, size=26, color=INK):
    return VGroup(*[T(t, size, color).next_to(bs[k], UP, buff=0.12) for k, t in enumerate(texts)])


def under(bs, texts, size=26, color=INK, y=None):
    g = VGroup(*[T(t, size, color).next_to(bs[k], DOWN, buff=0.2) for k, t in enumerate(texts)])
    if y is not None:
        for m in g:
            m.set_y(y)
    return g



MODELS = [("qwen3.5:4b", "local"), ("nomic-embed-text", "local"), ("Haiku 5.5", ""), ("Sonnet 5.5", ""), ("Opus 5.5", "")]


def arrow(a, b, color=DIM):
    return Arrow(a.get_right(), b.get_left(), buff=0.15, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.08)


def chips(w=2.5, h=0.62, size=26):
    return VGroup(*[node(n, BLUE, w=w, h=h, size=size) for n, _ in MODELS]).arrange(DOWN, buff=0.22)


class Shortlist(Scene):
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

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        bot = node("Support bot", GOLD, w=2.6).move_to(LEFT * 4.4)
        a = node("Haiku 5.5", BLUE, w=2.4).move_to(RIGHT * 0.6 + UP * 1.1)
        b = node("Opus 5.5", BLUE, w=2.4).move_to(RIGHT * 0.6 + DOWN * 1.1)
        aa, ab = arrow(bot, a, DIM), arrow(bot, b, DIM)
        pa = T("$3.50 a month", 34, GREEN).next_to(a, RIGHT, buff=0.5)
        pb = T("$140 a month", 34, RED).next_to(b, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(bot), FadeIn(a), GrowArrow(aa), FadeIn(pa))
        self.go(s, 1, FadeIn(b), GrowArrow(ab), FadeIn(pb))
        q = T("Which one do you ship?", 42).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · Just take the top model?
        s = "top"; self.title(2, "Just take the top model?")
        board = VGroup(*[T(f"{k + 1}.  {n}", 32, GOLD if k == 0 else INK) for k, n in enumerate(["Opus 5.5", "a close second", "a close third"])]).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to(LEFT * 3.6 + UP * 0.8)
        lb = T("leaderboard", 28, DIM).next_to(board, UP, buff=0.3)
        self.go(s, 0, FadeIn(lb), FadeIn(board))
        safe = T("so it must be the safe pick?", 30).next_to(board, DOWN, buff=0.5).align_to(board, LEFT)
        self.play(FadeIn(safe), run_time=0.5)
        cost = M(r"\frac{\$140}{\$3.50} = 40\times", 44, RED).move_to(RIGHT * 3.4 + UP * 1.2)
        self.go(s, 1, Write(cost), rt=1.0)
        card = T("card numbers: cleared setups only", 32, GOLD).move_to(RIGHT * 3.4 + DOWN * 0.4)
        no = T("not cleared → you cannot ship it", 30, RED).next_to(card, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(card), FadeIn(no))
        moral = T("A leaderboard knows nothing about your job.", 36).to_edge(DOWN, buff=0.7)
        self.go(s, 3, FadeIn(moral))
        self.close(s)

        # 3 · A hire for a role
        s = "hire"; self.title(3, "A hire for a role")
        people = VGroup(*[Dot(radius=0.2, color=INK) for _ in range(4)]).arrange(DOWN, buff=0.55).move_to(LEFT * 4.6)
        gate = node("clearance", RED, w=2.2).move_to(LEFT * 1.6)
        self.go(s, 0, FadeIn(people), FadeIn(gate))
        self.play(people[1].animate.set_color(DIM).set_opacity(0.3), run_time=0.6)
        work = node("work sample", GOLD, w=2.6).move_to(RIGHT * 1.6)
        arr = VGroup(*[Arrow(people[k].get_right(), gate.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.06) for k in (0, 2, 3)])
        self.go(s, 1, *[GrowArrow(a) for a in arr], FadeIn(work), rt=0.8)
        hire = T("hire: does it well, costs least", 30, GREEN).next_to(work, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(hire), people[2].animate.set_color(GREEN))
        mp = VGroup(T("candidate → a model", 30), T("clearance → a hard limit", 30, RED), T("work sample → your test set", 30, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.3)
        mp.scale_to_fit_width(min(mp.width, 4.6)).move_to(RIGHT * 4.1 + UP * 2.0)
        self.go(s, 3, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.6), rt=3.0)
        br = T("It breaks: you swap a model in an afternoon. So run the hire again.", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 4 · Five things to weigh
        s = "five"; self.title(4, "Five things to weigh")
        five = VGroup(T("1  quality: right often enough?", 32, GREEN), T("2  cost: per request × volume", 32, GOLD),
                      T("3  latency: first token, full reply", 32), T("4  context: prompt + reply fit?", 32, VIOLET),
                      T("5  privacy: may the data leave?", 32, RED), T("+  effort: a sixth dial", 32, BLUE)).arrange(DOWN, aligned_edge=LEFT, buff=0.28).move_to(LEFT * 3.4 + UP * 0.2)
        self.go(s, 0)
        self.go(s, 1, FadeIn(five[0]), FadeIn(five[1]))
        self.go(s, 2, FadeIn(five[2]), FadeIn(five[3]))
        self.go(s, 3, FadeIn(five[4]), FadeIn(five[5]))
        guess = T("Pause and guess: a classifier, a contract reviewer?", 30)
        guess.scale_to_fit_width(min(guess.width, 5.6)).move_to(RIGHT * 3.7 + UP * 0.6)
        self.go(s, 4, FadeIn(guess))
        ans = VGroup(T("classifier: speed, a low price", 30, GREEN), T("reviewer: quality, a long window", 30, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(guess, DOWN, buff=0.5)
        self.go(s, 5, FadeIn(ans))
        self.close(s)

        # 5 · Hard limits
        s = "limits"; self.title(5, "Hard limits")
        col = chips().move_to(LEFT * 4.4)
        hl = T("hard limits: pass or fail", 34, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(col), FadeIn(hl))
        rules = VGroup(T("card data: approved setups only", 30, GOLD), T("OpenAI: no training on API data unless you opt in", 28),
                       T("abuse logs: up to 30 days", 28), T("zero retention: only after the vendor approves", 28, VIOLET),
                       T("free-tier Gemini data: used for products", 28, RED), T("no fit, or a needed feature fails: out", 30, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.26).move_to(RIGHT * 1.9 + DOWN * 0.2)
        self.go(s, 1, FadeIn(rules[0]))
        self.go(s, 2, FadeIn(rules[1]))
        self.wait(2.0)
        self.play(FadeIn(rules[2]), run_time=0.5)
        self.go(s, 3, FadeIn(rules[3]))
        self.wait(2.2)
        self.play(FadeIn(rules[4]), run_time=0.5)
        cross = Line(col[1].get_left(), col[1].get_right(), color=RED, stroke_width=5)
        self.go(s, 4, FadeIn(rules[5]))
        self.play(Create(cross), col[1].animate.set_opacity(0.35), run_time=0.6)
        self.close(s)

        # 6 · What a hard limit does not do
        s = "shortlist"; self.title(6, "What a hard limit does not do")
        col = chips().move_to(LEFT * 4.4)
        col[1].set_opacity(0.3)
        short = VGroup(*[SurroundingRectangle(col[k], color=GREEN, buff=0.08) for k in (0, 2, 3, 4)])
        lab = T("shortlist: 2 to 4 is plenty", 30, GREEN).next_to(col, RIGHT, buff=0.7).shift(UP * 1.2)
        self.go(s, 0, FadeIn(col), Create(short), FadeIn(lab))
        mask = T("mask fields first: a wider list (week 10)", 30, GOLD).next_to(lab, DOWN, buff=0.4).align_to(lab, LEFT)
        self.go(s, 1, FadeIn(mask))
        rm = T("A hard limit removes. It never picks.", 36, RED).next_to(mask, DOWN, buff=0.7).align_to(lab, LEFT)
        self.go(s, 2, FadeIn(rm))
        terms = T("Vendor terms change: read the current page.", 30, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(terms))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        big = T("Five trade-offs, plus effort.", 44).move_to(UP * 0.8)
        self.go(s, 0, Write(big), rt=1.0)
        sub = T("Hard limits first. Then test only what is left.", 36, VIOLET).next_to(big, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(sub))
        self.close(s)
