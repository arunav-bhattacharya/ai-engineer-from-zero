"""3Blue1Brown-style twin of "HNSW, IVFFlat, and proof the index is used" (w05d4-index), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d4-index.timeline.json manim -r 2560,1440 --fps 30 w05d4-index.manim.py IndexProof"""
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


class IndexProof(Scene):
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
        import random
        rnd = random.Random(7)

        # 1 · The chunks table
        s = "ask"; self.title(1, "The chunks table")
        tb = card(["<b>chunks</b>", "<tt>id | content | embedding vector(768)</tt>", "an index on <tt>embedding</tt>"], BLUE, 28).shift(UP * 1.3)
        self.go(s, 0, FadeIn(tb))
        q = card(["<tt>SELECT id, content FROM chunks</tt>", "<tt>ORDER BY embedding &lt;=&gt; :q LIMIT 5;</tt>"], DIM, 26).shift(DOWN * 0.9)
        ok = T("the right rows, no error", 26, GREEN).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(q), FadeIn(ok), rt=0.6, tail=1.0)
        uq = T("But does it use the index?", 30, VIOLET).next_to(ok, DOWN, buff=0.3)
        self.play(FadeIn(uq), run_time=0.6)
        self.close(s)

        # 2 · Exact search
        s = "exact"; self.title(2, "Exact search")
        pts = [(rnd.uniform(-6.2, -0.6), rnd.uniform(-2.6, 1.8)) for _ in range(60)]
        dots = VGroup(*[Dot([x, y, 0], radius=0.06, color=DIM) for x, y in pts])
        qs = Star(5, outer_radius=0.18, color=GOLD, fill_opacity=1).move_to([-3.4, -0.4, 0])
        fan = VGroup(*[Line(qs.get_center(), d.get_center(), stroke_width=1, color=GOLD, stroke_opacity=0.35) for d in dots])
        el = T("no index: compare with every row", 26, GOLD).move_to([3.4, 1.8, 0])
        self.go(s, 0, FadeIn(dots), FadeIn(qs), Create(fan), FadeIn(el), rt=1.0)
        m = MathTex(r"1{,}000{,}000 \times 768 = 768{,}000{,}000", font_size=34, color=INK).move_to([3.4, 0.9, 0])
        ml = T("multiplications for each question", 24, DIM).next_to(m, DOWN, buff=0.15)
        self.go(s, 1, Write(m), FadeIn(ml))
        near = sorted(range(len(pts)), key=lambda i: (pts[i][0] + 3.4) ** 2 + (pts[i][1] + 0.4) ** 2)
        reg = Circle(radius=1.0, color=GREEN).move_to(qs)
        an = T("an approximate nearest neighbor index: only likely rows", 24, GREEN).move_to([3.4, -0.6, 0])
        self.go(s, 2, FadeOut(fan), Create(reg), *[dots[i].animate.set_color(GREEN) for i in near[:6]], FadeIn(an))
        miss = Dot(reg.point_at_angle(0.6) + RIGHT * 0.15, radius=0.09, color=RED)
        mt = T("the cost: it can skip a true match", 26, RED).move_to([3.4, -1.5, 0])
        self.go(s, 3, FadeIn(miss), FadeIn(mt))
        self.close(s)

        # 3 · The sorting office
        s = "post"; self.title(3, "The sorting office")
        pile = VGroup(*[Rectangle(width=0.5, height=0.32, color=INK, fill_opacity=0.15) for _ in range(8)]).arrange(RIGHT, buff=0.08).shift(UP * 2.2 + LEFT * 3.2)
        pl = T("exact: read every address", 24, INK).next_to(pile, RIGHT, buff=0.4)
        self.go(s, 0, FadeIn(pile), FadeIn(pl))
        bins = VGroup(*[node(c, BLUE, w=1.6, h=0.7, size=22) for c in ["city A", "city B", "city C", "city D"]]).arrange(RIGHT, buff=0.25).shift(LEFT * 3.0 + UP * 0.7)
        pr = SurroundingRectangle(bins[1], color=GOLD, buff=0.08)
        lt = Rectangle(width=0.3, height=0.2, color=RED, fill_opacity=0.6).next_to(bins[2], DOWN, buff=0.15)
        bl = T("one probe: one bin; the letter can be in the next one", 22, RED).next_to(bins, DOWN, buff=0.55)
        self.go(s, 1, FadeIn(bins), Create(pr), FadeIn(lt), FadeIn(bl))
        rd = VGroup(*[T(t, 24, c) for t, c in [("highway", GOLD), ("main roads", BLUE), ("side streets", GREEN)]]).arrange(DOWN, aligned_edge=LEFT, buff=0.55).shift(RIGHT * 4.3 + UP * 0.9)
        ra = VGroup(*[Arrow(rd[i].get_bottom(), rd[i + 1].get_top(), buff=0.06, color=DIM, stroke_width=3) for i in range(2)])
        self.go(s, 2, FadeIn(rd), FadeIn(ra))
        mp = T("letters = vectors    city bins = IVF lists    road map = HNSW", 26, VIOLET).shift(DOWN * 1.8)
        self.go(s, 3, FadeIn(mp))
        br = T("It breaks: an address is exact; an index only judges closeness, and can stop on the wrong street.", 24, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(br))
        self.close(s)

        # 4 · IVFFlat
        s = "ivf"; self.title(4, "IVFFlat")
        cs = [(-4.6, 1.0, BLUE), (-2.2, 1.4, GREEN), (-4.2, -1.4, VIOLET), (-1.6, -1.0, GOLD)]
        grp = VGroup()
        for cx, cy, c in cs:
            grp.add(VGroup(*[Dot([cx + rnd.gauss(0, 0.45), cy + rnd.gauss(0, 0.35), 0], radius=0.06, color=c) for _ in range(10)]),
                    Cross(scale_factor=0.12, stroke_color=c, stroke_width=4).move_to([cx, cy, 0]))
        q = Star(5, outer_radius=0.16, color=INK, fill_opacity=1).move_to([-1.9, 0.6, 0])
        il = T("lists around center points; search only the nearest", 24, INK).move_to([3.2, 2.0, 0])
        self.go(s, 0, FadeIn(grp), FadeIn(q), FadeIn(il), rt=0.6, tail=0.8)
        self.play(Indicate(grp[3], color=GREEN), Circumscribe(grp[2], color=GREEN, shape=Circle), run_time=0.8)
        a = T("lists = rows / 1,000 (up to a million rows)", 28, BLUE).move_to([3.2, 0.9, 0])
        self.go(s, 1, FadeIn(a))
        b = VGroup(T("probes: 1 by default; start at", 28, GOLD), MathTex(r"\sqrt{\text{lists}}", font_size=34, color=GOLD)).arrange(RIGHT, buff=0.15).move_to([3.2, -0.1, 0])
        self.go(s, 2, FadeIn(b))
        c = T("build it after you load data: the centers come from the rows", 26, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(c))
        self.close(s)

        # 5 · HNSW
        s = "hnsw"; self.title(5, "HNSW")
        ys = [1.6, 0.2, -1.2]; counts = [3, 7, 14]
        layers = VGroup(); xs_all = []
        for y, n in zip(ys, counts):
            xs = sorted(rnd.uniform(-6.0, 0.4) for _ in range(n)); xs_all.append(xs)
            pl_ = Line([-6.4, y - 0.15, 0], [0.8, y - 0.15, 0], color=DIM, stroke_width=1)
            ds = VGroup(*[Dot([x, y, 0], radius=0.08, color=BLUE) for x in xs])
            ln = VGroup(*[Line(ds[i].get_center(), ds[i + 1].get_center(), color=BLUE, stroke_width=2, stroke_opacity=0.6) for i in range(n - 1)])
            layers.add(VGroup(pl_, ln, ds))
        lt = VGroup(*[T(t, 22, DIM).next_to([0.8, y, 0], RIGHT, buff=0.2) for t, y in zip(["few, long links", "more", "all vectors"], ys)])
        self.go(s, 0, FadeIn(layers), FadeIn(lt), rt=1.0)
        tgt = xs_all[2][9]
        path = [layers[0][2][0].get_center(), layers[0][2][1].get_center(), [layers[0][2][1].get_x(), ys[1], 0]]
        nx1 = min(xs_all[1], key=lambda x: abs(x - tgt)); path += [[nx1, ys[1], 0], [nx1, ys[2], 0], [tgt, ys[2], 0]]
        walker = Dot(path[0], radius=0.13, color=GOLD)
        wl = VMobject(color=GOLD, stroke_width=4).set_points_as_corners(path)
        self.go(s, 1, FadeIn(walker), rt=0.3, tail=1.6)
        self.play(Create(wl), MoveAlongPath(walker, wl), run_time=1.6)
        ef = T("ef_search: 40 candidates by default", 26, GOLD).move_to([0, -2.3, 0])
        ef2 = T("higher: more true matches, and slower", 24, DIM).next_to(ef, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(ef), FadeIn(ef2))
        em = T("you can build it on an empty table", 26, GREEN).next_to(ef2, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(em))
        self.close(s)

        # 6 · When the planner skips it
        s = "rule"; self.title(6, "When the planner skips it")
        a = T("An index helps only if the planner can use it.", 32, INK).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        ck = rows([("✓ ORDER BY a distance operator, ascending", GREEN), ("✓ a LIMIT", GREEN), ("✓ the operator of the index (cosine: <tt>&lt;=&gt;</tt>)", GREEN)], 26, 0.2).shift(UP * 0.9)
        self.go(s, 1, FadeIn(ck))
        b1 = card(["<tt>ORDER BY embedding &lt;-&gt; :q</tt>", "Euclidean on a cosine index: table scan + sort"], RED, 24).shift(LEFT * 3.4 + DOWN * 1.2)
        self.go(s, 2, FadeIn(b1))
        b2 = card(["<tt>ORDER BY 1 - (embedding &lt;=&gt; :q) DESC</tt>", "the index gives rows only by rising distance"], RED, 24).shift(RIGHT * 3.2 + DOWN * 1.2)
        self.go(s, 3, FadeIn(b2))
        ne = T("No error. Just slower as the table grows.", 30, RED).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(ne))
        self.close(s)

        # 7 · Read the plan
        s = "explain"; self.title(7, "Read the plan")
        g = card(["<tt>Limit</tt>", "<tt>  -&gt; Index Scan using chunks_embedding_idx</tt>"], GREEN, 24).shift(LEFT * 3.3 + UP * 1.7)
        bd = card(["<tt>Limit -&gt; Sort</tt>", "<tt>  -&gt; Seq Scan on chunks</tt>"], RED, 24).shift(RIGHT * 3.6 + UP * 1.7)
        self.go(s, 0, FadeIn(g), FadeIn(bd))
        rc = T("recall: the share of the true top results that the index also returned", 26, GOLD).shift(UP * 0.4)
        self.go(s, 1, FadeIn(rc))
        tx = card(["<tt>BEGIN; SET LOCAL enable_indexscan = off;</tt>", "<tt>-- the same query, now exact</tt>", "<tt>ROLLBACK;</tt>"], DIM, 22).shift(LEFT * 3.4 + DOWN * 1.5)
        self.go(s, 2, FadeIn(tx))
        ex = VGroup(*[node(t, GREEN if t != "E" else RED, w=0.6, h=0.55, size=22) for t in "ABCDE"]).arrange(RIGHT, buff=0.12)
        ix = VGroup(*[node(t, GREEN if t != "F" else DIM, w=0.6, h=0.55, size=22) for t in "ABCDF"]).arrange(RIGHT, buff=0.12)
        lists = VGroup(VGroup(T("exact", 22, DIM), ex).arrange(RIGHT, buff=0.25), VGroup(T("index", 22, DIM), ix).arrange(RIGHT, buff=0.25)).arrange(DOWN, aligned_edge=RIGHT, buff=0.2).shift(RIGHT * 3.4 + DOWN * 1.2)
        r = T("4 of 5: your call, so measure it", 24, GOLD).next_to(lists, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(lists), FadeIn(r))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("No error tells you if the index is used. The plan tells you.", 32, GOLD).shift(UP * 1.6)
        self.go(s, 0, FadeIn(a))
        bx, ar = chain(["matching operator, ascending, LIMIT", "read the plan", "compare with exact"], [GREEN, BLUE, VIOLET], w=2.6, buff=0.7, size=24)
        self.go(s, 1, FadeIn(bx), FadeIn(ar))
        nx = T("Next: Why a filtered top 10 returns 4 rows", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
