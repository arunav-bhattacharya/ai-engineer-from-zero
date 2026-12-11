"""3Blue1Brown-style twin of "What the 2026 job ads ask for" (w01d1-ads), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Study 1 (AI Shipping Labs): 889 AI engineer ads, 5 cities, January 2026; roles about 70% / 28.5% / under 2%; 95.6% in production;
skills RAG 35.9%, prompts 29.1%, model APIs 25.4%, agents 14.4%, fine-tuning 8.5%, training 6.4%; Python 82.5%.
Study 2 (Axial Search): 43,480 US ads, January to early July 2026, about 1,550 a week, median posted salary $176,000; Python 62%.
render: TIMELINE=.../w01d1-ads.timeline.json manim -r 2560,1440 --fps 30 w01d1-ads.manim.py JobAds"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class JobAds(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · A fair follow-up
        s = "ask"; self.title(1, "A fair follow-up")
        mg = node("Your manager", GOLD, w=3.0).shift(LEFT * 4.2 + UP * 1.6)
        q = T("How many real jobs have each shape? What do they ask for?", 30, INK).next_to(mg, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(mg), Write(q), rt=1.0)
        ads = VGroup(*[node(f"ad {i}", BLUE, w=2.2, h=1.2, size=26) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.6).shift(DOWN * 0.2)
        tags = VGroup(*[T("one team, one wish list", 20, DIM).next_to(a, DOWN, buff=0.15) for a in ads])
        al = T("The 3 ads from Monday", 26, DIM).next_to(ads, UP, buff=0.25)
        self.go(s, 1, FadeIn(al), LaggedStart(*[FadeIn(a) for a in ads], lag_ratio=0.3), rt=1.0)
        self.mid(s, 1, 0.5, FadeIn(tags), rt=0.5)
        w = T("What does a big pile of ads say?", 36, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(w), rt=0.8)
        self.close(s)

        # 2 · A pile of ads
        s = "pile"; self.title(2, "A pile of ads")
        pile = VGroup(*[Rectangle(width=1.6, height=1.0, stroke_color=BLUE, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.05 * i + UP * 0.05 * i) for i in range(12)]).shift(LEFT * 4.3 + DOWN * 0.2)
        self.go(s, 0, LaggedStart(*[FadeIn(p) for p in pile], lag_ratio=0.1), rt=1.0)
        st = VGroup(T("Study 1: AI Shipping Labs", 32, GOLD), T("889 AI engineer ads", 30, INK), T("5 cities, US and Europe", 30, INK), T("January 2026", 30, INK)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).shift(RIGHT * 1.6 + UP * 1.4)
        self.go(s, 1, FadeIn(st[0]), rt=0.5)
        self.mid(s, 1, 0.3, FadeIn(st[1]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(st[2]), rt=0.5)
        self.mid(s, 1, 0.8, FadeIn(st[3]), rt=0.5)
        ch = VGroup(T("the titles change", 26, RED), T("the tools change", 26, RED), T("the wish lists change", 26, RED)).arrange(RIGHT, buff=0.6).shift(DOWN * 1.3 + RIGHT * 0.9)
        self.go(s, 2, *[p.animate.shift(RIGHT * (0.3 * ((i % 3) - 1)) + UP * 0.1 * ((i % 2) * 2 - 1)) for i, p in enumerate(pile)], rt=0.8)
        self.mid(s, 2, 0.3, LaggedStart(*[FadeIn(c) for c in ch], lag_ratio=0.5), rt=1.4)
        wish = T("The wish: a count that shows the shape of the pile", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(wish), rt=0.9)
        self.close(s)

        # 3 · A mail room
        s = "sort"; self.title(3, "A mail room")
        h = T("A mail room with three cubbies", 34, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.7)
        mp = VGroup(T("each ad = a letter · each cubby = one kind of role", 24, VIOLET), T("letters in a cubby = its share", 24, VIOLET)).arrange(DOWN, buff=0.1).next_to(h, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        base = DOWN * 2.4
        data = [("1 · apps on models (RAG, agents): about 70%", 0.70, GREEN), ("2 · platform and backend: about 28.5%", 0.285, BLUE), ("3 · classic model training: under 2%", 0.018, GOLD)]
        bars, labs = VGroup(), VGroup()
        for k, (lab, v, c) in enumerate(data):
            b = Rectangle(width=1.5, height=max(4.0 * v, 0.06), stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-4.2 + 4.2 * k, base[1], 0], aligned_edge=DOWN)
            bars.add(b); labs.add(T(lab, 22, c).next_to(b, UP, buff=0.2))
        labs[2].shift(UP * 0.0)
        for k in range(3):
            self.go(s, k + 2, GrowFromEdge(bars[k], DOWN), FadeIn(labs[k]), rt=0.9)
        pv = T("the PayRiver assistant goes here", 22, GREEN).next_to(bars[0], DOWN, buff=0.2)
        self.mid(s, 2, 0.75, FadeIn(pv), rt=0.5)
        self.close(s)

        # 4 · In production
        s = "prod"; self.title(4, "In production")
        h = T("Look across all three cubbies at once", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        big = MathTex(r"95.6\%", font_size=110, color=GREEN).shift(UP * 0.3)
        bl = T("of the roles: systems in production", 30, GREEN).next_to(big, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(big, scale=0.8), FadeIn(bl), rt=0.8)
        sy = T("Systems that run for real, with a model inside", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(sy), rt=0.9)
        self.close(s)

        # 5 · Make a guess
        s = "guess"; self.title(5, "Make a guess")
        q = T("Which AI skill did the ads ask for most? Pause and guess.", 32, VIOLET).shift(UP * 2.5)
        self.go(s, 0, Write(q), rt=1.0)
        sk = [("RAG", 35.9, GREEN), ("prompt engineering", 29.1, BLUE), ("model APIs", 25.4, BLUE), ("agents", 14.4, BLUE), ("fine-tuning", 8.5, DIM), ("model training", 6.4, DIM)]
        rows_ = VGroup()
        for k, (lab, v, c) in enumerate(sk):
            y = 1.4 - 0.62 * k
            l = T(lab, 26, c).move_to([-2.6, y, 0], aligned_edge=RIGHT)
            b = Rectangle(width=v * 0.17, height=0.38, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-2.3, y, 0], aligned_edge=LEFT)
            n = MathTex(f"{v}\\%", font_size=30, color=c).next_to(b, RIGHT, buff=0.2)
            rows_.add(VGroup(l, b, n))
        self.go(s, 1, FadeIn(rows_[0][0]), GrowFromEdge(rows_[0][1], LEFT), FadeIn(rows_[0][2]), rt=0.8)
        rg = T("RAG: look up your own documents, hand the right parts to the model", 22, GREEN).to_edge(DOWN, buff=0.4)
        self.mid(s, 1, 0.4, FadeIn(rg), rt=0.5)
        for k, f in zip((1, 2, 3), (0.05, 0.4, 0.75)):
            self.mid(s, 2, f, FadeIn(rows_[k][0]), GrowFromEdge(rows_[k][1], LEFT), FadeIn(rows_[k][2]), rt=0.6)
        sm = T("small asks", 26, DIM).next_to(rows_[5][2], RIGHT, buff=0.5).shift(UP * 0.3)
        self.go(s, 3, *[FadeIn(m) for m in rows_[4]], rt=0.5)
        self.mid(s, 3, 0.45, *[FadeIn(m) for m in rows_[5]], FadeIn(sm), rt=0.5)
        self.close(s)

        # 6 · How far to trust it
        s = "trust"; self.title(6, "How far to trust it")
        h = T("How far can you trust these numbers?", 34, INK).shift(UP * 2.6)
        self.go(s, 0, Write(h), rt=0.7)
        s1 = VGroup(T("Study 1: AI Shipping Labs", 28, GOLD), T("889 ads, sorted by an AI model", 24, INK), T("treat its numbers as close estimates", 24, RED)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(LEFT * 3.4 + UP * 1.2)
        self.go(s, 1, FadeIn(s1[0]), FadeIn(s1[1]), rt=0.6)
        self.mid(s, 1, 0.65, FadeIn(s1[2]), rt=0.5)
        s2 = VGroup(T("Study 2: Axial Search", 28, BLUE), T("43,480 US ads", 24, INK), T("January to early July 2026", 24, INK)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(RIGHT * 3.2 + UP * 1.2)
        self.go(s, 2, FadeIn(s2), rt=0.7)
        s2b = VGroup(T("about 1,550 ads a week", 24, INK), T("median posted salary $176,000", 24, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(s2, DOWN, buff=0.15).align_to(s2, LEFT)
        self.go(s, 3, FadeIn(s2b[0]), rt=0.5)
        self.mid(s, 3, 0.5, FadeIn(s2b[1]), rt=0.5)
        py = VGroup(T("Python, two counts", 26, VIOLET), T("study 1: Python 82.5%", 24, GOLD), T("study 2: Python 62%", 24, BLUE)).arrange(DOWN, buff=0.12).shift(DOWN * 1.3)
        self.go(s, 4, FadeIn(py[0]), rt=0.5)
        self.mid(s, 4, 0.45, FadeIn(py[1]), rt=0.5)
        self.mid(s, 4, 0.7, FadeIn(py[2]), rt=0.5)
        jv = T("Java and other JVM languages: not in the study 1 skill list", 22, DIM).next_to(py, DOWN, buff=0.25)
        self.go(s, 5, FadeIn(jv), rt=0.5)
        tr = T("Two counts, two answers. Trust the shape of the pile more than each decimal.", 26, GREEN).to_edge(DOWN, buff=0.3)
        self.go(s, 6, FadeIn(tr), rt=0.6)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        h = T("Back to the follow-up from your manager", 32, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        a = VGroup(T("about 70% build apps on models", 34, GREEN), T("under 2% train them", 34, GOLD)).arrange(DOWN, buff=0.25).shift(UP * 0.8)
        self.go(s, 1, FadeIn(a[0]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(a[1]), rt=0.5)
        b = VGroup(T("top skills: RAG, prompts, model APIs", 30, BLUE), T("barely there: evals", 30, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 0.9)
        self.go(s, 2, FadeIn(b[0]), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(b[1]), rt=0.5)
        nx = T("Next: a week with the PayRiver assistant team", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx), rt=0.5)
        self.close(s)
