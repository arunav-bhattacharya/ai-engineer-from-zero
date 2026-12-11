"""3Blue1Brown-style twin of "Planning a context budget by hand" (w02d3-budget), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson's worked example: window 4,096 (Ollama default); system prompt 600, question 80, 12 notes of 450
(5,400), reply 500: total 6,580. 4,096 - 500 - 600 - 80 = 2,916; 2,916 / 450 = 6.5; plan on 5, margin about 670;
planned input about 2,930, prompt tokens about 2,950 means it all fit; raise to 16,384 for all 12.
render: TIMELINE=.../w02d3-budget.timeline.json manim -r 2560,1440 --fps 30 w02d3-budget.manim.py ContextBudget"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)

WIN_W = 11.0  # width of the 4,096-token window bar


def seg(tokens, color, label=None, size=22, h=0.8):
    w = WIN_W * tokens / 4096
    r = Rectangle(width=w, height=h, stroke_color=BG, stroke_width=2, fill_color=color, fill_opacity=0.75)
    if label:
        t = T(label, size, BG)
        if t.width > w - 0.1:
            t.scale_to_fit_width(max(w - 0.12, 0.05))
        return VGroup(r, t.move_to(r))
    return VGroup(r)


class ContextBudget(Scene):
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

    def construct(self):
        # 1 · Which notes go in?
        s = "ask"; self.title(1, "Which notes go in?")
        h = T("A support tool: summarize a card dispute", 32, INK).shift(UP * 2.4)
        notes = VGroup(*[Rectangle(width=0.5, height=0.65, stroke_color=GOLD, stroke_width=2, fill_color=GOLD, fill_opacity=0.15) for _ in range(12)])
        notes.arrange_in_grid(rows=3, cols=4, buff=0.12).shift(LEFT * 5.0 + DOWN * 0.1)
        nl = T("12 case notes", 24, GOLD).next_to(notes, DOWN, buff=0.25)
        app = node("Your app", BLUE, w=2.4).shift(LEFT * 1.6 + DOWN * 0.1)
        mdl = node("Local model (Ollama)", VIOLET, w=3.6).shift(RIGHT * 3.6 + DOWN * 0.1)
        win = T("Context window: 4,096 tokens", 28, GREEN).next_to(mdl, UP, buff=0.35)
        self.go(s, 0, Write(h), FadeIn(notes), FadeIn(nl), rt=0.9)
        self.mid(s, 0, 0.4, FadeIn(app), FadeIn(mdl), Create(arr(notes, app)), Create(arr(app, mdl)), rt=0.8)
        self.mid(s, 0, 0.7, FadeIn(win), rt=0.5)
        q = T("Which notes go in? And who decides?", 34, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 1, Write(q), rt=0.8)
        self.close(s)

        # 2 · A fixed-size buffer
        s = "buffer"; self.title(2, "A fixed-size buffer")
        h = T("A fixed-size buffer: you plan it on purpose", 32, INK).shift(UP * 2.3)
        frame = Rectangle(width=WIN_W, height=0.8, stroke_color=GREEN, stroke_width=3).shift(UP * 0.8)
        self.go(s, 0, Write(h), Create(frame), rt=0.9)
        long_ = VGroup(*[Rectangle(width=WIN_W * 1.2 / 12, height=0.8, stroke_color=BG, stroke_width=2, fill_color=GOLD, fill_opacity=0.75) for _ in range(12)]).arrange(RIGHT, buff=0).move_to(frame).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(long_), rt=0.5)
        t2 = T("No plan? The server trims for you: it keeps the start and the end", 26, RED).shift(DOWN * 1.6)
        t3 = T("it trims blindly", 28, RED).next_to(t2, DOWN, buff=0.2)
        self.mid(s, 1, 0.3, FadeIn(t2), long_.animate.shift(UP * 1.4), rt=0.7)
        cut = VGroup(*[long_[i] for i in range(4, 8)])
        self.mid(s, 1, 0.6, FadeOut(cut, shift=DOWN * 0.4), FadeIn(t3), VGroup(*long_[:4]).animate.shift(RIGHT * 1.1), VGroup(*long_[8:]).animate.shift(LEFT * 1.1), rt=0.6)
        self.close(s)

        # 3 · List every part
        s = "list"; self.title(3, "List every part")
        h = T("List each part, in tokens", 34, INK).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.7)
        parts = [("system prompt: 600", 600, BLUE), ("question: 80", 80, GREEN), ("12 notes x 450: 5,400", 5400, GOLD), ("reply: 500", 500, VIOLET)]
        scale = WIN_W / 6580
        bars = VGroup(*[Rectangle(width=t * scale, height=0.75, stroke_color=BG, stroke_width=2, fill_color=c, fill_opacity=0.75) for _, t, c in parts]).arrange(RIGHT, buff=0).shift(UP * 0.7)
        labs = VGroup(*[T(n, 24, c) for n, _, c in parts]).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(DOWN * 0.9 + LEFT * 3.5)
        for i in range(4):
            self.mid(s, 1, 0.05 + 0.22 * i, GrowFromEdge(bars[i], LEFT), FadeIn(labs[i]), rt=0.5)
        wl = DashedLine(bars.get_left() + RIGHT * (4096 * scale) + UP * 0.7, bars.get_left() + RIGHT * (4096 * scale) + DOWN * 0.7, color=RED)
        wt = T("4,096", 24, RED).next_to(wl, UP, buff=0.1)
        tot = MathTex(r"\text{total: } 6{,}580 \;>\; 4{,}096", font_size=40, color=RED).shift(DOWN * 0.9 + RIGHT * 3.0)
        nf = T("It does not fit", 32, RED).next_to(tot, DOWN, buff=0.25)
        self.go(s, 2, Create(wl), FadeIn(wt), Write(tot), rt=0.8)
        self.mid(s, 2, 0.6, FadeIn(nf), rt=0.5)
        self.close(s)

        # 4 · Pack it yourself
        s = "pack"; self.title(4, "Pack it yourself")
        h = T("The suitcase at the gate: this time, you pack it", 32, INK).shift(UP * 2.4)
        case = RoundedRectangle(corner_radius=0.2, width=5.0, height=3.0, stroke_color=GOLD, stroke_width=4).shift(LEFT * 3.0 + DOWN * 0.3)
        cl = T("The suitcase", 24, GOLD).next_to(case, DOWN, buff=0.2)
        self.go(s, 0, Write(h), Create(case), FadeIn(cl), rt=0.9)
        must = Rectangle(width=4.6, height=0.9, fill_color=GREEN, fill_opacity=0.6, stroke_width=0).move_to(case.get_bottom() + UP * 0.65)
        best = Rectangle(width=4.6, height=1.1, fill_color=BLUE, fill_opacity=0.5, stroke_width=0).next_to(must, UP, buff=0.08)
        ml = T("must-haves first", 24, BG).move_to(must); bl = T("then the best of the rest", 24, BG).move_to(best)
        room = T("a little room", 22, DIM).next_to(best, UP, buff=0.12)
        self.go(s, 1, FadeIn(must, shift=DOWN * 0.3), FadeIn(ml), rt=0.6)
        self.mid(s, 1, 0.3, FadeIn(best, shift=DOWN * 0.3), FadeIn(bl), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(room), rt=0.5)
        pairs = [("must-haves", "reply, system prompt, question"), ("the best of the rest", "the best notes"), ("the scale at the gate", "the count of the server")]
        rows = VGroup(*[VGroup(T(a, 24, GOLD), T(b, 24, BLUE)).arrange(DOWN, buff=0.08, aligned_edge=LEFT) for a, b in pairs]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(RIGHT * 3.3 + DOWN * 0.3)
        for i in range(3):
            self.mid(s, 2, 0.15 + 0.25 * i, FadeIn(rows[i], shift=LEFT * 0.2), rt=0.5)
        self.close(s)

        # 5 · Plan in order
        s = "order"; self.title(5, "Plan in order")
        frame = Rectangle(width=WIN_W, height=0.8, stroke_color=GREEN, stroke_width=3).shift(UP * 2.0)
        fl = T("The window: 4,096 tokens", 24, GREEN).next_to(frame, UP, buff=0.15)
        rp = seg(500, VIOLET, "reply 500").next_to(frame.get_right(), LEFT, buff=0)
        self.go(s, 0, Create(frame), FadeIn(fl), rt=0.6)
        r1 = T("about 300 words: about 400 tokens. Reserve 500 for the reply.", 26, VIOLET).shift(UP * 0.8)
        self.mid(s, 0, 0.3, FadeIn(rp, shift=LEFT * 0.3), FadeIn(r1), rt=0.6)
        r2 = T("thinks first? reserve more", 24, DIM).next_to(r1, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(r2), rt=0.4)
        sp = seg(600, BLUE, "system").next_to(frame.get_left(), RIGHT, buff=0)
        qq = seg(80, GREEN).next_to(sp, RIGHT, buff=0)
        eq = MathTex(r"4096 - 500 - 600 - 80 = 2916", font_size=40, color=INK).shift(DOWN * 0.4)
        self.go(s, 2, FadeIn(sp), FadeIn(qq), rt=0.6)
        self.mid(s, 2, 0.3, Write(eq), rt=0.9)
        l2 = T("2,916 tokens left for notes", 24, GOLD).next_to(eq, DOWN, buff=0.15)
        self.mid(s, 2, 0.7, FadeIn(l2), rt=0.4)
        dv = MathTex(r"2916 \div 450 = 6.5", font_size=40, color=GOLD).shift(DOWN * 1.6)
        six = T("six fit, on paper. How many do you plan on? Pause, and make a guess.", 24, VIOLET).next_to(dv, DOWN, buff=0.15)
        self.go(s, 3, FadeOut(r1), FadeOut(r2), Write(dv), rt=0.8)
        self.mid(s, 3, 0.4, FadeIn(six), rt=0.5)
        nts = VGroup(*[seg(450, GOLD, f"{i + 1}") for i in range(5)]).arrange(RIGHT, buff=0).next_to(qq, RIGHT, buff=0)
        mg = Brace(Line(nts.get_right(), rp.get_left()), UP, color=GREEN)
        mt = T("margin about 670", 22, GREEN).next_to(mg, UP, buff=0.05)
        five = T("Plan on five: your count and the server count differ", 28, GREEN).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeOut(six), LaggedStart(*[FadeIn(n) for n in nts], lag_ratio=0.2), rt=1.0)
        self.mid(s, 4, 0.35, FadeIn(five), rt=0.5)
        self.mid(s, 4, 0.65, FadeOut(fl), GrowFromCenter(mg), FadeIn(mt), rt=0.6)
        self.close(s)

        # 6 · Choose the best five
        s = "choose"; self.title(6, "Choose the best five")
        h = T("Choose which five: score each note against the question", 30, INK).shift(UP * 2.4)
        sc = [0.91, 0.42, 0.77, 0.35, 0.88, 0.51, 0.69, 0.28, 0.83, 0.47, 0.73, 0.39]
        top = sorted(sc, reverse=True)[:5]
        bars = VGroup(*[Rectangle(width=0.6, height=v * 3.0, stroke_width=0, fill_color=GOLD, fill_opacity=0.8) for v in sc]).arrange(RIGHT, buff=0.25, aligned_edge=DOWN).shift(DOWN * 0.8)
        cap = T("scores drawn as an example", 20, DIM).next_to(bars, DOWN, buff=0.2)
        self.go(s, 0, Write(h), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.08), FadeIn(cap), rt=1.2)
        self.mid(s, 0, 0.6, *[bars[i].animate.set_fill(GREEN if v in top else DIM) for i, v in enumerate(sc)], rt=0.6)
        em = T("Embeddings: rank text by meaning", 28, VIOLET).to_edge(DOWN, buff=0.35)
        self.go(s, 1, FadeIn(em), rt=0.5)
        self.close(s)

        # 7 · Check after the call
        s = "check"; self.title(7, "Check after the call")
        h = T("Check prompt tokens after the call", 32, INK).shift(UP * 2.4)
        p = T("planned input: 2,930 tokens", 30, BLUE).shift(UP * 1.4)
        self.go(s, 0, Write(h), FadeIn(p), rt=0.8)
        ok = card("about 2,950", ["it all fit"], GREEN, w=4.4)
        bad = card("much lower", ["the server cut text"], RED, w=4.4)
        VGroup(ok, bad).arrange(RIGHT, buff=0.8).shift(DOWN * 0.1)
        self.go(s, 1, FadeIn(ok, shift=UP * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(bad, shift=UP * 0.2), rt=0.5)
        a1 = T("all 12 notes? raise it to 16,384", 28, GOLD).shift(DOWN * 1.8)
        a2 = T("or summarize in two rounds", 28, GOLD).next_to(a1, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(a1), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(a2), rt=0.5)
        self.close(s)

        # 8 · Two habits
        s = "habits"; self.title(8, "Two habits")
        c1 = card("Never summarize away what the user confirmed", ["Confirmed: amount, date", "Keep those as fields, next to the history"], GOLD, w=10.0, size=26)
        c2 = card("Log prompt and reply tokens on every call", ["like latency", "alert near the limit"], BLUE, w=10.0, size=26)
        VGroup(c1, c2).arrange(DOWN, buff=0.4).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(c1[0]), FadeIn(c1[1][0]), FadeIn(c1[1][1]), rt=0.6)
        self.go(s, 1, FadeIn(c1[1][2]), rt=0.5)
        self.go(s, 2, FadeIn(c2), rt=0.6)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Who decides? You do. Or the server does it, blindly.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, Write(q), rt=0.9)
        steps = VGroup(*[node(x, c, w=2.7, h=0.9, size=24) for x, c in [("reserve the reply", VIOLET), ("add the essentials", BLUE), ("fill with the best", GOLD), ("leave a margin", GREEN)]]).arrange(RIGHT, buff=0.45).shift(DOWN * 0.1)
        ar = VGroup(*[arr(steps[i], steps[i + 1], buff=0.05) for i in range(3)])
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in steps], lag_ratio=0.3), Create(ar), rt=1.2)
        n = T("Next: Embeddings", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(n), rt=0.4)
        self.close(s)
