"""3Blue1Brown-style twin of "Small outputs and errors the model can act on" (w08d2-errors), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Concise Slack results used about a third of the tokens (Anthropic, writing tools for agents).
render: TIMELINE=.../w08d2-errors.timeline.json manim -r 2560,1440 --fps 30 w08d2-errors.manim.py SmallResults"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class SmallResults(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · What comes back
        s = "pickup"; self.title(1, "What comes back")
        tool = node("tool", GREEN, w=2.2); ctx = Rectangle(width=6.0, height=1.0, stroke_color=BLUE, stroke_width=3)
        VGroup(tool, ctx).arrange(RIGHT, buff=1.2).shift(UP * 1.2)
        cl = T("the next prompt", 26, BLUE).next_to(ctx, UP, buff=0.2)
        a = arr(tool, ctx)
        self.go(s, 0, FadeIn(tool), Create(ctx), FadeIn(cl), GrowArrow(a), rt=0.8)
        pay = T("you pay for every token", 30, GOLD).next_to(ctx, DOWN, buff=0.35)
        self.mid(s, 0, 0.6, FadeIn(pay), rt=0.5)
        fill = Rectangle(width=5.6, height=0.7, stroke_width=0, fill_color=BLUE, fill_opacity=0.5).move_to(ctx).align_to(ctx, LEFT).shift(RIGHT * 0.2)
        fill.stretch(0.05, 0, about_edge=LEFT)
        self.add(fill)
        self.go(s, 1, fill.animate.stretch(18, 0, about_edge=LEFT), rt=1.2)
        wr = T("a fuller window: worse answers", 30, RED).shift(DOWN * 1.4)
        self.mid(s, 1, 0.5, FadeIn(wr), rt=0.5)
        self.close(s)

        # 2 · A raw database row
        s = "row"; self.title(2, "A raw database row")
        raw = code(["id: 7f3c9a2e-41d8-4b6a-9e0f-2c5d8b1a7e44", "payee_ref: c19e04b7-8a2d-4f31-b6e5-90d3a7c1f2b8",
                    "amount: 120.00", "_shard: 12   _etl_batch: 88412", "_created_by_svc: billing-sync-v3"], 26).shift(UP * 0.3)
        self.go(s, 0, FadeIn(raw), rt=0.8)
        rd = T("The model reads all of it, on every call.", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(rd), rt=0.6)
        self.close(s)

        # 3 · A clean statement
        s = "statement"; self.title(3, "A clean statement")
        st = VGroup(T("<b>Statement</b>", 30, INK), T("payee:  City Power", 28, INK), T("date:  the due date", 28, INK), T("amount:  120.00", 28, INK)).arrange(DOWN, buff=0.22, aligned_edge=LEFT)
        stb = VGroup(SurroundingRectangle(st, buff=0.35, color=GREEN, corner_radius=0.12), st).shift(LEFT * 3.2 + UP * 0.5)
        hid = T("internal codes: hidden", 26, DIM).next_to(stb, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(stb), rt=0.7)
        self.mid(s, 0, 0.7, FadeIn(hid), rt=0.5)
        mp = rows([("statement = the tool result", VIOLET), ("internal codes = the raw columns", VIOLET)], 30, 0.3).shift(RIGHT * 3.0 + UP * 0.6)
        goal = T("Keep the result as clean as the statement.", 32, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 1, FadeIn(mp), rt=0.7)
        self.mid(s, 1, 0.6, Write(goal), rt=0.8)
        self.close(s)

        # 4 · Four habits for results
        s = "habits"; self.title(4, "Four habits for results")
        hb = VGroup(*[VGroup(T(f"<b>{i}</b>", 32, GOLD), T(t_, 30, INK)).arrange(RIGHT, buff=0.4) for i, t_ in enumerate(
            ["names and readable IDs, not raw UUIDs", "only the fields that answer the question",
             "pages with a default size, and how many more exist", "a response format choice: concise or detailed"], 1)]).arrange(DOWN, buff=0.5, aligned_edge=LEFT).shift(DOWN * 0.2)
        src = T("Anthropic tools post", 26, DIM).next_to(hb, UP, buff=0.5)
        self.go(s, 0, FadeIn(src), FadeIn(hb[0], shift=RIGHT * 0.2), rt=0.7)
        self.mid(s, 0, 0.65, FadeIn(hb[1], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 1, FadeIn(hb[2], shift=RIGHT * 0.2), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(hb[3], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Concise or detailed
        s = "slack"; self.title(5, "Concise or detailed")
        bars, labs = bar_chart([3, 1], ["detailed", "concise"], [BLUE, GREEN], unit=1.0, w=1.6, buff=1.6, size=28)
        VGroup(bars, labs).move_to(DOWN * 0.3)
        cap = T("Slack results, tokens used", 28, DIM).next_to(bars, UP, buff=0.5)
        third = T("about a third", 30, GREEN).next_to(bars[1], UP, buff=0.25)
        self.go(s, 0, FadeIn(cap), GrowFromEdge(bars[0], DOWN), FadeIn(labs), GrowFromEdge(bars[1], DOWN), rt=0.9)
        self.mid(s, 0, 0.5, FadeIn(third), rt=0.5)
        self.close(s)

        # 6 · Error: failed
        s = "vague"; self.title(6, "Error: failed")
        m = node("model", VIOLET, w=2.4).shift(LEFT * 3 + UP * 0.6)
        e = code(["error: failed"], 32).shift(RIGHT * 2.4 + UP * 0.6)
        self.go(s, 0, FadeIn(m), FadeIn(e), rt=0.7)
        q = T("?", 72, GOLD).next_to(m, UP, buff=0.2)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.4)
        o = VGroup(T("“Sorry.”", 30, RED), T("the same call again", 30, RED)).arrange(RIGHT, buff=1.5).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(o), rt=0.6)
        self.close(s)

        # 7 · Instructive errors
        s = "instructive"; self.title(7, "Instructive errors")
        e = code(["rate limit exceeded, retry after 60 seconds"], 28).shift(UP * 1.6)
        self.go(s, 0, FadeIn(e), rt=0.7)
        tries = VGroup(node("try 1", RED, w=1.6, h=0.7, size=24), node("try 2, corrected", GOLD, w=3.0, h=0.7, size=24),
                       node("try 3, corrected", GREEN, w=3.0, h=0.7, size=24)).arrange(RIGHT, buff=0.6).shift(DOWN * 0.4)
        ta = VGroup(arr(tries[0], tries[1]), arr(tries[1], tries[2]))
        fl = T("a required parameter is missing, <tt>is_error</tt> is set", 28, INK).next_to(tries, UP, buff=0.5)
        self.go(s, 1, FadeIn(fl), FadeIn(tries[0]), rt=0.6)
        self.mid(s, 1, 0.5, GrowArrow(ta[0]), FadeIn(tries[1]), rt=0.6)
        self.mid(s, 1, 0.7, GrowArrow(ta[1]), FadeIn(tries[2]), rt=0.6)
        ap = T("two or three tries before it apologizes", 28, DIM).next_to(tries, DOWN, buff=0.4)
        self.mid(s, 1, 0.85, FadeIn(ap), rt=0.4)
        self.close(s)

        # 8 · What went wrong, what next
        s = "examples"; self.title(8, "What went wrong, what next")
        hd = VGroup(T("what went wrong", 30, RED), T("what to try next", 30, GREEN)).arrange(RIGHT, buff=3.0).shift(UP * 1.8)
        self.go(s, 0, FadeIn(hd), rt=0.6)
        e1 = VGroup(T("limit must be 1 to 10, got 50", 28, INK), T("try 5", 28, GREEN)).arrange(RIGHT, buff=1.6).shift(UP * 0.4)
        e2 = VGroup(T("no unpaid bills match payee “gas”", 28, INK), T("try an empty payee, or status any", 28, GREEN)).arrange(RIGHT, buff=0.8).shift(DOWN * 0.9)
        self.mid(s, 0, 0.6, FadeIn(e1), rt=0.6)
        self.go(s, 1, FadeIn(e2), rt=0.6)
        self.close(s)

        # 9 · No raw exceptions
        s = "leak"; self.title(9, "No raw exceptions")
        tr = code(["Traceback (most recent call last):", "  psycopg.errors.UndefinedColumn:", '  SELECT * FROM bills WHERE user_id=...'], 24, RED).shift(LEFT * 2.8 + UP * 0.6)
        lc = T("LangChain4j tools docs: raw exception text can expose sensitive data", 26, DIM).to_edge(DOWN, buff=1.4)
        self.go(s, 0, FadeIn(tr), FadeIn(lc), rt=0.7)
        x = T("never send this to the model", 28, RED).next_to(tr, DOWN, buff=0.35)
        own = node("your own message", GREEN, w=3.6).shift(RIGHT * 3.6 + UP * 0.6)
        self.go(s, 1, FadeIn(x), tr[1].animate.set_opacity(0.45), rt=0.6)
        self.mid(s, 1, 0.4, FadeIn(own), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = rows([("small, readable results", GREEN), ("errors that say what to try next", GREEN)], 36, 0.4).shift(UP * 1.2)
        dd = VGroup(node("dead end", RED, w=2.6), node("second try", GREEN, w=2.6)).arrange(RIGHT, buff=1.4).shift(DOWN * 0.9)
        da = arr(dd[0], dd[1])
        self.go(s, 0, FadeIn(it), rt=0.7)
        self.mid(s, 0, 0.6, FadeIn(dd), GrowArrow(da), rt=0.7)
        n = T("Next: how many tools, and writes that are safe to repeat", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
