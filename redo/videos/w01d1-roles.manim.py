"""3Blue1Brown-style twin of "Four jobs that sound alike" (w01d1-roles), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w01d1-roles.timeline.json manim -r 2560,1440 --fps 30 w01d1-roles.manim.py Roles"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Roles(Scene):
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


    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chain(self, a, b, c, ca, cb, cc, wa=2.6, wb=2.6, wc=2.6):  # start -> role -> ship, in one row
        n = [node(a, ca, w=wa, size=28), node(b, cb, w=wb, size=28), node(c, cc, w=wc, size=28)]
        g = VGroup(*n).arrange(RIGHT, buff=1.1)
        return n, arrow(n[0], n[1]), arrow(n[1], n[2]), g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        model = node("A model", VIOLET)
        roles = [node(t, c, w=2.9, size=28) for t, c in [("Data scientist", GOLD), ("ML engineer", BLUE), ("AI engineer", GREEN), ("AI researcher", DIM)]]
        for r, d in zip(roles, [UL, UR, DL, DR]):
            r.move_to(model.get_center() + d * [3.6, 1.5, 0])
        lines = VGroup(*[DashedLine(model.get_corner(d), r.get_corner(-d), color=DIM, stroke_width=2) for r, d in zip(roles, [UL, UR, DL, DR])])
        grp = VGroup(model, *roles, lines).shift(DOWN * 0.4)
        self.go(s, 0, FadeIn(model))
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in roles], lag_ratio=0.3), Create(lines), rt=1.6)
        q = T("So what does an AI engineer actually do?", 40, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 2, Write(q), roles[2][0].animate.set_fill(GREEN, opacity=0.35))
        self.close(s)

        # 2 · Three job ads
        s = "ads"; self.title(2, "Three job ads")
        k = T("Start with something that you know: a job ad.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(k))
        ads = self.rows([("AI Engineer, Payments Support", GOLD), ("Machine Learning Engineer", GOLD), ("Data Scientist, AI", GOLD)], 34, 0.35).next_to(k, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(a, shift=RIGHT * 0.2) for a in ads], lag_ratio=0.4), rt=1.5)
        mix = T("the titles mix them up", 32, RED).next_to(ads, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(mix))
        wish = T("The wish: a quick test that sorts any role, whatever its title.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(wish))
        self.close(s)

        # 3 · Read the title?
        s = "title"; self.title(3, "Read the title?")
        t = T("Just read the title?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(t))
        duty = T("“Train and retrain fraud models on labeled transactions.”", 32, BLUE).next_to(t, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(duty))
        n, a1, a2, g = self.chain("Labeled transactions", "?", "Fraud model", GOLD, DIM, VIOLET, wa=3.4)
        g.next_to(duty, DOWN, buff=0.8)
        ml = node("ML engineer", BLUE, w=2.6, size=28).move_to(n[1])
        self.go(s, 2, FadeIn(n[0]), FadeIn(n[1]), GrowArrow(a1))
        self.play(GrowArrow(a2), FadeIn(n[2]), run_time=0.7)
        self.play(Transform(n[1], ml), run_time=0.6)
        m = T("Well. The title is a label. The duties tell the truth.", 34, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(m))
        self.close(s)

        # 4 · A car and its engine
        s = "engine"; self.title(4, "A car and its engine")
        t = T("A car company buys its engines from a supplier.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(t))
        mp = T("Map it, part by part.", 30, DIM).next_to(t, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(mp))
        pairs = [("engine", "the model"), ("the supplier who builds engines", "ML engineer"), ("the analyst of trip data", "data scientist"),
                 ("the car team, with its crash tests", "AI engineer")]
        L, R = VGroup(*[T(a, 32, GOLD) for a, b in pairs]), VGroup(*[T(b, 32, VIOLET) for a, b in pairs])
        L.arrange(DOWN, aligned_edge=RIGHT, buff=0.38).next_to(mp, DOWN, buff=0.5).shift(LEFT * 1.6)
        for r, l in zip(R, L):
            r.next_to(l, RIGHT, buff=1.4)
        arr = VGroup(*[Arrow(l.get_right(), r.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2) for l, r in zip(L, R)])
        for i in range(4):
            self.go(s, i + 2, FadeIn(L[i]), GrowArrow(arr[i]), FadeIn(R[i]), rt=0.7)
        R[3].set_color(GREEN)
        brk = T("It breaks here: this engine can answer the same question differently each time.", 30, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 6, Write(brk))
        self.close(s)

        # 5 · Two questions
        s = "sort"; self.title(5, "Two questions")
        q = T("What does it start with?    What does it ship?", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        rows = [("Business data", "Data scientist", "Answers", GOLD), ("Training data", "ML engineer", "A trained model", BLUE),
                ("A trained model", "AI engineer", "A product", GREEN)]
        chains = VGroup()
        for i, (a, b, c, col) in enumerate(rows):
            n, a1, a2, g = self.chain(a, b, c, DIM, col, DIM, wa=3.0, wb=2.8, wc=3.0)
            chains.add(VGroup(g, a1, a2))
        chains.arrange(DOWN, buff=0.45).next_to(q, DOWN, buff=0.55)
        for i in range(3):
            self.go(s, i + 1, FadeIn(chains[i][0][0]), GrowArrow(chains[i][1]), FadeIn(chains[i][0][1]), GrowArrow(chains[i][2]), FadeIn(chains[i][0][2]), rt=1.0)
        guess = T("889 ads, January 2026: how many were mainly about training? Make a guess.", 30, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 4, Write(guess))
        ans = T("under 2% training  ·  about 70% apps on models  ·  about 28.5% platform work", 30, GOLD).move_to(guess)
        self.go(s, 5, ReplacementTransform(guess, ans))
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("These ideas have names.", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        n, a1, a2, g = self.chain("Training data", "Foundation model", "Product feature", DIM, VIOLET, GREEN, wa=2.8, wb=3.3, wc=3.2)
        g.shift(DOWN * 0.2)
        lab = T("a lab trains it: months, millions of dollars", 28, VIOLET).next_to(n[1], DOWN, buff=0.4).align_to(n[1], RIGHT)
        self.go(s, 1, FadeIn(g), GrowArrow(a1), GrowArrow(a2), FadeIn(lab))
        api = DashedLine(UP * 1.3, DOWN * 1.5, color=VIOLET, stroke_width=4).move_to(a2.get_center() + DOWN * 0.1)
        apil = T("the API line", 30, VIOLET).next_to(api, UP, buff=0.15)
        self.go(s, 2, Create(api), FadeIn(apil))
        below = T("below: ML engineers, researchers", 28, BLUE).next_to(api.get_bottom(), DL, buff=0.2)
        above = T("above: AI engineers", 28, GREEN).next_to(api.get_bottom(), DR, buff=0.2)
        self.go(s, 3, FadeIn(below))
        self.play(FadeIn(above), run_time=0.6)
        self.close(s)

        # 7 · Where it stops
        s = "limits"; self.title(7, "Where it stops")
        h = T("Where does this picture stop working?", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        lim = self.rows([("The line is soft: AI engineers fine-tune, researchers build apps.", GOLD),
                         ("Many ads mix app work and platform work in one role.", GOLD),
                         ("Ads lag the work: evals fill most of the week, and few ads mention them.", RED)], 32, 0.5).next_to(h, DOWN, buff=0.8)
        for i in range(3):
            self.go(s, i + 1, FadeIn(lim[i], shift=RIGHT * 0.2))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("What does an AI engineer do?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        three = self.rows([("Data scientists ship answers.", GOLD), ("ML engineers ship models.", BLUE), ("AI engineers ship products on models.", GREEN)], 36, 0.4).next_to(q, DOWN, buff=0.7)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in three], lag_ratio=0.5), rt=2.0)
        rule = T("Sort a role by what it starts with, and what it ships.", 36, GOLD).next_to(three, DOWN, buff=0.7)
        self.go(s, 2, Write(rule))
        nx = T("Next: a typical week of that work.", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
