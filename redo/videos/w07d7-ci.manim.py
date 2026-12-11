"""3Blue1Brown-style twin of "Let a grid pick the settings" (w07d7-ci), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d7-ci.timeline.json manim -r 2560,1440 --fps 30 w07d7-ci.manim.py SettingsGrid"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [(r"\textasciicircum{}k", "$^k$"), (r"\textasciicircum{}3", "$^3$"), (r"\textasciicircum{}10", "$^{10}$"), ("--", "-{}-"), ("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("√", r"$\surd$"), ("−", r"$-$"), ("÷", r"$\div$"), ("±", r"$\pm$"), ("≥", r"$\geq$"), ("≤", r"$\leq$"), ("≠", r"$\neq$"), ("…", r"\dots{}"), ("    ", r"\quad "), ("<", r"$<$"), (">", r"$>$"), ("|", r"$|$")]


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


class SettingsGrid(Scene):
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

        # 1 · Good enough, or best?
        s = "pickup"; self.title(1, "Good enough, or best?")
        su = node("the suite: good enough?", INK, w=3.8, size=22).move_to([LX, 2.3, 0])
        nb = T("not: which is best", 22, GOLD).next_to(su, DOWN, buff=0.15)
        bs = bars([3, 2, 2], ["small pool", "medium", "large"], [DIM, GREEN, DIM], h=1.6, w=1.0, gap=1.3, vmax=3, vals_txt=["", "", ""]).move_to([LX, -0.3, 0])
        lt = T("a load test: the numbers pick one", 20, VIOLET).next_to(bs, DOWN, buff=0.45)
        cues = [(0, .3, [FadeIn(su)]), (0, .8, [FadeIn(nb)]), (1, .45, [FadeIn(bs)]), (1, .85, [FadeIn(lt)])]
        self.run(s, cues, col=[
            (0, "the suite: good enough?", "plain", 0, .3),
            (1, "not: which is best", "sand", 0, .8),
            (3, "load tests: a few pool sizes", "violet", 1, .45),
            (4, "the numbers pick one", "mint", 1, .85),
        ])
        self.close(s)

        # 2 · Four knobs
        s = "knobs"; self.title(2, "Four knobs")
        tb = table([["knob", "values"], ["chunk size", "200, 400, 800"], ["top-k", "4, 6"], ["hybrid search", "on, off"], ["reranking", "on, off"]], size=24).move_to([LX, 1.0, 0])
        tt = eq(r"3 \times 2 \times 2 \times 2 = 24 \text{ rows}", 36, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .45, [FadeIn(tb[0][1])]), (0, .85, [FadeIn(tb[0][2])]), (1, .3, [FadeIn(tb[0][3])]), (1, .6, [FadeIn(tb[0][4])]), (1, .85, [Write(tt)])]
        self.run(s, cues, col=[
            (0, "chunk size: 200, 400, 800", "violet", 0, .45),
            (1, "top-k: 4 or 6", "violet", 0, .85),
            (2, "hybrid search: on or off", "violet", 1, .3),
            (3, "reranking: on or off", "violet", 1, .6),
            (4, "3 × 2 × 2 × 2 = 24 rows", "mint", 1, .85),
        ])
        self.close(s)

        # 3 · Cheap rows first
        s = "cheap"; self.title(3, "Cheap rows first")
        ix = VGroup(*[node(f"index: {c}", BLUE, w=1.9, h=0.55, size=18) for c in (200, 400, 800)]).arrange(RIGHT, buff=0.2).move_to([LX, 2.3, 0])
        im = T("in memory; the saved index stays", 20, DIM).next_to(ix, DOWN, buff=0.15)
        rw = VGroup(*[Rectangle(width=0.22, height=0.22, stroke_color=GREEN, stroke_width=1.5, fill_color=GREEN, fill_opacity=0.4 if i < 4 else 0.1) for i in range(24)]).arrange_in_grid(2, 12, buff=0.06).move_to([LX, 0.4, 0])
        rl = T("24 rows: retrieval scores, embeddings only", 20, GREEN).next_to(rw, DOWN, buff=0.15)
        fit(rl, 6.6)
        an = T("--answers: the best 4 rows run the bot", 20, VIOLET).move_to([LX, -1.3, 0])
        fit(an, 6.6)
        ac = T("all 24: slow and costly", 20, GOLD).next_to(an, DOWN, buff=0.15)
        cues = [(0, .3, [FadeIn(ix)]), (0, .55, [FadeIn(im)]), (0, .85, [FadeIn(rw), FadeIn(rl)]), (1, .4, [FadeIn(an)]), (1, .85, [FadeIn(ac)])]
        self.run(s, cues, col=[
            (0, "one index per chunk size", "plain", 0, .3),
            (1, "in memory: saved index safe", "plain", 0, .55),
            (2, "retrieval: embeddings only", "mint", 0, .85),
            (4, "--answers: best 4 rows only", "violet", 1, .4),
            (5, "all 24: slow and costly", "sand", 1, .85),
        ])
        self.close(s)

        # 4 · Quality, speed, cost
        s = "columns"; self.title(4, "Quality, speed, cost")
        tb = table([["quality", "speed", "cost"], ["recall@k, MRR", "search time", "per 1,000 questions"], ["pass rate (--answers)", "+ answer time", "example prices"]], size=22).move_to([LX, 0.8, 0])
        fit(tb, 6.6)
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .5, [FadeIn(tb[0][1][0])]), (0, .85, [FadeIn(tb[0][2][0])]), (1, .3, [FadeIn(tb[0][1][1]), FadeIn(tb[0][2][1])]), (1, .65, [FadeIn(tb[0][1][2])]), (1, .9, [FadeIn(tb[0][2][2])])]
        self.run(s, cues, col=[
            (0, "quality: recall@k, MRR", "violet", 0, .5),
            (1, "with --answers: pass rate", "plain", 0, .85),
            (2, "speed: search + answer time", "violet", 1, .3),
            (3, "cost: per 1,000 questions", "violet", 1, .65),
            (4, "example prices", "sand", 1, .9),
        ])
        self.close(s)

        # 5 · The rule, first
        s = "rule"; self.title(5, "The rule, first")
        rl = node("the rule, written before you look", VIOLET, w=5.0, size=22).move_to([LX, 2.4, 0])
        bs = bars([17, 16, 16, 13], ["row A", "row B", "row C", "row D"], [GREEN, GREEN, GREEN, DIM], h=1.8, w=0.8, gap=0.85, vmax=21, vals_txt=["", "", "", ""]).move_to([LX, 0.5, 0])
        wl = T("within 1 case of the best: cheapest, fastest wins", 20, GREEN).move_to([LX, -1.2, 0])
        fit(wl, 6.6)
        ns = T("1 case of 21: noise, so the simpler setup wins a tie", 20, GOLD).move_to([LX, -1.9, 0])
        fit(ns, 6.6)
        cues = [(0, .3, [FadeIn(rl)]), (0, .8, [FadeIn(bs)]), (1, .3, [FadeIn(wl)]), (1, .65, [FadeIn(ns)])]
        self.run(s, cues, col=[
            (0, "write the rule before you look", "violet", 0, .3),
            (1, "rows within 1 case of best", "plain", 0, .8),
            (3, "of those: cheapest, fastest", "mint", 1, .3),
            (4, "1 case of 21: noise", "sand", 1, .65),
            (5, "a tie: the simpler setup", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · Two pool sizes
        s = "pool"; self.title(6, "Two pool sizes")
        bs = bars([10, 10], ["pool 40", "pool 50"], [GREEN, DIM], h=1.8, w=1.2, gap=1.8, vmax=12, vals_txt=["same", "same"]).move_to([LX, 1.2, 0])
        kp = T("keep 40: the extra 10 buy nothing", 22, GREEN).move_to([LX, -0.6, 0])
        mp = T("pool size = a grid row; latency = the score", 20, VIOLET).move_to([LX, -1.6, 0])
        fit(mp, 6.6)
        cues = [(0, .35, [FadeIn(bs)]), (0, .6, [FadeIn(kp)]), (1, .25, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "pool 40 = pool 50: a tie", "plain", 0, .35),
            (1, "keep 40", "mint", 0, .6),
            (2, "the extra 10 buy nothing", "sand", 0, .9),
            (4, "pool size: a grid row", "violet", 1, .25),
            (5, "latency: the score", "violet", 1, .5),
            (6, "a tie: the cheaper setup", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · Exact codes
        s = "trap"; self.title(7, "Exact codes")
        hb = node("your bot: always hybrid", BLUE, w=3.6, size=22).move_to([LX, 2.4, 0])
        rw = node("winning row: no keyword search", GOLD, w=4.4, size=22).move_to([LX, 1.2, 0])
        q = node("a question with code R03", INK, w=4.0, size=20).move_to([LX, -0.2, 0])
        kw = T("keyword: letter for letter", 20, GREEN).move_to([LX - 1.7, -1.3, 0])
        vc = T("vector: often misses R03", 20, RED).move_to([LX + 1.7, -1.3, 0])
        cues = [(0, .3, [FadeIn(hb)]), (0, .8, [FadeIn(rw)]), (1, .25, [FadeIn(q)]), (1, .55, [FadeIn(kw)]), (1, .85, [FadeIn(vc)])]
        self.run(s, cues, col=[
            (0, "your bot: always hybrid", "plain", 0, .3),
            (1, "a row with no keyword wins", "sand", 0, .8),
            (3, "check exact codes first", "violet", 1, .25),
            (4, "keyword: letter for letter", "mint", 1, .55),
            (5, "vector: often misses R03", "danger", 1, .85),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        rs = VGroup(T("write the winning rule first", 24, GREEN), T("let the grid score every row", 24, GREEN), T("ties: the simpler setup", 24, GREEN), T("the suite guards the pick", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: Tool calling", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .45, [FadeIn(rs[1])]), (0, .65, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "write the winning rule first", "mint", 0, .2),
            (1, "let the grid score every row", "mint", 0, .45),
            (2, "ties: the simpler setup", "mint", 0, .65),
            (3, "the suite guards the pick", "mint", 0, .9),
            (5, "next: Tool calling", "plain", 1, .4),
        ])
        self.close(s)
