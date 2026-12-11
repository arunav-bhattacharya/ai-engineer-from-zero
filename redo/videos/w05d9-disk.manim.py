"""3Blue1Brown-style twin of "A graph that lives on disk" (w05d9-disk), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d9-disk.timeline.json manim -r 2560,1440 --fps 30 w05d9-disk.manim.py GraphOnDisk"""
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


class GraphOnDisk(Scene):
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
        rnd = random.Random(11)

        # 1 · The links stay in RAM
        s = "ask"; self.title(1, "The links stay in RAM")
        ram = RoundedRectangle(corner_radius=0.2, width=5.0, height=2.6, color=GREEN, fill_opacity=0.06).shift(LEFT * 3.4 + UP * 0.2)
        rl = T("RAM", 26, GREEN).next_to(ram, UP, buff=0.15)
        ssd = RoundedRectangle(corner_radius=0.2, width=5.0, height=2.6, color=BLUE, fill_opacity=0.06).shift(RIGHT * 3.4 + UP * 0.2)
        sl = T("SSD", 26, BLUE).next_to(ssd, UP, buff=0.15)
        codes = node("small codes", GREEN, w=2.6, size=24, h=0.6).move_to(ram.get_center() + UP * 0.6)
        full = node("full vectors", BLUE, w=2.6, size=24, h=0.6).move_to(ssd.get_center() + UP * 0.6)
        self.go(s, 0, FadeIn(ram), FadeIn(rl), FadeIn(ssd), FadeIn(sl), FadeIn(codes), FadeIn(full))
        lk = node("graph links: about 256 GB", RED, w=3.6, size=24, h=0.6).move_to(ram.get_center() + DOWN * 0.5)
        self.go(s, 1, FadeIn(lk), rt=0.6, tail=1.0)
        self.play(lk.animate.move_to(ssd.get_center() + DOWN * 0.5).set_color(GOLD), run_time=1.0)
        self.close(s)

        # 2 · Hops
        s = "hops"; self.title(2, "Hops")
        pts = [(rnd.uniform(-6.0, 6.0), rnd.uniform(-2.4, 1.6)) for _ in range(26)]
        ds = VGroup(*[Dot([x, y, 0], radius=0.08, color=BLUE) for x, y in pts])
        path = [0, 7, 3, 12, 19, 5, 22]
        pv = VMobject(color=GOLD, stroke_width=4).set_points_as_corners([ds[i].get_center() for i in path])
        hl = T("each hop: a neighbor list and a vector, from a random place", 26, GOLD).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(ds), FadeIn(hl), Create(pv), rt=1.2)
        sl = T("on an SSD, each random read is much slower", 28, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 1, FadeIn(sl), pv.animate.set_color(RED))
        self.close(s)

        # 3 · A treasure hunt
        s = "hunt"; self.title(3, "A treasure hunt")
        towns = VGroup(*[VGroup(Square(0.5, color=GOLD, fill_opacity=0.2), T(f"town {c}", 20, GOLD)).arrange(DOWN, buff=0.1) for c in "ABCD"])
        for t, p in zip(towns, [(-5.0, 0.8), (-2.0, -0.6), (1.0, 1.0), (4.2, -0.4)]): t.move_to([p[0], p[1], 0])
        rd = VGroup(*[DashedLine(towns[i][0].get_center(), towns[i + 1][0].get_center(), color=DIM, buff=0.35) for i in range(3)])
        cl = T("one clue per town; drive to the next for the next clue", 24, INK).to_edge(UP, buff=1.0)
        self.go(s, 0, FadeIn(towns), Create(rd), FadeIn(cl))
        mp = T("clue = a node of the graph    drive = a random read from the disk", 24, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(mp))
        en = T("better: the next towns and the answer in one envelope; each drive pays twice", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(en))
        self.close(s)

        # 4 · DiskANN
        s = "diskann"; self.title(4, "DiskANN")
        ram = node("RAM: PQ codes only", GREEN, w=3.6).shift(LEFT * 3.6 + UP * 1.8)
        ssd = node("SSD: the graph", BLUE, w=3.6).shift(RIGHT * 3.6 + UP * 1.8)
        gd = T("the codes guide the search, and choose which nodes to read", 24, GREEN).shift(UP * 0.8)
        self.go(s, 0, FadeIn(ram), FadeIn(ssd), Create(arrow(ram, ssd)), FadeIn(gd))
        sec = VGroup(node("neighbor list", GOLD, w=3.0, size=24), node("full vector", BLUE, w=3.0, size=24)).arrange(RIGHT, buff=0)
        sb = SurroundingRectangle(sec, color=INK, buff=0.12)
        st = T("one 4 KB disk sector per node", 24, INK).next_to(sb, UP, buff=0.15)
        VGroup(sec, sb, st).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(sec), Create(sb), FadeIn(st))
        on = T("one read: the next hops and an exact distance; the rescore needs no extra reads", 24, GREEN).to_edge(DOWN, buff=0.45)
        self.go(s, 2, FadeIn(on))
        self.close(s)

        # 5 · One page
        s = "page"; self.title(5, "One page")
        pg = VGroup(T("page", 24, DIM), node("all that one step needs", GREEN, w=5.0)).arrange(DOWN, buff=0.2)
        pb = SurroundingRectangle(pg, color=DIM, buff=0.3)
        t = T("a good row layout", 34, GREEN).next_to(pb, UP, buff=0.4)
        self.go(s, 0, FadeIn(pg), Create(pb), FadeIn(t))
        self.close(s)

        # 6 · The paper's result
        s = "result"; self.title(6, "The paper's result")
        a = card(["<b>1 billion vectors, one workstation</b>", "64 GB of RAM and an SSD"], BLUE, 28).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        r = VGroup(node("16 cores", INK, w=2.4, size=24), node("more than 5,000 queries/s", GREEN, w=3.6, size=24), node("mean latency under 3 ms", GREEN, w=3.6, size=24)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.6)
        rc = T("at 95% recall for the top match", 24, GOLD).next_to(r, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(r), FadeIn(rc))
        self.close(s)

        # 7 · A RAM budget
        s = "budget"; self.title(7, "A RAM budget")
        a = T("100 million vectors, 768 numbers, 32 links each", 28, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        sc = 9.0 / 332.8
        def hb(gb, c, y, lab):
            b = Rectangle(width=max(0.06, gb * sc), height=0.5, stroke_width=0, fill_color=c, fill_opacity=0.85).move_to([-6.0, y, 0], aligned_edge=LEFT)
            return VGroup(b, T(lab, 22, c).next_to(b, UP, buff=0.08).align_to(b, LEFT))
        b1 = hb(332.8, RED, 1.0, "float32 + HNSW: 332.8 GB"); b2 = hb(102.4, GOLD, 0.0, "int8: 102.4 GB"); b3 = hb(35.2, BLUE, -1.0, "binary: 35.2 GB")
        self.go(s, 1, LaggedStart(GrowFromEdge(b1, LEFT), GrowFromEdge(b2, LEFT), GrowFromEdge(b3, LEFT), lag_ratio=0.3), rt=1.2)
        b4 = hb(9.6, GREEN, -2.0, "on-disk graph: 9.6 GB of RAM")
        p95 = T("each hop reads the SSD: measure the p95 latency first", 24, RED).move_to([2.6, -2.0, 0])
        self.go(s, 2, GrowFromEdge(b4, LEFT), FadeIn(p95))
        self.close(s)

        # 8 · A middle way
        s = "mmap"; self.title(8, "A middle way")
        a = T("Qdrant: vectors in memory-mapped files", 30, BLUE).shift(UP * 2.0)
        self.go(s, 0, FadeIn(a))
        hot = node("hot pages: kept in RAM", GREEN, w=3.6, size=24).shift(LEFT * 3.0 + UP * 0.4)
        cold = node("the rest: read on demand", BLUE, w=3.6, size=24).shift(RIGHT * 3.0 + UP * 0.4)
        os_ = T("by the operating system", 22, DIM).next_to(VGroup(hot, cold), DOWN, buff=0.3)
        lim = T("one node still has a limit", 26, RED).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(hot), FadeIn(cold), FadeIn(os_), FadeIn(lim))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        a = T("256 GB of links: on the SSD now, with only small codes in RAM.", 30, GOLD).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        b = T("It trades RAM for a few disk reads per query.", 30, GREEN).shift(DOWN * 0.1)
        nx = T("Next: More nodes, harder filters, and how to pick a store", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(b), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
