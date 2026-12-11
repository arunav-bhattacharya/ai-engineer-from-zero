"""3Blue1Brown-style twin of "Data, cost, and who can take it away" (w11d1-choose), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Example prices from the lesson: $1 per million input tokens on the API, $2 an hour for a rented GPU (about $1,460 a month).
1M messages x 500 tokens = 500M tokens = about $500; the costs meet at about 3M messages a month.
render: TIMELINE=.../w11d1-choose.timeline.json manim -r 2560,1440 --fps 30 w11d1-choose.manim.py ChooseModel"""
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



class ChooseModel(Scene):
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
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · Three more questions
        s = "pickup"; self.title(1, "Three more questions")
        q = rows([("quality: your own eval", GREEN), ("where does the data go?", VIOLET), ("how does the cost grow?", GOLD), ("who can take it away?", RED)], 36, 0.45).shift(RIGHT * 1.2)
        lm = node("an open model, local", GREEN, w=3.6); cm = node("a closed API", BLUE, w=3.6)
        VGroup(lm, cm).arrange(DOWN, buff=0.8).shift(LEFT * 4.2)
        self.go(s, 0, FadeIn(lm), FadeIn(cm), FadeIn(q[0]), rt=0.8)
        self.mid(s, 0, 0.45, FadeIn(q[1], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(q[2], shift=RIGHT * 0.2), rt=0.4)
        self.mid(s, 0, 0.82, FadeIn(q[3], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 2 · Where the data goes
        s = "data"; self.title(2, "Where the data goes")
        app = node("your app", INK, w=2.4).shift(LEFT * 4.6)
        loc = node("local model", GREEN, w=2.8).shift(LEFT * 0.8 + DOWN * 1.6)
        ven = node("vendor API: its terms", BLUE, w=3.8).shift(LEFT * 0.2 + UP * 1.4)
        log = node("abuse-monitoring logs", GOLD, w=3.8).shift(RIGHT * 4.4 + UP * 1.4)
        a1 = arrow(app.get_right(), loc.get_left()); a2 = arrow(app.get_right(), ven.get_left()); a3 = arrow(ven.get_right(), log.get_left())
        n1 = T("nothing leaves your machine (Ollama FAQ)", 26, GREEN).next_to(loc, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(app), FadeIn(loc), GrowArrow(a1), rt=0.8)
        self.play(FadeIn(n1), run_time=0.5)
        n2 = T("OpenAI: no training on API data, unless you opt in", 26, VIOLET).next_to(ven, UP, buff=0.3)
        self.go(s, 1, FadeIn(ven), GrowArrow(a2), rt=0.8)
        self.mid(s, 1, 0.45, FadeIn(n2), rt=0.5)
        n3 = T("up to 30 days", 26, GOLD).next_to(log, DOWN, buff=0.25)
        n4 = T("zero data retention: needs approval", 28, GOLD).to_edge(DOWN, buff=0.5).shift(RIGHT * 2.5)
        self.go(s, 2, FadeIn(log), GrowArrow(a3), FadeIn(n3), rt=0.8)
        self.mid(s, 2, 0.45, FadeIn(n4), rt=0.5)
        self.close(s)

        # 3 · Managed or your own
        s = "analogy"; self.title(3, "Managed or your own")
        L = VGroup(node("managed database service", BLUE, w=4.6), T("pay for each use", 28, GOLD), T("= the closed API", 30, BLUE)).arrange(DOWN, buff=0.35)
        R = VGroup(node("your own Postgres", GREEN, w=4.6), T("more work: you run it", 28, GOLD), T("= an open model on your server", 30, GREEN)).arrange(DOWN, buff=0.35)
        VGroup(L, R).arrange(RIGHT, buff=1.2).shift(UP * 0.5)
        self.go(s, 0, FadeIn(L[0]), rt=0.6)
        self.play(FadeIn(L[1]), FadeIn(L[2]), run_time=0.6)
        self.go(s, 1, FadeIn(R[0]), rt=0.6)
        self.play(FadeIn(R[1]), FadeIn(R[2]), run_time=0.6)
        d = T("One difference: an open model is a different model, and it can be weaker.", 28, RED).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.6, FadeIn(d), rt=0.5)
        self.close(s)

        # 4 · How cost grows
        s = "shape"; self.title(4, "How cost grows")
        ax = Axes(x_range=[0, 6, 1], y_range=[0, 6, 1], x_length=8, y_length=4.4, tips=False,
                  axis_config={"color": DIM, "include_ticks": False}).shift(DOWN * 0.4 + LEFT * 0.8)
        xl = T("tokens", 26, DIM).next_to(ax.x_axis, DOWN, buff=0.2); yl = T("cost", 26, DIM).next_to(ax.y_axis, LEFT, buff=0.2)
        api = ax.plot(lambda x: x, x_range=[0, 5.8], color=BLUE, stroke_width=5)
        own = ax.plot(lambda x: 2.6 + 0.08 * x, x_range=[0, 5.8], color=GREEN, stroke_width=5)
        la = T("a hosted API: grows with every token", 26, BLUE).next_to(ax.c2p(5.8, 5.8), LEFT, buff=0.2).shift(UP * 0.1)
        lo = VGroup(T("your own GPU:", 26, GREEN), T("hardware first, then cheap tokens", 26, GREEN)).arrange(DOWN, buff=0.1, aligned_edge=RIGHT).next_to(ax.c2p(5.8, 3.06), DOWN, buff=0.25, aligned_edge=RIGHT)
        self.go(s, 0, Create(ax), FadeIn(xl), FadeIn(yl), rt=0.7)
        self.mid(s, 0, 0.2, Create(api), FadeIn(la), rt=0.9)
        self.mid(s, 0, 0.5, Create(own), FadeIn(lo), rt=0.9)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        p = rows([("API: $1 per million input tokens", BLUE), ("rented GPU: $2 an hour", GREEN)], 30)
        c1 = T("1M messages × 500 tokens: about $500", 26, BLUE)
        c2 = T("GPU: about $1,460 a month, at any volume", 26, GREEN)
        c3 = T("They meet at about 3 million messages a month", 28, GOLD)
        c4 = rows([("if traffic is steady", INK), ("if one GPU keeps up", INK), ("if the open model is good enough", INK)], 24, 0.15)
        col = VGroup(p, c1, c2, c3, c4).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        col.scale_to_fit_width(min(col.width, 5.9)); col.to_edge(RIGHT, buff=0.4).shift(DOWN * 0.3)
        ax = Axes(x_range=[0, 5, 1], y_range=[0, 2500, 500], x_length=6.6, y_length=4.2, tips=False,
                  axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.0 + DOWN * 0.6)
        xl = T("messages a month (millions)", 24, DIM).next_to(ax.x_axis, DOWN, buff=0.2)
        ex = T("A quick sketch, with example prices", 30, GOLD).to_edge(UP, buff=1.1).shift(LEFT * 3.0)
        self.go(s, 0, FadeIn(ex), FadeIn(p), Create(ax), FadeIn(xl), rt=0.8)
        api = ax.plot(lambda x: 500 * x, x_range=[0, 4.8], color=BLUE, stroke_width=5)
        d1 = Dot(ax.c2p(1, 500), color=BLUE)
        self.go(s, 1, Create(api), rt=0.8)
        self.mid(s, 1, 0.6, FadeIn(d1), FadeIn(c1), rt=0.5)
        gpu = ax.plot(lambda x: 1460, x_range=[0, 4.8], color=GREEN, stroke_width=5)
        g = T("Pause and guess: where do the two costs meet?", 30, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Create(gpu), FadeIn(c2), rt=0.8)
        self.mid(s, 2, 0.6, Write(g), rt=0.7)
        meet = Dot(ax.c2p(2.92, 1460), color=GOLD, radius=0.12)
        vl = DashedLine(ax.c2p(2.92, 0), ax.c2p(2.92, 1460), color=GOLD)
        self.go(s, 3, FadeOut(g), FadeIn(meet), Create(vl), FadeIn(c3), rt=0.7)
        self.mid(s, 3, 0.4, LaggedStart(*[FadeIn(r) for r in c4], lag_ratio=0.4), rt=1.2)
        self.close(s)

        # 6 · Host it yourself?
        s = "break"; self.title(6, "Host it yourself?")
        h = T("The obvious move: past 3 million messages, host it yourself", 32, GOLD).shift(UP * 2.2)
        self.go(s, 0, Write(h), rt=0.9)
        tw = T("Thoughtworks: the work can outweigh the savings", 30, RED).next_to(h, DOWN, buff=0.5)
        self.mid(s, 0, 0.5, FadeIn(tw), rt=0.5)
        srv = node("your own GPU server", GREEN, w=3.8).shift(LEFT * 2.4 + DOWN * 1.0)
        you = VGroup(person(VIOLET), T("you, on call", 26, VIOLET)).arrange(DOWN, buff=0.15).shift(RIGHT * 2.4 + DOWN * 1.0)
        clk = T("3 a.m.", 34, GOLD).next_to(you, UP, buff=0.3)
        self.go(s, 1, FadeIn(srv), FadeIn(you), FadeIn(clk), Create(arrow(you.get_left(), srv.get_right())), rt=0.8)
        self.close(s)

        # 7 · Who can take it away
        s = "control"; self.title(7, "Who can take it away")
        app = node("your app", INK, w=2.2).shift(LEFT * 5.4 + UP * 0.2)
        ft = node("a fine-tuned GPT-4.x", BLUE, w=3.8).shift(LEFT * 1.2 + UP * 1.4)
        w = node("weights that you hold", GREEN, w=3.8).shift(LEFT * 1.2 + DOWN * 1.4)
        a1 = arrow(app.get_right(), ft.get_left())
        t1 = T("OpenAI winds down self-serve fine-tuning", 28, GOLD).to_edge(UP, buff=1.0).shift(RIGHT * 1)
        self.go(s, 0, FadeIn(app), FadeIn(ft), GrowArrow(a1), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(t1), rt=0.5)
        cut = Cross(a1, stroke_color=RED, stroke_width=6, scale_factor=0.4)
        t2 = VGroup(T("shut down: January 2027", 26, RED), T("teams that built on them must move", 26, RED)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(ft, RIGHT, buff=0.3)
        self.go(s, 1, Create(cut), FadeIn(t2), ft.animate.set_opacity(0.4), rt=0.8)
        a2 = arrow(app.get_right(), w.get_left(), GREEN)
        t3 = T("nobody can withdraw them", 26, GREEN).next_to(w, RIGHT, buff=0.3)
        self.mid(s, 1, 0.65, FadeIn(w), GrowArrow(a2), FadeIn(t3), rt=0.6)
        self.close(s)

        # 8 · Both kinds
        s = "both"; self.title(8, "Both kinds")
        h = T("Most teams end up with both kinds", 36, INK).shift(UP * 2.4)
        app = node("your app", INK, w=2.2).shift(LEFT * 5.0)
        sp = node("llm.py", GOLD, w=1.9).shift(LEFT * 2.2)
        cl = node("closed frontier model", BLUE, w=3.8).shift(RIGHT * 2.4 + UP * 1.0)
        op = node("open model", GREEN, w=3.8).shift(RIGHT * 2.4 + DOWN * 1.2)
        self.go(s, 0, Write(h), FadeIn(app), FadeIn(sp), FadeIn(cl), Create(arrow(app.get_right(), sp.get_left())), Create(arrow(sp.get_right(), cl.get_left())), rt=0.9)
        n1 = T("quality matters most: an agent that plans", 24, BLUE).next_to(cl, DOWN, buff=0.15)
        self.mid(s, 0, 0.5, FadeIn(n1), rt=0.5)
        n2 = VGroup(T("data must stay inside", 24, GREEN), T("narrow jobs, high volume", 24, GREEN)).arrange(DOWN, buff=0.1).next_to(op, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(op), Create(arrow(sp.get_right(), op.get_left())), FadeIn(n2), rt=0.8)
        n3 = T("llm.py: no single vendor", 26, GOLD).next_to(sp, DOWN, buff=0.4)
        self.mid(s, 1, 0.65, FadeIn(n3), rt=0.5)
        self.close(s)

        # 9 · Decide with evidence
        s = "evidence"; self.title(9, "Decide with evidence")
        h = T("Decide with evidence: the same cases through each candidate", 30, INK).shift(UP * 2.4)
        cs = node("20 to 50 real cases", GOLD, w=3.6).shift(LEFT * 4.2)
        c1 = node("closed model", BLUE, w=2.8).shift(LEFT * 0.4 + UP * 0.8); c2 = node("open model", GREEN, w=2.8).shift(LEFT * 0.4 + DOWN * 0.8)
        self.go(s, 0, Write(h), FadeIn(cs), FadeIn(c1), FadeIn(c2), Create(arrow(cs.get_right(), c1.get_left())), Create(arrow(cs.get_right(), c2.get_left())), rt=1.0)
        m = rows([("accuracy on your cases", INK), ("seconds per request", INK), ("cost per 1,000 requests", INK)], 28, 0.3).shift(RIGHT * 4.0)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in m], lag_ratio=0.5), rt=1.4)
        p = T("Plus what a benchmark cannot see: hosting, on-call time, license review", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.mid(s, 1, 0.55, FadeIn(p), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = rows([("quality", GREEN), ("data", VIOLET), ("cost", GOLD), ("control", RED)], 40, 0.35).shift(LEFT * 3.6 + UP * 0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in q], lag_ratio=0.3), rt=1.2)
        m = T("Let your own cases decide, and keep your code free of any one vendor", 28, INK).shift(DOWN * 2.0)
        self.mid(s, 0, 0.55, Write(m), rt=0.9)
        n = T("Next: Running models locally", 32, GOLD).shift(RIGHT * 2.6 + UP * 0.3)
        self.go(s, 1, FadeIn(n), rt=0.6)
        self.close(s)
