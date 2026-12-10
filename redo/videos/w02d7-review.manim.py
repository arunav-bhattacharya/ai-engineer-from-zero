"""3Blue1Brown-style twin of "The week in one path" (w02d7-review), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The next-token bars are illustrative: the lesson gives only the winner, " Your".
render: TIMELINE=.../w02d7-review.timeline.json manim -r 2560,1440 --fps 30 w02d7-review.manim.py WeekPath"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), (">", r"$>$"), ("×", r"$\times$"),
           ("·", r"\textperiodcentered{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def M(s, size=40, color=INK):
    return MathTex(s, font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def words(ws, colors=None, size=28, gap=0.14, h=0.62):
    """A sentence as a row of token boxes; colors maps an index to a colour."""
    colors = colors or {}
    g = VGroup(*[node(w, colors.get(k, VIOLET), w=max(0.7, 0.2 * len(w) + 0.45), h=h, size=size) for k, w in enumerate(ws)])
    return g.arrange(RIGHT, buff=gap)


def bars(vals, width, gap, color=VIOLET, base=DOWN * 1.2, scale=2.6, hi=None):
    g = VGroup()
    n = len(vals)
    for k, v in enumerate(vals):
        h = max(0.04, v * scale)
        c = GREEN if hi is not None and k in hi else color
        r = Rectangle(width=width, height=h, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.35)
        r.move_to(base + RIGHT * (k - (n - 1) / 2) * gap, aligned_edge=DOWN)
        g.add(r)
    return g


def over(bs, texts, size=26, color=INK):
    return VGroup(*[T(t, size, color).next_to(bs[k], UP, buff=0.12) for k, t in enumerate(texts)])


def under(bs, texts, size=26, color=INK, y=None):
    g = VGroup(*[T(t, size, color).next_to(bs[k], DOWN, buff=0.2) for k, t in enumerate(texts)])
    if y is not None:
        for m in g:
            m.set_y(y)
    return g




def arrow(a, b, color=DIM):
    return Arrow(a.get_right(), b.get_left(), buff=0.1, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.4, max_stroke_width_to_length_ratio=12)


def chain(labels, color, w=2.6, h=0.8, size=28, buff=0.75):
    g = VGroup(*[node(l, color, w=w, h=h, size=size) for l in labels]).arrange(RIGHT, buff=buff)
    return g, VGroup(*[arrow(g[k], g[k + 1]) for k in range(len(g) - 1)])


class WeekPath(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        q = T("What happens between a prompt and its reply?", 42).move_to(UP * 1.2)
        self.go(s, 0, Write(q), rt=1.2)
        ws = VGroup(*[T(t, 36, c) for t, c in [("tokens", VIOLET), ("the window", GOLD), ("attention", BLUE), ("the odds", GREEN)]]).arrange(RIGHT, buff=0.9).move_to(DOWN * 0.3)
        self.go(s, 1, LaggedStart(*[FadeIn(w, shift=UP * 0.2) for w in ws], lag_ratio=0.5), rt=2.0)
        st = T("One story, in order, with no notes?", 36, VIOLET).to_edge(DOWN, buff=1.0)
        self.go(s, 2, FadeIn(st))
        self.close(s)

        # 2 · A request you already know
        s = "service"; self.title(2, "A request you already know")
        top, ta = chain(["parser", "size limit", "join", "response"], DIM)
        top.move_to(UP * 1.5); ta = VGroup(*[arrow(top[k], top[k + 1]) for k in range(3)])
        lt = T("one request through a web service", 28, DIM).next_to(top, UP, buff=0.3)
        self.go(s, 0, FadeIn(lt), FadeIn(top), FadeIn(ta))
        self.go(s, 1, LaggedStart(*[Indicate(b, color=GOLD, scale_factor=1.06) for b in top], lag_ratio=0.7), rt=4.0)
        bot, ba = chain(["tokenizer", "context window", "attention", "sampling"], VIOLET)
        bot.move_to(DOWN * 0.7); ba = VGroup(*[arrow(bot[k], bot[k + 1]) for k in range(3)])
        maps = VGroup(*[DashedLine(top[k].get_bottom(), bot[k].get_top(), buff=0.12, color=GOLD) for k in range(4)])
        self.go(s, 2, FadeIn(bot[0]), FadeIn(bot[1]), Create(maps[0]), Create(maps[1]), FadeIn(ba[0]))
        self.go(s, 3, FadeIn(bot[2]), FadeIn(bot[3]), Create(maps[2]), Create(maps[3]), FadeIn(ba[1]), FadeIn(ba[2]))
        br = T("It breaks in one place.", 36, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 3 · One pass, one token
        s = "path"; self.title(3, "One pass, one token")
        qq = T("“When is my bill due?”", 38, GOLD).move_to(UP * 2.75)
        self.go(s, 0, FadeIn(qq))
        toks = words(["When", " is", " my", " bill", " due", "?"], size=28).move_to(UP * 0.85 + LEFT * 1.2)
        ids = T("about 6 tokens, each with an ID", 28, DIM).next_to(toks, DOWN, buff=0.3)
        self.go(s, 1, TransformFromCopy(qq, toks), FadeIn(ids), rt=1.0)
        win = Rectangle(width=toks.width + 3.0, height=1.9, stroke_color=GOLD, stroke_width=3)
        win.move_to(toks).shift(RIGHT * 1.3 + UP * 0.28)
        wl = T("window: about 4,000 tokens", 26, GOLD).next_to(win, UP, buff=0.1).align_to(win, LEFT)
        self.go(s, 2, FadeOut(ids), Create(win), FadeIn(wl))
        arc = CurvedArrow(toks[4].get_top() + UP * 0.05, toks[3].get_top() + UP * 0.05, angle=TAU / 3, color=BLUE)
        al = T("attention: “due” looks back at “bill”", 28, BLUE).next_to(win, DOWN, buff=0.3)
        self.go(s, 3, Create(arc), FadeIn(al))
        b = bars([0.62, 0.22, 0.1], 0.6, 1.3, color=BLUE, base=DOWN * 3.0 + RIGHT * 0.2, scale=1.6)
        bl = under(b, ["Your", "It", "The"], 26)
        bt = T("scores for the next token", 26, DIM).next_to(b, LEFT, buff=0.8)
        self.go(s, 4, FadeIn(b), FadeIn(bl), FadeIn(bt))
        new = node("Your", GREEN, w=1.25, h=0.62, size=28).next_to(toks, RIGHT, buff=0.14)
        rep = T("append, then go around again", 26, GREEN).next_to(b, RIGHT, buff=0.8)
        self.go(s, 5, b[0].animate.set_color(GREEN), FadeIn(rep))
        self.play(TransformFromCopy(bl[0], new), run_time=0.9)
        self.close(s)

        # 4 · Around the loop
        s = "loop"; self.title(4, "Around the loop")
        guess = T("Pause and guess: a 20-token reply. How many trips?", 36).move_to(UP * 2.3)
        self.go(s, 0, Write(guess), rt=1.2)
        ans = M(r"20 \text{ tokens} \;\rightarrow\; 20 \text{ trips}", 46, GREEN).move_to(UP * 1.1)
        self.go(s, 1, Write(ans))
        stream = words(["Your", " bill", " is", " due", " on", " Friday", "."], colors={k: GREEN for k in range(7)}, size=28).move_to(DOWN * 0.1)
        self.play(LaggedStart(*[FadeIn(t, shift=LEFT * 0.15) for t in stream], lag_ratio=0.6), run_time=2.6)
        svc = T("a service: same request → same response", 32, GOLD).move_to(DOWN * 1.5)
        self.go(s, 2, FadeIn(svc))
        mdl = T("a model: same prompt → a reply that can differ", 32, RED).next_to(svc, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(mdl))
        self.close(s)

        # 5 · Beside the path
        s = "side"; self.title(5, "Beside the path")
        main, ma = chain(["tokenizer", "window", "attention", "sampling"], VIOLET, w=2.3, h=0.7, size=26)
        main.move_to(UP * 1.6); ma = VGroup(*[arrow(main[k], main[k + 1]) for k in range(3)])
        self.go(s, 0, FadeIn(main), FadeIn(ma))
        emb = node("embedder", GREEN, w=2.3, h=0.7, size=26).next_to(main[0], DOWN, buff=1.1)
        da = Arrow(main[0].get_bottom(), emb.get_top(), buff=0.1, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2)
        vt = T("text → a vector: compare meaning, write no text", 28, GREEN).next_to(emb, RIGHT, buff=0.5)
        self.go(s, 1, FadeIn(emb), GrowArrow(da), FadeIn(vt))
        box = SurroundingRectangle(VGroup(main, ma), color=GOLD, buff=0.2)
        pk = T("The model pick sets every number: tokenizer → price", 30, GOLD).to_edge(DOWN, buff=0.9)
        pk.scale_to_fit_width(min(pk.width, 12.5))
        self.go(s, 2, Create(box), FadeIn(pk))
        tr = VGroup(T("Behind it all: training set the weights", 30, GOLD),
                    T("pre-training on a data mix, then post-training", 28, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        tr.next_to(emb, DOWN, buff=0.55).align_to(emb, LEFT)
        self.go(s, 3, FadeIn(tr))
        self.close(s)

        # 6 · One problem, the whole path
        s = "faq"; self.title(6, "One problem, the whole path")
        stack = VGroup(*[Rectangle(width=1.1, height=1.4, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.08 * k + UP * 0.08 * k) for k in range(5)])
        stack.move_to(LEFT * 4.6 + UP * 1.4)
        sl = T("40 help pages, on every call", 28).next_to(stack, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(stack), FadeIn(sl))
        facts = VGroup(T("newer Claude, same list price", 30), T("bill: about 30% up", 30, RED), T("late-fee answers: worse", 30, RED)).arrange(DOWN, aligned_edge=LEFT, buff=0.25).move_to(RIGHT * 2.2 + UP * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(f) for f in facts], lag_ratio=0.8), rt=3.0)
        easy = T("the easy guess: the new model is worse", 32).move_to(DOWN * 0.3)
        self.go(s, 2, FadeIn(easy))
        cross = Line(easy.get_left(), easy.get_right(), color=RED, stroke_width=4)
        cost = M(r"\text{cost} = \text{tokens} \times \text{price}", 40).move_to(DOWN * 1.3)
        tk = T("newer tokenizer: about 30% more tokens", 30, GOLD).next_to(cost, DOWN, buff=0.3)
        self.go(s, 3, Create(cross), Write(cost), FadeIn(tk), rt=1.0)
        thin = bars([0.05] * 24, 0.14, 0.26, color=BLUE, base=DOWN * 3.0, scale=2.6)
        tl = T("attention weight spreads thin", 30, RED).next_to(thin, UP, buff=0.3)
        self.go(s, 4, FadeOut(easy), FadeOut(cross), FadeOut(cost), FadeOut(tk), FadeIn(thin), FadeIn(tl))
        top3 = bars([0.5, 0.42, 0.36], 0.5, 1.0, color=GREEN, base=DOWN * 3.0, scale=2.0)
        fx = T("embed once, send only the 3 closest chunks", 30, GREEN).next_to(top3, UP, buff=0.3)
        self.go(s, 5, ReplacementTransform(thin, top3), ReplacementTransform(tl, fx), rt=1.0)
        self.close(s)

        # 7 · Bugs with no error
        s = "quiet"; self.title(7, "Bugs with no error")
        big = T("No error.", 60, RED).move_to(UP * 1.7)
        sub = T("The call succeeds. The answer gets worse.", 32).next_to(big, DOWN, buff=0.35)
        self.go(s, 0, FadeIn(big), FadeIn(sub))
        traps = VGroup(T("Ollama cuts a long prompt: no error", 30, GOLD), T("a long prompt thins the attention on a rule", 30, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to(DOWN * 0.4)
        self.go(s, 1, LaggedStart(*[FadeIn(t) for t in traps], lag_ratio=0.8), rt=2.4)
        g = T("Measure the tokens first. Log prompt tokens on every call.", 32, GREEN).to_edge(DOWN, buff=0.9)
        g.scale_to_fit_width(min(g.width, 12.5))
        self.go(s, 2, FadeIn(g))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        ch, ca = chain(["tokens", "window", "attention", "next token"], VIOLET)
        ch.move_to(UP * 0.6); ca = VGroup(*[arrow(ch[k], ch[k + 1]) for k in range(3)])
        loop = CurvedArrow(ch[3].get_top() + UP * 0.05, ch[1].get_top() + UP * 0.05, angle=TAU / 4, color=GREEN)
        self.go(s, 0, LaggedStart(*[FadeIn(m) for m in [ch[0], ca[0], ch[1], ca[1], ch[2], ca[2], ch[3]]], lag_ratio=0.5), rt=3.0)
        self.play(Create(loop), run_time=0.8)
        ids = T("every stop is one lesson: Tokens, Context window, Attention, Next-token prediction", 26, DIM).next_to(ch, DOWN, buff=0.35)
        ids.scale_to_fit_width(min(ids.width, 12.5))
        self.go(s, 1, FadeIn(ids))
        bk = VGroup(T("training set every weight", 30, GOLD),
                    T("each block keeps its shape, so blocks stack", 30, VIOLET)).arrange(DOWN, buff=0.2).next_to(ids, DOWN, buff=0.6)
        self.go(s, 2, FadeIn(bk))
        nxt = T("Next: Setup and first API call.", 32, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeIn(nxt))
        self.close(s)
