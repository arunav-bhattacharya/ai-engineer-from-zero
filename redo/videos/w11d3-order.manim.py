"""3Blue1Brown-style twin of "Fine-tune or not? The order of steps" (w11d3-order), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Sources from the lesson: the OpenAI fine-tuning guide, the Becker and Husain workshop (about 200 pairs, managers chose the model
about 2 to 1 in blind tests), Kyle Corbitt's talk, Hamel Husain on evals. The order: evals, prompt, RAG, fine-tune.
render: TIMELINE=.../w11d3-order.timeline.json manim -r 2560,1440 --fps 30 w11d3-order.manim.py OrderOfSteps"""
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


def steps4(w=3.0):
    return VGroup(*[node(t, c, w=w, h=0.8, size=26) for t, c in [("1. the eval set", GREEN), ("2. prompting", BLUE), ("3. RAG for facts", BLUE), ("4. fine-tune", VIOLET)]]).arrange(RIGHT, buff=0.3)




class OrderOfSteps(Scene):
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
        # 1 · Worth a fine-tune?
        s = "pickup"; self.title(1, "Worth a fine-tune?")
        m = T("Measure first. Train only for the gap that you found.", 34, GOLD).shift(UP * 1.4)
        q = T("When is a gap worth a fine-tune? What comes before it?", 32, VIOLET).shift(DOWN * 0.6)
        self.go(s, 0, Write(m), rt=1.0)
        self.mid(s, 0, 0.5, Write(q), rt=1.0)
        self.close(s)

        # 2 · The case for it
        s = "case"; self.title(2, "The case for it")
        h = T("The fine-tuning guide from OpenAI: the benefits", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(h), rt=0.9)
        r = rows([("more examples than fit in a prompt", GREEN), ("shorter prompts: less cost per call, and returns sooner", GREEN),
                  ("a smaller model: one narrow task", GREEN), ("Your examples train the model once, not in every request", GOLD)], 30, 0.35).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 3 · Signs that point to it
        s = "signs"; self.title(3, "Signs that point to it")
        h = T("Dan Becker and Hamel Husain: the signs", 30, DIM).shift(UP * 2.5)
        sg = VGroup(*[T(t, 28, INK) for t in ["the prompt keeps growing with if-then rules", "a narrow domain: a 7B model can win",
                                               "low latency, or data that must stay inside", "pairs of better and worse answers"]]).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(LEFT * 2.6 + UP * 0.5)
        self.go(s, 0, FadeIn(h), FadeIn(sg[0]), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(sg[1]), rt=0.5)
        self.go(s, 1, FadeIn(sg[2]), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(sg[3]), rt=0.5)
        pr = node("about 200 pairs", GOLD, w=3.2).shift(RIGHT * 4.2 + UP * 0.8)
        bs, ls = bars([2, 1], [VIOLET, DIM], ["the model", "human agents"], unit=0.7, w=0.9, buff=0.7, size=22)
        VGroup(bs, ls).next_to(pr, DOWN, buff=0.4)
        bt = T("blind tests: managers chose the model, about 2 to 1", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(pr), rt=0.5)
        self.mid(s, 2, 0.5, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), FadeIn(bt), rt=0.8)
        self.close(s)

        # 4 · Train on the docs?
        s = "break"; self.title(4, "Train on the docs?")
        docs = VGroup(*[Rectangle(width=0.9, height=1.2, color=BLUE, fill_opacity=0.15) for _ in range(5)]).arrange(RIGHT, buff=-0.5).shift(LEFT * 4.2 + UP * 0.8)
        dl = T("hundreds of pages of product documents", 24, BLUE).next_to(docs, DOWN, buff=0.25)
        m = node("the model", INK, w=2.4).shift(RIGHT * 1.0 + UP * 0.8)
        a = arrow(docs.get_right(), m.get_left(), DIM)
        h = T("The obvious plan: train on all of them", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), FadeIn(docs), FadeIn(dl), FadeIn(m), GrowArrow(a), rt=1.0)
        x = Cross(a, stroke_color=RED, stroke_width=5, scale_factor=0.3)
        n = T("Documents are not pairs of an input and an output", 28, RED).shift(DOWN * 0.8)
        self.go(s, 1, Create(x), FadeIn(n), rt=0.7)
        r = rows([("requirements that change often", RED), ("a broad scope: a general chatbot", RED)], 28, 0.2).next_to(n, DOWN, buff=0.4)
        self.mid(s, 1, 0.55, FadeIn(r), rt=0.6)
        self.close(s)

        # 5 · A checklist and a test
        s = "analogy"; self.title(5, "A checklist and a test")
        ag = VGroup(person(VIOLET, 0.32), T("the new support agent", 24, VIOLET)).arrange(DOWN, buff=0.12).shift(LEFT * 5.0 + UP * 0.9)
        b, ar = chain(["a clear checklist", "20 real tickets", "weeks of practice"], [BLUE, GREEN, VIOLET], w=3.0, buff=0.6)
        VGroup(b, ar).shift(RIGHT * 1.4 + UP * 0.9)
        self.go(s, 0, FadeIn(ag), FadeIn(b[0]), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(b[1]), GrowArrow(ar[0]), rt=0.6)
        mp = rows([("the checklist = the prompt", BLUE), ("the 20 tickets = the eval set", GREEN), ("the practice = the fine-tune", VIOLET)], 28, 0.2).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(b[2]), GrowArrow(ar[1]), LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.5), rt=1.6)
        p = T("practice only for a gap that the test showed", 28, GOLD).to_edge(DOWN, buff=0.45)
        self.mid(s, 1, 0.75, FadeIn(p), rt=0.5)
        self.close(s)

        # 6 · You probably do not need it
        s = "corbitt"; self.title(6, "You probably do not need it")
        h = T("Kyle Corbitt: you probably do not need fine-tuning", 32, GOLD).shift(UP * 2.3)
        p = node("a prompted model", BLUE, w=3.4).shift(LEFT * 3.6 + UP * 0.6)
        l = T("learn the real task and the real inputs first", 26, BLUE).next_to(p, DOWN, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(p), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(l), rt=0.5)
        lim = VGroup(*[node(t, RED, w=4.6, h=0.7, size=24) for t in ["cost too high at your volume", "latency too slow", "quality not consistent"]]).arrange(DOWN, buff=0.25).shift(RIGHT * 3.4 + DOWN * 0.2)
        fl = T("fine-tune only when a specific limit appears", 24, DIM).next_to(lim, UP, buff=0.25)
        self.go(s, 1, FadeIn(fl), rt=0.5)
        self.mid(s, 1, 0.35, FadeIn(lim[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(lim[1]), rt=0.4)
        self.mid(s, 1, 0.8, FadeIn(lim[2]), rt=0.4)
        self.close(s)

        # 7 · Make a guess
        s = "predict"; self.title(7, "Make a guess")
        st = steps4().shift(UP * 0.6)
        order = [st[2], st[0], st[3], st[1]]
        shuf = VGroup(*[o.copy() for o in order]).arrange(RIGHT, buff=0.3).shift(UP * 0.6)
        g = T("Pause and guess: which step comes first?", 32, VIOLET).shift(UP * 2.2)
        self.go(s, 0, FadeIn(shuf), Write(g), rt=1.0)
        hh = T("Hamel Husain: no eval system, no good fine-tune", 28, GOLD).shift(DOWN * 1.0)
        w = T("without evals: did the fine-tune help?", 28, RED).next_to(hh, DOWN, buff=0.3)
        self.go(s, 1, FadeOut(g), *[Transform(a, b) for a, b in zip(shuf, order)], rt=1.0)
        self.play(Indicate(shuf[1], color=GREEN), run_time=0.6)
        self.mid(s, 1, 0.3, FadeIn(hh), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(w), rt=0.5)
        self.close(s)

        # 8 · The order of steps
        s = "name"; self.title(8, "The order of steps")
        st = steps4(2.7)
        st.arrange(RIGHT, buff=0.45).shift(UP * 0.8)
        ars = VGroup(*[Arrow(st[i].get_right(), st[i + 1].get_left(), buff=0.05, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.4) for i in range(3)])
        h = T("The order of steps", 36, INK).shift(UP * 2.4)
        n1 = T("the eval set: as in Building a test set", 26, GREEN).shift(DOWN * 0.6)
        n2 = T("prompting also tests your evals", 26, BLUE).next_to(n1, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(h), FadeIn(st[0]), FadeIn(n1), rt=0.6)
        self.mid(s, 0, 0.55, GrowArrow(ars[0]), FadeIn(st[1]), FadeIn(n2), rt=0.6)
        self.go(s, 1, GrowArrow(ars[1]), FadeIn(st[2]), rt=0.5)
        self.mid(s, 1, 0.5, GrowArrow(ars[2]), FadeIn(st[3]), rt=0.5)
        self.close(s)

        # 9 · The hidden cost
        s = "guard"; self.title(9, "The hidden cost")
        h = T("The hidden cost: maintenance", 34, GOLD).shift(UP * 2.3)
        base = node("the base model", BLUE, w=3.4).shift(LEFT * 2.6 + UP * 0.2)
        ft = node("your fine-tune", VIOLET, w=3.4).shift(RIGHT * 2.6 + UP * 0.2)
        a = arrow(base.get_right(), ft.get_left())
        self.go(s, 0, Write(h), FadeIn(base), FadeIn(ft), GrowArrow(a), rt=1.0)
        rt_ = T("the base: retired", 28, RED).next_to(base, DOWN, buff=0.3)
        tr = T("you train again", 30, RED).next_to(ft, DOWN, buff=0.3)
        self.mid(s, 0, 0.55, base.animate.set_opacity(0.3), FadeIn(rt_), rt=0.6)
        self.mid(s, 0, 0.8, FadeIn(tr), rt=0.4)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        r = rows([("the evals show the gap", GREEN), ("the prompt and RAG cannot close it", GREEN), ("you have real pairs", GREEN)], 30, 0.25).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=1.6)
        m = T("Evals first, the prompt second, RAG third, training last", 32, GOLD).shift(DOWN * 0.6)
        n = T("Next: three narrow tasks, and where you can still train", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, Write(m), rt=1.0)
        self.mid(s, 1, 0.6, FadeIn(n), rt=0.5)
        self.close(s)
