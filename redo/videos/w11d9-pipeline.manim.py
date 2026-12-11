"""3Blue1Brown-style twin of "The data pipeline, in a fixed order" (w11d9-pipeline), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
From the lesson: seven steps; 1,000 texts make about 500,000 pairs, 1 million about 500 billion; word 3-grams share 4 of 5
(80%), so about 51 of 64 MinHash values match; Lee and colleagues: over 4% of validation sets overlap; customer ID hashed to 0 to 99.
render: TIMELINE=.../w11d9-pipeline.timeline.json manim -r 2560,1440 --fps 30 w11d9-pipeline.manim.py DataPipeline"""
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




class DataPipeline(Scene):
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
        # 1 · In what order?
        s = "pickup"; self.title(1, "In what order?")
        b, ar = chain(["raw tickets", "the pipeline", "clean training rows"], [RED, GOLD, GREEN], w=3.6, buff=0.8)
        VGroup(b, ar).shift(UP * 0.8)
        q = T("In what order? Why does the order matter?", 32, VIOLET).shift(DOWN * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.4), Create(ar), rt=1.4)
        self.mid(s, 0, 0.55, Write(q), rt=0.8)
        self.close(s)

        # 2 · Seven steps
        s = "steps"; self.title(2, "Seven steps")
        st = ["1. inspect: labels, lengths, odd values", "2. scrub personal data", "3. drop exact duplicates", "4. drop too short, too long, unknown tags",
              "5. drop near duplicates", "6. drop rows close to a frozen eval set", "7. split by customer, check leaks, write chat rows"]
        r = VGroup(*[T(t, 28, c) for t, c in zip(st, [BLUE, RED, GOLD, GOLD, VIOLET, VIOLET, GREEN])]).arrange(DOWN, buff=0.22, aligned_edge=LEFT).shift(DOWN * 0.2)
        self.go(s, 0, FadeIn(r[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(r[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(r[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(r[3], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 2, FadeIn(r[4], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.3, FadeIn(r[5], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(r[6], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 3 · Compare every pair?
        s = "break"; self.title(3, "Compare every pair?")
        a = T("``I want to cancel my payment''", 30, INK).shift(UP * 2.0)
        b = T("``I want to cancel my payment thanks''", 30, INK).next_to(a, DOWN, buff=0.25)
        n = T("a near duplicate: only a little differs", 26, GOLD).next_to(b, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(a), FadeIn(b), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(n), rt=0.5)
        dots = VGroup(*[Dot(radius=0.07, color=BLUE).move_to(1.3 * np.array([np.cos(TAU * i / 10), np.sin(TAU * i / 10), 0])) for i in range(10)]).shift(LEFT * 3.8 + DOWN * 1.4)
        lines = VGroup(*[Line(dots[i].get_center(), dots[j].get_center(), stroke_width=1, color=DIM) for i in range(10) for j in range(i + 1, 10)])
        q = T("Compare every pair?", 30, RED).shift(RIGHT * 2.6 + DOWN * 0.6)
        c = rows([("1,000 texts: about 500,000 pairs", INK), ("1 million texts: about 500 billion pairs", RED)], 26, 0.25).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(dots), Create(lines), FadeIn(q), rt=1.0)
        self.mid(s, 1, 0.5, FadeIn(c), rt=0.5)
        self.close(s)

        # 4 · Make a guess
        s = "predict"; self.title(4, "Make a guess")
        h = T("Runs of three words", 30, INK).shift(UP * 2.5)
        runs = ["I want to", "want to cancel", "to cancel my", "cancel my payment", "my payment thanks"]
        rb = VGroup(*[node(t, GREEN if i < 4 else GOLD, w=2.4, h=0.6, size=22) for i, t in enumerate(runs)]).arrange(RIGHT, buff=0.15).shift(UP * 1.5)
        self.go(s, 0, FadeIn(h), LaggedStart(*[FadeIn(x) for x in rb[:4]], lag_ratio=0.3), rt=1.2)
        self.mid(s, 0, 0.75, FadeIn(rb[4]), rt=0.4)
        o = T("4 of 5 runs shared: 80% overlap", 28, GREEN).shift(UP * 0.6)
        self.go(s, 1, FadeIn(o), rt=0.5)
        sig_a = VGroup(*[Square(0.18, stroke_width=0, fill_color=BLUE, fill_opacity=0.8) for _ in range(64)]).arrange_in_grid(2, 32, buff=0.04)
        sig_b = sig_a.copy()
        match = [i for i in range(64) if (i * 37) % 64 < 51]
        for i in range(64):
            sig_b[i].set_fill(BLUE if i in match else RED, 0.8)
        sigs = VGroup(sig_a, sig_b).arrange(DOWN, buff=0.3).shift(DOWN * 0.8)
        wl = T("64 ways: keep the smallest hash of each", 26, BLUE).next_to(sigs, UP, buff=0.2)
        self.mid(s, 1, 0.45, FadeIn(wl), FadeIn(sig_a), FadeIn(sig_b.copy().set_fill(BLUE, 0.8)), rt=0.8)
        g = T("Pause and guess: how many of 64 match?", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(g), rt=0.7)
        ans = T("about 51 of 64: 80%", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.mid(s, 2, 0.6, FadeOut(g), FadeIn(sig_b), FadeIn(ans), rt=0.6)
        self.close(s)

        # 5 · MinHash and LSH
        s = "name"; self.title(5, "MinHash and LSH")
        m = T("MinHash: the share of matches estimates the overlap", 30, GOLD).shift(UP * 2.3)
        n = T("64 numbers per text", 26, DIM).next_to(m, DOWN, buff=0.2)
        self.go(s, 0, Write(m), FadeIn(n), rt=0.9)
        bk = VGroup(*[Rectangle(width=1.6, height=1.4, color=c, fill_opacity=0.1) for c in [BLUE, GREEN, VIOLET, GOLD]]).arrange(RIGHT, buff=0.3).shift(LEFT * 3.0 + DOWN * 0.6)
        txt = VGroup(*[Dot(radius=0.1, color=c) for c in [BLUE, BLUE, GREEN, VIOLET, VIOLET, VIOLET, GOLD]])
        pos = [0, 0, 1, 2, 2, 2, 3]
        for d, k in zip(txt, pos):
            d.move_to(bk[k].get_center() + RIGHT * 0.35 * (pos[:list(txt).index(d)].count(k) - 0.5))
        bl = T("LSH: likely pairs share a bucket", 26, INK).next_to(bk, UP, buff=0.25)
        self.go(s, 1, FadeIn(bk), FadeIn(bl), LaggedStart(*[FadeIn(d) for d in txt], lag_ratio=0.15), rt=1.2)
        r = rows([("a full check: likely pairs only", GREEN), ("same meaning, new words: compare embeddings", VIOLET)], 24, 0.25).next_to(bk, RIGHT, buff=0.4).to_edge(RIGHT, buff=0.4)
        self.mid(s, 1, 0.45, FadeIn(r[0]), rt=0.4)
        self.mid(s, 1, 0.75, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 6 · The final exam
        s = "analogy"; self.title(6, "The final exam")
        deck = node("the study deck", BLUE, w=3.2, h=1.4).shift(LEFT * 3.4 + UP * 0.8)
        exam = node("the final exam", RED, w=3.2, h=1.4).shift(RIGHT * 3.4 + UP * 0.8)
        a = arrow(exam.get_left(), deck.get_right(), RED)
        x = Cross(a, stroke_color=RED, stroke_width=5, scale_factor=0.3)
        nv = T("never copy exam questions into the deck", 26, RED).next_to(VGroup(deck, exam), UP, buff=0.35)
        self.go(s, 0, FadeIn(deck), FadeIn(exam), rt=0.6)
        self.mid(s, 0, 0.4, GrowArrow(a), Create(x), FadeIn(nv), rt=0.7)
        mp = rows([("the final exam = your frozen eval set", INK), ("an exam question in the deck = contamination", GOLD)], 28, 0.25).shift(DOWN * 1.5)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in mp], lag_ratio=0.6), rt=1.2)
        self.close(s)

        # 7 · Contamination
        s = "leak"; self.title(7, "Contamination")
        tr = VGroup(*[Square(0.3, color=BLUE, fill_opacity=0.3) for _ in range(24)]).arrange_in_grid(4, 6, buff=0.06).shift(LEFT * 2.4)
        te = VGroup(*[Square(0.3, color=GREEN, fill_opacity=0.3) for _ in range(12)]).arrange_in_grid(4, 3, buff=0.06).shift(RIGHT * 2.4)
        tl = T("train", 24, BLUE).next_to(tr, DOWN, buff=0.2); tel = T("validation", 24, GREEN).next_to(te, DOWN, buff=0.2)
        lc = T("Lee and colleagues: over 4% of validation sets overlap with train", 28, RED).shift(UP * 2.2)
        self.go(s, 0, FadeIn(tr), FadeIn(te), FadeIn(tl), FadeIn(tel), FadeIn(lc), rt=0.8)
        self.mid(s, 0, 0.45, te[4].animate.set_color(RED).set_fill(RED, 0.8), tr[9].animate.set_color(RED).set_fill(RED, 0.8), rt=0.6)
        self.close(s)

        # 8 · Two rules
        s = "rules"; self.title(8, "Two rules")
        r1 = T("1. dedupe before you split; split by customer or by time", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(r1), rt=0.5)
        cu = node("customer ID", INK, w=2.6).shift(LEFT * 4.4 + UP * 0.4)
        hs = node("a number from 0 to 99", GOLD, w=3.6).shift(LEFT * 0.6 + UP * 0.4)
        tr_ = node("train", BLUE, w=1.8, h=0.6, size=24).shift(RIGHT * 3.6 + UP * 1.0)
        ev = node("test", GREEN, w=1.8, h=0.6, size=24).shift(RIGHT * 3.6 + DOWN * 0.2)
        self.mid(s, 0, 0.6, FadeIn(cu), FadeIn(hs), FadeIn(tr_), FadeIn(ev), Create(arrow(cu.get_right(), hs.get_left())), Create(arrow(hs.get_right(), tr_.get_left())), rt=0.8)
        same = T("the same customer: always the same side", 26, GREEN).shift(DOWN * 1.0)
        r2 = T("2. check every row against every frozen eval set", 28, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(same), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(r2), rt=0.5)
        self.close(s)

        # 9 · The chat format
        s = "format"; self.title(9, "The chat format")
        row = code(['{"messages": [', '  {"role": "system", ...},', '  {"role": "user", ...},', '  {"role": "assistant", ...}]}'], 24, INK).shift(LEFT * 3.4 + UP * 0.6)
        rl = T("messages with role tags", 24, BLUE).next_to(row, UP, buff=0.25)
        tm = node("its own chat template", GOLD, w=3.8).shift(RIGHT * 3.2 + UP * 1.2)
        sp = T("special tokens mark each turn", 24, GOLD).next_to(tm, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(row), FadeIn(rl), FadeIn(tm), rt=0.7)
        self.mid(s, 0, 0.4, FadeIn(sp), rt=0.4)
        wr = T("the wrong tokens: much worse results", 26, RED).next_to(sp, DOWN, buff=0.3)
        self.mid(s, 0, 0.75, FadeIn(wr), rt=0.4)
        tk = T("the tokenizer applies the template", 28, GREEN).shift(DOWN * 1.4)
        sy = T("the same system line: training and real use", 28, GREEN).next_to(tk, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(tk), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(sy), rt=0.5)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        b, ar = chain(["scrub first", "dedupe, then split", "split by customer", "drop rows close to eval"], [RED, GOLD, BLUE, VIOLET], w=2.8, buff=0.4, size=22)
        VGroup(b, ar).shift(UP * 0.8)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.5), Create(ar), rt=2.0)
        n = T("Next: Build: small fine-tune", 30, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
