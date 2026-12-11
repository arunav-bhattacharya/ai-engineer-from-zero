"""3Blue1Brown-style twin of "Sources in, a safe way out, and checked quotes" (w04d6-ground), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d6-ground.timeline.json manim -r 2560,1440 --fps 30 w04d6-ground.manim.py GroundedAnswers"""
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


class GroundedAnswers(Scene):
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
        c = node("“If I pay at 11 pm, is it on time?”", BLUE, w=6.2).shift(UP * 1.8)
        self.go(s, 0, FadeIn(c))
        b = node("bot, no sources: “Yes, payments before midnight count.”", GOLD, w=8.0).shift(UP * 0.2)
        q = T("It sounds right. Is it true?", 38, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(b), rt=0.6, tail=0.7)
        self.play(Write(q), run_time=0.7)
        self.close(s)

        # 2 · The witness
        s = "witness"; self.title(2, "The witness")
        g = T("the model filled a gap with a likely rule", 28, RED).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g))
        inv = VGroup(person(GREEN), T("investigator", 22)).arrange(DOWN, buff=0.1).shift(LEFT * 4.6 + UP * 0.4)
        wit = VGroup(person(BLUE), T("witness", 22)).arrange(DOWN, buff=0.1).shift(RIGHT * 4.6 + UP * 0.4)
        say = card(["Answer only from these documents,", "and point to the line.", "“I do not know” is allowed."], GOLD, 24).shift(UP * 0.4)
        self.go(s, 1, FadeIn(inv), FadeIn(wit), FadeIn(say))
        mp = VGroup(*[T(x, 26, VIOLET) for x in ["witness = model", "documents = sources", "line = a quote", "investigator = your code"]]).arrange(RIGHT, buff=0.5).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mp))
        self.close(s)

        # 3 · Grounding
        s = "ground"; self.title(3, "Grounding")
        nm = T("grounding: give the facts, answer only from them (the idea under RAG)", 28, VIOLET).shift(UP * 2.4)
        self.go(s, 0, FadeIn(nm))
        src = card(['<tt>&lt;source id="P7"&gt;</tt>', "Payments after 8 pm post", "the next business day.", "<tt>&lt;/source&gt;</tt>"], BLUE, 26).shift(LEFT * 3.6 + DOWN * 0.1)
        ins = T("Answer only from the sources above.", 26, GREEN).next_to(src, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(src), FadeIn(ins))
        r = rows([("cite the source id for each claim", GOLD), ("on a conflict: prefer the newest policy", GOLD)], 26, 0.25).shift(RIGHT * 2.8 + UP * 0.9)
        self.go(s, 2, FadeIn(r))
        a = node("11 pm: posts the next business day [P7]", GREEN, w=6.0).shift(RIGHT * 2.6 + DOWN * 0.8)
        self.go(s, 3, FadeIn(a, shift=UP * 0.2))
        self.close(s)

        # 4 · A safe way out
        s = "out"; self.title(4, "A safe way out")
        a = T("Anthropic: permission to say “I do not know” can drastically reduce false information.", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        ph = node("“I do not have that information.”", GOLD, w=6.0).shift(UP * 1.0)
        pl = T("an exact phrase; say when to use it, and that it is allowed", 24, GOLD).next_to(ph, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ph), FadeIn(pl))
        cd, hm, lg = node("code spots it", BLUE, w=2.8), node("a human agent", GREEN, w=2.8), node("log: docs to write next", VIOLET, w=3.8)
        VGroup(cd, hm, lg).arrange(RIGHT, buff=0.8).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(cd), GrowArrow(arrow(cd, hm)), FadeIn(hm), GrowArrow(arrow(hm, lg)), FadeIn(lg), rt=1.0)
        self.close(s)

        # 5 · Quotes first
        s = "quotes"; self.title(5, "Quotes first")
        b = T("A human witness knows when they guess. A model often does not.", 28, RED).shift(UP * 2.4)
        self.go(s, 0, FadeIn(b))
        st, ar = chain(["long documents", "1. copy exact quotes", "2. answer from the quotes"], [BLUE, GOLD, GREEN], w=3.2, buff=0.8)
        VGroup(st, ar).shift(UP * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), Create(ar), rt=1.4)
        n = T("the exact words sit right before the answer, and code can check them", 26, GREEN).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(n))
        self.close(s)

        # 6 · Check the quotes
        s = "check"; self.title(6, "Check the quotes")
        js = card(['<tt>{"quotes": ["later payments post the</tt>', "<tt>  next business day\"],</tt>", '<tt> "answer": "..."}</tt>'], GOLD, 26).shift(LEFT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(js))
        cd = node("code: is each quote in the sources?", BLUE, w=5.0).shift(RIGHT * 3.4 + UP * 1.0)
        self.play(GrowArrow(arrow(js, cd)), FadeIn(cd), run_time=0.6)
        no = T("not found: a red flag. Block it, and fall back. Ask for short quotes.", 26, RED).shift(DOWN * 0.6)
        self.go(s, 1, FadeIn(no))
        ok = T("“later payments post the next business day”: found, so the customer sees it", 26, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(ok))
        self.close(s)

        # 7 · Citations
        s = "cite"; self.title(7, "Citations")
        c = card(["<b>Claude Citations</b>", "the reply carries the cited text and its location", "cited text: not counted as output tokens"], GREEN, 28).shift(UP * 1.0)
        self.go(s, 0, FadeIn(c))
        x = VGroup(node("Citations", GREEN, w=2.4), T("+", 40, DIM), node("structured outputs", BLUE, w=3.4), T("→ 400 error", 32, RED)).arrange(RIGHT, buff=0.3).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(x))
        self.close(s)

        # 8 · A public holiday
        s = "holiday"; self.title(8, "A public holiday")
        q = node("“Does a payment on a public holiday count?”", BLUE, w=7.4).shift(UP * 1.6)
        nc = T("the source does not cover it", 26, DIM).next_to(q, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(q), FadeIn(nc))
        fb = node("“I do not have that information.”", GOLD, w=5.6).shift(LEFT * 2.6 + DOWN * 0.8)
        hm = node("offer a human agent", GREEN, w=3.6).shift(RIGHT * 3.6 + DOWN * 0.8)
        self.go(s, 1, FadeIn(fb), GrowArrow(arrow(fb, hm)), FadeIn(hm))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("The bot guessed: no sources, and no way out.", 36, RED).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st = VGroup(node("sources with ids", BLUE, w=3.6), node("a safe way out", GOLD, w=3.6), node("quotes checked in code", GREEN, w=3.6)).arrange(RIGHT, buff=0.4).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.4), rt=1.4)
        nx = T("Next: exact values from your systems, and a count of wrong answers", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
