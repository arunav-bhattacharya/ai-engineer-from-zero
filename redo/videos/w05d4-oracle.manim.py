"""3Blue1Brown-style twin of "The same search in Oracle 26ai" (w05d4-oracle), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d4-oracle.timeline.json manim -r 2560,1440 --fps 30 w05d4-oracle.manim.py OracleSearch"""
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


class OracleSearch(Scene):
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
        # 1 · One database
        s = "ask"; self.title(1, "One database")
        db = RoundedRectangle(corner_radius=0.3, width=6.4, height=2.6, color=BLUE, fill_opacity=0.06).shift(UP * 0.7)
        dl = T("Oracle AI Database 26ai", 28, BLUE).next_to(db, UP, buff=0.15)
        rel = node("relational data", INK, w=2.6, size=26).move_to(db.get_center() + LEFT * 1.5)
        vec = node("vectors", VIOLET, w=2.0, size=26).move_to(db.get_center() + RIGHT * 1.7)
        self.go(s, 0, FadeIn(db), FadeIn(dl), FadeIn(rel), FadeIn(vec))
        one = T("one database to back up, and one to secure", 26, GREEN).next_to(db, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(one))
        bad = node("a vector from the wrong model, the wrong length", RED, h=0.7, size=24).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(bad, shift=UP * 0.3))
        self.close(s)

        # 2 · The vector column
        s = "table"; self.title(2, "The vector column")
        code = VGroup(*[T(f"<tt>{l}</tt>", 26) for l in ["CREATE TABLE chunks (", "    id NUMBER,", "    source VARCHAR2(200),", "    product VARCHAR2(50),", "    content CLOB,", "    embedding VECTOR(768, FLOAT32));"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.12).shift(LEFT * 2.6 + UP * 0.7)
        for ln_ in code[1:]: ln_.shift(RIGHT * 0.5)
        hl = SurroundingRectangle(code[5], color=VIOLET, buff=0.08)
        self.go(s, 0, FadeIn(code), Create(hl))
        w = node("wrong length", RED, w=2.2, h=0.6, size=22).move_to([4.6, 1.2, 0])
        er = T("a different length: an error at insert", 24, RED).move_to([3.8, 0.3, 0])
        self.go(s, 1, FadeIn(w), rt=0.4, tail=1.2)
        self.play(w.animate.next_to(hl, RIGHT, buff=0.1), run_time=0.6)
        self.play(w.animate.move_to([4.6, 1.2, 0]).set_opacity(0.4), FadeIn(er), run_time=0.6)
        rh = SurroundingRectangle(code[2:5], color=GOLD, buff=0.08)
        rl = T("relational columns, right beside the vector", 24, GOLD).move_to([3.8, -0.5, 0])
        self.go(s, 2, Create(rh), FadeIn(rl))
        fm = VGroup(T("FLOAT32: 4 bytes", 24, VIOLET), T("INT8: 1 byte", 24, VIOLET), T("BINARY: 1 bit", 24, VIOLET)).arrange(RIGHT, buff=0.8).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(fm))
        self.close(s)

        # 3 · Rules of the column
        s = "rules"; self.title(3, "Rules of the column")
        rr = rows([("✗ any kind of key, a B-tree index", RED), ("✗ the raw column in ORDER BY, GROUP BY, joins, comparisons", RED), ("✓ <tt>ORDER BY VECTOR_DISTANCE(embedding, :q)</tt>", GREEN)], 28, 0.45).shift(UP * 0.6)
        r3 = rr[2]
        hw = T("that is how you search", 24, GREEN).next_to(r3, DOWN, buff=0.2).align_to(r3, LEFT).shift(RIGHT * 0.45)
        self.go(s, 0, FadeIn(rr[0]))
        self.go(s, 1, FadeIn(rr[1]))
        self.go(s, 2, FadeIn(r3), FadeIn(hw))
        self.close(s)

        # 4 · Exact search first
        s = "exact"; self.title(4, "Exact search first")
        a = T("the source of truth; fast enough for a few thousand rows", 28, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        q = VGroup(*[T(f"<tt>{l}</tt>", 26) for l in ["SELECT id, content FROM chunks", "WHERE product = 'AutoPay'", "ORDER BY VECTOR_DISTANCE(embedding, :q, COSINE)", "FETCH FIRST 5 ROWS ONLY;"]]).arrange(DOWN, aligned_edge=LEFT, buff=0.12).shift(UP * 0.6)
        self.go(s, 1, FadeIn(q))
        d = T("a distance: smaller is closer. COSINE is the default.", 26, BLUE).shift(DOWN * 1.2)
        self.go(s, 2, FadeIn(d))
        dt = T("DOT: the negative dot product, like pgvector. A null input gives null.", 26, VIOLET).next_to(d, DOWN, buff=0.3)
        self.go(s, 3, FadeIn(dt))
        self.close(s)

        # 5 · The desk
        s = "desk"; self.title(5, "The desk")
        mp = VGroup(*[Rectangle(width=1.0, height=1.6, color=BLUE, fill_opacity=0.15) for _ in range(4)]).arrange(RIGHT, buff=0.02).shift(LEFT * 3.0 + UP * 0.9)
        roads = VGroup(Line(mp.get_corner(UL) + DR * 0.3, mp.get_corner(DR) + UL * 0.3, color=GOLD), Line(mp.get_left() + RIGHT * 0.2, mp.get_right() + LEFT * 0.2, color=BLUE))
        ml = T("the HNSW road map", 24, BLUE).next_to(mp, UP, buff=0.2)
        self.go(s, 0, FadeIn(mp), Create(roads), FadeIn(ml))
        desk = Line(LEFT * 0.05, RIGHT * 0.05, color=GOLD, stroke_width=8).shift(RIGHT * 3.2 + UP * 0.2)
        dkl = T("the desk: no room at all", 24, GOLD).next_to(desk, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(desk), FadeIn(dkl), mp.animate.set_opacity(0.3))
        m2 = T("road map = the HNSW index    desk = the vector pool in memory", 26, VIOLET).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(m2))
        self.close(s)

        # 6 · Size the pool
        s = "pool"; self.title(6, "Size the pool")
        g = T("<tt>VECTOR_MEMORY_SIZE</tt> starts at 0: the index has no place to live", 26, RED).shift(UP * 2.3)
        self.go(s, 0, FadeIn(g))
        adv = chain(["memory advisor", "a size", "your DBA sets it"], [BLUE, GOLD, GREEN], w=2.4, buff=0.7, size=24)
        VGroup(*adv).shift(UP * 1.0)
        self.go(s, 1, FadeIn(adv[0]), FadeIn(adv[1]))
        ci = card(["<tt>CREATE VECTOR INDEX chunks_hnsw ON chunks (embedding)</tt>", "<tt>ORGANIZATION INMEMORY NEIGHBOR GRAPH</tt>", "<tt>DISTANCE COSINE;</tt>"], DIM, 24).shift(DOWN * 0.6)
        self.go(s, 2, FadeIn(ci), rt=0.6, tail=0.8)
        self.play(Indicate(ci[1][2], color=GREEN), run_time=0.8)
        bd = T("A mismatch: Oracle skips the index and runs exact. Rows come back, slower, and no warning.", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(bd))
        self.close(s)

        # 7 · Approximate
        s = "approx"; self.title(7, "Approximate")
        a = VGroup(T("<tt>FETCH APPROX FIRST 5 ROWS ONLY</tt>", 26, BLUE), T("plan: <tt>VECTOR INDEX HNSW SCAN</tt>", 26, GREEN)).arrange(RIGHT, buff=0.8).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        sh = T("a filtered approximate query can return fewer than 5 rows: handle a short list", 24, GOLD).shift(UP * 1.5)
        self.go(s, 1, FadeIn(sh))
        ex = VGroup(*[node(t, GREEN if t != "E" else RED, w=0.6, h=0.55, size=22) for t in "ABCDE"]).arrange(RIGHT, buff=0.12)
        ap = VGroup(*[node(t, GREEN if t != "F" else DIM, w=0.6, h=0.55, size=22) for t in "ABCDF"]).arrange(RIGHT, buff=0.12)
        ls = VGroup(VGroup(T("exact", 22, DIM), ex).arrange(RIGHT, buff=0.25), VGroup(T("approx", 22, DIM), ap).arrange(RIGHT, buff=0.25)).arrange(DOWN, aligned_edge=RIGHT, buff=0.2).shift(LEFT * 3.0 + DOWN * 0.1)
        acc = T("4 shared of 5: accuracy 80%", 28, GREEN).next_to(ls, RIGHT, buff=0.8)
        self.go(s, 2, FadeIn(ls), FadeIn(acc))
        tg = T("Default target accuracy: unclear (Oracle blog: 90; Spring AI docs: 95). Set it yourself.", 24, VIOLET).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(tg))
        pd = T("Parallel DML on a table with an HNSW index: one worker at a time.", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(pd))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("The wrong length stops at insert. That check is a gift.", 32, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        bx = VGroup(*[node(t, c, w=2.4, size=24) for t, c in [("exact first", GREEN), ("size the pool", BLUE), ("match the metric", VIOLET), ("read the plan, compare", GOLD)]]).arrange(RIGHT, buff=0.35)
        self.go(s, 1, LaggedStart(*[FadeIn(b) for b in bx], lag_ratio=0.3), rt=1.0)
        nx = T("Next: Similarity search", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
