"""3Blue1Brown-style twin of "Text checks that do not fool you" (w07d4-match), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d4-match.timeline.json manim -r 2560,1440 --fps 30 w07d4-match.manim.py TextTraps"""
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


class TextTraps(Scene):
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

        # 1 · Text has traps
        s = "pickup"; self.title(1, "Text has traps")
        lo = VGroup(node("loose check", GOLD, w=2.4, size=22), node("bad answer: pass", RED, w=2.8, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, 1.8, 0])
        loa = arr(lo[0], lo[1])
        st = VGroup(node("strict check", GOLD, w=2.4, size=22), node("good answer: fail", RED, w=2.8, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, 0.4, 0])
        sta = arr(st[0], st[1])
        sc = node("the scorecard: no trust", INK, w=3.6, size=22).move_to([LX, -1.4, 0])
        cues = [(0, .45, [FadeIn(lo), GrowArrow(loa)]), (0, .85, [FadeIn(st), GrowArrow(sta)]), (1, .5, [FadeIn(sc)])]
        self.run(s, cues, col=[
            (0, "loose: bad answers pass", "danger", 0, .45),
            (1, "strict: good answers fail", "danger", 0, .85),
            (3, "either way: no trust", "sand", 1, .5),
        ])
        self.close(s)

        # 2 · Search a statement
        s = "search"; self.title(2, "Search a statement")
        sb = node("search: $3", INK, w=2.4, size=24).move_to([LX - 1.8, 1.8, 0])
        rs = VGroup(T("$3", 26, GREEN), T("$30", 26, GOLD), T("$300", 26, GOLD)).arrange(DOWN, buff=0.25).move_to([LX + 1.6, 1.4, 0])
        fl = T("found", 20, DIM).next_to(rs, UP, buff=0.2)
        mp = VGroup(T("the search = must include", 24, VIOLET), T("“$3” sits inside “$30”: wrong answer passes", 22, RED)).arrange(DOWN, buff=0.25).move_to([LX, -1.2, 0])
        fit(mp, 6.6)
        cues = [(0, .3, [FadeIn(sb), FadeIn(rs[0]), FadeIn(fl)]), (0, .6, [FadeIn(rs[1])]), (0, .85, [FadeIn(rs[2])]), (1, .3, [FadeIn(mp[0])]), (1, .6, [FadeIn(mp[1])])]
        self.run(s, cues, col=[
            (0, "search: $3", "plain", 0, .3),
            (1, "found: $30", "sand", 0, .6),
            (2, "found: $300", "sand", 0, .85),
            (4, "the search: must include", "violet", 1, .3),
            (5, "$3 sits inside $30", "danger", 1, .6),
        ])
        self.close(s)

        # 3 · Guard the number
        s = "guard"; self.title(3, "Guard the number")
        cs = VGroup(*[Square(0.6, stroke_color=DIM, stroke_width=2) for _ in range(5)]).arrange(RIGHT, buff=0.0).move_to([LX, 1.6, 0])
        ch = VGroup(*[T(c, 28) for c in [" ", "$", "3", "0", " "]])
        for c, sq in zip(ch, cs):
            c.move_to(sq)
        mt = SurroundingRectangle(VGroup(cs[1], cs[2]), color=GREEN, buff=0.04)
        b1 = VGroup(cs[0].copy().set_stroke(VIOLET, 4))
        b2 = VGroup(cs[3].copy().set_stroke(VIOLET, 4))
        l1 = T("no digit before?", 20, VIOLET).next_to(cs[0], DOWN, buff=0.3).shift(LEFT * 0.4)
        l2 = T("no digit after?", 20, VIOLET).next_to(cs[3], DOWN, buff=0.3).shift(RIGHT * 0.4)
        la = VGroup(T("lookaround: checks the next characters", 22, GREEN), T("they stay out of the match", 22, DIM)).arrange(DOWN, buff=0.2).move_to([LX, -1.3, 0])
        cues = [(0, .1, [FadeIn(cs), FadeIn(ch), Create(mt)]), (0, .35, [Create(b1), FadeIn(l1)]), (0, .7, [Create(b2), FadeIn(l2)]), (1, .2, [FadeIn(la[0])]), (1, .85, [FadeIn(la[1])])]
        self.run(s, cues, col=[
            (0, "no digit right before", "violet", 0, .35),
            (1, "no digit right after", "violet", 0, .7),
            (3, "lookaround", "mint", 1, .2),
            (4, "checks the next characters", "plain", 1, .55),
            (5, "they stay out of the match", "plain", 1, .85),
        ])
        self.close(s)

        # 4 · Before and after
        s = "both"; self.title(4, "Before and after")
        rx = VGroup(T("(?<!\\d)", 32, VIOLET), T("\\$3", 32), T("(?!\\d)", 32, VIOLET)).arrange(RIGHT, buff=0.1).move_to([LX, 2.0, 0])
        lb = VGroup(T("no digit before", 18, VIOLET).next_to(rx[0], DOWN, buff=0.2), T("no digit after", 18, VIOLET).next_to(rx[2], DOWN, buff=0.2))
        r1 = VGroup(T("“fee: $3”", 26), T("a match", 24, GREEN)).arrange(RIGHT, buff=0.6).move_to([LX, 0.0, 0])
        r2 = VGroup(T("“fee: $30”", 26), T("no match", 24, GREEN)).arrange(RIGHT, buff=0.6).move_to([LX, -1.0, 0])
        cues = [(0, .4, [FadeIn(rx[0]), FadeIn(rx[1]), FadeIn(lb[0])]), (0, .85, [FadeIn(rx[2]), FadeIn(lb[1])]), (1, .35, [FadeIn(r1)]), (1, .75, [FadeIn(r2)])]
        self.run(s, cues, col=[
            (0, "(?<!\\d): no digit before", "violet", 0, .4),
            (1, "(?!\\d): no digit after", "violet", 0, .85),
            (3, "“$3”: a match", "mint", 1, .35),
            (4, "the $3 inside $30: no match", "mint", 1, .75),
        ])
        self.close(s)

        # 5 · Variants and case
        s = "variants"; self.title(5, "Variants and case")
        pt = node("2 days|two days", VIOLET, w=3.4, size=26).move_to([LX, 2.0, 0])
        ok = VGroup(T("“2 days”", 24, GREEN), T("“two days”", 24, GREEN)).arrange(RIGHT, buff=0.8).move_to([LX, 0.9, 0])
        cs = VGroup(T("Two Days", 24, GREEN), T("two days", 24, GREEN), T("TWO DAYS", 24, GREEN)).arrange(RIGHT, buff=0.6).move_to([LX, -0.8, 0])
        ic = T("ignore case: models vary their capitals", 22, DIM).next_to(cs, DOWN, buff=0.3)
        fit(ic, 6.6)
        cues = [(0, .25, [FadeIn(pt)]), (0, .7, [FadeIn(ok)]), (1, .2, [FadeIn(cs)]), (1, .6, [FadeIn(ic)])]
        self.run(s, cues, col=[
            (0, "allow known variants", "violet", 0, .25),
            (1, "2 days|two days", "plain", 0, .7),
            (3, "ignore case", "violet", 1, .2),
            (4, "models vary their capitals", "plain", 1, .6),
        ])
        self.close(s)

        # 6 · A quiet trap
        s = "tiny"; self.title(6, "A quiet trap")
        pt = node("refusal check: no", VIOLET, w=3.4, size=24).move_to([LX, 2.2, 0])
        a1 = VGroup(T("“I", 26), T("kno", 26, RED), T("w the fee”", 26))
        a2 = VGroup(T("“It is", 26), T("no", 26, RED), T("t late”", 26))
        for g in (a1, a2):
            g[1].next_to(g[0], RIGHT, buff=0.13)
            g[2].next_to(g[1], RIGHT, buff=0.02)
            g[1].align_to(g[0], DOWN)
            g[2].align_to(g[0], DOWN)
        a1.move_to([LX, 0.9, 0])
        a2.move_to([LX, 0.0, 0])
        ps = T("refuses nothing, still passes", 24, RED).move_to([LX, -1.5, 0])
        cues = [(0, .25, [FadeIn(pt)]), (0, .8, [FadeIn(a1)]), (0, .93, [FadeIn(a2)]), (1, .5, [FadeIn(ps)])]
        self.run(s, cues, col=[
            (0, "pattern: no", "plain", 0, .25),
            (1, "matches “know”", "danger", 0, .8),
            (2, "matches “not”", "danger", 0, .93),
            (4, "refuses nothing, still passes", "danger", 1, .5),
        ])
        self.close(s)

        # 7 · Fix which one?
        s = "fix"; self.title(7, "Fix which one?")
        tb = table([["the check", "do this"], ["fails a good answer", "fix the check"], ["passes a bad answer", "make it stricter"]], size=26).move_to([LX, 0.8, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .3, [FadeIn(tb[0][1])]), (0, .8, [FadeIn(tb[0][2])])]
        self.run(s, cues, col=[
            (0, "good answer fails: fix it", "mint", 0, .3),
            (1, "bad answer passes: tighten", "mint", 0, .8),
        ])
        self.close(s)

        # 8 · No regex knows the calendar
        s = "calendar"; self.title(8, "No regex knows the calendar")
        q = node("due Saturday: when to pay?", INK, w=4.2, size=22).move_to([LX, 2.2, 0])
        an = VGroup(node("“the business day before”", GREEN, w=3.6, size=20), node("“Friday”", GREEN, w=1.8, size=20)).arrange(RIGHT, buff=0.3).move_to([LX, 1.0, 0])
        fit(an, 6.6)
        rx = node("a regex", RED, w=1.8, size=22).move_to([LX - 1.6, -0.6, 0])
        jd = node("a judge", GREEN, w=1.8, size=22).move_to([LX + 1.6, -0.6, 0])
        xx = Cross(rx, stroke_color=RED, stroke_width=3).scale(0.6)
        nr = T("no regex knows the calendar", 22, RED).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(q)]), (0, .45, [FadeIn(an[0])]), (0, .8, [FadeIn(an[1])]), (1, .3, [FadeIn(rx), Create(xx), FadeIn(nr)]), (1, .75, [FadeIn(jd)])]
        self.run(s, cues, col=[
            (0, "“the business day before”", "plain", 0, .45),
            (1, "“Friday”: also right", "plain", 0, .8),
            (3, "no regex knows the calendar", "danger", 1, .3),
            (4, "calendar facts: a judge", "mint", 1, .75),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        rs = VGroup(T("guard the numbers", 24, GREEN), T("allow known variants", 24, GREEN), T("ignore case", 24, GREEN), T("skip the tiny words", 24, GREEN), T("good answer fails: fix the check", 24, GREEN)).arrange(DOWN, buff=0.18).move_to([LX, 0.8, 0])
        nx = T("next: reference answers", 26).move_to([LX, -1.9, 0])
        cues = [(0, .15, [FadeIn(rs[0])]), (0, .3, [FadeIn(rs[1])]), (0, .45, [FadeIn(rs[2])]), (0, .6, [FadeIn(rs[3])]), (0, .85, [FadeIn(rs[4])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "guard the numbers", "mint", 0, .15),
            (1, "allow known variants", "mint", 0, .3),
            (2, "ignore case", "mint", 0, .45),
            (3, "skip the tiny words", "mint", 0, .6),
            (4, "good answer fails: fix it", "mint", 0, .85),
            (6, "next: reference answers", "plain", 1, .4),
        ])
        self.close(s)
