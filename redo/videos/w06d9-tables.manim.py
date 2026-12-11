"""3Blue1Brown-style twin of "Tables and images in documents" (w06d9-tables), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d9-tables.timeline.json manim -r 2560,1440 --fps 30 w06d9-tables.manim.py DocTables"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("--", "-{}-"), ("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("<", r"$<$"), (">", r"$>$"), ("|", r"$|$")]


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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows


# The picture sits left of x = 0.4; the notes column starts at x = 0.9 (rows 0 to 8, top to bottom).
TONE = {"mint": GREEN, "violet": VIOLET, "sand": GOLD, "danger": RED, "plain": INK}
LX = -3.3


def fit(m, w):
    if m.width > w:
        m.scale_to_fit_width(w)
    return m


def arr(a, b, color=DIM, buff=0.1, sw=3):  # side to side when the boxes sit in a row, else top to bottom
    dx, dy = b.get_center() - a.get_center(), 0
    dy = (b.get_center() - a.get_center())[1]
    if abs(dx[0]) * 0.6 >= abs(dy):
        p, q = (a.get_right(), b.get_left()) if dx[0] > 0 else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def bars(vals, labels, colors, h=3.0, w=0.8, gap=0.55, size=24, vmax=None, fmt="{}", vals_txt=None):
    vmax = vmax or max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.02, h * v / vmax), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=gap, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.15) if l else VGroup() for l, b, c in zip(labels, bs, colors)])
    vt = vals_txt or [fmt.format(v) for v in vals]
    vs = VGroup(*[T(v, size, INK).next_to(b, UP, buff=0.1) if v else VGroup() for v, b in zip(vt, bs)])
    base = Line(bs.get_corner(DL) + LEFT * 0.2, bs.get_corner(DR) + RIGHT * 0.2, color=DIM, stroke_width=2)
    return VGroup(bs, ls, vs, base)


def table(rows, size=24, colors=None, cw=None, rh=0.5):
    """rows: lists of cell strings; row 0 is the header (dim)."""
    n = len(rows[0])
    cells = [[T(c, size, DIM if i == 0 else (colors[i] if colors else INK)) for c in r] for i, r in enumerate(rows)]
    cw = cw or [max(cells[i][j].width for i in range(len(rows))) + 0.45 for j in range(n)]
    g = VGroup()
    for i, r in enumerate(cells):
        x = 0
        for j, c in enumerate(r):
            c.move_to([x + cw[j] / 2, -i * rh, 0]); x += cw[j]
        g.add(VGroup(*r))
    rule = Line([0, -rh / 2, 0], [sum(cw), -rh / 2, 0], color=DIM, stroke_width=2)
    return VGroup(g, rule)


def page(label, color, w=1.5, h=1.9, lines=4, size=22):
    box = RoundedRectangle(corner_radius=0.1, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.1)
    ls = VGroup(*[Line(ORIGIN, RIGHT * w * (0.7 if k % 2 else 0.55), color=color, stroke_width=2, stroke_opacity=0.6) for k in range(lines)])
    ls.arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to(box).shift(DOWN * 0.1)
    g = VGroup(box, ls)
    if label:
        g.add(T(label, size, color).next_to(box, DOWN, buff=0.15))
    return g


def person(color, r=0.28, label=None, size=24):
    g = VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.4, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)
    if label:
        g.add(T(label, size, color).next_to(g, DOWN, buff=0.15))
    return g


def eq(s, size=44, color=INK):
    return MathTex(s, font_size=size, color=color)


class DocTables(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8):
        self.until(self.line(sid, k))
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

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.7 s before the scene ends (the rule: 1.6 s)
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt)

    def run(self, sid, cues, col=()):
        """cues: (line, fraction, [animations], run time); col: (row, text, tone, line, fraction) notes on the right."""
        items = [(k, f, a if isinstance(a, (list, tuple)) else [a], rt, None) for k, f, a, *r in cues for rt in [r[0] if r else 0.8]]
        for row, text, tone, k, f in col:
            c = TONE[tone]
            d = Square(0.13, stroke_width=0, fill_color=c, fill_opacity=0.9).move_to([1.0, 2.55 - 0.6 * row, 0])
            m = fit(T(text, 27, c if tone != "plain" else INK), 5.6).next_to(d, RIGHT, buff=0.22)
            items.append((k, f, [FadeIn(d, scale=0.5), FadeIn(m, shift=RIGHT * 0.15)], 0.45, (row, VGroup(d, m))))
        items.sort(key=lambda x: self.at(sid, x[0], x[1], x[3]))
        groups = []  # cues less than 0.35 s apart play together
        for it in items:
            t = self.at(sid, it[0], it[1], it[3])
            if groups and t - groups[-1][0] < 0.35:
                groups[-1][1].append(it)
            else:
                groups.append((t, [it]))
        rows, end = {}, SC[sid]["end"] - 1.7
        limit, plan = end, []
        for t, its in reversed(groups):  # backward pass: each group ends before the next one starts, the last by end
            rt = max(i[3] for i in its)
            t = min(t, limit - rt)
            plan.insert(0, (t, its, rt)); limit = t
        for n, (t, its, rt) in enumerate(plan):
            anims = []
            for k, f, a, _, rc in its:
                anims += a
                if rc:  # a note that takes a used row replaces the old note
                    if rc[0] in rows:
                        anims.append(FadeOut(rows[rc[0]]))
                    rows[rc[0]] = rc[1]
            self.until(t)
            nxt = plan[n + 1][0] if n + 1 < len(plan) else end
            self.play(*anims, run_time=max(0.2, min(rt, nxt - self.renderer.time)))
            if self.renderer.time > end + 0.05:
                print(f"LATECUE {sid} {self.renderer.time - end:+.2f}s")

    def construct(self):

        # 1 · An answer inside a table
        s = "pickup"; self.title(1, "An answer inside a table")
        db = node("a database", BLUE, w=2.2, size=22).move_to([LX - 1.8, 2.0, 0])
        tx = node("plain text", BLUE, w=2.2, size=22).move_to([LX + 1.8, 2.0, 0])
        pb = RoundedRectangle(corner_radius=0.1, width=2.8, height=2.0, stroke_color=VIOLET, stroke_width=3, fill_color=VIOLET, fill_opacity=0.1).move_to([LX, -0.6, 0])
        pdf = VGroup(pb, T("a fee schedule PDF", 22, VIOLET).next_to(pb, DOWN, buff=0.15))
        ft = table([["method", "fee"], ["Debit card", "2.9%"], ["...", "..."]], size=22).move_to(pb.get_center())
        cues = [(0, .2, [FadeIn(db), FadeIn(tx)]), (0, .65, [FadeIn(pdf), FadeIn(ft)])]
        self.run(s, cues, col=[
            (0, "so far: a database, or text", "plain", 0, .25),
            (1, "now: a table in a document", "violet", 0, .7),
        ])
        self.close(s)

        # 2 · Flattened into a stream
        s = "flat"; self.title(2, "Flattened into a stream")
        ft = table([["method", "fee"], ["Debit card", "2.9%"], ["...", "..."]], size=26).move_to([LX, 1.9, 0])
        st = T("method fee Debit card ... 2.9% ... ...", 24, GOLD).move_to([LX, 0.3, 0])
        fit(st, 6.6)
        a1 = Arrow(ft.get_bottom(), st.get_top(), buff=0.15, color=DIM, stroke_width=3)
        q = T("2.9%: which row?", 26, RED).move_to([LX, -0.7, 0])
        sp = VGroup(*[Rectangle(width=1.0, height=0.35, stroke_color=INK, stroke_width=2) for _ in range(5)]).arrange(RIGHT, buff=0.18).move_to([LX, -2.1, 0])
        sl = T("strips: what your chunker gets", 22, VIOLET).next_to(sp, DOWN, buff=0.15)
        cues = [(0, .1, [FadeIn(ft)]), (0, .3, [GrowArrow(a1), FadeIn(st)]), (0, .6, [FadeOut(ft[1])]), (0, .85, [FadeIn(q)]), (1, .3, [FadeIn(sp)]), (1, .8, [FadeIn(sl)])]
        self.run(s, cues, col=[
            (0, "flattened into a stream", "sand", 0, .3),
            (1, "rows and columns disappear", "danger", 0, .6),
            (2, "2.9%: which row?", "danger", 0, .85),
            (3, "not lined up with “Debit card”", "danger", 0, .9),
            (5, "that is what your chunker gets", "violet", 1, .8),
        ])
        self.close(s)

        # 3 · Keep the shape
        s = "shape"; self.title(3, "Keep the shape")
        pdf = page("PDF", RED, w=1.2, h=1.5, lines=3).move_to([LX - 2.5, 1.6, 0])
        dl = node("Docling", VIOLET, w=1.8, size=24).move_to([LX - 0.2, 1.6, 0])
        md = VGroup(node("markdown", GREEN, w=1.9, h=0.6, size=22), node("HTML", GREEN, w=1.9, h=0.6, size=22)).arrange(DOWN, buff=0.2).move_to([LX + 2.3, 1.6, 0])
        aa = VGroup(arr(pdf[:2], dl), arr(dl, md))
        hd = T("heading: Fees", 22, GOLD)
        tbl = table([["method", "fee"], ["Debit card", "2.9%"], ["...", "..."]], size=22)
        ch = VGroup(hd, tbl).arrange(DOWN, buff=0.15)
        cb = SurroundingRectangle(ch, color=GREEN, buff=0.2, corner_radius=0.1)
        chunk = VGroup(cb, ch).move_to([LX, -1.3, 0])
        cl = T("one chunk", 22, GREEN).next_to(cb, RIGHT, buff=0.25)
        cues = [(0, .15, [FadeIn(pdf)]), (0, .35, [GrowArrow(aa[0]), FadeIn(dl)]), (0, .65, [GrowArrow(aa[1]), FadeIn(md)]), (1, .3, [Create(cb), FadeIn(tbl)]), (1, .6, [FadeIn(cl)]), (1, .9, [FadeIn(hd)])]
        self.run(s, cues, col=[
            (0, "keep the shape", "violet", 0, .15),
            (1, "extract: markdown or HTML", "mint", 0, .35),
            (2, "Docling: open-source parser", "plain", 0, .65),
            (3, "it detects tables in PDFs", "plain", 0, .9),
            (5, "never split a table", "danger", 1, .3),
            (6, "whole table: one chunk", "mint", 1, .6),
            (7, "its heading above it", "mint", 1, .9),
        ])
        self.close(s)

        # 4 · Long tables, short summaries
        s = "long"; self.title(4, "Long tables, short summaries")
        lt = VGroup(*[Rectangle(width=2.0, height=0.28, stroke_color=BLUE, stroke_width=2, fill_color=GOLD if i == 0 else BLUE, fill_opacity=0.5 if i == 0 else 0.1) for i in range(9)]).arrange(DOWN, buff=0).move_to([LX - 2.0, 0.6, 0])
        pc = VGroup(*[VGroup(*[Rectangle(width=2.0, height=0.28, stroke_color=BLUE, stroke_width=2, fill_color=GOLD if i == 0 else BLUE, fill_opacity=0.5 if i == 0 else 0.1) for i in range(5)]).arrange(DOWN, buff=0) for _ in range(2)]).arrange(DOWN, buff=0.4).move_to([LX + 1.8, 0.6, 0])
        a1 = arr(lt, pc)
        hl = T("header row in every piece", 22, GOLD).move_to([LX + 1.8, -1.3, 0])
        sm = node("a one-line summary on top", GREEN, w=4.4, h=0.6, size=22).move_to([LX, 2.7, 0])
        wk = T("numbers alone: weak vectors", 22, GOLD).move_to([LX, -2.2, 0])
        cues = [(0, .1, [FadeIn(lt)]), (0, .3, [GrowArrow(a1), FadeIn(pc)]), (0, .85, [FadeIn(hl)]), (1, .35, [FadeIn(sm)]), (1, .85, [FadeIn(wk)])]
        self.run(s, cues, col=[
            (0, "too long? split by rows", "violet", 0, .3),
            (1, "repeat the header row", "mint", 0, .85),
            (3, "a one-line summary on top", "mint", 1, .35),
            (4, "numbers alone: weak vectors", "sand", 1, .85),
        ])
        self.close(s)

        # 5 · Markdown, HTML or SQL
        s = "format"; self.title(5, "Markdown, HTML or SQL")
        fm = table([["format", "keeps", "cost"], ["markdown", "simple grids", "few tokens"], ["HTML", "merged cells, 2-row headers", "more tokens"]], size=22).move_to([LX, 1.8, 0])
        fit(fm, 6.6)
        tx = page("transactions", BLUE, w=1.3, h=1.5, lines=4).move_to([LX - 2.3, -1.2, 0])
        dbt = node("a database table", GREEN, w=2.6, size=22).move_to([LX + 0.1, -1.0, 0])
        sq = node("text-to-SQL", VIOLET, w=2.0, size=22).move_to([LX + 2.5, -1.0, 0])
        aa = VGroup(arr(tx[:2], dbt), arr(dbt, sq))
        cues = [(0, .1, [FadeIn(fm[0][0]), Create(fm[1])]), (0, .3, [FadeIn(fm[0][1])]), (0, .7, [FadeIn(fm[0][2])]), (1, .3, [FadeIn(tx)]), (1, .6, [GrowArrow(aa[0]), FadeIn(dbt)]), (1, .9, [GrowArrow(aa[1]), FadeIn(sq)])]
        self.run(s, cues, col=[
            (3, "data you must add up?", "violet", 1, .3),
            (4, "load it into a database", "mint", 1, .6),
            (5, "then text-to-SQL", "mint", 1, .9),
            (0, "markdown: simple grids", "plain", 0, .2),
            (1, "few tokens", "mint", 0, .4),
            (2, "HTML: merged cells", "plain", 0, .7),
            (3, "headers over two rows", "plain", 0, .9),
        ])
        self.close(s)

        # 6 · Images: caption them
        s = "caption"; self.title(6, "Images: caption them")
        im = VGroup(node("a chart", GOLD, w=1.8, h=0.8, size=22), node("a scan", GOLD, w=1.8, h=0.8, size=22), node("a screenshot", GOLD, w=1.8, h=0.8, size=22)).arrange(RIGHT, buff=0.3).move_to([LX, 2.2, 0])
        ms = T("text extraction misses them", 22, RED).next_to(im, DOWN, buff=0.2)
        bx = VGroup(*[node(t, c, w=1.3, h=0.7, size=20) for t, c in zip(["an image", "vision model", "caption", "your index"], [GOLD, VIOLET, BLUE, GREEN])]).arrange(RIGHT, buff=0.45).move_to([LX, -0.6, 0])
        ar = VGroup(*[arr(bx[i], bx[i + 1]) for i in range(3)])
        ft = T("1. caption them: fits the bot you have", 22, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .3, [FadeIn(im)]), (0, .6, [FadeIn(ms)]), (1, .15, [FadeIn(bx[0])]), (1, .35, [Create(ar[0]), FadeIn(bx[1])]), (1, .5, [Create(ar[1]), FadeIn(bx[2]), Create(ar[2]), FadeIn(bx[3])]), (1, .7, [FadeIn(ft)])]
        self.run(s, cues, col=[
            (0, "charts, scans, screenshots", "plain", 0, .3),
            (1, "text extraction misses them", "danger", 0, .6),
            (2, "three ways to search them", "violet", 0, .9),
            (4, "1. caption them", "violet", 1, .15),
            (5, "embed it as a text chunk", "mint", 1, .55),
            (6, "fits the bot you have", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · One space for both
        s = "multi"; self.title(7, "One space for both")
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 3, 1], x_length=4.4, y_length=3.0, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX - 0.4, 1.0, 0])
        pi = VGroup(*[Square(0.28, color=GOLD, fill_opacity=0.6).move_to(ax.c2p(x, y)) for x, y in [(1, 2.2), (3, 0.8), (2.6, 2.4)]])
        pt = VGroup(*[Dot(ax.c2p(x, y), color=BLUE, radius=0.09) for x, y in [(1.6, 1.5), (3.2, 1.1), (0.6, 0.7)]])
        ql = T("a text question", 20, BLUE).next_to(pt[0], DOWN, buff=0.15)
        lk = DashedLine(pt[0].get_center(), pi[0].get_center(), color=GREEN)
        lg = VGroup(T("images", 20, GOLD), T("text", 20, BLUE)).arrange(DOWN, buff=0.1, aligned_edge=LEFT).next_to(ax, RIGHT, buff=0.2)
        nm = VGroup(T("CLIP started this", 22), T("voyage-multimodal-3.5, Cohere Embed v4", 22)).arrange(DOWN, buff=0.15).move_to([LX, -1.7, 0])
        fit(nm, 6.6)
        cues = [(0, .2, [Create(ax)]), (0, .55, [FadeIn(pi), FadeIn(pt), FadeIn(lg)]), (0, .9, [FadeIn(ql), Create(lk)]), (1, .2, [FadeIn(nm[0])]), (1, .6, [FadeIn(nm[1])])]
        self.run(s, cues, col=[
            (0, "2. a multimodal embedder", "violet", 0, .2),
            (1, "images and text, one space", "plain", 0, .55),
            (2, "text finds an image", "mint", 0, .9),
            (4, "CLIP started this", "plain", 1, .2),
            (5, "voyage-multimodal-3.5", "plain", 1, .55),
            (6, "Cohere Embed v4", "plain", 1, .85),
        ])
        self.close(s)

        # 8 · Pages as pictures
        s = "pages"; self.title(8, "Pages as pictures")
        pg = VGroup(*[Square(0.5, stroke_color=BLUE, stroke_width=2, fill_color=BLUE, fill_opacity=0.08) for _ in range(12)]).arrange_in_grid(4, 3, buff=0).move_to([LX - 2.0, 0.6, 0])
        pl = T("a page, as a picture", 20, BLUE).next_to(pg, DOWN, buff=0.15)
        qw = VGroup(T("late", 26, VIOLET), T("fee", 26, VIOLET), T("debit", 26, VIOLET), T("card", 26, VIOLET)).arrange(DOWN, buff=0.35).move_to([LX + 1.0, 0.6, 0])
        l1 = DashedLine(qw[0].get_left() + LEFT * 0.12, pg[4].get_center(), color=GREEN)
        l2 = DashedLine(qw[2].get_left() + LEFT * 0.12, pg[9].get_center(), color=GREEN)
        sc = T("best match per word, added: the page score", 22, GREEN).move_to([LX, -2.2, 0])
        fit(sc, 6.6)
        cl = T("ColPali: one vector per patch", 22, GOLD).move_to([LX, 2.7, 0])
        cues = [(0, .15, [FadeIn(pg), FadeIn(pl)]), (0, .75, [FadeIn(cl)]), (0, .92, [pg[4].animate.set_fill(GOLD, 0.4)]), (1, .15, [FadeIn(qw)]), (1, .4, [Create(l1)]), (1, .6, [Create(l2), pg[9].animate.set_fill(GOLD, 0.4)]), (1, .9, [FadeIn(sc)])]
        self.run(s, cues, col=[
            (2, "late interaction", "violet", 1, .15),
            (3, "“late”: the late fee patch", "plain", 1, .4),
            (4, "“debit”: the debit card patch", "plain", 1, .6),
            (5, "best matches add up", "mint", 1, .9),
            (0, "3. retrieve page images", "violet", 0, .15),
            (1, "skip the parser", "plain", 0, .35),
            (2, "many small vectors a page", "sand", 0, .75),
            (3, "patch: a small square", "plain", 0, .92),
        ])
        self.close(s)

        # 9 · What it costs
        s = "cost"; self.title(9, "What it costs")
        vd = node("ViDoRe V3: about 26,000 pages", INK, w=4.6, size=22).move_to([LX, 2.4, 0])
        wn = T("visual retrievers beat text-based ones", 22, GREEN).move_to([LX, 1.5, 0])
        tb = table([["cost", "pages as pictures"], ["storage", "many vectors a page"], ["compute", "a GPU, or a paid API"], ["answer", "images: more tokens"]], size=24).move_to([LX, -0.6, 0])
        fit(tb, 6.6)
        cues = [(0, .3, [FadeIn(vd)]), (0, .65, [FadeIn(wn)]), (0, .92, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .2, [FadeIn(tb[0][1])]), (1, .55, [FadeIn(tb[0][2])]), (1, .85, [FadeIn(tb[0][3])])]
        self.run(s, cues, col=[
            (0, "ViDoRe V3: 26,000 pages", "plain", 0, .3),
            (1, "visual retrievers win", "mint", 0, .65),
            (2, "the costs are real", "danger", 0, .92),
            (4, "much more storage", "sand", 1, .2),
            (5, "embed every page: compute", "sand", 1, .55),
            (6, "images cost more tokens", "sand", 1, .85),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(node("tables: whole", GREEN, w=2.2, size=22), node("images: captions", GREEN, w=2.4, size=22), node("page images", VIOLET, w=2.2, size=22)).arrange(RIGHT, buff=0.15).move_to([LX, 2.2, 0])
        fit(rs, 6.6)
        ev = T("page images: when your eval says so", 22, VIOLET).next_to(rs, DOWN, buff=0.2)
        wk = VGroup(T("SQL counts every row", 24), T("four walls on each query", 24), T("tables and pictures keep their shape", 24)).arrange(DOWN, buff=0.15).move_to([LX, -0.6, 0])
        nx = T("next: the review lesson", 26).move_to([LX, -2.4, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .35, [FadeIn(rs[1])]), (0, .7, [FadeIn(rs[2])]), (0, .85, [FadeIn(ev)]), (1, .5, [FadeIn(wk[0])]), (1, .7, [FadeIn(wk[1])]), (1, .9, [FadeIn(wk[2])]), (2, .3, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "tables: markdown or HTML", "mint", 0, .2),
            (1, "caption images first", "mint", 0, .35),
            (2, "page images: when evals say", "violet", 0, .85),
            (4, "SQL counts every row", "plain", 1, .5),
            (5, "four walls on each query", "plain", 1, .7),
            (6, "tables, pictures: shape kept", "plain", 1, .9),
            (8, "next: the Review lesson", "plain", 2, .3),
        ])
        self.close(s)
