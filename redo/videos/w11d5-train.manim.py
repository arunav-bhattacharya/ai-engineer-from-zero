"""3Blue1Brown-style twin of "Training an intent adapter on your Mac" (w11d5-train), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson (the story's numbers are made up): train loss near 0.01 after 600 steps; training rows 100%,
held-out rows 52%, prompted baseline 79%; 192 training rows in batches of 4 is 48 steps per pass, so 600 steps is
about 12 passes; validation loss is lowest near step 100 (about 2 epochs); one test row of 48 is about 2 points.
render: TIMELINE=.../w11d5-train.timeline.json manim -r 2560,1440 --fps 30 w11d5-train.manim.py TrainAdapter"""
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
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("≤", r"$\leq$"), ("≥", r"$\geq$")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > 13.0:  # never wider than the frame
        m.scale_to_fit_width(13.0)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    t = T(label, size)
    if t.width > w - 0.25:
        t.scale_to_fit_width(w - 0.25)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.1):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.3):  # items: (text, color)
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def code(lines, size=24, color=INK):
    return VGroup(*[T("<tt>" + l + "</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)


def bars(vals, colors, labels, unit=1.0, w=1.1, buff=0.9, size=26):  # bars standing on one base line
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, c, b in zip(labels, colors, bs)])
    return bs, ls


def person(color, r=0.28):
    h = Circle(radius=r, color=color, fill_opacity=0.3, stroke_width=3)
    b = Arc(radius=r * 1.6, start_angle=PI * 0.1, angle=PI * 0.8, color=color, stroke_width=3).next_to(h, DOWN, buff=0.08)
    return VGroup(h, b)


def curves(ax):
    tr = ax.plot(lambda x: 2.2 * np.exp(-x / 70) + 0.01, x_range=[0, 600], color=BLUE)
    va = ax.plot(lambda x: 0.55 + 1.65 * np.exp(-x / 40) + 0.0016 * max(0, x - 100) ** 1.0, x_range=[0, 600], color=GOLD)
    return tr, va




class TrainAdapter(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t = min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt)  # every line fully drawn by the scene end minus 1.6 s
        self.until(t)
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        m = node("2B model + LoRA adapter", BLUE, w=4.4).shift(UP * 1.6)
        self.go(s, 0, FadeIn(m), rt=0.6)
        g = T("train loss: 0.01", 40, GREEN).shift(UP * 0.1)
        st = T("after 600 steps", 26, DIM).next_to(g, DOWN, buff=0.2)
        self.go(s, 1, Write(g), FadeIn(st), rt=0.8)
        sh = T("Loss 0.01. Ship it!", 32, GOLD).shift(DOWN * 1.4)
        mu = T("made-up numbers", 22, DIM).next_to(sh, RIGHT, buff=0.4)
        self.go(s, 2, FadeIn(sh), rt=0.5)
        self.mid(s, 2, 0.65, FadeIn(mu), rt=0.4)
        q = T("What can a low train loss hide?", 32, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · The job you know
        s = "familiar"; self.title(2, "The job you know")
        fr = T("From the lesson: When fine-tuning is worth it", 28, DIM).shift(UP * 2.3)
        self.go(s, 0, FadeIn(fr), rt=0.5)
        md = node("the model", BLUE, w=2.6).shift(LEFT * 4.0 + UP * 0.8)
        lb = VGroup(*[RoundedRectangle(corner_radius=0.08, width=0.9, height=0.5, color=GOLD, fill_opacity=0.15) for _ in range(6)]).arrange(RIGHT, buff=0.12).shift(RIGHT * 2.6 + UP * 0.8)
        ll = T("six labels, such as late_fee", 24, GOLD).next_to(lb, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(md), FadeIn(lb), FadeIn(ll), Create(arrow(md.get_right(), lb.get_left())), rt=0.8)
        pr = T("110 tokens of rules, every call", 28, RED).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(pr), rt=0.5)
        ad = T("the adapter: a prompt of one line", 28, GREEN).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(ad), rt=0.5)
        self.close(s)

        # 3 · Train longer?
        s = "break"; self.title(3, "Train longer?")
        h = T("Train longer: more steps, lower loss", 30, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.8)
        bs, ls = bars([4.0, 2.08, 3.16], [BLUE, RED, DIM], ["training rows", "held-out rows", "prompted baseline"], unit=1.0, w=1.4, buff=1.8, size=24)
        VGroup(bs, ls).shift(DOWN * 0.5)
        vs = VGroup(*[T(v, 28, c).next_to(bs[i], UP, buff=0.15) for i, (v, c) in enumerate([("100%", BLUE), ("52%", RED), ("79%", DIM)])])
        self.go(s, 1, FadeIn(ls[0]), GrowFromEdge(bs[0], DOWN), FadeIn(vs[0]), rt=0.6)
        self.go(s, 2, FadeIn(ls[1]), GrowFromEdge(bs[1], DOWN), FadeIn(vs[1]), rt=0.6)
        self.go(s, 3, FadeIn(ls[2]), GrowFromEdge(bs[2], DOWN), FadeIn(vs[2]), rt=0.6)
        self.close(s)

        # 4 · A new clerk
        s = "analogy"; self.title(4, "A new clerk")
        ck = person(GOLD, 0.32).shift(UP * 1.6)
        tr = VGroup(*[Rectangle(width=0.8, height=0.35, color=GOLD) for _ in range(6)]).arrange(RIGHT, buff=0.1).next_to(ck, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(ck), FadeIn(tr), rt=0.6)
        pp = node("practice pile", BLUE, w=2.8, size=24).shift(LEFT * 4.6 + UP * 1.2)
        sp = node("spot check", VIOLET, w=2.8, size=24).shift(LEFT * 4.6 + DOWN * 0.2)
        sl = node("sealed pile", RED, w=2.8, size=24).shift(RIGHT * 4.6 + UP * 1.2)
        self.go(s, 1, FadeIn(pp), rt=0.4)
        self.mid(s, 1, 0.55, FadeIn(sp), rt=0.4)
        self.go(s, 2, FadeIn(sl), rt=0.4)
        m1 = T("= train set", 24, BLUE).next_to(pp, DOWN, buff=0.15).align_to(pp, LEFT)
        m2 = T("= validation set", 24, VIOLET).next_to(sp, DOWN, buff=0.15).align_to(sp, LEFT)
        m3 = T("= test set", 24, RED).next_to(sl, DOWN, buff=0.15)
        self.go(s, 3, FadeIn(m1), rt=0.3)
        self.mid(s, 3, 0.4, FadeIn(m2), rt=0.3)
        self.mid(s, 3, 0.75, FadeIn(m3), rt=0.3)
        d = T("drilled 12 times: memorized; new letters: wrong trays", 26, RED).shift(DOWN * 1.9)
        self.go(s, 4, FadeIn(d), rt=0.5)
        wb = T("Where it breaks: the model gives only the label", 26, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 5, FadeIn(wb), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        grid = VGroup(*[Square(0.2, color=BLUE, fill_opacity=0.5, stroke_width=1) for _ in range(192)]).arrange_in_grid(rows=4, cols=48, buff=0.04).shift(UP * 2.0)
        gl = T("192 training rows, batches of 4", 26, BLUE).next_to(grid, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(grid), FadeIn(gl), rt=0.7)
        col = SurroundingRectangle(VGroup(*[grid[i * 48] for i in range(4)]), color=GOLD, buff=0.03)
        self.mid(s, 0, 0.6, Create(col), rt=0.4)
        g = T("Pause: how many steps in one full pass?", 28, VIOLET).shift(DOWN * 0.1)
        self.go(s, 1, Write(g), rt=0.8)
        e = MathTex(r"192 \div 4 = 48 \text{ steps per pass}", font_size=40, color=GOLD).move_to(g)
        e2 = T("600 steps: about 12 passes", 28, RED).next_to(e, DOWN, buff=0.3)
        self.go(s, 2, FadeOut(g), FadeIn(e), rt=0.6)
        self.mid(s, 2, 0.6, FadeIn(e2), rt=0.4)
        ax = Axes(x_range=[0, 600, 100], y_range=[0, 2.4, 1], x_length=7.5, y_length=2.0, axis_config={"color": DIM, "include_tip": False}).shift(DOWN * 2.3 + LEFT * 0.6)
        tr, va = curves(ax)
        dot = Dot(ax.c2p(100, va.underlying_function(100)), color=GREEN)
        dl = T("step 100: lowest", 22, GREEN).next_to(dot, DOWN + RIGHT, buff=0.12)
        cl = T("after that: it climbs", 22, GOLD).next_to(ax.c2p(600, va.underlying_function(600)), RIGHT, buff=0.15)
        self.go(s, 3, FadeOut(e2), Create(ax), Create(tr), Create(va), rt=1.0)
        self.mid(s, 3, 0.5, FadeIn(dot), FadeIn(dl), rt=0.4)
        self.mid(s, 3, 0.7, FadeIn(cl), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        o = T("Overfitting: it memorizes the training rows", 32, RED).shift(UP * 2.2)
        self.go(s, 0, Write(o), rt=0.9)
        ep = T("epoch: one full pass over the data", 28, INK).shift(UP * 1.2)
        self.go(s, 1, FadeIn(ep), rt=0.5)
        ax = Axes(x_range=[0, 600, 100], y_range=[0, 2.4, 1], x_length=8, y_length=2.4, axis_config={"color": DIM, "include_tip": False}, x_axis_config={"include_numbers": True, "font_size": 20}).shift(DOWN * 1.3)
        tr, va = curves(ax)
        self.add(ax, tr, va)
        v1 = DashedLine(ax.c2p(100, 0), ax.c2p(100, 2.4), color=GREEN)
        v6 = DashedLine(ax.c2p(600, 0), ax.c2p(600, 2.4), color=RED)
        l1 = T("step 100", 22, GREEN).next_to(v1, UP, buff=0.1); l6 = T("step 600", 22, RED).next_to(v6, UP, buff=0.1)
        c = T("100 steps × batch 4: about 2 epochs", 26, GREEN).to_edge(DOWN, buff=0.25)
        self.go(s, 2, Create(v1), FadeIn(l1), Create(v6), FadeIn(l6), rt=0.6)
        self.mid(s, 2, 0.5, FadeIn(c), rt=0.5)
        self.close(s)

        # 7 · Three checks
        s = "guard"; self.title(7, "Three checks")
        h = T("Is the lowest validation loss the whole story? Not quite.", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        r = rows([("1. report test accuracy, scored once", INK), ("2. same template, thinking off", INK), ("3. the same rows as the baseline", INK)], 28, 0.35).shift(UP * 0.1)
        for i in range(3):
            self.go(s, i + 1, FadeIn(r[i]), rt=0.5)
        n = T("1 row = about 2 points: a gap of 1 or 2 rows is noise", 26, RED).to_edge(DOWN, buff=0.7)
        self.mid(s, 3, 0.55, FadeIn(n), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Train again: 100 steps. Score held-out rows only.", 30, GREEN).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a), rt=0.5)
        l = node("train loss: knows this pile", BLUE, w=4.6).shift(LEFT * 3.2 + UP * 0.4)
        rr = node("test score: can do the job", RED, w=4.6).shift(RIGHT * 3.2 + UP * 0.4)
        self.go(s, 1, FadeIn(l), rt=0.5)
        self.go(s, 2, FadeIn(rr), rt=0.5)
        n = T("Then: an honest score, and a served copy that matches", 28, VIOLET).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
