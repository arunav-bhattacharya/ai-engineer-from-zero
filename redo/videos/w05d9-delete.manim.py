"""3Blue1Brown-style twin of "A delete that frees nothing" (w05d9-delete), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d9-delete.timeline.json manim -r 2560,1440 --fps 30 w05d9-delete.manim.py DeleteFreesNothing"""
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


class DeleteFreesNothing(Scene):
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

    def segs(self, n, rows, dead=None, y=0.0, w=1.0):
        dead = dead or [0] * n
        out = VGroup()
        for i in range(n):
            box = Rectangle(width=w, height=1.4, color=BLUE, fill_opacity=0.12)
            d = Rectangle(width=w, height=1.4 * dead[i] / rows[i], stroke_width=0, fill_color=RED, fill_opacity=0.55).move_to(box, aligned_edge=DOWN) if dead[i] else VMobject()
            out.add(VGroup(box, d))
        return out.arrange(RIGHT, buff=0.15).shift(UP * y)

    def construct(self):
        # 1 · The Friday cleanup
        s = "ask"; self.title(1, "The Friday cleanup")
        a = card(["<b>Friday</b>", "delete the tickets of retired products:", "30% of the store, to free memory"], GOLD, 26).shift(LEFT * 3.4 + UP * 1.0)
        self.go(s, 0, FadeIn(a))
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 1, 0.5], x_length=4.4, y_length=2.0, tips=False, axis_config={"color": DIM}).shift(RIGHT * 3.4 + UP * 0.8)
        gr = ax.plot(lambda x: 0.7, x_range=[0, 4], color=BLUE)
        gl = T("memory on Monday: the same", 24, BLUE).next_to(ax, DOWN, buff=0.2)
        self.go(s, 1, Create(ax), Create(gr), FadeIn(gl))
        q = T("Is the dashboard wrong, or did the delete free nothing?", 30, VIOLET).shift(DOWN * 2.0)
        self.go(s, 2, FadeIn(q))
        self.close(s)

        # 2 · Open the box
        s = "box"; self.title(2, "Open the box")
        bx = Rectangle(width=5.0, height=2.4, color=DIM, fill_opacity=0.08).shift(UP * 0.6)
        bl = T("the vector database", 26, DIM).next_to(bx, UP, buff=0.2)
        path = T("insert → ... → delete", 28, GOLD).move_to(bx)
        self.go(s, 0, FadeIn(bx), FadeIn(bl), FadeIn(path))
        ty = T("a toy collection: 10,000 points stand in for the ticket store", 26, BLUE).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(ty))
        self.close(s)

        # 3 · The write-ahead log
        s = "wal"; self.title(3, "The write-ahead log")
        rows = VGroup(*[VGroup(T(f"#{n}", 22, GOLD), T(op, 22, INK)).arrange(RIGHT, buff=0.4) for n, op in [(101, "insert 17"), (102, "insert 18"), (103, "delete 4"), (104, "update 9")]]).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        wal = VGroup(SurroundingRectangle(rows, color=GOLD, buff=0.3), rows).shift(LEFT * 3.4 + UP * 0.4)
        wl = T("WAL: every operation, in order, with a sequence number", 24, GOLD).next_to(wal, UP, buff=0.25)
        self.go(s, 0, FadeIn(wal), FadeIn(wl))
        pl = T("in the WAL: a power loss does not lose it", 26, GREEN).move_to([3.2, 0.8, 0])
        pg = T("Postgres: the same idea, for every table", 24, BLUE).next_to(pl, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(pl), FadeIn(pg))
        self.close(s)

        # 4 · Segments
        s = "segment"; self.title(4, "Segments")
        sg = card(["<b>a segment</b>", "vectors, payload, indexes, an ID map"], BLUE, 26).shift(UP * 2.0)
        self.go(s, 0, FadeIn(sg))
        ap = VGroup(Rectangle(width=2.4, height=1.4, color=GREEN, fill_opacity=0.12), T("appendable", 24, GREEN)).arrange(ORIGIN).shift(LEFT * 3.4 + DOWN * 0.3)
        al = T("no vector index: a full scan is fast enough", 22, GREEN).next_to(ap, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ap), FadeIn(al))
        se = VGroup(Rectangle(width=2.4, height=1.4, color=BLUE, fill_opacity=0.12), T("sealed + HNSW", 24, BLUE)).arrange(ORIGIN).shift(RIGHT * 0.4 + DOWN * 0.3)
        nw = VGroup(Rectangle(width=2.4, height=1.4, color=GREEN, fill_opacity=0.12), T("new appendable", 24, GREEN)).arrange(ORIGIN).shift(RIGHT * 4.0 + DOWN * 0.3)
        th = T("past the indexing threshold", 22, GOLD).next_to(se, DOWN, buff=0.2)
        mv = T("Milvus: growing and sealed", 22, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(se), FadeIn(th), FadeIn(nw), FadeIn(mv))
        self.close(s)

        # 5 · The library
        s = "library"; self.title(5, "The library")
        lg = node("logbook", GOLD, w=2.2).shift(LEFT * 5.0 + UP * 1.4)
        ct = node("open cart", GREEN, w=2.2).shift(LEFT * 2.2 + UP * 1.4)
        self.go(s, 0, FadeIn(lg), FadeIn(ct), Create(arrow(lg, ct)))
        sc = node("new section, own catalog", BLUE, w=3.4).shift(RIGHT * 1.6 + UP * 1.4)
        sl = VGroup(Rectangle(width=0.5, height=0.3, color=RED, fill_opacity=0.6), T("a slip: stays until a weekend cleanup", 22, RED)).arrange(RIGHT, buff=0.2).next_to(sc, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(sc), Create(arrow(ct, sc)), FadeIn(sl))
        mp = T("logbook = WAL    cart = appendable segment    section = sealed segment    slip = deleted mark", 22, VIOLET).shift(DOWN * 0.8)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: a reader checks one section; a query searches every cart and every section.", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 6 · Search every segment
        s = "merge"; self.title(6, "Search every segment")
        a = T("10,000 points: 10,000 WAL entries, 10 segments of 1,000 rows", 26, INK).shift(UP * 2.4)
        sg = self.segs(10, [1000] * 10, y=0.8)
        self.go(s, 0, FadeIn(a), FadeIn(sg))
        mg = node("merge into one top k", GOLD, w=3.4).shift(DOWN * 1.4)
        ars = VGroup(*[Arrow(g.get_bottom(), mg.get_top(), buff=0.08, color=DIM, stroke_width=2, max_tip_length_to_length_ratio=0.08) for g in sg])
        self.go(s, 1, Create(ars), FadeIn(mg))
        sl = T("many small segments: each query is slower", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(sl))
        self.close(s)

        # 7 · Guess the count
        s = "predict"; self.title(7, "Guess the count")
        a = T("delete 30% of the points, update another 10%. How many rows now?", 28, VIOLET).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        g = VGroup(T("expected: about 7,000", 32, DIM), T("actual: 11,000", 40, RED)).arrange(RIGHT, buff=1.2).shift(UP * 0.6)
        m = T("more than before the delete", 28, RED).next_to(g, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(g), FadeIn(m))
        self.close(s)

        # 8 · Tombstones
        s = "tomb"; self.title(8, "Tombstones")
        a = T("a delete marks the point: queries do not wait for slow disk work", 26, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        sg = self.segs(10, [1000] * 10, [300] * 10, y=0.6)
        tl = T("tombstones: dead rows stay in memory, and every search steps over them", 24, RED).next_to(sg, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(sg), FadeIn(tl))
        nr = VGroup(Rectangle(width=1.0, height=1.4, color=GREEN, fill_opacity=0.12), T("+1,000", 22, GREEN)).arrange(ORIGIN).next_to(sg, RIGHT, buff=0.15)
        up = T("an update: a new row, and the old row becomes a tombstone", 24, GOLD).next_to(tl, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(nr), *[g[1].animate.stretch_to_fit_height(1.4 * 0.4).align_to(g[0], DOWN) for g in sg], FadeIn(up))
        dd = T("4,000 dead rows: 36% of the store. Postgres keeps old row versions until vacuum.", 24, VIOLET).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(dd))
        self.close(s)

        # 9 · Compaction
        s = "compact"; self.title(9, "Compaction")
        a = T("compaction: rebuild a segment with live rows only, and a new index", 26, GREEN).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        q = VGroup(T("Qdrant vacuum optimizer: more than 20% deleted, rebuild", 24, BLUE), T("merge optimizer: join the smallest segments", 24, BLUE)).arrange(DOWN, aligned_edge=LEFT, buff=0.15).shift(UP * 1.3)
        self.go(s, 1, FadeIn(q))
        sg = self.segs(7, [1000] * 7, y=-0.4)
        sl = T("7,000 live rows in 7 segments", 26, GREEN).next_to(sg, DOWN, buff=0.25)
        self.go(s, 2, FadeIn(sg), FadeIn(sl))
        co = T("the cost: CPU and disk while it runs; the old segment stays until the swap", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(co))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        a = T("The delete left tombstones. Memory comes back only after compaction.", 30, GOLD).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        b = T("Plan for it: watch query latency and memory during a large delete.", 28, GREEN).shift(DOWN * 0.1)
        nx = T("Next: A graph that lives on disk", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
