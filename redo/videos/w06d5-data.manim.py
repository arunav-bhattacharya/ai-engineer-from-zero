"""3Blue1Brown-style twin of "Bad chunks, tables and stale docs" (w06d5-data), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d5-data.timeline.json manim -r 2560,1440 --fps 30 w06d5-data.manim.py BadData"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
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


class BadData(Scene):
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

        # 1 · The shopping step
        s = "pickup"; self.title(1, "The shopping step")
        bx, ar = chain(["ingest", "search", "prompt", "answer"], [GOLD, BLUE, VIOLET, GREEN], w=1.5, buff=0.35)
        g = fit(VGroup(bx, ar), 6.8).move_to([LX, 1.8, 0])
        hl = SurroundingRectangle(bx[0], color=GOLD, buff=0.1)
        c1 = VGroup(page(None, BLUE, w=0.9, h=1.1, lines=3), page(None, BLUE, w=0.9, h=1.1, lines=3)).arrange(RIGHT, buff=0.1)
        c1l = T("answer cut in half", 22, RED).next_to(c1, DOWN, buff=0.15)
        c2 = page(None, BLUE, w=1.3, h=2.0, lines=8)
        c2l = T("buried in a huge chunk", 22, RED).next_to(c2, DOWN, buff=0.15)
        VGroup(VGroup(c1, c1l), VGroup(c2, c2l)).arrange(RIGHT, buff=1.2).move_to([LX, -1.3, 0])
        cues = [(0, .1, [FadeIn(g)]), (0, .6, [Create(hl)]), (1, .3, [FadeIn(c1), FadeIn(c1l)]), (1, .7, [FadeIn(c2), FadeIn(c2l)])]
        self.run(s, cues, col=[
            (0, "the chef: shopping first", "plain", 0, .2),
            (1, "RAG: ingest first", "violet", 0, .45),
            (2, "chunking decides it", "violet", 0, .85),
            (4, "answer cut in half", "danger", 1, .3),
            (5, "or buried in a huge chunk", "danger", 1, .7),
        ])
        self.close(s)

        # 2 · Three bad cuts
        s = "cuts"; self.title(2, "Three bad cuts")
        k1 = VGroup(T("chunk 1", 20, DIM), T("... AutoPay runs 2 days", 22), T("before the due date.", 22)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        k2 = VGroup(T("chunk 2", 20, DIM), T("or the business day", 22), T("before.", 22)).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
        b1, b2 = SurroundingRectangle(k1, color=BLUE, buff=0.15), SurroundingRectangle(k2, color=BLUE, buff=0.15)
        row = VGroup(VGroup(b1, k1), VGroup(b2, k2)).arrange(RIGHT, buff=0.3).move_to([LX, 1.8, 0])
        fit(row, 6.8)
        cut = DashedLine(row[0].get_corner(UR) + RIGHT * 0.15 + UP * 0.1, row[0].get_corner(DR) + RIGHT * 0.15 + DOWN * 0.1, color=RED)
        k3 = VGroup(T("“Turn it off 3 days before.”", 24), T("never names AutoPay", 22, RED)).arrange(DOWN, buff=0.1).move_to([LX - 1.6, -0.6, 0])
        k4 = VGroup(*[Square(0.35, color=c, fill_opacity=0.4) for c in [BLUE, GREEN, GOLD, VIOLET, RED]]).arrange(RIGHT, buff=0.08)
        k4 = VGroup(k4, T("5 topics: matches none well", 22, RED).next_to(k4, DOWN, buff=0.12)).move_to([LX + 1.9, -0.6, 0])
        cues = [(0, .2, [FadeIn(row[0])]), (0, .5, [FadeIn(row[1])]), (0, .85, [Create(cut)]), (1, .2, [FadeIn(k3[0])]), (1, .45, [FadeIn(k3[1])]), (1, .75, [FadeIn(k4)])]
        self.run(s, cues, col=[
            (0, "chunk 1 ends: “...due date”", "plain", 0, .3),
            (1, "chunk 2: “or the business day”", "plain", 0, .6),
            (2, "one thought, split in two", "danger", 0, .9),
            (4, "“turn it off 3 days before”", "plain", 1, .2),
            (5, "never names AutoPay", "danger", 1, .45),
            (6, "five topics in one chunk", "plain", 1, .7),
            (7, "matches none of them well", "danger", 1, .9),
        ])
        self.close(s)

        # 3 · Read your chunks
        s = "read"; self.title(3, "Read your chunks")
        ck = VGroup(T("AutoPay > Timing", 24, VIOLET), T("AutoPay runs 2 days before the due date,", 22), T("or the business day before.", 22)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        cb = VGroup(SurroundingRectangle(ck, color=GREEN, buff=0.2, corner_radius=0.1), ck).move_to([LX, 1.4, 0])
        hd = T("title and heading in front of every chunk", 22, GREEN).next_to(cb, DOWN, buff=0.2)
        grid = VGroup(*[page(None, BLUE, w=0.45, h=0.55, lines=2) for _ in range(20)]).arrange_in_grid(rows=2, buff=0.12).move_to([LX, -1.6, 0])
        bad = SurroundingRectangle(grid[13], color=RED, buff=0.05)
        cues = [(0, .3, [FadeIn(cb)]), (0, .75, [FadeIn(hd)]), (1, .25, [LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.05)], 1.0), (1, .6, [Create(bad)])]
        self.run(s, cues, col=[
            (0, "chunker: splits on headings", "mint", 0, .3),
            (1, "title > heading on each chunk", "mint", 0, .75),
            (3, "read 20 random chunks", "violet", 1, .25),
            (4, "no sense alone?", "sand", 1, .6),
            (5, "the model struggles too", "danger", 1, .85),
        ])
        self.close(s)

        # 4 · Tables lose their headers
        s = "tables"; self.title(4, "Tables lose their headers")
        tb = table([["method", "fee", "cutoff"], ["debit card", "$3", "same day"], ["bank account", "$0", "2 days"]], size=26).move_to([LX, 1.6, 0])
        row = T("debit card    3    same day", 26, RED).move_to([LX, 0.0, 0])
        q = T("3 what? dollars? days?", 24, RED).next_to(row, DOWN, buff=0.15)
        sen = T("“Payment method: debit card. Fee: $3.”", 26, GREEN).move_to([LX, -2.0, 0])
        fit(sen, 6.8)
        cues = [(0, .15, [FadeIn(tb)]), (0, .5, [FadeIn(row)]), (0, .85, [FadeIn(q)]), (1, .25, [Indicate(tb[0][0], color=GREEN)]), (1, .85, [FadeIn(sen)])]
        self.run(s, cues, col=[
            (0, "fees, cutoffs: in tables", "plain", 0, .2),
            (1, "split by rows: no header", "danger", 0, .5),
            (2, "3 what? dollars? days?", "danger", 0, .85),
            (4, "keep small tables whole", "mint", 1, .25),
            (5, "repeat the headers", "mint", 1, .45),
            (6, "row as a sentence", "mint", 1, .65),
            (7, "“debit card, fee: $3”", "plain", 1, .9),
        ])
        self.close(s)

        # 5 · PDFs and scans
        s = "pdfs"; self.title(5, "PDFs and scans")
        pd = VGroup(page("text", BLUE, w=1.1, h=1.4, lines=4), VGroup(RoundedRectangle(corner_radius=0.1, width=1.1, height=1.4, color=GOLD), T("table", 22, GOLD)).arrange(ORIGIN),
                    VGroup(RoundedRectangle(corner_radius=0.1, width=1.1, height=1.4, color=VIOLET), T("image", 22, VIOLET)).arrange(ORIGIN)).arrange(RIGHT, buff=0.4).move_to([LX, 1.6, 0])
        sc = page("a scan: no text", RED, w=1.1, h=1.4, lines=0).move_to([LX - 1.8, -1.0, 0])
        oc = node("OCR", VIOLET, w=1.4).move_to([LX + 0.2, -1.0, 0])
        tx = page("text", GREEN, w=1.1, h=1.4, lines=4).move_to([LX + 2.2, -1.0, 0])
        aa = VGroup(arr(sc[0], oc), arr(oc, tx[0]))
        lk = T("look at what the loader extracted", 24, GREEN).move_to([LX, -2.8, 0])
        cues = [(0, .2, [FadeIn(pd)]), (0, .55, [FadeIn(sc)]), (0, .85, [GrowArrow(aa[0]), FadeIn(oc), GrowArrow(aa[1]), FadeIn(tx)]), (1, .3, [FadeIn(lk)])]
        self.run(s, cues, col=[
            (0, "PDFs: text, tables, images", "plain", 0, .3),
            (1, "a scan: no text at all", "danger", 0, .6),
            (2, "until you run OCR", "violet", 0, .9),
            (4, "look at what it extracted", "mint", 1, .35),
            (5, "then blame search", "sand", 1, .8),
        ])
        self.close(s)

        # 6 · Missing docs
        s = "missing"; self.title(6, "Missing docs")
        ix = VGroup(*[page(None, BLUE, w=0.6, h=0.75, lines=2) for _ in range(6)]).arrange(RIGHT, buff=0.15)
        gap = DashedVMobject(RoundedRectangle(corner_radius=0.1, width=0.6, height=0.75, color=RED))
        ix.add(gap.next_to(ix, RIGHT, buff=0.15))
        ixl = T("the index, as of the last rebuild", 22, DIM).next_to(ix, UP, buff=0.2)
        VGroup(ix, ixl).move_to([LX, 1.6, 0])
        st = T("stitched from nearby chunks", 24, RED).move_to([LX, 0.2, 0])
        lg = node("log every refusal: docs to write", VIOLET, w=5.2, size=24).move_to([LX, -1.6, 0])
        cues = [(0, .1, [FadeIn(ix[:6]), FadeIn(ixl)]), (0, .45, [Create(gap)]), (0, .85, [FadeIn(st)]), (1, .45, [FadeIn(lg)])]
        self.run(s, cues, col=[
            (0, "only what is in the index", "plain", 0, .2),
            (1, "a missing doc: refuse", "mint", 0, .5),
            (2, "or: stitched from neighbors", "danger", 0, .85),
            (4, "gate 1 catches some", "mint", 1, .2),
            (5, "log every refusal", "violet", 1, .5),
            (6, "your list of docs to write", "violet", 1, .85),
        ])
        self.close(s)

        # 7 · Two copies of one fact
        s = "stale"; self.title(7, "Two copies of one fact")
        v1 = node("cutoff: 8 PM (old)", RED, w=3.0, size=24)
        v2 = node("cutoff: 6 PM (new)", GREEN, w=3.0, size=24)
        VGroup(v1, v2).arrange(RIGHT, buff=0.4).move_to([LX, 1.8, 0])
        both = T("both in the index", 24, GOLD).next_to(VGroup(v1, v2), DOWN, buff=0.25)
        d1 = VGroup(T("day 1:", 24, DIM), T("8 PM", 26, RED)).arrange(RIGHT, buff=0.3)
        d2 = VGroup(T("day 2:", 24, DIM), T("6 PM", 26, GREEN)).arrange(RIGHT, buff=0.3)
        d3 = VGroup(T("day 3:", 24, DIM), T("8 PM", 26, RED)).arrange(RIGHT, buff=0.3)
        ds = VGroup(d1, d2, d3).arrange(DOWN, buff=0.15, aligned_edge=LEFT).move_to([LX - 1.6, -1.0, 0])
        rc = T("the higher rank that day wins", 22, RED).next_to(ds, RIGHT, buff=0.5)
        cues = [(0, .3, [FadeIn(v1), FadeIn(v2)]), (0, .6, [FadeIn(both)]), (0, .9, [FadeIn(ds)]), (1, .9, [FadeIn(rc)])]
        self.run(s, cues, col=[
            (0, "cutoff: 8 PM moved to 6 PM", "plain", 0, .3),
            (1, "both versions indexed", "sand", 0, .6),
            (2, "random answers", "danger", 0, .9),
            (4, "two copies of one recipe", "plain", 1, .25),
            (5, "first copy grabbed: dinner", "sand", 1, .55),
            (6, "higher rank that day wins", "danger", 1, .9),
        ])
        self.close(s)

        # 8 · A benchmark for mess
        s = "bench"; self.title(8, "A benchmark for mess")
        b = node("EnterpriseRAG-Bench", VIOLET, w=4.0).move_to([LX, 1.8, 0])
        ts = VGroup(node("near-duplicate docs", INK, w=4.2, size=24), node("conflicting information", INK, w=4.2, size=24), node("the answer is absent", INK, w=4.2, size=24)).arrange(DOWN, buff=0.25).move_to([LX, -0.5, 0])
        cues = [(0, .15, [FadeIn(b)]), (0, .4, [FadeIn(ts[0])]), (0, .6, [FadeIn(ts[1])]), (0, .8, [FadeIn(ts[2])])]
        self.run(s, cues, col=[
            (0, "a benchmark for mess", "violet", 0, .2),
            (1, "near-duplicate docs", "plain", 0, .45),
            (2, "conflicting information", "plain", 0, .65),
            (3, "the answer is absent", "plain", 0, .85),
        ])
        self.close(s)

        # 9 · Data hygiene
        s = "hygiene"; self.title(9, "Data hygiene")
        rows = VGroup(T("doc changes → rebuild the index", 24), T("doc removed → delete its chunks", 24), T("one source per fact: retire the old page", 24, GREEN),
                      T("version or effective date → filter on it", 24), T("a balance → a live system", 24, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.3).move_to([LX, 0.2, 0])
        fit(rows, 6.8)
        cues = [(0, .15, [FadeIn(rows[0])]), (0, .35, [FadeIn(rows[1])]), (0, .65, [FadeIn(rows[2])]), (1, .2, [FadeIn(rows[3])]), (1, .55, [FadeIn(rows[4])])]
        self.run(s, cues, col=[
            (0, "doc changes: rebuild", "violet", 0, .2),
            (1, "removed doc: delete chunks", "violet", 0, .4),
            (2, "one source per fact", "mint", 0, .65),
            (3, "retire the old page", "mint", 0, .9),
            (5, "version or date on chunks", "plain", 1, .25),
            (6, "balance: from a live system", "plain", 1, .6),
            (7, "tools: a later lesson", "sand", 1, .9),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(node("read your chunks", GREEN, w=3.0, size=24), node("tables whole", GREEN, w=3.0, size=24), node("missing: refuse", VIOLET, w=3.0, size=24),
                    node("one fresh source", VIOLET, w=3.0, size=24)).arrange_in_grid(rows=2, buff=0.3).move_to([LX, 1.0, 0])
        nx = T("next: two chunks at once", 26, INK).move_to([LX, -1.6, 0])
        cues = [(0, .1, [FadeIn(rs[0])]), (0, .3, [FadeIn(rs[1])]), (0, .5, [FadeIn(rs[2])]), (0, .8, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "read your chunks", "mint", 0, .15),
            (1, "keep tables whole", "mint", 0, .35),
            (2, "missing docs: refuse", "violet", 0, .55),
            (3, "one fresh source per fact", "violet", 0, .85),
            (5, "next: two chunks at once", "plain", 1, .4),
        ])
        self.close(s)
