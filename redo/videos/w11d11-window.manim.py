"""3Blue1Brown-style twin of "What a window forgets" (w11d11-window), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: a 30,000-token contract, a 32,000-token card; 8 tokens give 36 pairs, 16 give 136; 128k tokens:
about 8.6 billion pairs per head; a window of 4,096: about 16 times less work at 128k; Gemma 3 4B: 29 window layers of
1,024 tokens and 5 global layers; at 128k the cache is 2,676 MiB instead of 17,408 MiB; sinks; recall at 3 depths.
render: TIMELINE=.../w11d11-window.timeline.json manim -r 2560,1440 --fps 30 w11d11-window.manim.py WindowForgets"""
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


def tri(n, size, win=None, c=BLUE):
    g = VGroup()
    for i in range(n):
        for j in range(n):
            on = j <= i and (win is None or i - j < win)
            g.add(Square(size, stroke_width=0.8, stroke_color=DIM, fill_color=c if on else BG, fill_opacity=0.65 if on else 0))
    return g.arrange_in_grid(rows=n, cols=n, buff=0)




class WindowForgets(Scene):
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
        self.until(SC[sid]["end"] - 1.9)  # a new movie part here: no forced keyframe in the last still seconds
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        pages = VGroup(*[Rectangle(width=0.7, height=0.95, color=INK, fill_opacity=0.05) for _ in range(10)]).arrange(RIGHT, buff=0.12).shift(UP * 1.4)
        pl = T("a contract: 30,000 tokens; the card: 32,000", 26, INK).next_to(pages, DOWN, buff=0.25)
        self.go(s, 0, LaggedStart(*[FadeIn(p) for p in pages], lag_ratio=0.1), FadeIn(pl), rt=1.0)
        ok = VGroup(*[MathTex(r"\checkmark", color=GREEN, font_size=34).move_to(pages[i]) for i in range(7, 10)])
        bad = MathTex(r"\times", color=RED, font_size=44).move_to(pages[1])
        self.go(s, 1, FadeIn(ok), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(bad), rt=0.4)
        q = T("The whole contract fit. Why did page 2 go missing?", 30, GOLD).shift(DOWN * 1.4)
        self.go(s, 2, Write(q), rt=0.9)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("From the lesson: Attention, intuition only", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        t8 = tri(8, 0.3).shift(LEFT * 4.0 + DOWN * 0.2); l8 = T("8 tokens: 36 pairs", 24, BLUE).next_to(t8, DOWN, buff=0.2)
        t16 = tri(16, 0.18, c=VIOLET).shift(LEFT * 0.8 + DOWN * 0.2); l16 = T("16 tokens: 136 pairs", 24, VIOLET).next_to(t16, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(t8), FadeIn(l8), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(t16), FadeIn(l16), rt=0.6)
        r = rows([("twice the tokens: about 4 times the pairs", INK), ("128k tokens: 8.6 billion pairs per head", GOLD)], 24, 0.3).shift(RIGHT * 4.0 + DOWN * 0.2)
        self.go(s, 2, FadeIn(r[0]), rt=0.4)
        self.mid(s, 2, 0.6, FadeIn(r[1]), rt=0.4)
        e = T("in every layer, for every head", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(e), rt=0.4)
        self.close(s)

        # 3 · A window?
        s = "break"; self.title(3, "A window?")
        h = T("The obvious fix: a window of the last 4,096 tokens", 28, GOLD).shift(UP * 2.4)
        tw = tri(16, 0.2, win=4, c=GREEN).shift(LEFT * 4.0 + DOWN * 0.1)
        tl = T("each token reads the last few", 22, GREEN).next_to(tw, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(tw), FadeIn(tl), rt=0.9)
        r = rows([("work: a straight line; cache: a fixed size", INK), ("128k tokens: 16 times less work", GREEN)], 26, 0.25).shift(RIGHT * 2.0 + UP * 1.0)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.6, FadeIn(r[1]), rt=0.4)
        cm = T("the contract model: a window in every layer", 26, INK).shift(RIGHT * 2.0 + DOWN * 0.3)
        self.go(s, 2, FadeIn(cm), rt=0.4)
        pg = VGroup(*[Rectangle(width=0.4, height=0.55, color=INK, fill_opacity=0.05) for _ in range(10)]).arrange(RIGHT, buff=0.06).shift(RIGHT * 2.0 + DOWN * 1.4)
        win = SurroundingRectangle(pg[8:], color=GREEN, buff=0.06)
        p2 = T("page 2: far behind the window", 22, RED).next_to(pg[1], DOWN, buff=0.15)
        self.go(s, 3, FadeIn(pg), Create(win), FadeIn(p2), rt=0.6)
        m = T("The cost went down. So did the memory of page 2.", 26, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(m), rt=0.5)
        self.close(s)

        # 4 · Shop cameras
        s = "analogy"; self.title(4, "Shop cameras")
        cams = VGroup(*[VGroup(RoundedRectangle(corner_radius=0.08, width=0.9, height=0.55, color=GOLD if i == 5 else BLUE, fill_opacity=0.2), T("24 h" if i == 5 else "1 h", 18, INK)) for i in range(6)]).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        disk = VGroup(*[Rectangle(width=0.9, height=0.3 if i != 5 else 1.4, color=GOLD if i == 5 else BLUE, fill_opacity=0.5) for i in range(6)])
        for i in range(6):
            disk[i].next_to(cams[i], DOWN, buff=0.3).align_to(cams[i], LEFT)
            disk[i].shift(DOWN * (disk[i].height / 2 - 0.15))
        dl = T("the disk: what each camera keeps", 22, DIM).next_to(cams, UP, buff=0.25)
        self.go(s, 0, FadeIn(cams[:5]), FadeIn(dl), rt=0.6)
        q = T("What happened this morning? nothing: only the last hour", 24, RED).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.go(s, 2, FadeIn(cams[5]), FadeIn(disk), rt=0.6)
        mp = rows([("camera = a layer; the last hour = the window", INK), ("all day = a global layer; the disk = the KV cache", INK)], 24, 0.15).shift(DOWN * 2.0)
        self.go(s, 3, FadeOut(q), FadeIn(mp[0]), rt=0.5)
        self.go(s, 4, FadeIn(mp[1]), rt=0.5)
        wb = T("Where it breaks: layers pass a summary up", 22, DIM).to_edge(DOWN, buff=0.3)
        self.go(s, 5, FadeIn(wb), rt=0.4)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        ls_ = VGroup(*[Rectangle(width=0.22, height=0.9, color=GOLD if (i % 6 == 5) else BLUE, fill_opacity=0.6 if (i % 6 == 5) else 0.25, stroke_width=1) for i in range(34)]).arrange(RIGHT, buff=0.05).shift(UP * 1.6)
        lt = T("Gemma 3 4B config: 29 window layers (1,024 tokens), 5 global layers", 24, INK).next_to(ls_, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(ls_), FadeIn(lt), rt=0.7)
        g = T("Pause and guess: how much smaller at 128k?", 28, VIOLET).shift(DOWN * 0.1)
        self.go(s, 1, Write(g), rt=0.8)
        b1 = Rectangle(width=10 * 2676 / 17408, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.7).move_to([-5.0, -1.2, 0], aligned_edge=LEFT)
        b2 = Rectangle(width=10.0, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.5).move_to([-5.0, -2.0, 0], aligned_edge=LEFT)
        t1 = T("hybrid: 2,676 MiB", 22, INK).next_to(b1, RIGHT, buff=0.2); t2 = T("all global: 17,408 MiB", 22, INK).move_to(b2)
        self.go(s, 2, FadeOut(g), GrowFromEdge(b1, LEFT), FadeIn(t1), GrowFromEdge(b2, LEFT), FadeIn(t2), rt=0.8)
        m = T("More than 6 times smaller", 28, GREEN).shift(RIGHT * 2.4 + DOWN * 1.2)
        self.mid(s, 2, 0.6, FadeIn(m), rt=0.4)
        n = T("the 5 global layers still read page 2", 24, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(n), rt=0.4)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("The name: a hybrid of window and global layers", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        st = VGroup(*[Rectangle(width=4.0, height=0.36, color=GOLD if i == 5 else BLUE, fill_opacity=0.5 if i == 5 else 0.2) for i in range(6)]).arrange(UP, buff=0.08).shift(LEFT * 3.4 + DOWN * 0.4)
        lw = T("a window layer", 20, BLUE).next_to(st[0], LEFT, buff=0.2); lgl = T("a global layer", 20, GOLD).next_to(st[5], LEFT, buff=0.2)
        self.go(s, 1, FadeIn(st), FadeIn(lw), FadeIn(lgl), rt=0.6)
        r = rows([("Gemma 3: 5 window layers, then 1 global", INK), ("other models: other ratios", DIM)], 24, 0.25).shift(RIGHT * 3.0 + UP * 0.6)
        self.mid(s, 1, 0.4, FadeIn(r), rt=0.5)
        c = code(['"sliding_window": 1024,', '"layer_types": [...]'], 24, GREEN).shift(RIGHT * 3.0 + DOWN * 1.0)
        cl = T("count the global layers", 26, GOLD).next_to(c, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(c), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(cl), rt=0.4)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        h = T("Do windows make long context free? No.", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        r = rows([("1. global layers: still quadratic in the prefill", INK), ("2. keep the first tokens: sinks", INK), ("3. test a fact at 3 depths", INK)], 28, 0.35).shift(LEFT * 2.0 + UP * 0.6)
        self.go(s, 1, FadeIn(r[0]), rt=0.5)
        sk = VGroup(*[Square(0.3, color=GOLD if i < 2 else (GREEN if i > 9 else DIM), fill_opacity=0.5 if (i < 2 or i > 9) else 0.05) for i in range(14)]).arrange(RIGHT, buff=0.05).shift(RIGHT * 3.6 + DOWN * 0.4)
        skl = T("sinks + the window", 20, GOLD).next_to(sk, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(r[1]), FadeIn(sk), FadeIn(skl), rt=0.6)
        dp = VGroup(*[Rectangle(width=0.6, height=0.8, color=INK, fill_opacity=0.05) for _ in range(9)]).arrange(RIGHT, buff=0.08).shift(LEFT * 2.0 + DOWN * 2.0)
        fx = VGroup(*[Dot(color=VIOLET, radius=0.1).move_to(dp[i]) for i in (0, 4, 8)])
        self.go(s, 3, FadeIn(r[2]), FadeIn(dp), FadeIn(fx), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("the card: the length the model accepts", 26, DIM).shift(UP * 2.0)
        b = T("config: what each layer reads", 28, GREEN).shift(UP * 1.1)
        self.go(s, 1, FadeIn(a), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(b), rt=0.4)
        m = T("Count the global layers, then test the start of your prompt", 28, GOLD).shift(DOWN * 0.3)
        self.go(s, 2, Write(m), rt=0.8)
        n = T("Before you trust the card, test page 2", 30, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
