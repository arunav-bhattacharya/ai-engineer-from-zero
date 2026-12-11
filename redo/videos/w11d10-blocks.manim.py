"""3Blue1Brown-style twin of "KV blocks: where the memory went" (w11d10-blocks), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: a 70B model on one 80 GB GPU; 4-bit weights 42.5 GB; one token of KV cache 320 KiB; 32.5 GB hold
about 99,000 tokens; 12 users at 8,192 reserved slots; a typical request uses 1,500; the vLLM paper measured 20% to 38%
of the cache holding tokens; blocks of 16: 1,500 tokens need 94 blocks (1,504 slots); 99,000 / 1,504 = 65 requests;
a request of 32,768 tokens takes about a third of the cache.
render: TIMELINE=.../w11d10-blocks.timeline.json manim -r 2560,1440 --fps 30 w11d10-blocks.manim.py KVBlocks"""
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


def gpu(w=10.0, h=0.8):
    box = Rectangle(width=w, height=h, color=DIM)
    wt = Rectangle(width=w * 42.5 / 80, height=h, stroke_width=0, fill_color=BLUE, fill_opacity=0.6).align_to(box, LEFT)
    return box, wt




class KVBlocks(Scene):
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
        box, wt = gpu()
        box.shift(UP * 1.2); wt.align_to(box, LEFT).align_to(box, UP)
        gl = T("one GPU: 80 GB; a 70B model", 26, INK).next_to(box, UP, buff=0.2)
        self.go(s, 0, Create(box), FadeIn(gl), rt=0.6)
        wl = T("weights: 42.5 GB", 24, INK).move_to(wt)
        self.go(s, 1, FadeIn(wt), FadeIn(wl), rt=0.6)
        us = VGroup(*[person(GREEN, 0.14) for _ in range(12)]).arrange(RIGHT, buff=0.18).shift(DOWN * 0.6 + LEFT * 0.8)
        u13 = VGroup(person(RED, 0.14), T("user 13 waits", 20, RED)).arrange(DOWN, buff=0.1).next_to(us, RIGHT, buff=0.6)
        ul = T("12 users at a time", 24, GREEN).next_to(us, DOWN, buff=0.2)
        self.go(s, 2, LaggedStart(*[FadeIn(u) for u in us], lag_ratio=0.1), FadeIn(ul), rt=0.9)
        self.play(FadeIn(u13), run_time=0.4)
        q = T("Where did the other 37 GB go?", 32, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(q), rt=0.8)
        self.close(s)

        # 2 · What you know
        s = "familiar"; self.title(2, "What you know")
        h = T("From the lesson: Running models locally", 26, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.4)
        ly = VGroup(*[VGroup(Rectangle(width=0.3, height=0.3, color=GOLD, fill_opacity=0.5), Rectangle(width=0.3, height=0.3, color=VIOLET, fill_opacity=0.5)).arrange(RIGHT, buff=0.05) for _ in range(6)]).arrange(DOWN, buff=0.08).shift(LEFT * 4.6 + DOWN * 0.1)
        kl = T("a key and a value, every layer", 22, INK).next_to(ly, DOWN, buff=0.2)
        t1 = T("one token: 320 KiB", 28, GOLD).shift(LEFT * 0.4 + UP * 1.2)
        self.go(s, 1, FadeIn(ly), FadeIn(kl), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(t1), rt=0.4)
        t2 = T("32.5 GB: about 99,000 tokens, all users", 28, BLUE).next_to(t1, DOWN, buff=0.4).align_to(t1, LEFT)
        self.go(s, 2, FadeIn(t2), rt=0.5)
        t3 = MathTex(r"99{,}000 \div 12 > 8{,}000 \text{ each}", font_size=38, color=INK).next_to(t2, DOWN, buff=0.45).align_to(t1, LEFT)
        t4 = T("a typical request: 1,500", 28, RED).next_to(t3, DOWN, buff=0.4).align_to(t1, LEFT)
        self.go(s, 3, Write(t3), rt=0.7)
        self.mid(s, 3, 0.6, FadeIn(t4), rt=0.4)
        self.close(s)

        # 3 · Reserve the maximum?
        s = "break"; self.title(3, "Reserve the maximum?")
        h = T("The obvious fix: reserve the maximum", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        rw = VGroup()
        for i, c in enumerate([BLUE, GREEN, VIOLET, GOLD]):
            r = VGroup(*[Square(0.22, stroke_width=1, stroke_color=c, fill_color=c, fill_opacity=0.7 if k < 7 else 0.0) for k in range(40)]).arrange(RIGHT, buff=0.02)
            rw.add(r)
        rw.arrange(DOWN, buff=0.12).shift(UP * 0.6)
        rl = T("one row: 8,192 slots per request", 24, INK).next_to(rw, DOWN, buff=0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in rw], lag_ratio=0.3), FadeIn(rl), rt=1.0)
        u = T("1,500 used: less than a fifth; the rest blocks other users", 24, RED).shift(DOWN * 1.0)
        self.go(s, 2, FadeIn(u), rt=0.5)
        m = T("measured (vLLM paper): 20% to 38% held tokens", 26, GOLD).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(m), rt=0.5)
        f = T("Full of promises", 30, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeIn(f), rt=0.5)
        self.close(s)

        # 4 · A coat check
        s = "analogy"; self.title(4, "A coat check")
        def rack(fill):
            g = VGroup(*[Square(0.4, stroke_color=INK, stroke_width=1.5, fill_color=c, fill_opacity=0.7 if c else 0) for c in fill]).arrange_in_grid(rows=4, cols=8, buff=0.05)
            return g
        f1 = [None] * 32
        for r, c in enumerate([BLUE, GREEN, VIOLET, GOLD]):
            f1[r * 8] = c
        r1 = rack(f1).shift(LEFT * 3.4 + UP * 0.6)
        l1 = T("a whole row per guest", 22, RED).next_to(r1, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(r1), FadeIn(l1), rt=0.6)
        w = T("Is the rack full? new guests wait", 22, RED).next_to(r1, UP, buff=0.2)
        self.go(s, 1, FadeIn(w), rt=0.4)
        f2 = [None] * 32
        import random
        rng = random.Random(3)
        cols = [BLUE, GREEN, VIOLET, GOLD, RED, BLUE, GREEN, VIOLET]
        idx = rng.sample(range(32), 14)
        for j, k in enumerate(idx):
            f2[k] = cols[j % 8]
        r2 = rack(f2).shift(RIGHT * 3.4 + UP * 0.6)
        l2 = T("one cubby at a time, anywhere", 22, GREEN).next_to(r2, DOWN, buff=0.2)
        tk = T("the ticket: 5, 2, 11", 22, GOLD).next_to(r2, UP, buff=0.2)
        self.go(s, 2, FadeIn(r2), FadeIn(l2), rt=0.6)
        self.mid(s, 2, 0.6, FadeIn(tk), rt=0.4)
        mp = rows([("coat = a token; cubby = a block of 16; rack = GPU memory", INK), ("guest = a request; ticket = the block table", INK)], 24, 0.15).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(mp[0]), rt=0.5)
        self.go(s, 4, FadeIn(mp[1]), rt=0.5)
        wb = T("Where it breaks: two requests can share a block", 24, DIM).to_edge(DOWN, buff=0.35)
        self.go(s, 5, FadeIn(wb), rt=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "predict"; self.title(5, "Make a guess")
        a = MathTex(r"1{,}500 \text{ tokens} \to \lceil 1500/16 \rceil = 94 \text{ blocks}", font_size=38, color=INK).shift(UP * 1.8)
        self.go(s, 0, Write(a), rt=0.8)
        g = T("Pause and guess: how many requests fit?", 30, VIOLET).shift(UP * 0.5)
        self.go(s, 1, Write(g), rt=0.8)
        e = MathTex(r"99{,}000 \div 1{,}504 = 65 \text{ requests}", font_size=44, color=GREEN).shift(DOWN * 0.7)
        self.go(s, 2, Write(e), rt=0.8)
        bs, ls = bars([0.4, 2.0], [RED, GREEN], ["reserve: 12", "blocks: 65"], unit=1.0, w=1.0, buff=1.4, size=24)
        VGroup(bs, ls).to_edge(DOWN, buff=0.35).shift(LEFT * 3.0)
        m = T("more than 5 times as many, same GPU", 26, GOLD).shift(RIGHT * 2.6 + DOWN * 2.2)
        self.go(s, 3, FadeIn(ls), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(m), rt=0.7)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        h = T("The name: PagedAttention", 32, GOLD).shift(UP * 2.4)
        sub = T("like the memory pages of your laptop", 24, DIM).next_to(h, DOWN, buff=0.2)
        self.go(s, 0, Write(h), FadeIn(sub), rt=0.8)
        cs = [GOLD, GREEN, VIOLET]; tgt = [5, 2, 11]
        lg = VGroup(*[VGroup(Square(0.6, color=cs[i], fill_color=cs[i], fill_opacity=0.4), T(str(i), 22, INK)) for i in range(3)]).arrange(DOWN, buff=0.15).shift(LEFT * 4.2 + DOWN * 0.6)
        ll = T("logical", 22, INK).next_to(lg, UP, buff=0.15)
        ph = VGroup(*[VGroup(Square(0.6, color=DIM, fill_color=DIM, fill_opacity=0.1), T(str(i), 20, INK)) for i in range(16)]).arrange_in_grid(rows=4, cols=4, buff=0.08).shift(RIGHT * 2.6 + DOWN * 0.6)
        pl = T("physical", 22, DIM).next_to(ph, UP, buff=0.15)
        bt = T("block table of A: logical 0, 1, 2 → physical 5, 2, 11", 24, INK).shift(DOWN * 2.5)
        self.go(s, 1, FadeIn(lg), FadeIn(ll), FadeIn(ph), FadeIn(pl), rt=0.6)
        fills = [Square(0.6, color=cs[i], fill_color=cs[i], fill_opacity=0.4).move_to(ph[t]) for i, t in enumerate(tgt)]
        self.mid(s, 1, 0.4, LaggedStart(*[TransformFromCopy(lg[i][0], fills[i]) for i in range(3)], lag_ratio=0.4), FadeIn(bt), rt=1.2)
        wl = T("waste: under one block per request", 26, GREEN).next_to(sub, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(wl), rt=0.5)
        self.close(s)

        # 7 · Three limits
        s = "guard"; self.title(7, "Three limits")
        h = T("Do blocks solve memory for good? No.", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        cb = Rectangle(width=9, height=0.5, color=DIM).shift(UP * 1.2)
        lr = Rectangle(width=3.0, height=0.5, stroke_width=0, fill_color=RED, fill_opacity=0.6).align_to(cb, LEFT).align_to(cb, UP)
        ll = T("one request, 32,768 tokens: a third of the cache", 22, RED).next_to(cb, DOWN, buff=0.15)
        r = rows([("1. a long request holds all its blocks", INK), ("2. attention still reads every key: FlashAttention", INK), ("3. size the GPU: weights + cache of the longest context", INK)], 26, 0.3).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(cb), FadeIn(lr), FadeIn(ll), FadeIn(r[0]), rt=0.6)
        self.go(s, 2, FadeIn(r[1]), rt=0.5)
        self.go(s, 3, FadeIn(r[2]), rt=0.5)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        u = T("65 users at a time", 30, GREEN).shift(UP * 2.0)
        self.go(s, 0, FadeIn(u), rt=0.5)
        p = T("the old memory: promises for tokens that never came", 26, RED).shift(UP * 0.9)
        self.go(s, 1, FadeIn(p), rt=0.5)
        m = T("Give memory to the tokens you have, one block at a time", 30, GOLD).shift(DOWN * 0.3)
        self.go(s, 2, Write(m), rt=0.8)
        n = T("Before you blame the weights, count the empty slots", 28, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(n), rt=0.5)
        self.close(s)
