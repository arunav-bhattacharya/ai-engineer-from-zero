"""3Blue1Brown-style twin of "QLoRA, and the cousins of LoRA" (w11d4-qlora), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Numbers from the lesson: QLoRA paper, a 65B model on one 48 GB GPU with no loss; Raschka, one 7B model: 21.33 to 14.18 GB,
1.85 to 2.79 hours; PyTorch QAT on Llama 3: 96% of the lost accuracy back, about 34% slower fine-tuning.
render: TIMELINE=.../w11d4-qlora.timeline.json manim -r 2560,1440 --fps 30 w11d4-qlora.manim.py QLoraFamily"""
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




class QLoraFamily(Scene):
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
        # 1 · Can the base shrink?
        s = "pickup"; self.title(1, "Can the base shrink?")
        base = node("the frozen base: still 16 bits a weight", BLUE, w=6.0, h=1.4).shift(LEFT * 0.8 + UP * 0.4)
        ad = node("LoRA adapter", VIOLET, w=2.4, h=0.6, size=24).next_to(base, RIGHT, buff=0.3)
        l = T("LoRA: train only the small adapter", 26, VIOLET).next_to(VGroup(base, ad), UP, buff=0.4)
        self.go(s, 0, FadeIn(ad), FadeIn(l), rt=0.6)
        self.mid(s, 0, 0.3, FadeIn(base), rt=0.6)
        q = T("Can the base shrink too?", 34, GOLD).shift(DOWN * 1.6)
        self.mid(s, 0, 0.75, Write(q), rt=0.7)
        self.close(s)

        # 2 · QLoRA
        s = "name"; self.title(2, "QLoRA")
        h = T("QLoRA: a 4-bit frozen base, and a LoRA adapter on top", 30, GOLD).shift(UP * 2.3)
        big = Rectangle(width=4.0, height=1.6, color=BLUE, fill_opacity=0.2).shift(LEFT * 2.6 + DOWN * 0.2)
        small = Rectangle(width=1.0, height=1.6, color=BLUE, fill_opacity=0.5).move_to(big, aligned_edge=LEFT)
        bl = T("the base: 4 GB to about 1 GB", 26, BLUE).next_to(big, DOWN, buff=0.3)
        ad = node("the adapter: higher precision", VIOLET, w=4.2, h=0.8, size=24).shift(RIGHT * 3.4 + DOWN * 0.2)
        self.go(s, 0, Write(h), FadeIn(big), rt=0.8)
        self.mid(s, 0, 0.35, Transform(big, small), FadeIn(bl), rt=0.9)
        self.mid(s, 0, 0.65, FadeIn(ad), rt=0.5)
        self.close(s)

        # 3 · Three tricks
        s = "tricks"; self.title(3, "Three tricks")
        ax = Axes(x_range=[-3, 3, 1], y_range=[0, 0.45, 0.1], x_length=5.4, y_length=2.4, tips=False, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.4 + UP * 0.6)
        curve = ax.plot(lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi), color=BLUE, stroke_width=4)
        qs = [-2.4, -1.5, -1.05, -0.73, -0.47, -0.25, -0.08, 0, 0.08, 0.25, 0.47, 0.73, 1.05, 1.5, 2.4, 3.0]
        ticks = VGroup(*[Line(ax.c2p(q, 0), ax.c2p(q, 0.06), color=GOLD, stroke_width=3) for q in qs[:15]])
        cl = T("most weights sit near zero", 24, BLUE).next_to(ax, DOWN, buff=0.25)
        grp = rows([("1. NF4: more of its 16 values near zero", GOLD), ("2. double quantization: the scales get rounded too", GREEN),
                    ("3. paged optimizers: spill to CPU memory in spikes", VIOLET)], 26, 0.5)
        grp.scale_to_fit_width(min(grp.width, 6.4)).to_edge(RIGHT, buff=0.4).shift(UP * 0.6)
        t1, t2, t3 = grp
        self.go(s, 0, Create(ax), Create(curve), FadeIn(cl), FadeIn(t1), rt=0.9)
        self.mid(s, 0, 0.5, LaggedStart(*[Create(t) for t in ticks], lag_ratio=0.08), rt=1.2)
        self.go(s, 1, FadeIn(t2), rt=0.5)
        self.go(s, 2, FadeIn(t3), rt=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        m = node("a 65B model", VIOLET, w=3.2).shift(LEFT * 3.2 + UP * 1.0)
        g = node("one GPU with 48 GB", GREEN, w=3.6).shift(RIGHT * 2.8 + UP * 1.0)
        self.go(s, 0, FadeIn(m), FadeIn(g), Create(arrow(m.get_right(), g.get_left())), rt=0.8)
        q = T("Pause and guess: what did it cost in quality?", 30, VIOLET).shift(DOWN * 0.8)
        self.mid(s, 0, 0.6, Write(q), rt=0.8)
        a = T("No loss found: the task quality of 16-bit fine-tuning", 30, GREEN).shift(DOWN * 0.8)
        self.go(s, 1, FadeOut(q), FadeIn(a), rt=0.6)
        self.close(s)

        # 5 · Always QLoRA?
        s = "break"; self.title(5, "Always QLoRA?")
        h = T("Always QLoRA? It saves memory, and it costs time.", 32, GOLD).shift(UP * 2.4)
        r = T("Sebastian Raschka: one 7B model, both ways", 26, DIM).next_to(h, DOWN, buff=0.25)
        self.go(s, 0, Write(h), rt=0.9)
        self.mid(s, 0, 0.6, FadeIn(r), rt=0.5)
        mb, ml = bars([21.33, 14.18], [BLUE, VIOLET], ["LoRA: 21.33 GB", "QLoRA: 14.18 GB"], unit=0.13, w=1.1, buff=1.2, size=24)
        tb, tl = bars([1.85, 2.79], [BLUE, VIOLET], ["LoRA: 1.85 h", "QLoRA: 2.79 h"], unit=1.0, w=1.1, buff=1.2, size=24)
        VGroup(mb, ml).shift(LEFT * 3.4 + DOWN * 1.6).align_to(DOWN * 2.3, DOWN)
        VGroup(tb, tl).shift(RIGHT * 3.4).align_to(VGroup(mb, ml), DOWN)
        mh = T("memory", 26, INK).next_to(mb, UP, buff=0.3); th = T("training time", 26, INK).next_to(tb, UP, buff=0.3)
        mh.align_to(th, UP)
        self.go(s, 1, FadeIn(mh), GrowFromEdge(mb[0], DOWN), GrowFromEdge(mb[1], DOWN), FadeIn(ml), rt=0.8)
        self.mid(s, 1, 0.55, FadeIn(th), GrowFromEdge(tb[0], DOWN), GrowFromEdge(tb[1], DOWN), FadeIn(tl), rt=0.8)
        self.close(s)

        # 6 · When it pays
        s = "guard"; self.title(6, "When it pays")
        a = T("a 32 GB Mac or a small free GPU: usually worth it", 30, GREEN).shift(UP * 1.2)
        b = T("MLX: no extra flag, just a 4-bit model", 30, BLUE).shift(DOWN * 0.3)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(b), rt=0.5)
        self.close(s)

        # 7 · A card in tiny type
        s = "analogy"; self.title(7, "A card in tiny type")
        card = VGroup(Rectangle(width=3.6, height=2.2, color=BLUE, fill_opacity=0.12),
                      VGroup(*[Line(LEFT * 1.4, RIGHT * 1.4, color=BLUE, stroke_width=1.5) for _ in range(10)]).arrange(DOWN, buff=0.13)).shift(LEFT * 2.6 + UP * 0.5)
        cl = T("the card in tiny type", 26, BLUE).next_to(card, DOWN, buff=0.25)
        note = node("the note: full size", VIOLET, w=3.0, h=1.0, size=26).next_to(card, RIGHT, buff=0.3).shift(UP * 0.4)
        self.go(s, 0, FadeIn(card), FadeIn(cl), rt=0.6)
        self.mid(s, 0, 0.55, FadeIn(note), rt=0.5)
        mp = rows([("tiny type = the 4-bit base", BLUE), ("the full-size note = the adapter, in higher precision", VIOLET)], 28, 0.2).shift(DOWN * 1.9)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 8 · Two more terms
        s = "terms"; self.title(8, "Two more terms")
        p = VGroup(node("PTQ", BLUE, w=1.6), T("rounded after training", 28, BLUE)).arrange(RIGHT, buff=0.4).shift(UP * 1.6 + LEFT * 2.0)
        ex = T("your 4-bit model from Running models locally", 24, DIM).next_to(p, DOWN, buff=0.2).align_to(p, LEFT)
        self.go(s, 0, FadeIn(p), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(ex), rt=0.5)
        q = VGroup(node("QAT", GREEN, w=1.6), T("rounding faked during training", 28, GREEN)).arrange(RIGHT, buff=0.4).shift(DOWN * 0.2).align_to(p, LEFT)
        r = T("PyTorch, Llama 3: 96% of the lost accuracy back, on one benchmark", 26, GREEN).next_to(q, DOWN, buff=0.25).align_to(q, LEFT)
        self.go(s, 1, FadeIn(q), rt=0.6)
        self.mid(s, 1, 0.6, FadeIn(r), rt=0.5)
        sl = T("about 34% slower fine-tuning", 28, RED).next_to(r, DOWN, buff=0.35).align_to(q, LEFT)
        self.go(s, 2, FadeIn(sl), rt=0.5)
        self.close(s)

        # 9 · The family
        s = "cousins"; self.title(9, "The family")
        h = T("PEFT: parameter-efficient fine-tuning", 32, GOLD).shift(UP * 2.4)
        blk = VGroup(*[Rectangle(width=3.0, height=0.45, color=BLUE, fill_opacity=0.15) for _ in range(3)]).arrange(UP, buff=0.5).shift(LEFT * 3.6 + DOWN * 0.3)
        ads = VGroup(*[Rectangle(width=1.0, height=0.25, color=VIOLET, fill_opacity=0.6).move_to((blk[i].get_top() + blk[i + 1].get_bottom()) / 2) for i in range(2)])
        al = T("adapter layer: new, small", 24, VIOLET).next_to(blk, DOWN, buff=0.3)
        self.go(s, 0, Write(h), FadeIn(blk), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(ads), FadeIn(al), rt=0.6)
        toks = VGroup(*[Square(0.4, color=INK, fill_opacity=0.15) for _ in range(5)]).arrange(RIGHT, buff=0.1)
        vt = VGroup(*[Square(0.4, color=GOLD, fill_opacity=0.6) for _ in range(2)]).arrange(RIGHT, buff=0.1)
        row = VGroup(vt, toks).arrange(RIGHT, buff=0.1).shift(RIGHT * 3.0 + UP * 0.9)
        tl = T("the input tokens", 22, INK).next_to(toks, DOWN, buff=0.15)
        pt = T("prompt tuning: virtual tokens before the input", 24, GOLD).next_to(row, UP, buff=0.25)
        px = T("prefix tuning: such vectors at every layer", 24, GOLD).shift(RIGHT * 3.0 + DOWN * 0.8)
        self.go(s, 1, FadeIn(row), FadeIn(tl), FadeIn(pt), rt=0.7)
        self.mid(s, 1, 0.55, FadeIn(px), rt=0.5)
        self.close(s)

        # 10 · Why LoRA won
        s = "why"; self.title(10, "Why LoRA won")
        h = T("Why did LoRA win?", 34, INK).shift(UP * 2.4)
        a = VGroup(node("small layer", VIOLET, w=2.2, h=0.6, size=22), node("a step that is more than plain multiplication", RED, w=5.4, h=0.6, size=22),
                   node("small layer", VIOLET, w=2.2, h=0.6, size=22)).arrange(RIGHT, buff=0.2).shift(UP * 1.0)
        al = T("adapter layer: extra work per token", 26, RED).next_to(a, DOWN, buff=0.25)
        self.go(s, 0, Write(h), FadeIn(a), rt=0.8)
        self.mid(s, 0, 0.6, FadeIn(al), rt=0.4)
        e = MathTex(r"W + B A \;\rightarrow\; W'", font_size=48, color=GREEN).shift(DOWN * 0.9)
        el = T("LoRA: B × A adds into W one time", 28, GREEN).next_to(e, DOWN, buff=0.25)
        z = T("zero extra cost after the merge", 28, GOLD).next_to(el, DOWN, buff=0.25)
        self.mid(s, 1, 0.4, Write(e), FadeIn(el), rt=0.8)
        self.mid(s, 1, 0.7, FadeIn(z), rt=0.4)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        a = T("QLoRA trades time for memory", 36, GOLD).shift(UP * 1.6)
        b = T("a 4-bit base, a full-precision note on top", 30, INK).next_to(a, DOWN, buff=0.4)
        n = T("Next: the settings that matter", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 0, Write(a), rt=0.7)
        self.mid(s, 0, 0.3, FadeIn(b), rt=0.5)
        self.mid(s, 0, 0.65, FadeIn(n), rt=0.5)
        self.close(s)
