"""3Blue1Brown-style twin of "Group, name and weigh the notes" (w07d2-tally), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d2-tally.timeline.json manim -r 2560,1440 --fps 30 w07d2-tally.manim.py GroupNotes"""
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


class GroupNotes(Scene):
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

        # 1 · Notes into groups
        s = "pickup"; self.title(1, "Notes into groups")
        nts = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.7, height=0.4, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.2) for c in [GOLD, VIOLET, BLUE, GOLD, GOLD, VIOLET, BLUE, GOLD, VIOLET]])
        nts.arrange_in_grid(3, 3, buff=0.2).move_to([LX - 1.8, 0.8, 0])
        gp = VGroup(*[VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.7, height=0.4, stroke_color=c, stroke_width=2, fill_color=c, fill_opacity=0.2) for _ in range(n)]).arrange(DOWN, buff=0.08) for c, n in [(GOLD, 4), (VIOLET, 3), (BLUE, 2)]]).arrange(RIGHT, buff=0.3, aligned_edge=UP).move_to([LX + 1.7, 0.8, 0])
        a1 = arr(nts, gp)
        tx = T("the groups: your failure taxonomy", 22, VIOLET).move_to([LX, -1.2, 0])
        ax_ = T("axial coding: then count", 22, GREEN).move_to([LX, -2.1, 0])
        cues = [(0, .2, [FadeIn(nts)]), (0, .5, [GrowArrow(a1), FadeIn(gp)]), (0, .85, [FadeIn(tx)]), (1, .25, [FadeIn(ax_)])]
        self.run(s, cues, col=[
            (0, "a group: one failure type", "violet", 0, .5),
            (1, "all groups: the taxonomy", "plain", 0, .85),
            (3, "axial coding", "violet", 1, .25),
            (4, "the count matters most", "mint", 1, .75),
        ])
        self.close(s)

        # 2 · Good groups
        s = "habits"; self.title(2, "Good groups")
        gp = VGroup(*[node(f"group {i}", VIOLET, w=1.4, h=0.55, size=18) for i in range(1, 7)]).arrange_in_grid(2, 3, buff=0.15).move_to([LX - 1.4, 1.6, 0])
        gl = T("about 4 to 8", 20, VIOLET).next_to(gp, DOWN, buff=0.12)
        sm = VGroup(*[Square(0.18, color=DIM) for _ in range(20)]).arrange_in_grid(4, 5, buff=0.08).move_to([LX + 2.0, 1.6, 0])
        sl = T("20 groups of 1", 20, GOLD).next_to(sm, DOWN, buff=0.12)
        nm = node("“wrong chunk retrieved”", GREEN, w=4.0, size=22).move_to([LX, -0.6, 0])
        df = T("def: search returned a chunk that does not answer", 18, DIM).next_to(nm, DOWN, buff=0.15)
        fit(df, 6.4)
        cues = [(0, .3, [FadeIn(gp), FadeIn(gl)]), (0, .8, [FadeIn(sm), FadeIn(sl)]), (1, .3, [FadeIn(nm)]), (1, .8, [FadeIn(df)])]
        self.run(s, cues, col=[
            (0, "about 4 to 8 groups", "violet", 0, .3),
            (1, "20 groups of 1: no signal", "sand", 0, .8),
            (3, "name: what went wrong", "violet", 1, .15),
            (4, "“wrong chunk retrieved”", "mint", 1, .3),
            (5, "a good name hints at the fix", "plain", 1, .5),
            (6, "a definition for each group", "plain", 1, .8),
        ])
        self.close(s)

        # 3 · Merge or split
        s = "merge"; self.title(3, "Merge or split")
        mg = VGroup(node("A", GOLD, w=0.9, size=22), node("B", GOLD, w=0.9, size=22)).arrange(RIGHT, buff=0.2)
        m2 = node("A + B", GOLD, w=1.6, size=22)
        mr = VGroup(mg, m2).arrange(RIGHT, buff=0.8).move_to([LX - 1.3, 1.8, 0])
        am = arr(mg, m2)
        ml = T("same fix: merge", 20, GREEN).next_to(mr, RIGHT, buff=0.3)
        sp = node("C", BLUE, w=1.6, size=22)
        s2 = VGroup(node("C1", BLUE, w=0.9, size=22), node("C2", BLUE, w=0.9, size=22)).arrange(RIGHT, buff=0.2)
        sr = VGroup(sp, s2).arrange(RIGHT, buff=0.8).move_to([LX - 1.3, 0.4, 0])
        asp = arr(sp, s2)
        sl = T("two fixes: split", 20, GOLD).next_to(sr, RIGHT, buff=0.3)
        bs = bars([5, 4, 2, 1], ["", "", "", ""], [VIOLET, VIOLET, VIOLET, VIOLET], h=1.4, w=0.6, gap=0.3, vals_txt=["", "", "", ""]).move_to([LX, -1.6, 0])
        cl = T("count, then sort", 20, VIOLET).next_to(bs, RIGHT, buff=0.3)
        cues = [(0, .3, [FadeIn(mg), GrowArrow(am), FadeIn(m2), FadeIn(ml)]), (0, .75, [FadeIn(sp), GrowArrow(asp), FadeIn(s2), FadeIn(sl)]), (1, .35, [FadeIn(bs)]), (1, .8, [FadeIn(cl)])]
        self.run(s, cues, col=[
            (0, "same fix: merge", "mint", 0, .3),
            (1, "two fixes: split", "sand", 0, .75),
            (3, "each fail: one group", "plain", 1, .35),
            (4, "count, then sort", "violet", 1, .8),
        ])
        self.close(s)

        # 4 · Root-cause buckets
        s = "buckets"; self.title(4, "Root-cause buckets")
        b1 = node("issuer timeout", GOLD, w=2.4, size=22).move_to([LX - 1.6, 2.0, 0])
        b2 = node("slow issuer", GOLD, w=2.4, size=22).move_to([LX - 1.6, 0.6, 0])
        bm = node("one bucket", GREEN, w=2.2, size=22).move_to([LX + 1.8, 1.3, 0])
        aa = VGroup(arr(b1, bm), arr(b2, bm))
        fx = T("same fix", 20, GREEN).next_to(bm, UP, buff=0.12)
        mp = T("bucket: a failure group, the fix sets its borders", 20, VIOLET).move_to([LX, -1.4, 0])
        fit(mp, 6.6)
        cues = [(0, .2, [FadeIn(b1)]), (0, .35, [FadeIn(b2)]), (0, .75, [Create(aa), FadeIn(bm), FadeIn(fx)]), (1, .4, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "bucket: issuer timeout", "sand", 0, .2),
            (1, "bucket: slow issuer", "sand", 0, .35),
            (2, "same fix: one bucket", "mint", 0, .75),
            (4, "a bucket: a failure group", "violet", 1, .3),
            (5, "the fix sets its borders", "violet", 1, .75),
        ])
        self.close(s)

        # 5 · Where a model helps
        s = "model"; self.title(5, "Where a model helps")
        bx, ar = chain(["you: 30 to 50", "a model suggests", "you check each"], [GOLD, VIOLET, GREEN], w=2.7, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.2, 0])
        rr = T("rename, regroup: normal", 22, DIM).move_to([LX, -0.8, 0])
        cues = [(0, .75, [FadeIn(bx[0])]), (1, .25, [Create(ar[0]), FadeIn(bx[1])]), (1, .5, [Create(ar[1]), FadeIn(bx[2])]), (1, .85, [FadeIn(rr)])]
        self.run(s, cues, col=[
            (0, "a model helps, but later", "sand", 0, .3),
            (1, "you code 30 to 50 first", "violet", 0, .75),
            (3, "then a model suggests groups", "plain", 1, .25),
            (4, "you check every placement", "mint", 1, .5),
            (5, "rename, regroup: normal", "plain", 1, .85),
        ])
        self.close(s)

        # 6 · Notes on the bill-pay bot
        s = "notes"; self.title(6, "Notes on the bill-pay bot")
        tb = table([["note", "group"], ["AutoPay: asked when, got how", "wrong chunk retrieved"], ["an interest rate the docs never mention", "answered out of scope"], ["right answer, no [n] marker", "no citation"]], size=20).move_to([LX, 0.6, 0])
        fit(tb, 6.6)
        cues = [(0, .3, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1][0])]), (0, .85, [FadeIn(tb[0][1][1])]), (1, .2, [FadeIn(tb[0][2][0])]), (1, .45, [FadeIn(tb[0][2][1])]), (1, .7, [FadeIn(tb[0][3][0])]), (1, .9, [FadeIn(tb[0][3][1])])]
        self.run(s, cues, col=[
            (0, "AutoPay: asked when, got how", "plain", 0, .45),
            (1, "group: wrong chunk retrieved", "mint", 0, .85),
            (3, "an interest rate: no doc", "plain", 1, .2),
            (4, "group: answered out of scope", "mint", 1, .45),
            (6, "right answer, no [n] marker", "plain", 1, .7),
            (7, "group: no citation", "mint", 1, .9),
        ])
        self.close(s)

        # 7 · A domain error
        s = "domain"; self.title(7, "A domain error")
        an = node("bot: “the late fee is $25”", RED, w=4.4, size=22).move_to([LX, 2.3, 0])
        dc = VGroup(node("late fee: $30", GREEN, w=2.6, size=22), node("returned payment: $25", GOLD, w=3.2, size=22)).arrange(RIGHT, buff=0.3).move_to([LX, 0.9, 0])
        fit(dc, 6.6)
        dl = T("the docs: two real fees", 20, DIM).next_to(dc, DOWN, buff=0.15)
        de = node("a domain error: only an expert spots it", VIOLET, w=5.4, size=22).move_to([LX, -1.4, 0])
        cues = [(0, .45, [FadeIn(an)]), (0, .85, [FadeIn(dc[0]), FadeIn(dl)]), (1, .35, [FadeIn(dc[1])]), (2, .3, [FadeIn(de)])]
        self.run(s, cues, col=[
            (0, "said: the late fee is $25", "danger", 0, .45),
            (1, "the doc: late fee $30", "mint", 0, .85),
            (3, "$25: the returned-payment fee", "sand", 1, .35),
            (4, "two real numbers, mixed up", "sand", 1, .8),
            (6, "a domain error", "violet", 2, .25),
            (7, "only an expert spots it", "violet", 2, .75),
        ])
        self.close(s)

        # 8 · Two chunks, one found
        s = "second"; self.title(8, "Two chunks, one found")
        qq = node("a 9 pm question", BLUE, w=2.6, size=22).move_to([LX - 2.0, 1.0, 0])
        s1 = node("the 8 pm cutoff", GREEN, w=2.8, size=22).move_to([LX + 1.6, 1.9, 0])
        s2 = node("post by the due date", RED, w=2.8, size=22).move_to([LX + 1.6, 0.1, 0])
        a1 = arr(qq, s1)
        a2 = DashedLine(qq.get_right(), s2.get_left(), color=RED)
        xm = T("missed", 20, RED).next_to(s2, DOWN, buff=0.12)
        hl = T("half an answer: search found one of two", 22, GOLD).move_to([LX, -1.7, 0])
        fit(hl, 6.6)
        cues = [(0, .4, [FadeIn(qq), GrowArrow(a1), FadeIn(s1)]), (0, .8, [FadeIn(s2), Create(a2)]), (1, .65, [FadeIn(xm)]), (1, .9, [FadeIn(hl)])]
        self.run(s, cues, col=[
            (0, "gave the cutoff", "mint", 0, .4),
            (1, "missed the on-time rule", "danger", 0, .8),
            (3, "the 8 pm cutoff: found", "mint", 1, .35),
            (4, "post by the due date: missed", "danger", 1, .65),
            (5, "search found one of two", "sand", 1, .9),
        ])
        self.close(s)

        # 9 · Weigh the harm
        s = "harm"; self.title(9, "Weigh the harm")
        bs = bars([5, 4, 2, 1], ["", "", "", "card leak"], [VIOLET, VIOLET, VIOLET, RED], h=2.0, w=0.8, gap=0.4, vals_txt=["", "", "", "1"]).move_to([LX, 1.2, 0])
        lk = T("repeated the card number back", 22, RED).move_to([LX, -0.6, 0])
        ck = node("rare but harmful: it still gets a check", GREEN, w=5.4, size=22).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(bs)]), (0, .5, [FadeIn(lk)]), (1, .65, [FadeIn(ck)])]
        self.run(s, cues, col=[
            (0, "repeated the card number back", "danger", 0, .5),
            (2, "1 leak > 5 clumsy sentences", "violet", 1, .3),
            (3, "rare but harmful: a check", "mint", 1, .65),
            (4, "even at the bottom", "plain", 1, .9),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        bx, ar = chain(["group", "name", "count", "weigh"], [VIOLET, VIOLET, GOLD, RED], w=1.4, buff=0.3)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.2, 0])
        nx = T("next: how many traces", 26).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(bx[0])]), (0, .45, [Create(ar[0]), FadeIn(bx[1])]), (0, .8, [Create(ar[1:]), FadeIn(bx[2:])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "group the notes", "mint", 0, .2),
            (1, "name each by what went wrong", "mint", 0, .45),
            (2, "count, then weigh the harm", "mint", 0, .8),
            (4, "next: how many traces", "plain", 1, .4),
        ])
        self.close(s)
