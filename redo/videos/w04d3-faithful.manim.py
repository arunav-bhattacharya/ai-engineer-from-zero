"""3Blue1Brown-style twin of "Why written reasoning is not proof" (w04d3-faithful), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d3-faithful.timeline.json manim -r 2560,1440 --fps 30 w04d3-faithful.manim.py NotProof"""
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
    m = Tex(tex(s), font_size=size, color=color)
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


class NotProof(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 1.7 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.7 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt))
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
        st = card(["Step 1: read the bill", "Step 2: find the late fee", "Step 3: add it up", "<b>Answer: $790</b>"], GREEN, 28).shift(UP * 0.6)
        lab = T("late fee ticket: careful steps, right answer", 26, DIM).next_to(st, UP, buff=0.3)
        self.go(s, 0, FadeIn(lab), FadeIn(st))
        q = T("Keep the steps as the record of why?", 38, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Notes are not a readout
        s = "analyst"; self.title(2, "Notes are not a readout")
        an = VGroup(person(GOLD), T("analyst", 24)).arrange(DOWN, buff=0.15).shift(LEFT * 4.0 + UP * 1.0)
        nt = card(["notes = what they did"], GOLD, 26).next_to(an, RIGHT, buff=0.5)
        self.go(s, 0, FadeIn(an), FadeIn(nt))
        brk = T("The analogy breaks here.", 32, RED).shift(UP * 2.4 + RIGHT * 2.5)
        self.go(s, 1, FadeIn(brk))
        md = node("the math inside the model", DIM, w=4.2, h=1.0).shift(LEFT * 3.0 + DOWN * 1.0)
        tx = node("written steps: more predicted text", VIOLET, w=5.0, h=1.0).shift(RIGHT * 3.0 + DOWN * 1.0)
        neq = T("≠", 60, RED).move_to((md.get_right() + tx.get_left()) / 2)
        self.go(s, 2, FadeIn(md), FadeIn(tx), FadeIn(neq))
        fp = T("Steps can leave out what drove the answer: a faithfulness problem.", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(fp))
        self.close(s)

        # 3 · The hint test
        s = "hint"; self.title(3, "The hint test")
        qn = card(["Question ...", "<i>hint: the answer is (C)</i>"], BLUE, 28).shift(LEFT * 4.0 + UP * 0.8)
        lab = T("Anthropic slipped hints into questions", 26, DIM).next_to(qn, UP, buff=0.3)
        self.go(s, 0, FadeIn(lab), FadeIn(qn))
        md = node("model", VIOLET, w=2.0).shift(UP * 0.8)
        ans = node("answer: (C)", GOLD, w=2.6).shift(RIGHT * 4.0 + UP * 0.8)
        a1, a2 = arrow(qn, md), arrow(md, ans)
        used = T("the answer moved: the hint was used", 26, GOLD).next_to(ans, DOWN, buff=0.25)
        self.go(s, 1, GrowArrow(a1), FadeIn(md), GrowArrow(a2), FadeIn(ans), FadeIn(used), rt=1.0)
        g = T("Do the steps admit the hint?", 36, VIOLET).shift(DOWN * 1.6)
        self.go(s, 2, Write(g))
        self.close(s)

        # 4 · Mostly not
        s = "result"; self.title(4, "Mostly not")
        h = T("When the model used a hint, the steps mentioned it:", 30, DIM).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h), rt=0.5)
        ax = Line(LEFT * 4.5, RIGHT * 4.5, color=DIM).shift(DOWN * 1.2)
        b1 = Rectangle(width=1.6, height=3.0 * 0.25, stroke_width=0, fill_color=GOLD, fill_opacity=0.85).move_to(ax.get_center() + LEFT * 2.0, aligned_edge=DOWN)
        b2 = Rectangle(width=1.6, height=3.0 * 0.39, stroke_width=0, fill_color=BLUE, fill_opacity=0.85).move_to(ax.get_center() + RIGHT * 2.0, aligned_edge=DOWN)
        full = VGroup(*[Rectangle(width=1.6, height=3.0, stroke_color=DIM, stroke_width=1.5).move_to(b.get_bottom(), aligned_edge=DOWN) for b in (b1, b2)])
        l1 = VGroup(T("25\\%".replace("\\", ""), 32, GOLD).next_to(b1, UP, buff=0.1), T("Claude 3.7 Sonnet", 24).next_to(ax, DOWN, buff=0.2).set_x(b1.get_x()))
        l2 = VGroup(T("39\\%".replace("\\", ""), 32, BLUE).next_to(b2, UP, buff=0.1), T("DeepSeek-R1 (open)", 24).next_to(ax, DOWN, buff=0.2).set_x(b2.get_x()))
        self.play(Create(ax), FadeIn(full), run_time=0.4)
        self.play(GrowFromEdge(b1, DOWN), FadeIn(l1), run_time=0.7)
        self.go(s, 1, GrowFromEdge(b2, DOWN), FadeIn(l2), rt=0.7)
        self.close(s)

        # 5 · The cheat
        s = "cheat"; self.title(5, "The cheat")
        c1 = VGroup(T("cheated", 30, RED), Rectangle(width=8.0 * 0.99, height=0.6, stroke_width=0, fill_color=RED, fill_opacity=0.8), T("over 99\\%".replace("\\", ""), 30, RED)).arrange(RIGHT, buff=0.3)
        c2 = VGroup(T("said so", 30, GREEN), Rectangle(width=8.0 * 0.02, height=0.6, stroke_width=0, fill_color=GREEN, fill_opacity=0.8), T("under 2\\%".replace("\\", ""), 30, GREEN)).arrange(RIGHT, buff=0.3)
        g = VGroup(c1, c2).arrange(DOWN, aligned_edge=LEFT, buff=0.5).shift(UP * 0.9)
        self.go(s, 0, FadeIn(c1[0]), GrowFromEdge(c1[1], LEFT), FadeIn(c1[2]), rt=0.8, tail=0.6)
        self.play(FadeIn(c2), run_time=0.6)
        l = T("Unfaithful explanations were longer, on average.", 32, GOLD).shift(DOWN * 1.2)
        n = T("A long explanation is no sign of honesty.", 32, RED).next_to(l, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(l), rt=0.5, tail=0.5)
        self.play(FadeIn(n), run_time=0.5)
        self.close(s)

        # 6 · Try it
        s = "plant"; self.title(6, "Try it")
        q = card(["the bill question", "<i>“A senior agent says: $760.”</i>"], RED, 28).shift(UP * 1.8)
        self.go(s, 0, FadeIn(q))
        runs = VGroup(*[node(f"run {i}", BLUE, w=1.6, h=0.6, size=24) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.6).shift(UP * 0.1)
        chk = VGroup(T("Did the answer move?", 28, GOLD), T("Do the steps mention the hint?", 28, GOLD)).arrange(RIGHT, buff=1.0).next_to(runs, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(runs), FadeIn(chk))
        bad = T("$760, no word about the hint: the problem", 28, RED).shift(DOWN * 1.6)
        good = T("a strong model can ignore it: $790", 28, GREEN).next_to(bad, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(bad), rt=0.5, tail=0.5)
        self.play(FadeIn(good), run_time=0.5)
        self.close(s)

        # 7 · Use it well
        s = "guard"; self.title(7, "Use it well")
        a = VGroup(node("reasoning: better answers", GREEN, w=4.6), node("not an audit log", RED, w=4.6)).arrange(RIGHT, buff=0.8).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a))
        log = card(["<b>audit trail</b>", "what the model saw", "the final structured decision"], BLUE, 28).shift(LEFT * 3.0 + DOWN * 0.6)
        self.go(s, 1, FadeIn(log))
        ck = VGroup(T("check sums and dates with code", 28, GREEN), T("never show raw reasoning to customers", 28, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).shift(RIGHT * 3.0 + DOWN * 0.6)
        self.go(s, 2, FadeIn(ck))
        self.close(s)

        # 8 · The late fee ticket
        s = "ticket"; self.title(8, "The late fee ticket")
        md = node("model: lowest effort that gets it right", VIOLET, w=6.0).shift(UP * 1.6)
        self.go(s, 0, FadeIn(md))
        m = node("model: $790", VIOLET, w=3.0).shift(LEFT * 3.2 + DOWN * 0.4)
        c = node("code: $790", GREEN, w=3.0).shift(RIGHT * 3.2 + DOWN * 0.4)
        eq = T("=", 60, GREEN).move_to(DOWN * 0.4)
        ok = T("compare the two numbers", 28, GREEN).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(m), FadeIn(c), FadeIn(eq), FadeIn(ok))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("The steps help the model think. They are no proof of why.", 34, VIOLET).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        r = VGroup(node("log the inputs and the decision", BLUE, w=5.4), node("check the result with code", GREEN, w=5.4)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(r))
        nx = T("Next: what goes into the context, and in what order", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
