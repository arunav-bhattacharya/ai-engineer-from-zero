import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def hbar(label, p, color, unit=9.0, size=28, val=None):
    """One labelled horizontal bar: label | bar of length p * unit | value."""
    lab = T(label, size, INK)
    bar = Rectangle(width=max(0.04, p * unit), height=0.34, stroke_width=0, fill_color=color, fill_opacity=0.85)
    v = T(val if val is not None else f"{round(p * 100, 1)}%", size - 2, color)
    return lab, bar, v


class Retrieval(Scene):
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

    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chart(self, data, unit, x0=-2.2, top=1.6, step=0.62, size=28):
        """Bars that start at x0, one row per item: (label, p, color, shown value)."""
        labs, bars, vals = VGroup(), VGroup(), VGroup()
        for i, (label, p, col, val) in enumerate(data):
            lab, bar, v = hbar(label, p, col, unit, size, val)
            y = top - i * step
            lab.move_to([x0 - 0.3, y, 0], aligned_edge=RIGHT)
            bar.move_to([x0, y, 0], aligned_edge=LEFT)
            v.next_to(bar, RIGHT, buff=0.2)
            labs.add(lab); bars.add(bar); vals.add(v)
        return labs, bars, vals


    def arrow(self, a, b, color=INK):
        return Arrow(a.get_right(), b.get_left(), buff=0.12, color=color, stroke_width=3)

    def vec(self, ax, x, y, color, label, side=RIGHT):
        a = Arrow(ax.c2p(0, 0), ax.c2p(x, y), buff=0, color=color, stroke_width=5, max_tip_length_to_length_ratio=0.08)
        t = T(label, 28, color).next_to(a.get_end(), side, buff=0.15)
        return a, t

    def construct(self):
        # 1 · Inside the librarian
        s = "ask"; self.title(1, "Inside the librarian")
        lib = T("In the open-book exam, a librarian finds the right pages.", 32, DIM).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(lib))
        q = T("“I was charged twice. When do I get my money back?”", 36, GOLD).next_to(lib, DOWN, buff=0.6)
        self.go(s, 1, Write(q))
        doc = node("refund doc:  “a duplicate payment is refunded”", GREEN, w=9.0, h=0.9, size=30).next_to(q, DOWN, buff=0.7)
        nope = T("no “charged twice” in it", 30, RED).next_to(doc, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(doc)); self.wait(2.4); self.play(FadeIn(nope), run_time=0.5)
        how = T("So how does a search find that doc?", 40, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(how))
        self.close(s)

        # 2 · Keywords
        s = "words"; self.title(2, "Keywords")
        h = T("Keyword search: match the words", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        qw = VGroup(T("charged", 34, GOLD), T("twice", 34, GOLD)).arrange(RIGHT, buff=0.3)
        dw = VGroup(*[T(w, 34, BLUE) for w in ["a", "duplicate", "payment", "is", "refunded"]]).arrange(RIGHT, buff=0.3)
        rows = VGroup(VGroup(T("question:", 30, DIM), qw).arrange(RIGHT, buff=0.4), VGroup(T("refund doc:", 30, DIM), dw).arrange(RIGHT, buff=0.4)).arrange(DOWN, aligned_edge=LEFT, buff=0.5).next_to(h, DOWN, buff=0.8)
        self.go(s, 1, FadeIn(rows))
        zero = T("words in common: 0", 34, RED).next_to(rows, DOWN, buff=0.6)
        self.wait(2.6); self.play(FadeIn(zero), run_time=0.5)
        rare = T("Customers rarely use your words.", 32, INK).next_to(zero, DOWN, buff=0.6)
        wish = T("The wish: a search that matches what the words mean.", 34, GREEN).to_edge(DOWN, buff=0.8)
        self.go(s, 2, FadeIn(rare)); self.wait(1.2); self.play(Write(wish), run_time=0.8)
        self.close(s)

        # 3 · Songs like this one
        s = "songs"; self.title(3, "Songs like this one")
        h = T("A music app: “more songs like this one”", 34, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        hdr = VGroup(*[T(t, 28, DIM) for t in ["song", "energy", "mood", "tempo"]])
        r1 = VGroup(*[T(t, 28, c) for t, c in [("this song", GOLD), ("0.8", GOLD), ("0.6", GOLD), ("0.7", GOLD)]])
        r2 = VGroup(*[T(t, 28, c) for t, c in [("song A", GREEN), ("0.8", GREEN), ("0.5", GREEN), ("0.7", GREEN)]])
        r3 = VGroup(*[T(t, 28, c) for t, c in [("song C", DIM), ("0.1", DIM), ("0.9", DIM), ("0.2", DIM)]])
        tab = VGroup(hdr, r1, r2, r3)
        for r in tab:
            for j, c in enumerate(r):
                c.move_to([-3.0 + j * 2.0, 0, 0])
        for i, r in enumerate(tab):
            r.shift(UP * (1.9 - i * 0.5))
        cap = T("example scores", 24, DIM).next_to(tab, DOWN, buff=0.25).align_to(tab, LEFT)
        self.go(s, 1, FadeIn(hdr), FadeIn(r1), FadeIn(r2), FadeIn(r3), FadeIn(cap), rt=1.0)
        close_ = T("similar scores: the songs feel alike", 28, GREEN).next_to(cap, DOWN, buff=0.35).align_to(tab, LEFT)
        self.play(FadeIn(close_), run_time=0.5)
        mp = self.rows([("a song = a chunk of your docs", VIOLET), ("its scores = its embedding", VIOLET), ("songs like this one = the closest chunks", VIOLET)], 30, 0.2).next_to(close_, DOWN, buff=0.45).align_to(tab, LEFT)
        self.go(s, 2, FadeIn(mp[0])); self.wait(1.8); self.play(FadeIn(mp[1]), run_time=0.5); self.wait(1.6); self.play(FadeIn(mp[2]), run_time=0.5)
        real = T("a real embedding: 768 scores, from a model such as <tt>nomic-embed-text</tt>", 28, GOLD).to_edge(DOWN, buff=0.8)
        self.go(s, 3, FadeIn(real))
        self.close(s)

        # 4 · Before anyone asks
        s = "index"; self.title(4, "Before anyone asks")
        h = T("The preparation, before anyone asks", 36, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        steps = VGroup(node("load", DIM, w=1.9), node("split", GOLD, w=1.9), node("embed", BLUE, w=1.9), node("store", VIOLET, w=1.9)).arrange(RIGHT, buff=0.7).next_to(h, DOWN, buff=0.8)
        arr = VGroup(*[self.arrow(steps[i], steps[i + 1]) for i in range(3)])
        self.go(s, 1, FadeIn(steps[0]), GrowArrow(arr[0]), FadeIn(steps[1]), rt=0.9)
        sp = T("chunks of a few hundred tokens, about one idea each", 28, GOLD).next_to(steps, DOWN, buff=0.5)
        self.play(FadeIn(sp), run_time=0.5)
        self.go(s, 2, GrowArrow(arr[1]), FadeIn(steps[2]), GrowArrow(arr[2]), FadeIn(steps[3]), rt=1.0)
        st = T("each chunk and its embedding: Postgres with <tt>pgvector</tt>", 28, VIOLET).next_to(sp, DOWN, buff=0.3)
        self.play(FadeIn(st), run_time=0.5)
        blur = T("One set of scores for a 30-page doc blurs all of its topics.", 32, RED).to_edge(DOWN, buff=0.8)
        self.go(s, 3, Write(blur))
        self.close(s)

        # 5 · Arrows
        s = "arrows"; self.title(5, "Arrows")
        ax = Axes(x_range=[0, 1, 0.5], y_range=[0, 1, 0.5], x_length=4.6, y_length=4.6, axis_config={"color": DIM, "include_ticks": False}).shift(LEFT * 3.2 + DOWN * 0.4)
        qa, qt = self.vec(ax, 0.9, 0.1, GOLD, "question [0.9, 0.1]", RIGHT)
        ra, rt_ = self.vec(ax, 0.8, 0.2, GREEN, "refund [0.8, 0.2]", UP)
        fa, ft = self.vec(ax, 0.1, 0.9, BLUE, "fee [0.1, 0.9]", RIGHT)
        self.go(s, 0, Create(ax), GrowArrow(qa), FadeIn(qt), rt=1.0)
        self.play(GrowArrow(ra), FadeIn(rt_), GrowArrow(fa), FadeIn(ft), run_time=0.8)
        cs = T("Cosine similarity", 44, VIOLET).shift(RIGHT * 3.2 + UP * 1.8)
        cd = T("compares the direction of two arrows", 28, INK).next_to(cs, DOWN, buff=0.25)
        self.go(s, 1, Write(cs), FadeIn(cd))
        arc1 = Angle(Line(ax.c2p(0, 0), ax.c2p(0.9, 0.1)), Line(ax.c2p(0, 0), ax.c2p(0.8, 0.2)), radius=1.6, color=GREEN)
        v1 = T("question and refund: about 0.99", 32, GREEN).next_to(cd, DOWN, buff=0.6)
        self.go(s, 2, Create(arc1)); self.wait(2.6); self.play(FadeIn(v1), run_time=0.5)
        arc2 = Angle(Line(ax.c2p(0, 0), ax.c2p(0.9, 0.1)), Line(ax.c2p(0, 0), ax.c2p(0.1, 0.9)), radius=0.9, color=BLUE)
        v2 = T("question and fee: about 0.22", 32, BLUE).next_to(v1, DOWN, buff=0.3)
        small = T("a small angle: a high score", 26, DIM).next_to(v2, DOWN, buff=0.4)
        self.go(s, 3, Create(arc2), FadeIn(v2)); self.play(FadeIn(small), run_time=0.5)
        self.close(s)

        # 6 · Make a guess
        s = "guess"; self.title(6, "Make a guess")
        h = T("Score every chunk against the question, and sort.", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        g = T("The refund doc never says “charged twice”. Does it still win?", 30, VIOLET).next_to(h, DOWN, buff=0.35)
        g2 = T("Pause, and make a guess.", 30, VIOLET).next_to(g, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(g), FadeIn(g2))
        data = [("refund doc", 0.71, GREEN, "0.71"), ("another chunk", 0.5, DIM, ""), ("another chunk", 0.42, DIM, "")]
        labs, bars, vals = self.chart(data, 7.0, x0=-1.6, top=-0.2, step=0.62, size=28)
        first = T("1st", 30, GREEN).next_to(bars[0], LEFT, buff=0.2).next_to(labs[0], LEFT, buff=0.3)
        self.go(s, 2, FadeIn(labs), LaggedStart(*[GrowFromEdge(b, LEFT) for b in bars], lag_ratio=0.3), FadeIn(vals), FadeIn(first), rt=1.4)
        sm = T("That is search by meaning.", 36, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 3, Write(sm))
        self.close(s)

        # 7 · Top-k
        s = "topk"; self.title(7, "Top-k")
        ranked = VGroup(*[node(f"chunk {i}", GREEN if i <= 3 else DIM, w=2.4, h=0.55, size=26) for i in range(1, 7)]).arrange(DOWN, buff=0.1).shift(LEFT * 4.2 + DOWN * 0.2)
        cut = DashedLine(LEFT * 1.6, RIGHT * 1.6, color=RED).move_to((ranked[2].get_bottom() + ranked[3].get_top()) / 2)
        kl = T("top-k = 3", 28, RED).next_to(cut, RIGHT, buff=0.2)
        tk = T("Top-k", 48, VIOLET).to_edge(UP, buff=1.2).shift(RIGHT * 1.6)
        tkd = T("how many chunks you keep. 3 to 5 is a common start.", 28, INK).next_to(tk, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(ranked), Write(tk), rt=0.9)
        self.play(Create(cut), FadeIn(kl), FadeIn(tkd), ranked[3:].animate.set_opacity(0.35), run_time=0.8)
        pr = VGroup(node("your instructions", VIOLET, w=4.6, h=0.6, size=26), node("chunk 1 · chunk 2 · chunk 3", GREEN, w=4.6, h=0.6, size=26), node("the question", GOLD, w=4.6, h=0.6, size=26)).arrange(DOWN, buff=0.08).shift(RIGHT * 2.2 + DOWN * 0.6)
        pl = T("one prompt", 28, DIM).next_to(pr, UP, buff=0.2)
        self.go(s, 1, FadeIn(pl), LaggedStart(*[FadeIn(p, shift=LEFT * 0.2) for p in pr], lag_ratio=0.4), rt=1.2)
        rule = T("Answer only from the chunks, or say “I do not know”.", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(rule))
        self.close(s)

        # 8 · Where it breaks
        s = "limits"; self.title(8, "Where it breaks")
        r0 = self.rows([("Embeddings capture how people use words:", VIOLET), ("close to meaning, and still a different thing.", VIOLET)], 30, 0.15).to_edge(UP, buff=1.2)
        self.go(s, 0, FadeIn(r0))
        gb = T("“good” and “bad” appear in similar sentences, so their arrows sit close", 28, RED).next_to(r0, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(gb))
        cs_ = self.rows([("big chunk: noise, and more tokens", GOLD), ("small chunk: loses the sentence that explains its rule", GOLD)], 28, 0.18).next_to(gb, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(cs_))
        mix = T("Never mix embedding models: their vectors do not line up.", 30, RED).next_to(cs_, DOWN, buff=0.45)
        self.go(s, 3, FadeIn(mix))
        ov = T("The 4k default (Calling a model from code): five long chunks overflow it.", 28, DIM).next_to(mix, DOWN, buff=0.35)
        self.go(s, 4, FadeIn(ov))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        h = T("How does search find a doc that never says “charged twice”?", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(h))
        r = self.rows([("1 · embed the question", BLUE), ("2 · score every chunk by direction", GREEN), ("3 · keep the top few", GOLD)], 32, 0.25).next_to(h, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in r], lag_ratio=0.5), rt=1.4)
        lb = T("The librarian is a sort by closeness, with a cut after top-k.", 32, VIOLET).next_to(r, DOWN, buff=0.6)
        self.go(s, 2, Write(lb))
        nx = T("Next: what happens when the right page never arrives.", 28, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
