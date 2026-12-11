"""3Blue1Brown-style twin of "Measure retrieval, wire it in, read a refusal" (w12d4-refusal), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The story: the helper says "I do not know" to an easy question; is the search at fault, or the model?
render: TIMELINE=.../w12d4-refusal.timeline.json manim -r 2560,1440 --fps 30 w12d4-refusal.manim.py ReadARefusal"""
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


def tag(label, color, size=18):
    t = T(label, size, color)
    box = RoundedRectangle(corner_radius=0.1, width=t.width + 0.24, height=t.height + 0.16, stroke_color=color, stroke_width=2, fill_color=BG, fill_opacity=1)
    return VGroup(box, t.move_to(box))


def arrow(a, b, color=DIM, buff=0.08):
    return Arrow(a, b, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


def rows(items, size=30, buff=0.4):
    """Numbered rows: [(n, text, color)], left aligned."""
    return VGroup(*[VGroup(T(f"<b>{n}</b>", size + 4, GOLD), T(t, size, c)).arrange(RIGHT, buff=0.4) for n, t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


class ReadARefusal(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        t, lim = self.line(sid, k), SC[sid]["end"] - 1.65  # every line fully drawn by the scene end minus 1.6 s
        if anims:
            rt = min(rt, max(0.4, lim - t)); t = min(t, lim - rt)
        self.until(t)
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
        # 1 · Search or model?
        s = "pickup"; self.title(1, "Search or model?")
        h = T("make the policy path good", 30, GREEN).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h), rt=0.5)
        q = node("an easy question", INK, w=3.6).shift(LEFT * 4.0 + UP * 0.8)
        hp = node("The helper", VIOLET, w=2.8).shift(UP * 0.8)
        an = node("“I do not know”", RED, w=3.6).shift(RIGHT * 4.0 + UP * 0.8)
        a1, a2 = arrow(q.get_right(), hp.get_left()), arrow(hp.get_right(), an.get_left())
        self.go(s, 1, FadeIn(q), GrowArrow(a1), FadeIn(hp), GrowArrow(a2), FadeIn(an), rt=0.7)
        f1 = T("the search at fault?", 30, BLUE).shift(LEFT * 2.8 + DOWN * 1.2)
        f2 = T("the model at fault?", 30, GOLD).shift(RIGHT * 2.8 + DOWN * 1.2)
        self.mid(s, 1, 0.5, FadeIn(f1), FadeIn(f2), rt=0.5)
        self.close(s)

        # 2 · The folder of invoices
        s = "folder"; self.title(2, "The folder of invoices")
        ck = node("The clerk", VIOLET, w=2.6).shift(LEFT * 4.4 + UP * 1.4)
        fd = VGroup(*[Rectangle(width=1.0, height=1.3, stroke_color=INK, stroke_width=2, fill_color=BG, fill_opacity=1).shift(RIGHT * 0.15 * k + DOWN * 0.1 * k) for k in range(3)]).move_to([0, 1.4, 0])
        fl = T("a folder of invoices", 24, DIM).next_to(fd, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(ck), FadeIn(fd), FadeIn(fl), rt=0.6)
        ms = T("the right invoice: missing", 28, RED).shift(RIGHT * 4.0 + UP * 1.6)
        nm = T("no clerk can match it", 26, RED).next_to(ms, DOWN, buff=0.2)
        self.mid(s, 0, 0.55, FadeIn(ms), rt=0.4)
        self.mid(s, 0, 0.8, FadeIn(nm), rt=0.4)
        m1 = T("folder = the chunks the search returned", 28, BLUE).shift(DOWN * 0.8)
        m2 = T("a missed chunk: no prompt can save the answer", 28, RED).next_to(m1, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(m1), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(m2), rt=0.4)
        self.close(s)

        # 3 · Name it: recall@k
        s = "recall"; self.title(3, "Name it: recall@k")
        h = T("measure retrieval on its own first", 30, INK).shift(UP * 2.6)
        b, ar = chain(["Your test set", "the search", "Retrieved chunks"], [BLUE, VIOLET, GOLD], w=3.2, buff=0.6, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 1.5)
        nc = T("no chat call", 22, DIM).next_to(b[1], DOWN, buff=0.15)
        self.go(s, 0, FadeIn(h), rt=0.4)
        self.mid(s, 0, 0.3, LaggedStart(*[FadeIn(x) for x in b], lag_ratio=0.3), FadeIn(ar), FadeIn(nc), rt=1.0)
        df = T("recall@k: the share of the needed chunks that came back in the top k", 26, VIOLET).shift(UP * 0.2)
        self.go(s, 1, FadeIn(df), rt=0.5)
        top = VGroup(*[Square(0.7, stroke_color=DIM, stroke_width=2) for _ in range(4)]).arrange(RIGHT, buff=0.2).shift(LEFT * 2.6 + DOWN * 1.2)
        tl = T("top 4", 22, DIM).next_to(top, UP, buff=0.12)
        hit = Square(0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.85).move_to(top[1])
        nd = VGroup(T("needed: 2 chunks", 24, INK), T("in the top 4: 1", 24, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).shift(RIGHT * 2.2 + DOWN * 1.2)
        q = T("recall@4 = ?", 32, GOLD).shift(DOWN * 2.6)
        self.mid(s, 1, 0.4, FadeIn(top), FadeIn(tl), FadeIn(nd[0]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(hit), FadeIn(nd[1]), rt=0.4)
        self.mid(s, 1, 0.8, FadeIn(q), rt=0.4)
        a = T("recall@4 = 1 of 2 = 50%", 32, GOLD).move_to(q)
        ex = T("also: hit@4, MRR, a sweep of thresholds", 22, DIM).next_to(a, DOWN, buff=0.12)
        self.go(s, 2, Transform(q, a), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(ex), rt=0.4)
        self.close(s)

        # 4 · Fix it through the seam
        s = "seam"; self.title(4, "Fix it through the seam")
        rs = node("rest of the helper", DIM, w=3.6).shift(LEFT * 3.8 + UP * 1.6)
        sm = node("policy.answer()", VIOLET, w=3.6).shift(RIGHT * 1.0 + UP * 1.6)
        ln = Line(rs.get_right(), sm.get_left(), color=DIM, stroke_width=3)
        sl = T("a seam: swap one function, change nothing else", 24, VIOLET).next_to(VGroup(rs, sm), DOWN, buff=0.25)
        self.go(s, 0, FadeIn(rs), Create(ln), FadeIn(sm), rt=0.6)
        self.mid(s, 0, 0.5, FadeIn(sl), rt=0.4)
        r = rows([("1", "the doc title in front of the chunk text", GREEN), ("2", "MIN_SCORE, set from the sweep", GREEN),
                  ("3", "the reranker", GOLD), ("4", "another bot behind the seam: the RAG agent", RED)], size=26, buff=0.3).shift(DOWN * 1.3)
        cl = T("cheapest first", 22, DIM).next_to(r, LEFT, buff=0.4)
        self.go(s, 1, FadeIn(cl), FadeIn(r[0], shift=RIGHT * 0.2), rt=0.4)
        for k, f in ((1, 0.3), (2, 0.5), (3, 0.7)):
            self.mid(s, 1, f, FadeIn(r[k], shift=RIGHT * 0.2), rt=0.4)
        self.close(s)

        # 5 · How much fixes help
        s = "scale"; self.title(5, "How much fixes help")
        h = T("Anthropic: contextual retrieval · failures of top-20 retrieval, cut by", 28, INK).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h), rt=0.5)
        bars = VGroup()
        for k, (lab, v, c) in enumerate([("contextual embeddings", 35, BLUE), ("+ contextual BM25", 49, VIOLET), ("+ reranking", 67, GREEN)]):
            bb = Rectangle(width=v * 0.09, height=0.55, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-1.6, 1.0 - 0.95 * k, 0], aligned_edge=LEFT)
            bars.add(VGroup(T(lab, 26, c).next_to(bb, LEFT, buff=0.3), bb, T(f"{v}%", 28, c).next_to(bb, RIGHT, buff=0.25)))
        self.mid(s, 0, 0.6, FadeIn(bars[0]), rt=0.5)
        self.go(s, 1, FadeIn(bars[1]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(bars[2]), rt=0.5)
        self.close(s)

        # 6 · Wire it in
        s = "wire"; self.title(6, "Wire it in")
        rt_ = T("<tt>helper/main.py</tt> · the route table", 26, DIM).shift(UP * 2.5)
        wl = T("<tt>\"policy\": policy.answer</tt>", 34, BLUE).shift(UP * 1.6)
        ol = T("one line", 24, GOLD).next_to(wl, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(rt_), FadeIn(wl), FadeIn(ol), rt=0.6)
        mt = node("meta, for the trace line", VIOLET, w=4.6, h=0.8, size=26).shift(UP * 0.2)
        self.go(s, 1, FadeIn(mt), rt=0.4)
        fs = VGroup(*[T(t, 24, c) for t, c in [("retrieved: ids that came back", BLUE), ("sources: ids it cites", GOLD), ("note: why it refused", RED)]]).arrange(RIGHT, buff=0.7).shift(DOWN * 1.2)
        self.mid(s, 1, 0.3, LaggedStart(*[FadeIn(x) for x in fs], lag_ratio=0.35), rt=1.2)
        self.close(s)

        # 7 · Read a refusal
        s = "refusal"; self.title(7, "Read a refusal")
        q = T("“How much is the late fee?” · 3 times", 28, INK).shift(UP * 2.5)
        rs = VGroup(*[node(t, c, w=3.0, h=0.7, size=24) for t, c in [("1: fine", GREEN), ("2: fine", GREEN), ("3: I do not know", RED)]]).arrange(RIGHT, buff=0.4).shift(UP * 1.5)
        self.go(s, 0, FadeIn(q), rt=0.4)
        self.mid(s, 0, 0.45, LaggedStart(*[FadeIn(x) for x in rs], lag_ratio=0.3), rt=0.9)
        mt = T("meta: retrieved 4, cited 0", 28, VIOLET).shift(UP * 0.4)
        self.go(s, 1, FadeIn(mt), rt=0.4)
        ch = VGroup(*[node(f"#{k}", BLUE, w=0.9, h=0.6, size=24) for k in range(4)]).arrange(RIGHT, buff=0.15).shift(LEFT * 3.0 + DOWN * 0.8)
        cl = T("retrieved: #0 to #3", 22, BLUE).next_to(ch, DOWN, buff=0.15)
        c9 = node("cites #9", RED, w=2.2, h=0.6, size=24).shift(RIGHT * 3.0 + DOWN * 0.8)
        self.mid(s, 1, 0.45, FadeIn(ch), FadeIn(cl), rt=0.5)
        self.mid(s, 1, 0.7, FadeIn(c9), rt=0.4)
        gt = T("Gate 2: a made-up id, caught", 30, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(gt), rt=0.4)
        self.close(s)

        # 8 · Where is the fault?
        s = "fault"; self.title(8, "Where is the fault?")
        g = T("made-up source: blocked", 28, GREEN).shift(LEFT * 3.2 + UP * 2.2)
        b_ = T("no answer: a failure to fix", 28, RED).shift(RIGHT * 3.2 + UP * 2.2)
        self.go(s, 0, FadeIn(g), rt=0.4)
        self.mid(s, 0, 0.55, FadeIn(b_), rt=0.4)
        rf = node("Retrieval: fine · the right chunk came first", GREEN, w=7.4, h=0.8, size=26).shift(UP * 0.8)
        fa = node("fault: the answer step", RED, w=5.0, h=0.8, size=26).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(rf), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(fa), rt=0.4)
        f1 = T("fix 1: repeat the valid ids before the question", 26, GOLD).shift(DOWN * 1.6)
        f2 = T("fix 2: a stronger model for the answer step", 26, GOLD).next_to(f1, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(f1), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(f2), rt=0.4)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        b, ar = chain(["measure recall first", "fix through the seam", "the note finds the fault"], [BLUE, VIOLET, GOLD], w=3.8, buff=0.5, h=0.8, size=24)
        VGroup(b, ar).shift(UP * 1.4)
        self.go(s, 0, FadeIn(b[0]), rt=0.4)
        self.mid(s, 0, 0.35, GrowArrow(ar[0]), FadeIn(b[1]), rt=0.5)
        self.mid(s, 0, 0.65, GrowArrow(ar[1]), FadeIn(b[2]), rt=0.5)
        ev = T("the refusal: an eval case, before the fix", 30, GREEN).shift(DOWN * 0.4)
        tr = T("“Add evals”: 3 trials show a 1 in 3 failure", 26, DIM).next_to(ev, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ev), rt=0.4)
        self.mid(s, 1, 0.5, FadeIn(tr), rt=0.4)
        self.close(s)
