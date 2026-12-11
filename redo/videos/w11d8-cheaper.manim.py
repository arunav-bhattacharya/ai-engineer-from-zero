"""3Blue1Brown-style twin of "Making each token cheaper" (w11d8-cheaper), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts from the lesson: 4-bit weights are 1/4 of bf16; DistilBERT 40% smaller, 60% faster, 97% of the skill; Minitron cut
15B to 8B and 4B; the draft "your bill is due Friday" is checked in one pass, the big model writes Monday: 5 tokens;
Leviathan and colleagues: 2 to 3x faster decode, identical outputs; prompt lookup about 2.4x on summaries;
PagedAttention, FlashAttention, prefix caching.
render: TIMELINE=.../w11d8-cheaper.timeline.json manim -r 2560,1440 --fps 30 w11d8-cheaper.manim.py CheaperTokens"""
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


def toks(words, colors, size=26):
    return VGroup(*[VGroup(RoundedRectangle(corner_radius=0.08, width=max(1.1, 0.22 * len(w) + 0.5), height=0.62, color=c, fill_opacity=0.15), T(w, size, INK)) for w, c in zip(words, colors)]).arrange(RIGHT, buff=0.12)




class CheaperTokens(Scene):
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
        # 1 · Two ways to cheaper tokens
        s = "pickup"; self.title(1, "Two ways to cheaper tokens")
        g = node("GPU memory", BLUE, w=3.0).shift(LEFT * 4.2 + UP * 0.8)
        m = node("one token per pass", GOLD, w=3.4).shift(RIGHT * 1.0 + UP * 0.8)
        self.go(s, 0, FadeIn(g), FadeIn(m), Create(arrow(g.get_right(), m.get_left())), rt=0.6)
        r = rows([("1. read fewer bytes per step", GREEN), ("2. take fewer decode steps", VIOLET)], 30, 0.3).shift(DOWN * 1.2)
        self.mid(s, 0, 0.3, FadeIn(r[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 2 · Fewer bytes
        s = "bytes"; self.title(2, "Fewer bytes")
        h = T("Fewer bytes: a smaller model", 32, GOLD).shift(UP * 2.4)
        b16 = Rectangle(width=6.0, height=0.5, color=BLUE, fill_opacity=0.4).shift(UP * 1.3)
        b4 = Rectangle(width=1.5, height=0.5, color=GREEN, fill_opacity=0.6).align_to(b16, LEFT).shift(UP * 0.55)
        l16 = T("bf16", 24, BLUE).next_to(b16, LEFT, buff=0.25); l4 = T("4-bit: 1/4", 24, GREEN).next_to(b4, RIGHT, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(b16), FadeIn(l16), rt=0.8)
        self.mid(s, 0, 0.5, FadeIn(b4), FadeIn(l4), rt=0.6)
        t = person(BLUE, 0.4).shift(LEFT * 4.6 + DOWN * 1.1); st = person(GREEN, 0.25).shift(LEFT * 2.8 + DOWN * 1.2)
        tl = T("distillation: a student copies a teacher", 24, INK).shift(LEFT * 3.4 + DOWN * 2.45)
        d = T("DistilBERT: 40% smaller, 60% faster, 97% of the skill", 22, GREEN).next_to(tl, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(t), FadeIn(st), FadeIn(tl), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(d), rt=0.5)
        pb = VGroup(Rectangle(width=1.5, height=1.5, color=VIOLET, fill_opacity=0.3), Rectangle(width=0.8, height=0.8, color=VIOLET, fill_opacity=0.5), Rectangle(width=0.4, height=0.4, color=VIOLET, fill_opacity=0.7)).arrange(RIGHT, buff=0.3, aligned_edge=DOWN).shift(RIGHT * 3.6 + DOWN * 1.0)
        pl = VGroup(T("15B", 20, INK).next_to(pb[0], UP, buff=0.1), T("8B", 20, INK).next_to(pb[1], UP, buff=0.1), T("4B", 20, INK).next_to(pb[2], UP, buff=0.1))
        pt = T("pruning: Minitron, from NVIDIA", 24, VIOLET).next_to(pb, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(pb[0]), FadeIn(pl[0]), FadeIn(pt), rt=0.5)
        self.mid(s, 2, 0.65, FadeIn(pb[1]), FadeIn(pb[2]), FadeIn(pl[1]), FadeIn(pl[2]), rt=0.6)
        self.close(s)

        # 3 · Fewer steps?
        s = "break"; self.title(3, "Fewer steps?")
        ws = ["your", "bill", "is", "due", "Friday"]
        tk = toks(ws, [BLUE] * 5).shift(UP * 1.2)
        ps = VGroup(*[T(f"pass {i + 1}", 20, DIM).next_to(tk[i], DOWN, buff=0.2) for i in range(5)])
        self.go(s, 0, LaggedStart(*[AnimationGroup(FadeIn(tk[i]), FadeIn(ps[i])) for i in range(5)], lag_ratio=0.5), rt=2.0)
        n = T("Token 6 does not exist until the model writes token 5", 26, RED).shift(DOWN * 0.6)
        self.mid(s, 0, 0.6, FadeIn(n), rt=0.5)
        q = T("A cheap guesser writes a draft first?", 30, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, Write(q), rt=0.7)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        dr = toks(ws, [GOLD] * 5).shift(UP * 1.6)
        dl = T("the draft", 24, GOLD).next_to(dr, LEFT, buff=0.3)
        self.go(s, 0, FadeIn(dr), FadeIn(dl), rt=0.6)
        bm = node("the big model: one pass", BLUE, w=4.4).shift(LEFT * 1.6 + UP * 0.1)
        self.mid(s, 0, 0.3, FadeIn(bm), Create(arrow(bm.get_top() + UP * (dr.get_bottom()[1] - bm.get_top()[1]), bm.get_top())), rt=0.6)
        ok = VGroup(*[SurroundingRectangle(dr[i], color=GREEN, buff=0.05) for i in range(4)])
        bad = Cross(dr[4], stroke_color=RED, stroke_width=4)
        mo = toks(["Monday"], [GREEN]).next_to(dr[4], DOWN, buff=0.4)
        self.mid(s, 0, 0.75, Create(ok), Create(bad), rt=0.5)
        self.play(FadeIn(mo), run_time=0.4)
        g = T("Pause and guess: how many tokens from one pass?", 28, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, Write(g), rt=0.8)
        a = MathTex(r"4 \text{ kept} + 1 \text{ own} = 5", font_size=44, color=GREEN).shift(DOWN * 2.6)
        self.mid(s, 1, 0.55, Write(a), rt=0.7)
        self.close(s)

        # 5 · Speculative decoding
        s = "name"; self.title(5, "Speculative decoding")
        h = T("Speculative decoding", 36, GOLD).shift(UP * 2.3)
        r = rows([("the check: like a small prefill; 5 tokens cost about 1", INK), ("Leviathan and colleagues: 2 to 3 × faster, identical outputs", GREEN)], 26, 0.25).shift(UP * 0.8)
        self.go(s, 0, Write(h), rt=0.7)
        self.mid(s, 0, 0.3, FadeIn(r[0]), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(r[1]), rt=0.5)
        dm = node("a small draft model, same family", VIOLET, w=5.0, size=24).shift(LEFT * 3.2 + DOWN * 1.4)
        ng = node("an n-gram lookup in the prompt", BLUE, w=5.0, size=24).shift(RIGHT * 3.2 + DOWN * 1.4)
        self.go(s, 1, FadeIn(dm), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(ng), rt=0.5)
        self.close(s)

        # 6 · A helper guesses
        s = "analogy"; self.title(6, "A helper guesses")
        pa = node("the pantry", DIM, w=2.6).shift(LEFT * 5.0 + UP * 1.0)
        ck = VGroup(person(GOLD, 0.3), T("the cook", 22, GOLD)).arrange(DOWN, buff=0.15).shift(RIGHT * 4.6 + UP * 1.0)
        hp = VGroup(person(VIOLET, 0.22), T("a helper", 22, VIOLET)).arrange(DOWN, buff=0.15).shift(LEFT * 1.4 + UP * 2.2)
        dishes = VGroup(*[Circle(radius=0.22, color=GREEN if i < 4 else RED, fill_opacity=0.35) for i in range(5)]).arrange(RIGHT, buff=0.15).shift(UP * 1.0 + RIGHT * 0.3)
        tr = Line(dishes.get_corner(DL) + DOWN * 0.15, dishes.get_corner(DR) + DOWN * 0.15, color=INK, stroke_width=4)
        self.go(s, 0, FadeIn(pa), FadeIn(ck), FadeIn(hp), rt=0.6)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(d) for d in dishes], lag_ratio=0.3), Create(tr), rt=0.9)
        tt = T("one trolley trip checks all five", 24, INK).next_to(tr, DOWN, buff=0.25)
        self.mid(s, 0, 0.6, FadeIn(tt), Create(arrow(pa.get_right(), dishes.get_left())), Create(arrow(dishes.get_right(), ck.get_left())), rt=0.6)
        mp = rows([("the helper = the draft", INK), ("one trip, five dishes = one pass, five tokens", INK)], 26, 0.25).shift(DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 7 · Good guesses only
        s = "guard"; self.title(7, "Good guesses only")
        h = T("Does a draft always help? Only when the guesses are good", 28, GOLD).shift(UP * 2.4)
        self.go(s, 0, Write(h), rt=0.8)
        bs, ls = bars([1.0, 2.4], [DIM, GREEN], ["no draft", "prompt lookup"], unit=1.0, w=1.4, buff=1.4, size=24)
        VGroup(bs, ls).shift(LEFT * 3.4 + DOWN * 0.6)
        v = T("about 2.4 ×", 26, GREEN).next_to(bs[1], UP, buff=0.15)
        n = T("summaries: the reply copies the prompt", 24, INK).shift(RIGHT * 3.2 + UP * 0.6)
        self.mid(s, 0, 0.45, FadeIn(ls), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(v), rt=0.8)
        self.mid(s, 0, 0.7, FadeIn(n), rt=0.5)
        w = T("poor guesses: few tokens kept, the draft is wasted work", 24, RED).shift(RIGHT * 3.0 + DOWN * 0.6)
        w.scale_to_fit_width(min(w.width, 6.4))
        self.go(s, 1, FadeIn(w), rt=0.5)
        self.close(s)

        # 8 · Cache tricks
        s = "tricks"; self.title(8, "Cache tricks")
        h = T("Tricks for attention and the KV cache", 30, GOLD).shift(UP * 2.4)
        blk = VGroup(*[Rectangle(width=0.5, height=0.5, color=BLUE, fill_opacity=0.15 + 0.5 * (i < 5)) for i in range(10)]).arrange(RIGHT, buff=0.06).shift(UP * 1.2 + LEFT * 2.6)
        pt = T("PagedAttention: the cache in small blocks", 24, BLUE).next_to(blk, RIGHT, buff=0.4)
        self.go(s, 0, Write(h), FadeIn(blk), FadeIn(pt), rt=0.8)
        gr = T("memory goes out as each reply grows; more users fit", 24, INK).next_to(blk, DOWN, buff=0.25).align_to(blk, LEFT)
        self.mid(s, 0, 0.6, FadeIn(gr), rt=0.5)
        ti = VGroup(*[Square(0.4, color=GOLD, fill_opacity=0.3) for _ in range(9)]).arrange_in_grid(rows=3, cols=3, buff=0.05).shift(LEFT * 4.6 + DOWN * 1.4)
        fa = T("FlashAttention: exact, in tiles in fast on-chip memory", 24, GOLD).next_to(ti, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(ti), FadeIn(fa), rt=0.6)
        pc = T("prefix caching: skip a shared start", 24, GREEN).next_to(fa, DOWN, buff=0.3).align_to(fa, LEFT)
        self.mid(s, 1, 0.55, FadeIn(pc), rt=0.5)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        r = rows([("a smaller model: fewer bytes", GREEN), ("a draft: fewer steps", VIOLET), ("cache tricks: more users fit", BLUE)], 32, 0.4).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in r], lag_ratio=0.6), rt=2.0)
        n = T("Next: one read for many users", 30, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
