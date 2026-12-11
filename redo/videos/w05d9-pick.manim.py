"""3Blue1Brown-style twin of "More nodes, harder filters, and how to pick a store" (w05d9-pick), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d9-pick.timeline.json manim -r 2560,1440 --fps 30 w05d9-pick.manim.py PickAStore"""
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


class PickAStore(Scene):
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
        # 1 · More nodes
        s = "ask"; self.title(1, "More nodes")
        one = node("one node", RED, w=2.6).shift(LEFT * 4.2 + UP * 0.8)
        nl = T("not enough at some size", 22, RED).next_to(one, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(one), FadeIn(nl))
        ns = VGroup(*[node(f"node {i}", BLUE, w=2.0) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.3).shift(RIGHT * 2.4 + UP * 0.8)
        pl = T("each holds part of the collection", 24, BLUE).next_to(ns, DOWN, buff=0.25)
        cq = T("and that changes the cost of every query", 28, VIOLET).shift(DOWN * 1.8)
        self.go(s, 1, FadeIn(ns), FadeIn(pl), FadeIn(cq))
        self.close(s)

        # 2 · Shards and replicas
        s = "shards"; self.title(2, "Shards and replicas")
        cols = [BLUE, GREEN, GOLD]
        nodes = VGroup(*[RoundedRectangle(corner_radius=0.15, width=3.2, height=2.2, color=DIM) for _ in range(3)]).arrange(RIGHT, buff=0.5).shift(UP * 0.6)
        nlab = VGroup(*[T(f"node {i + 1}", 22, DIM).next_to(n, UP, buff=0.1) for i, n in enumerate(nodes)])
        sh = VGroup(*[node(f"shard {i + 1}", cols[i], w=1.3, h=0.6, size=20).move_to(nodes[i].get_center() + LEFT * 0.7 + UP * 0.4) for i in range(3)])
        self.go(s, 0, FadeIn(nodes), FadeIn(nlab), FadeIn(sh))
        rp = VGroup(*[node(f"copy {i + 1}", cols[i], w=1.3, h=0.6, size=20).set_opacity(0.6).move_to(nodes[(i + 1) % 3].get_center() + RIGHT * 0.7 + DOWN * 0.4) for i in range(3)])
        rl = T("shards spread data and writes; replicas add read capacity, and survive a node failure", 22, INK).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(rp), FadeIn(rl))
        self.close(s)

        # 3 · One level up
        s = "merge"; self.title(3, "One level up")
        q = node("query", GOLD, w=2.0).shift(UP * 2.2)
        shs = VGroup(*[node(f"shard {i + 1}", c, w=2.2, size=24) for i, c in enumerate([BLUE, GREEN, VIOLET])]).arrange(RIGHT, buff=1.0).shift(UP * 0.4)
        mg = node("merge", GOLD, w=2.0).shift(DOWN * 1.3)
        a1 = VGroup(*[arrow(q, x) for x in shs]); a2 = VGroup(*[arrow(x, mg) for x in shs])
        self.go(s, 0, FadeIn(q), FadeIn(shs), Create(a1), Create(a2), FadeIn(mg))
        sl = T("the segment merge, one level up: more shards add work; the slowest shard sets the latency", 22, RED).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(sl), Indicate(shs[2], color=RED))
        self.close(s)

        # 4 · Filters at scale
        s = "filters"; self.title(4, "Filters at scale")
        a = T("pgvector filtered after the scan", 26, INK).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        b = T("10% match: about 4 rows from ef_search 40. Since 0.8: iterative scans read on.", 24, GOLD).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(b))
        import random
        rnd = random.Random(9)
        pts = [(rnd.uniform(-5.6, -0.6), rnd.uniform(-2.0, 0.6)) for _ in range(18)]
        ds = VGroup(*[Dot([x, y, 0], radius=0.08, color=BLUE if i % 3 else GREEN) for i, (x, y) in enumerate(pts)])
        ed = VGroup(*[Line(ds[i].get_center(), ds[j].get_center(), color=DIM, stroke_width=1.5) for i in range(18) for j in range(i + 1, 18) if (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2 < 1.6])
        gm = [i for i in range(18) if i % 3 == 0]
        ex = VGroup(*[Line(ds[gm[k]].get_center(), ds[gm[k + 1]].get_center(), color=GREEN, stroke_width=3) for k in range(len(gm) - 1)])
        ql = T("Qdrant: a strict filter cuts the graph into pieces;", 24, GREEN).move_to([3.4, 0.0, 0])
        ql2 = T("extra edges for each indexed payload value", 24, GREEN).next_to(ql, DOWN, buff=0.15)
        self.go(s, 2, FadeIn(ds), FadeIn(ed), ds[1::3].animate.set_opacity(0.2), ds[2::3].animate.set_opacity(0.2), Create(ex), FadeIn(ql), FadeIn(ql2), rt=1.0)
        pi = T("create that payload index before you load data", 26, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(pi))
        self.close(s)

        # 5 · Tenants
        s = "tenants"; self.title(5, "Tenants")
        a = card(["<b>pgvector docs</b>", "one shared index: the vectors of one tenant", "change recall for other tenants"], RED, 26).shift(UP * 1.4)
        self.go(s, 0, FadeIn(a))
        b = VGroup(node("list partitions, or separate tables", BLUE, w=4.4, size=24), node("Qdrant: one collection + a tenant index", VIOLET, w=4.4, size=24)).arrange(RIGHT, buff=0.5).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(b))
        self.close(s)

        # 6 · Five questions
        s = "five"; self.title(6, "Five questions")
        a = T("Size the store from the workload, never from a product name.", 30, GOLD).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        qs = [("1  How many vectors, and how many bytes each?", BLUE), ("2  How often do rows change or go away?", BLUE), ("3  What do the filters look like?", BLUE),
              ("4  What latency at the 95th percentile?", GREEN), ("5  Which database does your team run today?", GREEN)]
        rs = rows(qs, 28, 0.25).shift(DOWN * 0.3)
        self.go(s, 1, FadeIn(rs[0]), FadeIn(rs[1]), FadeIn(rs[2]))
        self.go(s, 2, FadeIn(rs[3]), FadeIn(rs[4]))
        self.close(s)

        # 7 · Layouts
        s = "layouts"; self.title(7, "Layouts")
        l1 = card(["<b>up to about 10 million, a Postgres or Oracle shop</b>", "the vectors next to the rows"], BLUE, 24).shift(UP * 1.9)
        self.go(s, 0, FadeIn(l1))
        l2 = card(["<b>tens to hundreds of millions, heavy reads, tight latency</b>", "a dedicated engine with shards; codes in RAM, rescore from disk"], GREEN, 24).shift(UP * 0.2)
        self.go(s, 1, FadeIn(l2))
        l3 = VGroup(card(["<b>very large, a tight RAM budget</b>", "an on-disk graph"], GOLD, 24), card(["<b>many tenants, heavy updates</b>", "isolate tenants; watch the dead share"], VIOLET, 24)).arrange(RIGHT, buff=0.4).shift(DOWN * 1.8)
        self.go(s, 2, FadeIn(l3))
        self.close(s)

        # 8 · The sync cost
        s = "sync"; self.title(8, "The sync cost")
        db = node("main database", BLUE, w=3.2).shift(LEFT * 3.4)
        vs = node("vector store", VIOLET, w=3.2).shift(RIGHT * 3.4)
        ops = VGroup(*[T(t, 24, GOLD) for t in ["insert", "update", "delete"]]).arrange(DOWN, buff=0.25)
        ar = VGroup(Arrow(db.get_right(), vs.get_left(), color=GOLD, buff=0.2).shift(UP * 0.2))
        ops.next_to(ar, UP, buff=0.2)
        lb = T("each one must reach both stores", 26, RED).shift(DOWN * 1.6)
        self.go(s, 0, FadeIn(db), FadeIn(vs), Create(ar), FadeIn(ops), FadeIn(lb))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        m = VGroup(*[VGroup(node(a, c, w=3.2, size=24, h=0.65), T("→", 28, DIM), node(b, c, w=2.8, size=24, h=0.65)).arrange(RIGHT, buff=0.3)
                     for a, b, c in [("rows and bytes", "RAM", BLUE), ("change rate", "compaction load", GOLD), ("filters and latency", "the layout", GREEN)]]).arrange(DOWN, buff=0.25).shift(UP * 1.0)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in m], lag_ratio=0.3), rt=1.0)
        w = T("Write down: RAM per node, recall@10, latency from a load test.", 28, GOLD).shift(DOWN * 1.3)
        nx = T("Next: Hybrid search", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(w), FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
