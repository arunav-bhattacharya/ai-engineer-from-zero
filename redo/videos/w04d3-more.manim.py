"""3Blue1Brown-style twin of "Steps first, or several tries" (w04d3-more), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d3-more.timeline.json manim -r 2560,1440 --fps 30 w04d3-more.manim.py StepsOrTries"""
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


class StepsOrTries(Scene):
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
        a = T("No thinking of its own? Ask for steps in the prompt.", 32, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(a))
        out = VGroup(node("answer: $25", GOLD, w=3.0, h=0.8), node("steps ...", VIOLET, w=4.0, h=0.8)).arrange(RIGHT, buff=0.1).shift(UP * 0.4)
        lab = T("answer first, steps after", 26, DIM).next_to(out, DOWN, buff=0.25)
        q = T("Do those steps help the answer?", 38, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(out), FadeIn(lab), rt=0.6, tail=0.7)
        self.play(Write(q), run_time=0.7)
        self.close(s)

        # 2 · Reasoning first
        s = "order"; self.title(2, "Reasoning first")
        out = VGroup(node("answer: $25", GOLD, w=3.0, h=0.8), node("steps: they only defend it", RED, w=4.6, h=0.8)).arrange(RIGHT, buff=0.1).shift(UP * 2.0)
        ar = Arrow(LEFT * 3.5, RIGHT * 3.5, color=DIM, stroke_width=3).next_to(out, UP, buff=0.15)
        lr = T("left to right: the answer is already fixed", 24, DIM).next_to(ar, UP, buff=0.05)
        self.go(s, 0, FadeIn(out), GrowArrow(ar), FadeIn(lr))
        good = VGroup(node("think it through ...", VIOLET, w=4.6, h=0.8), node("<tt>&lt;answer&gt;</tt>$25<tt>&lt;/answer&gt;</tt>", GREEN, w=4.0, h=0.8)).arrange(RIGHT, buff=0.1).shift(UP * 0.2)
        self.go(s, 1, FadeIn(good))
        p = T("code parses only the answer; nobody sees the steps", 28, GREEN).next_to(good, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(p))
        js = T('<tt>\\{"reasoning": "...", "fee": 25\\}</tt>'.replace("\\", ""), 30, BLUE).shift(DOWN * 1.6)
        jl = T("JSON: the reasoning field first", 26, BLUE).next_to(js, DOWN, buff=0.2)
        self.go(s, 3, FadeIn(js), FadeIn(jl))
        self.close(s)

        # 3 · The Wharton study
        s = "wharton"; self.title(3, "The Wharton study")
        h = T("Wharton: 198 hard science questions, 25 runs each", 30, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        a = VGroup(T("no built-in reasoning:", 28, INK), T("+11.7\\% and +13.5\\%".replace("\\", ""), 30, GREEN)).arrange(RIGHT, buff=0.3).shift(UP * 1.2)
        self.go(s, 1, FadeIn(a))
        b = VGroup(T("less consistent", 28, RED), T("35\\% to 600\\% longer calls".replace("\\", ""), 28, RED)).arrange(RIGHT, buff=0.8).shift(UP * 0.2)
        self.go(s, 2, FadeIn(b))
        c = VGroup(T("reasoning models: about +3\\% or less; one lost 3.3\\%".replace("\\", ""), 28, GOLD), T("“Chain of thought is not universally optimal.”", 30, VIOLET)).arrange(DOWN, buff=0.3).shift(DOWN * 1.3)
        self.go(s, 3, FadeIn(c[0]), rt=0.5, tail=0.7)
        self.play(Write(c[1]), run_time=0.7)
        self.close(s)

        # 4 · Test-time compute
        s = "compute"; self.title(4, "Test-time compute")
        nm = T("test-time compute: work at answer time, after training", 32, VIOLET).shift(UP * 2.2)
        self.go(s, 0, Write(nm))
        lng = node("effort: one longer chain of thought", GOLD, w=6.0).shift(UP * 0.6)
        self.go(s, 1, FadeIn(lng))
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 1, 0.5], x_length=4.5, y_length=2.0, tips=False, axis_config={"color": DIM}).shift(DOWN * 1.4)
        cv = ax.plot(lambda x: 0.85 - 0.15 * x, color=RED)
        xl = T("longer reasoning", 22, DIM).next_to(ax, DOWN, buff=0.1); yl = T("accuracy", 22, DIM).next_to(ax, LEFT, buff=0.1)
        tx = T("counting with distracting details", 24, RED).next_to(ax, RIGHT, buff=0.4)
        self.go(s, 2, Create(ax), Create(cv), FadeIn(xl), FadeIn(yl), FadeIn(tx), rt=1.0)
        self.close(s)

        # 5 · Five clerks
        s = "clerks"; self.title(5, "Five clerks")
        ck = VGroup(*[person(GOLD) for _ in range(5)]).arrange(RIGHT, buff=1.2).shift(UP * 1.4)
        self.go(s, 0, LaggedStart(*[FadeIn(c) for c in ck], lag_ratio=0.2), rt=1.0)
        ans = VGroup(*[T(a, 28, GREEN if a == "$25" else RED).next_to(c, DOWN, buff=0.2) for a, c in zip(["$25", "$25", "$35", "$25", "$25"], ck)])
        vote = T("4 to 1: trust $25", 30, GREEN).next_to(ans, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(ans), rt=0.6, tail=0.5)
        self.play(FadeIn(vote), run_time=0.5)
        mp = T("each clerk = one run, with some randomness    the count = a vote", 28, VIOLET).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(mp))
        sc = T("self-consistency: ask N times, take the majority", 30, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(sc))
        self.close(s)

        # 6 · Several tries
        s = "tries"; self.title(6, "Several tries")
        w = T("Wang and colleagues: self-consistency +17.9 points on school math", 28, GREEN).shift(UP * 2.4)
        self.go(s, 0, FadeIn(w))
        cand = VGroup(*[node(f"answer {i}", BLUE, w=1.9, h=0.6, size=22) for i in range(1, 5)]).arrange(DOWN, buff=0.15).shift(LEFT * 4.6 + DOWN * 0.2)
        sc = card(["<b>scorer</b>", "code, reward model,", "or a judge"], GOLD, 24).shift(LEFT * 1.5 + DOWN * 0.2)
        sl = VGroup()
        ars = VGroup(*[arrow(c, sc) for c in cand])
        bn = T("best-of-N", 28, BLUE).next_to(cand, UP, buff=0.25)
        self.go(s, 1, FadeIn(cand), FadeIn(bn), Create(ars), FadeIn(sc), FadeIn(sl), rt=1.0)
        root = Dot(RIGHT * 2.8 + UP * 1.0, color=VIOLET)
        kids = VGroup(*[Dot(RIGHT * (1.8 + i) + UP * 0.0, color=VIOLET) for i in range(3)])
        gk = VGroup(*[Dot(RIGHT * (2.3 + 0.5 * i) + DOWN * 1.0, color=VIOLET) for i in range(2)])
        edges = VGroup(*[Line(root.get_center(), k.get_center(), color=DIM) for k in kids], *[Line(kids[1].get_center(), g.get_center(), color=DIM) for g in gk])
        kids[0].set_color(RED); kids[2].set_color(RED)
        tl = T("tree of thoughts", 28, VIOLET).next_to(root, UP, buff=0.25)
        self.go(s, 2, FadeIn(root), FadeIn(kids), FadeIn(gk), Create(edges), FadeIn(tl), rt=1.0)
        r = T("Game of 24 with GPT-4: chain of thought 4\\%, tree 74\\%".replace("\\", ""), 28, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(r))
        self.close(s)

        # 7 · When tries pay off
        s = "when"; self.title(7, "When tries pay off")
        ok = rows([("a short answer to compare: a number or a label", GREEN), ("a cheap, reliable check (code beats a judge)", GREEN), ("a wrong answer costs more than N calls", GREEN)], 28, 0.3).shift(UP * 1.0)
        self.go(s, 0, FadeIn(ok[0]))
        self.go(s, 1, FadeIn(ok[1]), rt=0.5, tail=0.5)
        self.play(FadeIn(ok[2]), run_time=0.5)
        no = rows([("waste on lookups and simple labels", RED), ("N tries ≈ N times the tokens; Claude gives one answer per call, so you loop", RED)], 26, 0.2).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(no))
        self.close(s)

        # 8 · The limit
        s = "limit"; self.title(8, "The limit")
        ax = Axes(x_range=[0, 10, 1], y_range=[0, 1, 0.5], x_length=7.0, y_length=2.6, tips=False, axis_config={"color": DIM}).shift(UP * 0.4)
        c1 = ax.plot(lambda x: 1 - 0.85 * np.exp(-0.45 * x), color=GREEN)
        c2 = ax.plot(lambda x: 0.55 - 0.35 * np.exp(-1.2 * x), color=GOLD)
        l1 = T("one sample is right", 24, GREEN).next_to(ax.c2p(10, 1), RIGHT, buff=0.2)
        l2 = T("the vote picks it", 24, GOLD).next_to(ax.c2p(10, 0.55), RIGHT, buff=0.2)
        xl = T("samples", 22, DIM).next_to(ax, DOWN, buff=0.1)
        b = T("Brown and colleagues", 26, DIM).next_to(ax, UP, buff=0.2)
        self.go(s, 0, FadeIn(b), Create(ax), FadeIn(xl), Create(c1), FadeIn(l1), rt=1.0)
        hd = T("the hard part is the pick: no gain after a few hundred samples", 26, GOLD).next_to(ax, DOWN, buff=0.5)
        self.go(s, 1, Create(c2), FadeIn(l2), FadeIn(hd), rt=0.8)
        sg = T("Only 3 of 5 agree? Send the case to a person.", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(sg))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("Reasoning first, answer last.", 40, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        r = T("Several tries only when a check is cheap, and a wrong answer is costly.", 30, GOLD).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(r))
        nx = T("Next: do the written steps tell you why?", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
