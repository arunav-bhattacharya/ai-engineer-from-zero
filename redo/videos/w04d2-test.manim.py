"""3Blue1Brown-style twin of "How many examples? Run a small test" (w04d2-test), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d2-test.timeline.json manim -r 2560,1440 --fps 30 w04d2-test.manim.py HowManyExamples"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class HowManyExamples(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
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
        q = T("How many examples do you need?", 42).shift(UP * 2.0)
        self.go(s, 0, Write(q))
        a = node("Anthropic: 3 to 5", GREEN, w=4.4); b = node("DeepSeek-R1 paper: examples hurt", RED, w=5.8)
        VGroup(a, b).arrange(RIGHT, buff=0.8).shift(UP * 0.2)
        self.go(s, 1, FadeIn(a), rt=0.5, tail=0.5)
        self.play(FadeIn(b), run_time=0.5)
        w = T("Who is right?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 2, Write(w))
        self.close(s)

        # 2 · The advice
        s = "sources"; self.title(2, "The advice")
        src = [("Anthropic", "3 to 5 examples, for best results", GREEN), ("OpenAI, reasoning models", "often none: try zero-shot first", BLUE),
               ("GPT-6 guide", "only for a product requirement or a measured gap", BLUE), ("DeepSeek-R1 paper", "few-shot degrades it: describe the task", RED),
               ("Eugene Yan", "at least a dozen; match the production mix", GOLD)]
        rws = VGroup(*[VGroup(T(f"<b>{n}</b>", 26, c), T(t, 26)).arrange(RIGHT, buff=0.4) for n, t, c in src]).arrange(DOWN, aligned_edge=LEFT, buff=0.38).shift(DOWN * 0.1)
        for k in range(5):
            self.go(s, k, FadeIn(rws[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 3 · Why they disagree
        s = "why"; self.title(3, "Why they disagree")
        h = T("Different models, different tasks.", 38).shift(UP * 2.2)
        self.go(s, 0, Write(h))
        r = VGroup(node("OpenAI, reasoning models", RED, w=4.6), node("DeepSeek-R1", RED, w=4.6)).arrange(RIGHT, buff=0.8).shift(UP * 0.5)
        rl = T("both warnings: reasoning models", 30, RED).next_to(r, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(r), FadeIn(rl))
        t = node("A small test can tell you: about 20 minutes", GREEN, w=7.5).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(t, shift=UP * 0.2))
        self.close(s)

        # 4 · Split first
        s = "split"; self.title(4, "Split first")
        labs = VGroup(*[node(t, c, w=2.6, h=0.55, size=22) for t, c in [("wrong amount", GOLD), ("cancelled service", BLUE), ("...", VIOLET), ("other", DIM)]]).arrange(RIGHT, buff=0.25).shift(UP * 2.2)
        self.go(s, 0, FadeIn(labs))
        msgs = VGroup(*[Square(0.38, color=INK, fill_opacity=0.25, stroke_width=1.5) for _ in range(24)]).arrange_in_grid(3, 8, buff=0.12).shift(UP * 0.4)
        ml = T("24 labeled messages", 26, DIM).next_to(msgs, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(msgs), FadeIn(ml), rt=0.5, tail=1.0)
        pool = msgs[:8]; test = msgs[8:]
        self.play(pool.animate.arrange_in_grid(2, 4, buff=0.12).shift(LEFT * 3.6 + DOWN * 1.4).set_color(BLUE),
                  test.animate.arrange_in_grid(2, 8, buff=0.12).shift(RIGHT * 2.4 + DOWN * 1.4).set_color(GOLD), FadeOut(ml), run_time=1.0)
        pl = T("example pool: 8", 26, BLUE).next_to(pool, DOWN, buff=0.2)
        tl = T("test set: 16", 26, GOLD).next_to(test, DOWN, buff=0.2)
        self.add(pl, tl)
        wall = DashedLine(UP * 0.3, DOWN * 2.5, color=RED).shift(LEFT * 1.6 + DOWN * 0.2)
        nl = T("no test answer leaks into the prompt", 26, RED).to_edge(DOWN, buff=0.2)
        self.go(s, 2, Create(wall), FadeIn(nl))
        self.close(s)

        # 5 · Make a guess
        s = "zero"; self.title(5, "Make a guess")
        grid = VGroup(*[Square(0.5, stroke_width=2, color=GREEN if i not in (3, 7, 10, 14) else RED, fill_opacity=0.3) for i in range(16)]).arrange_in_grid(2, 8, buff=0.12).shift(UP * 1.6)
        sc = T("zero-shot: 12 of 16", 34, GOLD).next_to(grid, DOWN, buff=0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.05), FadeIn(sc), rt=1.0)
        miss = VGroup(*[T("“I was charged after I cancelled.”", 26, RED) for _ in range(3)]).arrange(DOWN, buff=0.12).shift(DOWN * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(m) for m in miss], lag_ratio=0.3), rt=1.0)
        g = T("Why wrong?", 34, VIOLET).next_to(miss, RIGHT, buff=0.6)
        self.go(s, 2, FadeIn(g))
        a = T("They mention an amount → tagged “wrong amount”.", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeOut(g), Write(a))
        self.close(s)

        # 6 · Aim the examples
        s = "aim"; self.title(6, "Aim the examples")
        h = T("3 examples from the pool, aimed at that confusion", 32).shift(UP * 2.2)
        self.go(s, 0, Write(h))
        ex = VGroup(node("cancelled service, mentions an amount", BLUE, w=7.0, size=26), node("a real wrong amount", GOLD, w=7.0, size=26), node("other", DIM, w=7.0, size=26)).arrange(DOWN, buff=0.25).shift(DOWN * 0.1)
        self.go(s, 1, LaggedStart(*[FadeIn(e, shift=RIGHT * 0.2) for e in ex], lag_ratio=0.4), rt=1.4)
        n = T("one example per confusing label: no label dominates", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n))
        self.close(s)

        # 7 · Few-shot
        s = "few"; self.title(7, "Few-shot")
        same = T("the same 16 messages, model and rules", 28, DIM).shift(UP * 2.4)
        bs, ls = bars([12, 15], [GOLD, GREEN], ["zero-shot: 12/16", "few-shot: 15/16"], maxh=2.4, w=1.4, buff=1.6)
        VGroup(bs, ls).shift(LEFT * 3.0 + DOWN * 0.3)
        self.go(s, 0, FadeIn(same), FadeIn(bs), FadeIn(ls))
        fx = VGroup(T("3 targeted misses: fixed", 28, GREEN), T("nothing that was right broke", 28, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 3.0 + UP * 0.8)
        self.go(s, 1, FadeIn(fx))
        cost = VGroup(T("+ about 120 input tokens per call", 28, GOLD), T("small cost: keep them, save a new version", 28, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).next_to(fx, DOWN, buff=0.6).align_to(fx, LEFT)
        self.go(s, 2, FadeIn(cost))
        self.close(s)

        # 8 · Noise
        s = "noise"; self.title(8, "Noise")
        nl = NumberLine(x_range=[0, 100, 5], length=10, color=DIM, include_numbers=False).shift(UP * 0.8)
        ticks = VGroup(*[T(str(v), 22, DIM).next_to(nl.n2p(v), DOWN, buff=0.15) for v in [0, 50, 100]])
        lab = T("20 test cases: one case = 5 points", 30, GOLD).next_to(nl, UP, buff=0.5)
        d = Dot(nl.n2p(75), color=GOLD, radius=0.12)
        self.go(s, 0, Create(nl), FadeIn(ticks), FadeIn(lab), FadeIn(d), rt=0.8, tail=0.6)
        self.play(d.animate.move_to(nl.n2p(80)), run_time=0.6)
        n2 = T("A gap of 1 or 2 cases can be noise: run each prompt twice.", 30).shift(DOWN * 0.8)
        self.go(s, 1, Write(n2))
        n3 = T("A new model? Run both prompts again.", 30, VIOLET).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(n3))
        self.close(s)

        # 9 · Dynamic few-shot
        s = "dynamic"; self.title(9, "Dynamic few-shot")
        pool = VGroup(*[Dot(radius=0.08, color=BLUE).move_to([x, y, 0]) for x, y in [(-5.4, 1.2), (-4.6, 0.4), (-5.0, -0.5), (-3.8, 1.0), (-4.0, -0.2), (-3.2, 0.2), (-5.6, 0.0), (-3.5, -0.8)]])
        box = SurroundingRectangle(pool, color=DIM, buff=0.3, corner_radius=0.1)
        pl = T("pool, embedded once", 24, DIM).next_to(box, UP, buff=0.15)
        h = T("the most similar labeled examples, per input", 30, GOLD).shift(UP * 2.4 + RIGHT * 1.5)
        self.go(s, 0, FadeIn(h), FadeIn(box), FadeIn(pool), FadeIn(pl))
        inp = Star(5, outer_radius=0.15, color=GOLD, fill_opacity=1).move_to([-4.2, 0.5, 0])
        near = VGroup(*[Line(inp.get_center(), pool[i].get_center(), color=GOLD, stroke_width=2) for i in (1, 3, 4)])
        prm = node("prompt + 3 closest", GOLD, w=3.2).shift(RIGHT * 1.0 + UP * 0.3)
        self.go(s, 1, FadeIn(inp), Create(near), rt=0.6, tail=0.6)
        self.play(FadeIn(prm), GrowArrow(arrow(box, prm)), run_time=0.6)
        bs, ls = bars([0.74, 0.94], [DIM, GREEN], ["simple: 0.74", "5 retrieved: 0.94"], maxh=2.0, w=1.2, buff=1.0)
        VGroup(bs, ls).shift(RIGHT * 4.6 + DOWN * 1.0)
        g = T("Anthropic guide, 68 test tickets", 22, DIM).next_to(ls, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(bs), FadeIn(ls), FadeIn(g))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("Who is right? Your own test, on your own model.", 38, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["split first", "read the misses", "keep what fixes them"], [BLUE, RED, GREEN], w=3.0, buff=0.8)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: models that think before they answer", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
