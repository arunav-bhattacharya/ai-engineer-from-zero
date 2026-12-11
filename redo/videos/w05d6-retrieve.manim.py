"""3Blue1Brown-style twin of "Inside retrieve: a dot product and the top 4" (w05d6-retrieve), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d6-retrieve.timeline.json manim -r 2560,1440 --fps 30 w05d6-retrieve.manim.py InsideRetrieve"""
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


class InsideRetrieve(Scene):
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
        # 1 · The late fee question
        s = "ask"; self.title(1, "The late fee question")
        ix = card(["<b>the index</b>", "27 chunks in 3 files", "built once, by ingest"], BLUE, 28).shift(LEFT * 3.4 + UP * 0.8)
        p = VGroup(person(GOLD), T("“Can you waive my late fee?”", 26, GOLD)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(ix), FadeIn(p))
        q = T("How does the bot find the right chunk?", 32, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(q))
        self.close(s)

        # 2 · Load, embed, check
        s = "load"; self.title(2, "Load, embed, check")
        fs = VGroup(*[node(t, BLUE, w=1.9, h=0.7, size=24) for t in ["vectors", "chunks", "meta"]]).arrange(RIGHT, buff=0.25).shift(LEFT * 3.6 + UP * 2.0)
        fl = T("loaded once, when Python imports retrieve", 22, BLUE).next_to(fs, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(fs), FadeIn(fl))
        pm = node("query prefix + model", GOLD, w=3.2, size=24, h=0.7).shift(RIGHT * 3.4 + UP * 2.0)
        a1 = arrow(fs[2], pm)
        nv = T("from the meta file, never from your environment", 22, GOLD).next_to(pm, DOWN, buff=0.2)
        self.go(s, 1, Create(a1), FadeIn(pm), FadeIn(nv))
        bx, ar = chain(["question", "embed", "size check"], [INK, VIOLET, GOLD], w=2.2, buff=0.7, size=24)
        VGroup(bx, ar).shift(DOWN * 0.4)
        ar = VGroup(*[arrow(bx[i], bx[i + 1]) for i in range(2)])
        sl = T("the model of the index; the same size as the index?", 22, DIM).next_to(bx, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(bx), FadeIn(ar), FadeIn(sl))
        er = node("no: a clear error, rebuild", RED, w=3.4, size=24, h=0.7).shift(LEFT * 3.0 + DOWN * 2.4)
        nz = node("yes: normalize", GREEN, w=3.0, size=24, h=0.7).shift(RIGHT * 3.0 + DOWN * 2.4)
        self.go(s, 3, FadeIn(er), FadeIn(nz))
        self.close(s)

        # 3 · The index of a book
        s = "reader"; self.title(3, "The index of a book")
        bk = card(["<b>Index</b>", "fee, late .......... 112", "refund ............. 87", "waiver ............. 114"], GOLD, 24).shift(LEFT * 3.6 + UP * 0.9)
        wl = T("ingest wrote it once, slowly", 22, GOLD).next_to(bk, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(bk), FadeIn(wl))
        rd = person(BLUE).shift(RIGHT * 0.6 + UP * 0.9)
        pg = VGroup(*[Rectangle(width=0.7, height=1.0, color=INK, fill_opacity=0.15) for _ in range(2)]).arrange(RIGHT, buff=0.05).shift(RIGHT * 3.6 + UP * 0.9)
        rl = T("retrieve: the reader turns straight to the pages", 22, BLUE).next_to(VGroup(rd, pg), DOWN, buff=0.3)
        self.go(s, 1, FadeIn(rd), FadeIn(pg), Create(arrow(rd, pg)), FadeIn(rl))
        mp = T("lookup = one dot product per chunk    pages = the top 4 hits", 26, VIOLET).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: a book index matches words; retrieval matches meaning, and can bring a page that only sounds related.", 22, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 4 · Score every chunk
        s = "score"; self.title(4, "Score every chunk")
        code = T("<tt>scores = vectors @ q</tt>", 34, GOLD).shift(UP * 2.3)
        mat = Rectangle(width=2.6, height=3.0, color=BLUE, fill_opacity=0.15).shift(LEFT * 4.6 + DOWN * 0.5)
        ml = T("27 × 768", 24, BLUE).move_to(mat)
        qv = Rectangle(width=0.3, height=3.0, color=VIOLET, fill_opacity=0.25).next_to(mat, RIGHT, buff=0.4)
        ql = T("q", 26, VIOLET).next_to(qv, DOWN, buff=0.15)
        self.go(s, 0, Write(code), FadeIn(mat), FadeIn(ml), FadeIn(qv), FadeIn(ql), rt=1.0)
        import random
        rnd = random.Random(14)
        sc = [round(rnd.uniform(0.30, 0.62), 2) for _ in range(27)]
        sc[13] = 0.78; sc[4] = 0.66; sc[20] = 0.64; sc[8] = 0.63
        col = VGroup(*[Rectangle(width=0.16, height=0.1, stroke_width=0, fill_color=GOLD, fill_opacity=0.2 + v) for v in sc]).arrange(DOWN, buff=0.01).next_to(qv, RIGHT, buff=0.9)
        eq = MathTex("=", font_size=40, color=INK).move_to((qv.get_right() + col.get_left()) / 2)
        cl = T("27 scores, one per row", 22, GOLD).next_to(col, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(eq), FadeIn(col), FadeIn(cl))
        order = sorted(range(27), key=lambda i: -sc[i])
        top = VGroup(*[node(f"row {i + 1}", GREEN if k else GOLD, w=2.6, h=0.55, size=22) for k, i in enumerate(order[:4])]).arrange(DOWN, buff=0.15).shift(RIGHT * 3.6 + DOWN * 0.3)
        tl = T("sort, best first, keep the top 4", 24, GREEN).next_to(top, UP, buff=0.25)
        self.go(s, 2, FadeIn(tl), LaggedStart(*[FadeIn(t) for t in top], lag_ratio=0.25), rt=1.0)
        cw = T("row 14: the courtesy waiver, traced through ingest", 24, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 3, Indicate(top[0], color=GOLD), FadeIn(cw))
        self.close(s)

        # 5 · Cut, then return
        s = "cut"; self.title(5, "Cut, then return")
        a = T("drop each hit below the minimum score: 0.5 to start", 28, GOLD).shift(UP * 2.3)
        g = T("only a guess for nomic-embed-text", 22, DIM).next_to(a, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(a), FadeIn(g))
        tn = T("tune it: on-topic and off-topic questions, note each best score, cut between the groups", 24, VIOLET).shift(UP * 0.9)
        self.go(s, 1, FadeIn(tn))
        d = card(["<tt>{ id, source, heading, text, score }</tt>", "one plain dictionary per hit"], GREEN, 28).shift(DOWN * 0.9)
        pp = T("the prompt step needs nothing more", 24, GREEN).next_to(d, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(d), FadeIn(pp))
        self.close(s)

        # 6 · How much work
        s = "speed"; self.title(6, "How much work")
        a = T("one search over every chunk: about 2 microseconds on our test machine", 28, GREEN).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        m = MathTex(r"27 \times 768 \times 4\ \text{bytes} \approx 83\ \text{KB}", font_size=44, color=GOLD).shift(UP * 0.9)
        self.go(s, 1, Write(m))
        np_ = T("a numpy matrix: exact, instant, no server to run", 28, BLUE).shift(DOWN * 0.3)
        mw = T("Max Woolf makes the same case for small sets of embeddings", 22, DIM).next_to(np_, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(np_), FadeIn(mw))
        rb = node("rebuild: delete the index folder, run ingest again", VIOLET, h=0.8, size=26).shift(DOWN * 2.2)
        self.go(s, 3, FadeIn(rb))
        self.close(s)

        # 7 · A snapshot
        s = "snapshot"; self.title(7, "A snapshot")
        bx, ar = chain(["docs", "ingest", "index", "retrieve"], [INK, VIOLET, BLUE, GOLD], w=2.0, buff=0.7, size=26)
        VGroup(bx, ar).shift(UP * 1.6)
        ar = VGroup(*[arrow(bx[i], bx[i + 1]) for i in range(3)])
        sn = T("a snapshot: retrieve never reads the docs. Edit a doc: run ingest again.", 26, GOLD).next_to(bx, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(bx), FadeIn(ar), FadeIn(sn))
        cal = node("the rest of the bot", INK, w=3.0).shift(LEFT * 4.0 + DOWN * 1.6)
        rt_ = node("retrieve()", GOLD, w=2.4).shift(LEFT * 0.4 + DOWN * 1.6)
        st = VGroup(*[node(t, c, w=2.4, h=0.6, size=22) for t, c in [("numpy now", BLUE), ("pgvector later", DIM), ("or Oracle", DIM)]]).arrange(DOWN, buff=0.12).shift(RIGHT * 3.6 + DOWN * 1.6)
        hid = VGroup(arrow(cal, rt_), arrow(rt_, st))
        ol = T("a move changes one file", 22, GREEN).next_to(rt_, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(cal), FadeIn(rt_), FadeIn(st), Create(hid), FadeIn(ol))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        steps = ["prefix", "embed", "size check", "normalize", "dot product", "top 4", "threshold"]
        cs = [GOLD, VIOLET, GOLD, GREEN, BLUE, GREEN, RED]
        bx = VGroup(*[node(t, c, w=1.5, h=0.7, size=22) for t, c in zip(steps, cs)]).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        ar = VGroup(*[arrow(bx[i], bx[i + 1], buff=0.04) for i in range(6)])
        self.go(s, 0, LaggedStart(*[FadeIn(b) for b in bx], lag_ratio=0.15), FadeIn(ar), rt=1.2)
        b = T("Search is one line of math, over a small file.", 36, GOLD).shift(DOWN * 0.4)
        self.go(s, 1, Write(b))
        nx = T("Next: Build: first RAG bot, part 2", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
