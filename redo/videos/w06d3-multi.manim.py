"""3Blue1Brown-style twin of "Multi-query, step by step" (w06d3-multi), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d3-multi.timeline.json manim -r 2560,1440 --fps 30 w06d3-multi.manim.py MultiQuery"""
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


class MultiQuery(Scene):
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

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.6 s before the scene ends
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.6 - rt)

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
        rows, end = {}, SC[sid]["end"] - 1.6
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

        # 1 · The wrong words
        s = "pickup"; self.title(1, "The wrong words")
        st = node("standalone rewrite: the subject", GREEN, w=5.0, size=26).move_to([LX, 2.0, 0])
        q = VGroup(T("“My payment bounced.", 30, VIOLET), T("Will you try it again?”", 30, VIOLET)).arrange(DOWN, buff=0.15).move_to([LX, -0.3, 0])
        dc = T("the docs say: returned", 26, GOLD).move_to([LX, -2.0, 0])
        cues = [(0, .1, [FadeIn(st)]), (0, .7, [FadeIn(dc)]), (1, .2, [FadeIn(q[0])]), (1, .6, [FadeIn(q[1])])]
        self.run(s, cues, col=[
            (0, "standalone: adds the subject", "mint", 0, .25),
            (1, "the words can still miss", "danger", 0, .7),
            (3, "“My payment bounced.”", "violet", 1, .2),
            (4, "“Will you try it again?”", "violet", 1, .6),
        ])
        self.close(s)

        # 2 · A word with no weight
        s = "tokens"; self.title(2, "A word with no weight")
        b = bars([0.69, 0.001, 2.30], ["payment", "bounced", "returned"], [GOLD, RED, GREEN], h=2.8, w=1.2, gap=1.0, size=28, vals_txt=["0.69", "no weight", "2.30"]).move_to([LX, 0.0, 0])
        ws = VGroup(*[node(w, INK, w=1.4, h=0.6, size=24) for w in ["payment", "bounced", "try", "again"]]).arrange(RIGHT, buff=0.2).move_to([LX, 2.4, 0])
        nq = T("not in the question", 24, RED).next_to(b[1][2], DOWN, buff=0.15)
        cues = [(0, .3, [LaggedStart(*[FadeIn(w) for w in ws], lag_ratio=0.25)], 1.0), (1, .1, [Create(b[3])], 0.4),
                (1, .3, [GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])]), (1, .75, [FadeIn(b[0][1]), FadeIn(b[1][1]), FadeIn(b[2][1])]),
                (2, .3, [GrowFromEdge(b[0][2], DOWN), FadeIn(b[1][2]), FadeIn(b[2][2])]), (2, .8, [FadeIn(nq)])]
        self.run(s, cues, col=[
            (0, "payment, bounced, try, again", "plain", 0, .5),
            (2, "payment: half the chunks, 0.69", "sand", 1, .3),
            (3, "bounced: in no doc", "danger", 1, .75),
            (5, "the docs say: returned, 2.30", "mint", 2, .3),
            (6, "the question never says it", "danger", 2, .8),
        ])
        self.close(s)

        # 3 · Several phrasings
        s = "idea"; self.title(3, "Several phrasings")
        q = node("question", INK, w=2.0).move_to([LX - 2.4, 0.6, 0])
        rs = VGroup(*[node(f"phrasing {i}", VIOLET, w=2.0, h=0.6, size=22) for i in (1, 2, 3)]).arrange(DOWN, buff=0.2).move_to([LX + 0.2, 0.6, 0])
        rr = node("RRF", GREEN, w=1.3).move_to([LX + 2.6, 0.6, 0])
        a1 = VGroup(*[arr(q, r) for r in rs]); a2 = VGroup(*[arr(r, rr) for r in rs])
        nm = T("query expansion", 34, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .2, [FadeIn(q), Create(a1), FadeIn(rs)]), (0, .55, [Indicate(rs, color=VIOLET)]), (0, .85, [Create(a2), FadeIn(rr)]), (1, .3, [Write(nm)])]
        self.run(s, cues, col=[
            (0, "1. ask for rephrasings", "violet", 0, .25),
            (1, "2. search each one", "violet", 0, .55),
            (2, "3. fuse the lists with RRF", "violet", 0, .85),
            (4, "the name: query expansion", "mint", 1, .3),
        ])
        self.close(s)

        # 4 · Ask for three
        s = "ask"; self.title(4, "Ask for three")
        pr = T("prompt: 3 search queries, in help-doc words", 24, INK).move_to([LX, 2.3, 0])
        fit(pr, 6.8)
        rp = VGroup(T("- returned payment retry", 26, INK), T("1. failed payment, returned", 26, INK), T("2. retry a returned payment", 26, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        rb = VGroup(SurroundingRectangle(rp, color=GOLD, buff=0.25, corner_radius=0.1), rp).move_to([LX, 0.0, 0])
        ex = T("an example reply: yours differs", 22, GOLD).next_to(rb, DOWN, buff=0.2)
        hl = VGroup(SurroundingRectangle(rp[0][0][0], color=RED, buff=0.04), SurroundingRectangle(rp[1][0][0:2], color=RED, buff=0.04), SurroundingRectangle(rp[2][0][0:2], color=RED, buff=0.04))
        cues = [(0, .1, [FadeIn(pr)]), (0, .5, [FadeIn(rb), FadeIn(ex)]), (1, .3, [Create(hl)])]
        self.run(s, cues, col=[
            (0, "3 queries, in help-doc words", "violet", 0, .2),
            (1, "example reply: yours differs", "sand", 0, .5),
            (2, "“1. returned payment retry”", "plain", 0, .7),
            (3, "“- failed payment”", "plain", 0, .9),
            (5, "small models add numbers", "danger", 1, .4),
        ])
        self.close(s)

        # 5 · Clean the reply
        s = "clean"; self.title(5, "Clean the reply")
        raw = VGroup(T("- returned payment retry", 24, DIM), T("1. failed payment, returned", 24, DIM), T("2. retry a returned payment", 24, DIM)).arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to([LX - 1.0, 1.6, 0])
        rx = T("<tt>re.sub</tt>", 28, VIOLET).next_to(raw, RIGHT, buff=0.6)
        cl = VGroup(T("My payment bounced ...", 24, GREEN), T("returned payment retry", 24, INK), T("failed payment, returned", 24, INK), T("retry a returned payment", 24, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.1).move_to([LX - 1.0, -1.3, 0])
        ar = Arrow(raw.get_bottom(), cl.get_top(), color=DIM, stroke_width=3, buff=0.2)
        fst = T("first: the original", 22, GREEN).next_to(cl[0], RIGHT, buff=0.4)
        cues = [(0, .1, [FadeIn(raw)]), (0, .35, [FadeIn(rx)]), (0, .7, [GrowArrow(ar), FadeIn(cl[1:])]), (1, .25, [FadeIn(cl[0]), FadeIn(fst)])]
        self.run(s, cues, col=[
            (0, "strip the numbers, dashes", "violet", 0, .35),
            (1, "drop the empty lines", "plain", 0, .8),
            (3, "original question first", "mint", 1, .25),
            (4, "a safety net for drift", "mint", 1, .7),
        ])
        self.close(s)

        # 6 · Eight ranked lists
        s = "search"; self.title(6, "Eight ranked lists")
        qs = VGroup(*[node(f"query {i}", VIOLET, w=1.6, h=0.55, size=22) for i in range(1, 5)]).arrange(DOWN, buff=0.2).move_to([LX - 2.2, 0.4, 0])
        ls = VGroup(*[VGroup(node("BM25", GOLD, w=1.3, h=0.45, size=20), node("vectors", GREEN, w=1.3, h=0.45, size=20)).arrange(RIGHT, buff=0.2).next_to(q, RIGHT, buff=0.9) for q in qs])
        aa = VGroup(*[arr(q, l) for q, l in zip(qs, ls)])
        eight = T("8 ranked lists", 30, VIOLET).move_to([LX, -2.4, 0])
        rt = T("“returned” in 3 of 4", 24, GREEN).next_to(qs, UP, buff=0.25)
        cues = [(0, .2, [FadeIn(qs)]), (0, .5, [Create(aa), FadeIn(ls)]), (0, .85, [Write(eight)]), (1, .3, [FadeIn(rt)]), (1, .75, [Indicate(VGroup(*[l[0] for l in ls]), color=GOLD)])]
        self.run(s, cues, col=[
            (0, "four queries", "plain", 0, .2),
            (1, "each one: BM25 and vectors", "violet", 0, .5),
            (2, "8 ranked lists", "violet", 0, .85),
            (4, "“returned”: in 3 of 4", "mint", 1, .3),
            (5, "keyword lists: failed payments", "mint", 1, .75),
        ])
        self.close(s)

        # 7 · Fuse them all
        s = "fuse"; self.title(7, "Fuse them all")
        ls = VGroup(*[page(None, c, w=0.6, h=0.8, lines=2) for c in [GOLD, GREEN] * 4]).arrange(RIGHT, buff=0.18).move_to([LX, 2.0, 0])
        rr = node("RRF", GREEN, w=1.6).move_to([LX, 0.3, 0])
        aa = VGroup(*[Arrow(l.get_bottom(), rr.get_top(), buff=0.1, color=DIM, stroke_width=2, max_tip_length_to_length_ratio=0.08) for l in ls])
        win = T("good in many lists: wins", 26, GREEN).move_to([LX, -1.0, 0])
        odd = VGroup(SurroundingRectangle(ls[6:8], color=GOLD, buff=0.08), T("one odd phrasing: 2 of 8", 24, GOLD))
        odd[1].move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(ls), Create(aa), FadeIn(rr)]), (0, .7, [FadeIn(win)]), (1, .35, [Create(odd[0]), FadeIn(odd[1])])]
        self.run(s, cues, col=[
            (0, "RRF over all 8 lists", "violet", 0, .25),
            (1, "good in many lists: wins", "mint", 0, .7),
            (3, "one odd phrasing: 2 of 8", "sand", 1, .35),
            (4, "it cannot take over", "mint", 1, .8),
        ])
        self.close(s)

        # 8 · Three headings
        s = "librarian"; self.title(8, "Three headings")
        lb = person(VIOLET, label="librarian").move_to([LX - 2.6, 0.8, 0])
        hs = VGroup(*[node(t, INK, w=3.3, h=0.6, size=22) for t in ["returned payments", "failed payments", "payment retries"]]).arrange(DOWN, buff=0.25).move_to([LX + 1.0, 0.8, 0])
        aa = VGroup(*[arr(lb[:2], h) for h in hs])
        bk = VGroup(*[Rectangle(width=0.22, height=0.5, color=GREEN, fill_opacity=0.6).next_to(h, RIGHT, buff=0.15) for h in hs])
        wn = T("the same book under many headings: the fused winner", 22, GREEN).move_to([LX, -1.6, 0])
        fit(wn, 6.8)
        cues = [(0, .1, [FadeIn(lb)]), (0, .45, [GrowArrow(aa[0]), FadeIn(hs[0])]), (0, .65, [GrowArrow(aa[1]), FadeIn(hs[1])]), (0, .85, [GrowArrow(aa[2]), FadeIn(hs[2])]),
                (1, .2, [FadeIn(bk)]), (1, .6, [FadeIn(wn)])]
        self.run(s, cues, col=[
            (0, "heading 1: returned payments", "plain", 0, .45),
            (1, "heading 2: failed payments", "plain", 0, .65),
            (2, "heading 3: payment retries", "plain", 0, .85),
            (4, "the headings: rephrasings", "violet", 1, .45),
            (5, "each lookup: a search", "violet", 1, .65),
            (6, "many headings: fused winner", "violet", 1, .85),
        ])
        self.close(s)

        # 9 · The price of one call
        s = "cost"; self.title(9, "The price of one call")
        bx, ar = chain(["model call", "search", "answer"], [GOLD, GREEN, GREEN], w=2.0, buff=0.5)
        g = VGroup(bx, ar).move_to([LX, 2.0, 0])
        sl = T("the slow part", 24, RED).next_to(bx[0], DOWN, buff=0.2)
        tb = table([["framework", "default"], ["LangChain4j", "3 variants"], ["Spring AI", "keeps the original"]], size=24).move_to([LX, 0.0, 0])
        ws = T("worth it: user words differ from doc words", 24, GREEN).move_to([LX, -2.0, 0])
        fit(ws, 6.8)
        lw = T("docs by lawyers, read by customers", 24, VIOLET).move_to([LX, -2.8, 0])
        cues = [(0, .1, [FadeIn(g)]), (0, .4, [FadeIn(sl)]), (0, .85, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (1, .4, [FadeIn(tb[0][2])]),
                (2, .35, [FadeIn(ws)]), (2, .8, [FadeIn(lw)])]
        self.run(s, cues, col=[
            (0, "one extra model call", "sand", 0, .2),
            (1, "the slow part", "danger", 0, .45),
            (2, "LangChain4j: 3 variants", "plain", 0, .85),
            (3, "Spring AI: keeps the original", "plain", 1, .5),
            (5, "worth it: user words differ", "mint", 2, .35),
            (6, "docs by lawyers, for customers", "violet", 2, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        q = node("question + phrasings", VIOLET, w=3.6, size=26).move_to([LX, 2.0, 0])
        two = VGroup(node("BM25", GOLD, w=1.8), node("vectors", GREEN, w=1.8)).arrange(RIGHT, buff=0.8).move_to([LX, 0.6, 0])
        rr = node("RRF", GREEN, w=1.6).move_to([LX, -0.8, 0])
        aa = VGroup(arr(q, two[0]), arr(q, two[1]), arr(two[0], rr), arr(two[1], rr))
        nx = T("next: a made-up answer", 26, INK).move_to([LX, -2.4, 0])
        cues = [(0, .15, [FadeIn(q)]), (0, .4, [Create(aa[:2]), FadeIn(two)]), (0, .6, [Create(aa[2:]), FadeIn(rr)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "several phrasings", "violet", 0, .2),
            (1, "both searches, then RRF", "violet", 0, .45),
            (2, "keep the original question", "mint", 0, .85),
            (4, "next: a made-up answer", "plain", 1, .4),
        ])
        self.close(s)
