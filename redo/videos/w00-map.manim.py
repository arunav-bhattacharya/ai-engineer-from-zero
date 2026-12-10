"""3Blue1Brown-style twin of "The map, one box at a time" (w00-map), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00-map.timeline.json manim -r 2560,1440 --fps 30 w00-map.manim.py TheMap"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("·", r"$\cdot$"), ("    ", r"\quad "), (" > ", r" \textgreater{} ")]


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


def link(a, b, color=INK):  # any direction, edge to edge
    return Arrow(a.get_center(), b.get_center(), buff=0.55, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.1)


class TheMap(Scene):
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

    def call(self, y=0.3):  # customer -> your app -> the model
        row = VGroup(node("customer", GOLD, w=2.3), node("your app", BLUE, w=2.3), node("the model", VIOLET, w=2.4)).arrange(RIGHT, buff=1.3).shift(UP * y)
        return row, VGroup(arrow(row[0], row[1]), arrow(row[1], row[2]))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        boss = T("``We want an AI feature by the end of the quarter.''", 36, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(boss), rt=1.2)
        pics = VGroup(node("a chat assistant?", BLUE, w=3.2), node("a classifier?", VIOLET, w=2.6), node("an agent?", GREEN, w=2.2)).arrange(RIGHT, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(p, shift=UP * 0.15) for p in pics], lag_ratio=0.4), rt=1.6)
        self.play(FadeIn(T("nobody draws the same picture", 30, DIM).next_to(pics, DOWN, buff=0.4)), run_time=0.6)
        q = T("If the model is the clever part, why is most of the job everything around it?", 32).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q), rt=1.4)
        self.close(s)

        # 2 · One call in the middle
        s = "call"; self.title(2, "One call in the middle")
        row, ar = self.call()
        self.go(s, 0, FadeIn(row), GrowArrow(ar[0]), GrowArrow(ar[1]), rt=1.0)
        steps = VGroup(T("1 · build a prompt", 30, VIOLET), T("2 · send it through an API", 30, VIOLET), T("3 · get an answer back", 30, VIOLET)).arrange(DOWN, buff=0.25, aligned_edge=LEFT).next_to(row, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in steps], lag_ratio=0.6), rt=2.4)
        bk = T("a call your backend knows: retries, rate limits", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, Write(bk))
        self.close(s)

        # 3 · The model alone
        s = "alone"; self.title(3, "The model alone")
        m = node("the model", VIOLET, w=2.6).shift(UP * 1.2)
        self.go(s, 0, FadeIn(m, scale=1.1))
        bad = VGroup(T("forgets you after every call", 30, RED), T("never saw your documents", 30, RED),
                     T("sounds sure, still wrong", 30, RED), T("cannot act: no payment check", 30, RED)).arrange_in_grid(2, 2, buff=(0.8, 0.35)).next_to(m, DOWN, buff=0.6)
        self.go(s, 1, FadeIn(bad[0]), FadeIn(bad[1]), rt=1.0)
        self.go(s, 2, FadeIn(bad[2]), FadeIn(bad[3]), rt=1.0)
        dm = T("a demo: one day · real users: much more", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(dm))
        self.close(s)

        # 4 · A brilliant new hire
        s = "hire"; self.title(4, "A brilliant new hire")
        hd = T("the model: a brilliant new hire with no memory", 34, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        lib, hire, co = node("a huge library", BLUE, w=2.8), node("new hire", VIOLET, w=2.3), node("your company", DIM, w=2.8)
        row = VGroup(lib, hire, co).arrange(RIGHT, buff=1.4).shift(UP * 0.2)
        a1 = arrow(lib, hire)
        self.go(s, 1, FadeIn(lib), GrowArrow(a1), FadeIn(hire), rt=1.0)
        cut = DashedLine(hire.get_right(), co.get_left(), color=RED, dash_length=0.12).set_stroke(width=3)
        nb = VGroup(T("knows nothing about your company", 30, RED), T("every morning: forgets the day before", 30, RED)).arrange(DOWN, buff=0.25).next_to(row, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(co), Create(cut), FadeIn(nb[0]), rt=1.0)
        self.play(FadeIn(nb[1]), run_time=0.6)
        q = T("What do you give a new hire like that?", 36).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q))
        self.close(s)

        # 5 · One box at a time
        s = "build"; self.title(5, "One box at a time")
        app, mdl = node("your app", BLUE, w=2.2), node("the model", VIOLET, w=2.3)
        VGroup(app, mdl).arrange(RIGHT, buff=2.6).shift(UP * 0.2)
        am = arrow(app, mdl)
        pr = T("Prompt", 28, VIOLET).next_to(am, UP, buff=0.2)
        boxes = [("RAG", GOLD, app, LEFT * 3.3 + UP * 1.6), ("Evals", GREEN, mdl, RIGHT * 3.4 + DOWN * 1.4),
                 ("Tools", GREEN, app, LEFT * 3.3 + DOWN * 1.4), ("Production", BLUE, mdl, RIGHT * 3.4 + UP * 1.6),
                 ("Fine-tuning", RED, mdl, DOWN * 2.45 + RIGHT * 0.3)]
        maps = ["the prompt = the task note", "RAG = the right binder", "evals = a review of the work", "tools = requests that your systems run",
                "production = badges and audit logs", "fine-tuning = a training course"]
        cap = T(maps[0], 34, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 0, FadeIn(app), FadeIn(mdl), GrowArrow(am), FadeIn(pr), FadeIn(cap), rt=1.0)
        for i, (lab, col, near, pos) in enumerate(boxes, start=1):
            b = node(lab, col, w=3.6, size=26).move_to(pos)
            ln = link(near, b) if i in (1, 3) else link(b, near) if i == 5 else link(near, b)
            nc = T(maps[i], 34, GOLD).to_edge(DOWN, buff=0.5)
            self.go(s, i, FadeIn(b, shift=UP * 0.1), GrowArrow(ln), ReplacementTransform(cap, nc), rt=0.9)
            cap = nc
        self.close(s)

        # 6 · Where the picture breaks
        s = "break"; self.title(6, "Where the picture breaks")
        hd = T("where the picture breaks", 36, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        l1 = VGroup(T("a new hire learns each day", 30, DIM), T("the model: your chats change nothing", 30, RED)).arrange(RIGHT, buff=0.8).shift(UP * 1.0)
        self.go(s, 1, FadeIn(l1[0]))
        self.play(FadeIn(l1[1]), run_time=0.6)
        mdl, app, tool = node("the model", VIOLET, w=2.3), node("your code", BLUE, w=2.3), node("tool", GREEN, w=1.6)
        row = VGroup(mdl, app, tool).arrange(RIGHT, buff=1.3).shift(DOWN * 0.5)
        ra = VGroup(arrow(mdl, app), arrow(app, tool))
        asks = T("asks", 26, DIM).next_to(ra[0], UP, buff=0.1)
        acts = T("acts", 26, DIM).next_to(ra[1], UP, buff=0.1)
        self.go(s, 2, FadeIn(row), GrowArrow(ra[0]), GrowArrow(ra[1]), FadeIn(asks), FadeIn(acts), rt=1.0)
        cw = Tex(r"your code: permissions $\cdot$ input checks $\cdot$ logs", font_size=32, color=GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(cw), app[0].animate.set_stroke(GREEN))
        self.close(s)

        # 7 · Build up in order
        s = "order"; self.title(7, "Build up in order")
        layers = VGroup(*[node(t, c, w=6.4, h=0.7, size=28) for t, c in [
            ("4 · Fine-tuning: when nothing else works", RED), ("3 · Tools: when it must act", GREEN),
            ("2 · RAG: when it lacks facts", GOLD), ("1 · One clear prompt + 20 test cases", BLUE)]]).arrange(DOWN, buff=0.18).shift(LEFT * 1.6 + DOWN * 0.1)
        fancy = T("fanciest first: an agent, a framework, fine-tuning", 30, RED).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(layers), FadeIn(fancy), rt=1.0)
        self.play(Indicate(layers[0], color=RED), run_time=0.8)
        lost = T("weeks lost, and no eval set to tell", 30, RED).next_to(fancy, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(lost))
        up = Arrow(layers.get_corner(DR) + RIGHT * 0.5, layers.get_corner(UR) + RIGHT * 0.5, buff=0, stroke_width=5, color=GREEN)
        self.go(s, 2, FadeOut(fancy), FadeOut(lost), GrowArrow(up), layers[3][0].animate.set_fill(BLUE, 0.4), rt=1.0)
        self.go(s, 3, layers[2][0].animate.set_fill(GOLD, 0.4), rt=0.6)
        self.wait(0.8)
        self.play(layers[1][0].animate.set_fill(GREEN, 0.4), run_time=0.6)
        self.go(s, 4, layers[0][0].animate.set_fill(RED, 0.4), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why is most of the job everything around the model?", 36).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q), rt=1.0)
        why = T("it forgets, it can be wrong, it cannot act alone", 32, RED).shift(UP * 0.8)
        self.go(s, 1, FadeIn(why, shift=UP * 0.1))
        jobs = Tex(r"feed it $\cdot$ let it act $\cdot$ check it $\cdot$ run it", font_size=36, color=VIOLET).next_to(why, DOWN, buff=0.6)
        self.go(s, 2, Write(jobs))
        m = T("The model is one part. The product is everything around it.", 36, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(m), rt=1.2)
        nx = T("Next: how a model writes, one token at a time.", 32, DIM).move_to(DOWN * 0.8)
        self.go(s, 4, FadeOut(VGroup(q, why, jobs)), m.animate.move_to(UP * 0.4), FadeIn(nx, shift=UP * 0.1), rt=1.0)
        self.close(s)
        self.until(TL["duration"])
