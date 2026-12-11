"""3Blue1Brown-style twin of "Why chunk, and fixed size with overlap" (w05d2-overlap), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d2-overlap.timeline.json manim -r 2560,1440 --fps 30 w05d2-overlap.manim.py FixedOverlap"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class FixedOverlap(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        pol = VGroup(*[Rectangle(width=0.55, height=0.75, color=INK, fill_opacity=0.15, stroke_width=1.5) for _ in range(20)]).arrange_in_grid(2, 10, buff=0.1).shift(UP * 1.0)
        pl = T("a 20-page policy, about many things at once", 28, DIM).next_to(pol, UP, buff=0.3)
        self.go(s, 0, FadeIn(pl), LaggedStart(*[FadeIn(p) for p in pol], lag_ratio=0.03), rt=1.0)
        one = VGroup(node("one vector for all of it?", GOLD, w=5.0), T("why does it need a cut?", 32, VIOLET)).arrange(DOWN, buff=0.35).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(one))
        self.close(s)

        # 2 · A blurry average
        s = "blur"; self.title(2, "A blurry average")
        vec = VGroup(*[Rectangle(width=0.14, height=0.5, stroke_width=0, fill_color=BLUE, fill_opacity=0.3 + 0.6 * ((i * 37) % 11) / 11) for i in range(40)]).arrange(RIGHT, buff=0.02).shift(UP * 2.0)
        vl = T("the same length for one line or 20 pages: 768 numbers", 26, DIM).next_to(vec, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(vec), FadeIn(vl))
        ax = Axes(x_range=[-1, 1], y_range=[-1, 1], x_length=4, y_length=3, tips=False, axis_config={"color": BG}).shift(LEFT * 3.4 + DOWN * 1.1)
        tops = VGroup(*[Dot(ax.c2p(x, y), color=c, radius=0.08) for x, y, c in [(-0.8, 0.6, GOLD), (0.7, 0.7, GREEN), (-0.6, -0.7, VIOLET), (0.8, -0.5, RED)]])
        avg = Dot(ax.c2p(0, 0), color=INK, radius=0.16)
        ag = T("whole policy: a blurry average", 24, INK).next_to(tops, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(tops), FadeIn(avg), FadeIn(ag))
        q = Star(5, outer_radius=0.16, color=GOLD, fill_opacity=1).move_to(ax.c2p(-0.7, 0.45))
        ql = T("fee question: a weak match", 24, RED).next_to(ag, DOWN, buff=0.2)
        qd = DashedLine(q.get_center(), avg.get_center(), color=RED, buff=0.2, stroke_width=2)
        self.go(s, 2, FadeIn(q), Create(qd), FadeIn(ql))
        ch = VGroup(*[Dot(ax.c2p(x, y), color=c, radius=0.1).shift(RIGHT * 6.8) for x, y, c in [(-0.8, 0.6, GOLD), (0.7, 0.7, GREEN), (-0.6, -0.7, VIOLET), (0.8, -0.5, RED)]])
        q2 = q.copy().shift(RIGHT * 6.8)
        cl = T("chunks: sharp vectors; the fee question lands by the fee chunk", 24, GREEN).next_to(ch, DOWN, buff=0.4)
        self.go(s, 3, FadeIn(ch), FadeIn(q2), FadeIn(cl))
        self.close(s)

        # 3 · Recipe cards
        s = "cards"; self.title(3, "Recipe cards")
        book = node("recipe book", GOLD, w=3.0, h=1.6).shift(LEFT * 4.4 + UP * 0.8)
        self.go(s, 0, FadeIn(book))
        cards = VGroup(*[card([t], GOLD, 22) for t in ["...soup: simmer. Pie: flour,", "butter, sugar, mix...", "bake for 20 minutes."]]).arrange(RIGHT, buff=0.3).shift(RIGHT * 1.6 + UP * 0.8)
        cl = T("a cut every 300 words", 24, GOLD).next_to(cards, UP, buff=0.25)
        self.go(s, 1, FadeIn(cl), LaggedStart(*[FadeIn(c) for c in cards], lag_ratio=0.3), rt=1.0)
        self.go(s, 2, cards[2][0].animate.set_stroke(RED), Indicate(cards[2], color=RED))
        mp = T("book = the doc    card = a chunk    a cut every 300 words = fixed-size chunking", 26, VIOLET).shift(DOWN * 1.0)
        self.go(s, 3, FadeIn(mp))
        br = T("It breaks: the retriever and the model see each chunk alone.", 26, RED).to_edge(DOWN, buff=0.6)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 4 · Size pulls two ways
        s = "size"; self.title(4, "Size pulls two ways")
        sm = card(["<b>small chunks</b>", "sharp vectors, narrow questions", "short prompt, cheaper answers"], GREEN, 24).shift(LEFT * 3.8 + UP * 1.2)
        self.go(s, 0, FadeIn(sm))
        ts = T("“It costs three dollars.” What does?", 26, RED).next_to(sm, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(ts))
        lg = card(["<b>large chunks</b>", "several topics in one vector", "a prompt full of unasked text"], RED, 24).shift(RIGHT * 3.6 + UP * 1.2)
        self.go(s, 2, FadeIn(lg))
        aim = T("Aim: the smallest piece that answers one question on its own.", 28, GOLD).shift(DOWN * 0.6)
        self.go(s, 3, Write(aim))
        lim = VGroup(T("nomic-embed-text: Ollama page 2,000 tokens; Hugging Face card 8,192", 24, DIM), T("they disagree: keep chunks well under 2,000; text past the limit can be cut", 24, GOLD)).arrange(DOWN, buff=0.15).to_edge(DOWN, buff=0.5)
        self.go(s, 4, FadeIn(lim[0]))
        self.go(s, 5, FadeIn(lim[1]))
        self.close(s)

        # 5 · Fixed size, with overlap
        s = "fixed"; self.title(5, "Fixed size, with overlap")
        h = T("cut every N words or tokens: any text, no structure needed", 28).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        bl = T("but the cutter is blind to topics", 26, RED).shift(UP * 1.8)
        self.go(s, 1, FadeIn(bl))
        L = 74; sc = 11.0 / L
        doc = VGroup(Rectangle(width=sc * 40, height=0.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.5), Rectangle(width=sc * 34, height=0.4, stroke_width=0, fill_color=VIOLET, fill_opacity=0.5)).arrange(RIGHT, buff=0).shift(UP * 0.8)
        dl = T("disputes page: 74 words, 2 sections", 22, DIM).next_to(doc, UP, buff=0.1).align_to(doc, LEFT)
        self.go(s, 2, FadeIn(doc), FadeIn(dl))
        x0 = doc.get_left()[0]
        chunks = VGroup(*[Rectangle(width=sc * min(30, L - st), height=0.35, color=GOLD, stroke_width=2.5).move_to([x0 + sc * st, 0.1 - 0.5 * i, 0], aligned_edge=LEFT) for i, st in enumerate([0, 20, 40, 60])])
        labs = VGroup(*[T(f"starts at {st}", 20, GOLD).next_to(c, RIGHT, buff=0.15) for c, st in zip(chunks, [0, 20, 40, 60])])
        cl = T("size 30, overlap 10: step = 30 - 10 = 20", 26, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(cl), rt=0.5)
        self.go(s, 4, LaggedStart(*[AnimationGroup(Create(c), FadeIn(l)) for c, l in zip(chunks, labs)], lag_ratio=0.4), rt=1.6)
        self.close(s)

        # 6 · Overlap cannot unmix
        s = "blend"; self.title(6, "Overlap cannot unmix")
        L = 74; sc = 11.0 / L
        doc = VGroup(Rectangle(width=sc * 40, height=0.4, stroke_width=0, fill_color=BLUE, fill_opacity=0.5), Rectangle(width=sc * 34, height=0.4, stroke_width=0, fill_color=VIOLET, fill_opacity=0.5)).arrange(RIGHT, buff=0).shift(UP * 1.6)
        x0 = doc.get_left()[0]
        chunks = VGroup(*[Rectangle(width=sc * min(30, L - st), height=0.35, color=GOLD, stroke_width=2.5).move_to([x0 + sc * st, 0.9 - 0.5 * i, 0], aligned_edge=LEFT) for i, st in enumerate([0, 20, 40, 60])])
        sv = T("a sentence cut at a boundary appears whole in at least one chunk", 26, GREEN).to_edge(DOWN, buff=1.4)
        self.go(s, 0, FadeIn(doc), FadeIn(chunks), FadeIn(sv))
        self.go(s, 1, chunks[1].animate.set_stroke(RED, 4), rt=0.6)
        bl = T("chunk 3: a blend of two topics; it matches neither question well", 26, RED).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(bl))
        self.close(s)

        # 7 · The numbers
        s = "numbers"; self.title(7, "The numbers")
        h = T("a Chroma study, with a strong embedding model", 26, DIM).shift(UP * 2.5)
        self.go(s, 0, FadeIn(h))
        df = VGroup(T("recall: share of the needed text that retrieval found", 24, GREEN), T("precision: share of the retrieved text that you needed", 24, GOLD)).arrange(DOWN, buff=0.12).shift(UP * 1.7)
        self.go(s, 1, FadeIn(df))
        hd = VGroup(T("setting", 26, DIM), T("recall", 26, GREEN), T("precision", 26, GOLD))
        r1 = VGroup(T("200 tokens, no overlap", 26), T("88.1\\%".replace("\\", ""), 28, GREEN), T("7\\%".replace("\\", ""), 28, GOLD))
        r2 = VGroup(T("800 tokens, 400 overlap (old OpenAI default)", 26), T("85.4\\%".replace("\\", ""), 28, GREEN), T("1.5\\%".replace("\\", ""), 28, GOLD))
        tb = VGroup(hd, r1, r2)
        for k, r in enumerate(tb):
            r[0].move_to([-2.6, 0.5 - 0.6 * k, 0]); r[1].move_to([2.4, 0.5 - 0.6 * k, 0]); r[2].move_to([4.4, 0.5 - 0.6 * k, 0])
        self.go(s, 2, FadeIn(hd), FadeIn(r1))
        self.go(s, 3, FadeIn(r2))
        n = T("big chunks with overlap: slightly less found, far more unneeded text", 26, RED).shift(DOWN * 1.6)
        self.go(s, 4, FadeIn(n))
        u = T("a small embedding model needed overlap to reach high recall", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 5, FadeIn(u))
        self.close(s)

        # 8 · Where to start
        s = "start"; self.title(8, "Where to start")
        a = node("question answering: 256 to 512 tokens, about 50 overlap", GOLD, w=8.6).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a))
        b = VGroup(T("Quarkus Easy RAG: 300 tokens, 30 overlap", 28, BLUE), T("LangChain4j pgvector example: 300 tokens, 50 overlap", 28, BLUE)).arrange(DOWN, buff=0.25).shift(UP * 0.1)
        self.go(s, 1, FadeIn(b))
        c = T("First guesses. Tune them with test questions.", 30, GREEN).shift(DOWN * 1.6)
        self.go(s, 2, Write(c))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = T("One vector for 20 pages is a blur: cut it.", 36).shift(UP * 1.8)
        self.go(s, 0, Write(m))
        r = VGroup(node("each vector about one thing", GREEN, w=5.0), node("overlap saves cut sentences", GOLD, w=5.0)).arrange(RIGHT, buff=0.5).shift(UP * 0.2)
        self.go(s, 1, FadeIn(r))
        b = T("A blind cut still mixes topics.", 30, RED).shift(DOWN * 1.2)
        nx = T("Next: cut at the headings, and add a header", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(b), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
