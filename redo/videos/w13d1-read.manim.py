"""3Blue1Brown-style twin of "Numbers by default, text by choice, then read the trace" (w13d1-read), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: a span keeps model, tokens and finish reason; content capture is off by default; clean masks card-shaped text
but never IDs; Langfuse free plan 50,000 units, a turn is 7 units, about 7,000 turns; the late fee tree; three patterns.
render: TIMELINE=.../w13d1-read.timeline.json manim -r 2560,1440 --fps 30 w13d1-read.manim.py ReadTrace"""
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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class ReadTrace(Scene):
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

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(ln["start"] + frac * (ln["end"] - ln["start"]))
        self.play(*anims, run_time=rt)

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · A card number in a question
        s = "pickup"; self.title(1, "A card number in a question")
        tr = node("the tree: which step refused", DIM, w=4.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(tr), rt=0.5)
        q = node("question with a card number", RED, w=4.8).shift(LEFT * 3.0 + DOWN * 0.2)
        sp = node("span", BLUE, w=2.0).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 1, FadeIn(q), rt=0.4)
        self.mid(s, 1, 0.3, FadeIn(sp), GrowArrow(link(q, sp)), rt=0.5)
        g = T("Does the trace keep that number?", 30, GOLD).shift(DOWN * 1.8)
        self.mid(s, 1, 0.45, FadeIn(g), rt=0.4)
        self.close(s)

        # 2 · A phone bill
        s = "phone"; self.title(2, "A phone bill")
        bill = VGroup(*[VGroup(T(a, 26, INK), T(b, 26, INK), T(c, 26, INK)).arrange(RIGHT, buff=0.9) for a, b, c in [("number", "time", "length"), ("555 0101", "09:14", "3 min"), ("555 0172", "11:02", "12 min")]]).arrange(DOWN, buff=0.25).shift(UP * 1.4)
        bill[0].set_color(DIM)
        nw = T("the words of the call never appear", 26, RED).next_to(bill, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(bill), rt=0.6)
        self.mid(s, 0, 0.65, FadeIn(nw), rt=0.4)
        mp = VGroup(T("bill = trace,  line = span", 28, GOLD), T("number and length = model name and tokens", 28, BLUE), T("words = prompt text", 28, RED)).arrange(DOWN, buff=0.2).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(mp[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(mp[2]), rt=0.4)
        self.close(s)

        # 3 · Numbers by default
        s = "text"; self.title(3, "Numbers by default")
        sp = VGroup(*[node(t, BLUE, w=2.6, h=0.7, size=24) for t in ["model", "input tokens", "output tokens", "finish reason"]]).arrange(RIGHT, buff=0.25).shift(UP * 1.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in sp], lag_ratio=0.25), rt=1.0)
        cc = VGroup(T("content capture: a record of the actual text", 28, INK), T("off by default: the text is large and full of user data", 26, RED)).arrange(DOWN, buff=0.2).shift(UP * 0.1)
        self.go(s, 1, FadeIn(cc[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(cc[1]), rt=0.4)
        on = T("text in a span only when helper trace content is 1: local runs, fake data", 26, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(on), rt=0.5)
        self.close(s)

        # 4 · Mask the text, not the IDs
        s = "clean"; self.title(4, "Mask the text, not the IDs")
        c = T("card-shaped text  $\\rightarrow$  [masked]", 32, INK)
        c = VGroup(T("card-shaped text", 30, RED), T("to", 26, DIM), T("[masked]", 30, GREEN)).arrange(RIGHT, buff=0.5).shift(UP * 2.0)
        rg = T("rough on purpose: a masked order number costs nothing in a log", 26, DIM).next_to(c, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(c), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(rg), rt=0.4)
        tid = T("trace ID: 32 hex characters can hold 13 digits in a row", 28, GOLD).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(tid), rt=0.5)
        ls = VGroup(T("masked, the span loses the link to its trace", 26, RED), T("so clean masks the text and never touches the IDs", 28, GREEN)).arrange(DOWN, buff=0.25).shift(DOWN * 1.7)
        self.go(s, 2, FadeIn(ls[0]), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(ls[1]), rt=0.4)
        self.close(s)

        # 5 · How many turns?
        s = "budget"; self.title(5, "How many turns?")
        pl = T("Langfuse Cloud free plan: 50,000 units a month", 30, BLUE).shift(UP * 2.3)
        un = T("a trace, a span, a score: one unit each", 26, DIM).next_to(pl, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(pl), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(un), rt=0.4)
        tn = VGroup(node("1 trace", GOLD, w=2.0), T("+", 32, DIM), node("6 spans", BLUE, w=2.0), T("= 7 units per turn", 30, INK)).arrange(RIGHT, buff=0.35).shift(DOWN * 0.1)
        g = T("How many turns fit in a month? Make a guess.", 28, VIOLET).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(tn), rt=0.5)
        self.mid(s, 1, 0.45, FadeIn(g), rt=0.4)
        a = T("about 7,000; eval runs count too", 30, GOLD).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(a), rt=0.5)
        self.close(s)

        # 6 · Read the late fee tree
        s = "read"; self.title(6, "Read the late fee tree")
        rt_ = node("turn: late fee refusal", RED, w=4.0).shift(UP * 2.2)
        ch = VGroup(node("router: policy", GREEN, w=3.0), node("retrieval: 4 chunks", GREEN, w=3.4), node("answer", RED, w=2.4)).arrange(RIGHT, buff=0.5).shift(UP * 0.5)
        ok = VGroup(T("right", 24, GREEN), T("late fees 1 holds the fee", 24, GREEN), T("cites late fees 9: never given", 24, RED))
        for o, c in zip(ok, ch): o.next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(rt_), rt=0.4)
        self.mid(s, 0, 0.4, FadeIn(ch[0]), GrowArrow(Arrow(rt_.get_bottom(), ch[0].get_top(), buff=0.1, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.5)
        self.mid(s, 0, 0.7, FadeIn(ok[0]), rt=0.3)
        self.go(s, 1, FadeIn(ch[1]), GrowArrow(Arrow(rt_.get_bottom(), ch[1].get_top(), buff=0.1, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(ok[1]), rt=0.3)
        self.go(s, 2, FadeIn(ch[2]), GrowArrow(Arrow(rt_.get_bottom(), ch[2].get_top(), buff=0.1, color=DIM, stroke_width=3, tip_length=0.2, max_tip_length_to_length_ratio=0.5)), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(ok[2]), rt=0.4)
        fm = T("write symptom, trace ID and cause in failures.md first", 28, GOLD).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(fm), rt=0.5)
        self.mid(s, 3, 0.45, Circumscribe(fm, color=GOLD, buff=0.15), rt=0.9)
        self.close(s)

        # 7 · Three patterns
        s = "patterns"; self.title(7, "Three patterns")
        pt = VGroup(*[VGroup(node(a, c, w=5.4), T(b, 24, INK)).arrange(RIGHT, buff=0.5) for a, b, c in [
            ("refusal, nothing kept", "no chunk scores high enough: check the threshold", RED),
            ("refusal, good chunks, unknown IDs", "the answer step failed: leave retrieval alone", GOLD),
            ("a slow turn", "compare the children: account turns call models in a row", BLUE)]]).arrange(DOWN, buff=0.45, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(pt[0]), rt=0.5)
        self.go(s, 1, FadeIn(pt[1]), rt=0.5)
        self.go(s, 2, FadeIn(pt[2]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        r = VGroup(T("A span keeps the numbers; the text only when you opt in.", 30, GOLD), T("Read the tree from the root. Stop at the first step that looks wrong.", 28, GREEN)).arrange(DOWN, buff=0.4).shift(UP * 0.8)
        self.go(s, 0, FadeIn(r[0]), rt=0.5)
        self.go(s, 1, FadeIn(r[1]), rt=0.5)
        nx = T("Next, in Guardrails: cheap checks before the main model", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 2, FadeIn(nx), rt=0.5)
        self.close(s)
