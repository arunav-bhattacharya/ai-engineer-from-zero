"""3Blue1Brown-style twin of "Two layers of I do not know" (w05d7-refuse), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d7-refuse.timeline.json manim -r 2560,1440 --fps 30 w05d7-refuse.manim.py TwoRefusals"""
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


class TwoRefusals(Scene):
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

    def scores(self, vals, color=BLUE, shift=ORIGIN, th=0.5, h=5.0):
        bs = VGroup(*[Rectangle(width=0.5, height=v * h, stroke_width=0, fill_color=color, fill_opacity=0.8) for v in vals]).arrange(RIGHT, buff=0.18, aligned_edge=DOWN).shift(shift)
        y = bs.get_bottom()[1] + th * h
        line = DashedLine([bs.get_left()[0] - 0.3, y, 0], [bs.get_right()[0] + 0.3, y, 0], color=GOLD)
        lab = T("minimum score", 22, GOLD).next_to(line, UP, buff=0.08).align_to(line, RIGHT)
        return bs, line, lab

    def construct(self):
        IDK = "“I do not know.”"

        # 1 · The World Cup
        s = "ask"; self.title(1, "The World Cup")
        p = VGroup(person(GOLD), T("“Who won the 1998 World Cup?”", 26, GOLD)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 0.8)
        self.go(s, 0, FadeIn(p))
        bot = VGroup(node("help bot", BLUE, w=2.2), T(IDK, 28, GREEN)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.4 + UP * 0.8)
        q = T("Who refused: your code, or the model?", 32, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(bot), FadeIn(q))
        self.close(s)

        # 2 · Your code refused
        s = "code"; self.title(2, "Your code refused")
        bs, ln, lb = self.scores([0.31, 0.28, 0.27, 0.25, 0.22, 0.2, 0.18], RED, LEFT * 3.6 + DOWN * 0.8)
        nl = T("no chunk passes", 24, RED).next_to(bs, DOWN, buff=0.25)
        self.go(s, 0, GrowFromEdge(bs, DOWN), Create(ln), FadeIn(lb), FadeIn(nl), rt=0.9)
        ans = card(["<b>answer()</b>", "returns " + IDK, "and hits = [ ]"], GREEN, 26).shift(RIGHT * 2.6 + UP * 1.0)
        md = node("the model", DIM, w=2.4).shift(RIGHT * 2.6 + DOWN * 1.2).set_opacity(0.45)
        nc = T("✗ no call at all", 24, RED).next_to(md, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ans), FadeIn(md), FadeIn(nc))
        cc = T("layer 1: cheap, and certain", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(cc))
        self.close(s)

        # 3 · A near miss
        s = "near"; self.title(3, "A near miss")
        p = VGroup(person(GOLD), T("“Does Acme BillPay accept Bitcoin?”", 26, GOLD)).arrange(RIGHT, buff=0.3).move_to([-2.0, 2.2, 0])
        self.go(s, 0, FadeIn(p))
        bs, ln, lb = self.scores([0.54, 0.4, 0.36, 0.33, 0.3], BLUE, LEFT * 2.6 + DOWN * 1.4)
        bs[0].set_fill(GREEN)
        ch = node("payment methods", GREEN, w=2.8, size=24).shift(RIGHT * 4.0 + UP * 0.6)
        a1 = arrow(bs, ch)
        jl = T("just above the threshold", 22, GREEN).next_to(bs, DOWN, buff=0.25)
        self.go(s, 1, GrowFromEdge(bs, DOWN), Create(ln), FadeIn(lb), FadeIn(jl), FadeIn(ch), Create(a1), rt=1.0)
        md = node("the model", VIOLET, w=2.4).shift(RIGHT * 4.0 + DOWN * 1.2)
        a2 = arrow(ch, md)
        rf = T(IDK + "  layer 2", 26, GREEN).next_to(md, DOWN, buff=0.25)
        nh = T("no answer in the chunk", 22, DIM).next_to(ch, UP, buff=0.15)
        self.go(s, 2, FadeIn(nh), Create(a2), FadeIn(md), FadeIn(rf))
        self.close(s)

        # 4 · The binder
        s = "binder"; self.title(4, "The binder")
        c1 = VGroup(person(BLUE), T("colleague: no matching tab", 22, BLUE)).arrange(DOWN, buff=0.15).shift(LEFT * 4.6 + UP * 1.4)
        fd = node("front desk: " + IDK, GREEN, w=3.6, size=22, h=0.7).shift(LEFT * 0.4 + UP * 1.6)
        self.go(s, 0, FadeIn(c1), FadeIn(fd), Create(arrow(c1, fd)))
        c2 = VGroup(person(BLUE), T("a tab that is close, but wrong", 22, BLUE)).arrange(DOWN, buff=0.15).shift(LEFT * 4.6 + DOWN * 0.9)
        ag = VGroup(person(VIOLET), T("the agent reads it, and says so", 22, VIOLET)).arrange(DOWN, buff=0.15).shift(LEFT * 0.4 + DOWN * 0.9)
        self.go(s, 1, FadeIn(c2), FadeIn(ag), Create(arrow(c2, ag)))
        mp = VGroup(T("no tab = the threshold in code", 24, VIOLET), T("agent with a wrong tab = the model", 24, VIOLET)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 4.2 + UP * 0.4)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: the bot trusts whatever the index holds. Run ingest again when docs change.", 24, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 5 · Why refuse in code
        s = "why"; self.title(5, "Why refuse in code")
        a = card(["<b>no layer 1</b>", "a small model answers the World Cup question", "from AutoPay chunks, or from memory"], RED, 26).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        b = T("and the answer looks as if your docs said it", 28, RED).next_to(a, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(b))
        c = T("Small local models follow the rule less reliably. Guesses? Try the provider set to Claude.", 24, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(c))
        self.close(s)

        # 6 · One sentence
        s = "same"; self.title(6, "One sentence")
        l1 = node("layer 1: code", GREEN, w=2.8).shift(LEFT * 4.0 + UP * 1.6)
        l2 = node("layer 2: model", VIOLET, w=2.8).shift(LEFT * 4.0 + DOWN * 0.0)
        sen = node(IDK, GOLD, w=3.2).shift(UP * 0.8)
        cnt = node("count refusals", BLUE, w=2.8).shift(RIGHT * 4.2 + UP * 0.8)
        self.go(s, 0, FadeIn(l1), FadeIn(l2), FadeIn(sen), FadeIn(cnt), Create(arrow(l1, sen)), Create(arrow(l2, sen)), Create(arrow(sen, cnt)))
        ec = T("like an error code in your payments API: a fixed, documented value", 26, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(ec))
        rl = T("Refuse in code when nothing passes. Let the model refuse near misses.", 26, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(rl))
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        a = T("The World Cup: your code refused, before any model call.", 32, GREEN).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a))
        bx = VGroup(node("nothing passes: refuse in code", GREEN, w=4.0, size=24), node("near miss: the model refuses", VIOLET, w=4.0, size=24)).arrange(RIGHT, buff=0.6)
        sm = T("the same sentence both times", 26, GOLD).next_to(bx, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(bx), FadeIn(sm))
        nx = T("Next: Switching models, and reading the smoke test", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
