"""3Blue1Brown-style twin of "Fix a bot that got worse" (w04d4-fix), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d4-fix.timeline.json manim -r 2560,1440 --fps 30 w04d4-fix.manim.py FixTheBot"""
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


class FixTheBot(Scene):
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
        bot = node("bill-pay bot", BLUE, w=3.0).shift(RIGHT * 3.0 + UP * 0.6)
        ins = VGroup(node("60-page policy manual", RED, w=4.2), node("full chat history", RED, w=4.2)).arrange(DOWN, buff=0.3).shift(LEFT * 3.0 + UP * 0.6)
        ars = VGroup(*[arrow(i, bot) for i in ins])
        bad = T("late fee answers: wrong", 28, RED).next_to(bot, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(bot), FadeIn(ins), Create(ars), FadeIn(bad), rt=1.0)
        q = T("Where do you start?", 40, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Read the context
        s = "read"; self.title(2, "Read the context")
        h = T("Read the exact context that the model got.", 34, GREEN).shift(UP * 2.3)
        self.go(s, 0, Write(h))
        parts = [("rules", 180, GREEN), ("manual", 41000, RED), ("history", 6200, GOLD), ("question", 25, BLUE)]
        tot = sum(p[1] for p in parts)
        seg = VGroup(*[Rectangle(width=max(0.06, 12.0 * v / tot), height=0.8, stroke_width=1, stroke_color=BG, fill_color=c, fill_opacity=0.8) for _, v, c in parts]).arrange(RIGHT, buff=0).shift(UP * 0.6)
        lab = VGroup(T("rules: 180", 26, GREEN), T("manual: 41,000", 28, RED), T("history: 6,200", 26, GOLD))
        lab[0].next_to(seg[0], DOWN, buff=0.25).shift(RIGHT * 0.4); lab[1].next_to(seg[1], DOWN, buff=0.25); lab[2].next_to(seg[2], UP, buff=0.25)
        self.go(s, 1, GrowFromEdge(seg, LEFT), FadeIn(lab), rt=1.0)
        ql = T("question: 25 of more than 47,000", 30, BLUE).shift(DOWN * 1.4)
        ar = Arrow(ql.get_top() + RIGHT * 3.0, seg[3].get_bottom(), buff=0.1, color=BLUE, stroke_width=3)
        self.go(s, 2, FadeIn(ql), GrowArrow(ar))
        self.close(s)

        # 3 · Top to bottom
        s = "find"; self.title(3, "Top to bottom")
        man = VGroup(*[Rectangle(width=4.0, height=0.12, fill_color=DIM, fill_opacity=0.5, stroke_width=0) for _ in range(20)]).arrange(DOWN, buff=0.06).shift(LEFT * 3.0 + DOWN * 0.1)
        ml = T("the manual", 26, DIM).next_to(man, UP, buff=0.2)
        self.go(s, 0, FadeIn(man), FadeIn(ml), rt=0.5, tail=0.6)
        man[10].set_fill(GREEN, 1)
        cur = T("the current fee rule: deep in the middle", 26, GREEN).next_to(man[10], RIGHT, buff=0.4)
        self.play(FadeIn(cur), Indicate(man[10], color=GREEN), run_time=0.6)
        man[3].set_fill(RED, 1)
        old = T("last year's fee table: two rules clash", 26, RED).next_to(man[3], RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(old), Indicate(man[3], color=RED))
        j = T("The judge with the box of 400 pages: this bot got the box.", 30, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(j))
        self.close(s)

        # 4 · The local model
        s = "local"; self.title(4, "The local model")
        inp = Rectangle(width=9.0, height=0.8, color=INK, fill_opacity=0.1).shift(UP * 1.5)
        win = Rectangle(width=1.4, height=0.8, color=GREEN, fill_color=GREEN, fill_opacity=0.35, stroke_width=0).align_to(inp, LEFT).shift(UP * 1.5)
        cut = Rectangle(width=7.6, height=0.8, fill_color=RED, fill_opacity=0.25, stroke_width=0).align_to(inp, RIGHT).shift(UP * 1.5)
        il = T("the input", 24, DIM).next_to(inp, UP, buff=0.15)
        cl = T("cut, with no error", 26, RED).move_to(cut)
        self.go(s, 0, FadeIn(inp), FadeIn(il), FadeIn(win), FadeIn(cut), FadeIn(cl))
        d = VGroup(T("less than 24 GB of GPU memory: default about 4,000 tokens", 28, GOLD), T("your 32 GB Mac is below that line", 28, GOLD)).arrange(DOWN, buff=0.2).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(d))
        fx = VGroup(T("raise the context length in the Ollama app, or pass <tt>num\\_ctx</tt>".replace("\\_", "_"), 26, GREEN), T("then run <tt>ollama ps</tt>, and read the real context", 26, GREEN)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(fx))
        self.close(s)

        # 5 · Move 1: select
        s = "select"; self.title(5, "Move 1: select")
        man = node("whole manual", DIM, w=3.4, h=2.0).shift(LEFT * 4.2 + UP * 0.4)
        secs = VGroup(*[node(f"section {i}", GREEN, w=2.2, h=0.6, size=24) for i in (1, 2, 3)]).arrange(DOWN, buff=0.15).shift(RIGHT * 0.4 + UP * 0.4)
        rl = T("retrieve the 3 matching sections", 26, GREEN).next_to(secs, UP, buff=0.3)
        self.go(s, 0, FadeIn(man), GrowArrow(arrow(man, secs)), FadeIn(secs), FadeIn(rl), rt=1.0)
        tb = node("old fee table", RED, w=2.8).shift(RIGHT * 4.6 + UP * 0.4)
        x = T("✗", 70, RED).move_to(tb)
        src = T("a clash in the documents is a documents bug: fix it in the source", 26, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(tb), rt=0.4, tail=0.6)
        self.play(FadeIn(x), FadeIn(src), tb.animate.set_opacity(0.4), run_time=0.6)
        self.close(s)

        # 6 · Move 2: trim and compact
        s = "trim"; self.title(6, "Move 2: trim and compact")
        old = VGroup(*[Rectangle(width=0.28, height=0.5, fill_color=DIM, fill_opacity=0.6, stroke_width=0) for _ in range(27)]).arrange(RIGHT, buff=0.06)
        new = VGroup(*[Rectangle(width=0.28, height=0.5, fill_color=BLUE, fill_opacity=0.9, stroke_width=0) for _ in range(4)]).arrange(RIGHT, buff=0.06)
        turns = VGroup(old, new).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        lo = T("27 older turns", 24, DIM).next_to(old, UP, buff=0.15); ln = T("last 4: word for word", 24, BLUE).next_to(new, UP, buff=0.15)
        self.go(s, 0, FadeIn(turns), FadeIn(lo), FadeIn(ln), rt=0.6, tail=0.8)
        summ = card(["• autopay failed", "• fee posted", "• waiver asked, with a reference", "• billing decides"], GOLD, 24).next_to(old, DOWN, buff=0.6)
        self.play(ReplacementTransform(old.copy(), summ), run_time=0.8)
        k = T("keep the amounts and the reference number exactly", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(k))
        self.close(s)

        # 7 · Move 3: order and measure
        s = "order"; self.title(7, "Move 3: order and measure")
        h = T("the order from this lesson, with the question last", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        parts = [("rules", 180, GREEN), ("documents", 420, BLUE), ("summary", 90, GOLD), ("recent turns", 160, VIOLET), ("question", 25, RED)]
        stk = VGroup(*[VGroup(node(n, c, w=3.0, h=0.55, size=24), T(f"{v}", 26, c)).arrange(RIGHT, buff=0.4) for n, v, c in parts]).arrange(DOWN, aligned_edge=LEFT, buff=0.12).shift(LEFT * 2.6 + DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=DOWN * 0.1) for x in stk], lag_ratio=0.3), rt=1.6)
        tot = VGroup(T("875 tokens", 44, GREEN), T("about 50 times smaller", 30, GREEN)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 2, Write(tot))
        self.close(s)

        # 8 · Measure
        s = "measure"; self.title(8, "Measure")
        a = T("You cannot manage a budget that you do not measure.", 32, GOLD).shift(UP * 2.3)
        b = T("1 token ≈ 4 characters of English; the provider's counter is exact", 26, DIM).next_to(a, DOWN, buff=0.25)
        self.go(s, 0, Write(a), FadeIn(b))
        bud = VGroup(*[VGroup(T(n, 24, c), Rectangle(width=w, height=0.35, color=c, fill_opacity=0.3)).arrange(RIGHT, buff=0.3) for n, w, c in [("documents", 4.0, BLUE), ("history", 2.5, GOLD), ("rules", 1.2, GREEN)]]).arrange(DOWN, aligned_edge=RIGHT, buff=0.2).shift(LEFT * 2.6 + DOWN * 0.6)
        bl = T("a budget per part", 26, INK).next_to(bud, UP, buff=0.25)
        self.go(s, 1, FadeIn(bud), FadeIn(bl))
        g = VGroup(Rectangle(width=0.6, height=2.2, color=DIM), Rectangle(width=0.6, height=1.9, stroke_width=0, fill_color=RED, fill_opacity=0.7)).shift(RIGHT * 3.6 + DOWN * 0.4)
        g[1].align_to(g[0], DOWN)
        gl = T("alert near the limit, like disk usage", 26, RED).next_to(g, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(g[0]), GrowFromEdge(g[1], DOWN), FadeIn(gl))
        self.close(s)

        # 9 · Check
        s = "check"; self.title(9, "Check")
        qs = VGroup(*[VGroup(Square(0.45, color=GREEN, fill_opacity=0.3), T(f"section {i % 3 + 1}", 19, GREEN)).arrange(DOWN, buff=0.1) for i in range(10)]).arrange(RIGHT, buff=0.3).shift(UP * 1.2)
        ql = T("10 saved fee questions: which section did each answer use?", 28).next_to(qs, UP, buff=0.35)
        self.go(s, 0, FadeIn(ql), LaggedStart(*[FadeIn(q) for q in qs], lag_ratio=0.1), rt=1.2)
        lg = card(["<tt>tokens rules=180 docs=420 history=250</tt>", "<tt>ALERT docs=3900 (budget 500)</tt>"], GOLD, 24).shift(DOWN * 1.2)
        lg[1][1].set_color(RED)
        n = T("the next small change shows up in your logs first", 26, GREEN).next_to(lg, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(lg), FadeIn(n))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("Start with the exact context that the model got.", 38, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["read", "select", "trim", "order", "measure"], [INK, BLUE, GOLD, VIOLET, GREEN], w=1.8, buff=0.55)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.4)
        nx = T("Next: prompts as code, with templates and versions", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
