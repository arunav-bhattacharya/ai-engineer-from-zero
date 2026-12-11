"""3Blue1Brown-style twin of "Pass or fail, with a written critique" (w07d5-critique), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d5-critique.timeline.json manim -r 2560,1440 --fps 30 w07d5-critique.manim.py Critique"""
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


class Critique(Scene):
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

        # 1 · Read what it writes
        s = "pickup"; self.title(1, "Read what it writes")
        jo = VGroup(node("critique: a written reason", VIOLET, w=4.0, size=22), node("verdict: PASS", GREEN, w=4.0, size=22)).arrange(DOWN, buff=0.3).move_to([LX, 1.4, 0])
        n1 = T("1", 26, VIOLET).next_to(jo[0], LEFT, buff=0.3)
        n2 = T("2", 26, GREEN).next_to(jo[1], LEFT, buff=0.3)
        od = T("critique first, verdict after", 24, GREEN).move_to([LX, -1.2, 0])
        cues = [(0, .55, [FadeIn(jo[0])]), (0, .85, [FadeIn(jo[1])]), (1, .3, [FadeIn(n1), FadeIn(n2)]), (1, .5, [FadeIn(od)])]
        self.run(s, cues, col=[
            (0, "a critique: a written reason", "violet", 0, .55),
            (2, "critique first, verdict after", "mint", 1, .5),
        ])
        self.close(s)

        # 2 · Why first?
        s = "order"; self.title(2, "Why first?")
        bx, ar = chain(["reason", "decide"], [VIOLET, GREEN], w=2.4, buff=0.8)
        g = VGroup(bx, ar).move_to([LX, 1.6, 0])
        sr = VGroup(node("docs for Claude", INK, w=2.6, size=20), node("OpenAI guide", INK, w=2.6, size=20)).arrange(RIGHT, buff=0.4).move_to([LX, -0.3, 0])
        bt = T("both: reason, then verdict", 22, GREEN).next_to(sr, DOWN, buff=0.3)
        cues = [(0, .5, [FadeIn(bx), Create(ar)]), (1, .3, [FadeIn(sr)]), (1, .75, [FadeIn(bt)])]
        self.run(s, cues, col=[
            (0, "it reasons before it decides", "violet", 0, .5),
            (2, "docs for Claude, OpenAI guide", "plain", 1, .3),
            (3, "both: reason, then verdict", "mint", 1, .75),
        ])
        self.close(s)

        # 3 · Maker and checker
        s = "checker"; self.title(3, "Maker and checker")
        fm = page("payment form", BLUE, w=1.5, h=1.8, lines=4).move_to([LX - 2.2, 1.2, 0])
        rs = node("reason: amount ≠ invoice", RED, w=3.4, size=20).move_to([LX + 1.3, 1.6, 0])
        st = node("stamp: rejected", RED, w=3.4, size=20).move_to([LX + 1.3, 0.6, 0])
        mp = table([["checker", "judge"], ["the written reason", "the critique"], ["the stamp", "the verdict"]], size=24).move_to([LX, -1.4, 0])
        cues = [(0, .2, [FadeIn(fm)]), (0, .4, [FadeIn(rs)]), (0, .85, [FadeIn(st)]), (1, .1, [FadeIn(mp[0][0]), Create(mp[1])]), (1, .2, [FadeIn(mp[0][1])]), (1, .4, [FadeIn(mp[0][2])])]
        self.run(s, cues, col=[
            (0, "the reason, then the stamp", "plain", 0, .4),
            (1, "amount ≠ invoice", "danger", 0, .85),
            (3, "reason = critique", "violet", 1, .2),
            (4, "stamp = verdict", "violet", 1, .4),
            (5, "the reason shows the fix", "mint", 1, .85),
        ])
        self.close(s)

        # 4 · Three answers
        s = "three"; self.title(4, "Three answers")
        q = node("how much is the late fee?", INK, w=4.0, size=22).move_to([LX, 2.5, 0])
        ck = VGroup(node("[1] late fee: $30", BLUE, w=3.0, size=20), node("[2] returned payment: $25", BLUE, w=3.6, size=18)).arrange(RIGHT, buff=0.2).move_to([LX, 1.4, 0])
        fit(ck, 6.6)
        an = VGroup(T("A: “thirty dollars [1]”", 22, GREEN), T("B: “the late fee is $25 [2]”", 22, GOLD), T("C: “a fee if you pay late”", 22, GOLD)).arrange(DOWN, buff=0.22, aligned_edge=LEFT).move_to([LX, -0.6, 0])
        cues = [(0, .3, [FadeIn(q)]), (0, .6, [FadeIn(ck[0])]), (0, .85, [FadeIn(ck[1])]), (1, .25, [FadeIn(an[0])]), (1, .55, [FadeIn(an[1])]), (1, .85, [FadeIn(an[2])])]
        self.run(s, cues, col=[
            (0, "chunk 1: late fee $30", "plain", 0, .6),
            (1, "chunk 2: returned, $25", "plain", 0, .85),
            (3, "A: thirty dollars [1]", "mint", 1, .25),
            (4, "B: the late fee is $25 [2]", "sand", 1, .55),
            (5, "C: a fee if you pay late", "sand", 1, .85),
        ])
        self.close(s)

        # 5 · Support, not the right fee
        s = "support"; self.title(5, "Support, not the right fee")
        rl = node("rule: every fact in a chunk", VIOLET, w=4.4, size=22).move_to([LX, 2.4, 0])
        tb = table([["answer", "judge", "right?"], ["A: $30 [1]", "PASS", "yes"], ["B: $25 [2]", "PASS", "no"]], size=24).move_to([LX, 0.6, 0])
        sp = T("it checks support only: includes_facts catches B", 20, RED).move_to([LX, -1.4, 0])
        fit(sp, 6.6)
        cues = [(0, .3, [FadeIn(rl)]), (0, .6, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .8, [FadeIn(tb[0][1]), tb[0][1][1].animate.set_color(GREEN)]), (1, .6, [FadeIn(tb[0][2]), tb[0][2][1].animate.set_color(GOLD), tb[0][2][2].animate.set_color(RED)]), (2, .3, [FadeIn(sp)])]
        self.run(s, cues, col=[
            (0, "rule: every fact in a chunk", "violet", 0, .3),
            (1, "A: PASS, as it must", "mint", 0, .8),
            (2, "B: PASS, $25 is in chunk 2", "sand", 1, .6),
            (4, "it checks support only", "danger", 2, .3),
            (5, "includes_facts catches B", "mint", 2, .85),
        ])
        self.close(s)

        # 6 · The leniency trap
        s = "vague"; self.title(6, "The leniency trap")
        c = node("C: “a fee if you pay late”", GOLD, w=4.2, size=22).move_to([LX, 2.0, 0])
        fs = T("facts: none", 22, DIM).next_to(c, DOWN, buff=0.2)
        v = node("PASS", GOLD, w=1.6, size=24).move_to([LX, 0.2, 0])
        lt = T("the leniency trap", 28, RED).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(c), FadeIn(v)]), (0, .75, [FadeIn(fs)]), (1, .4, [FadeIn(lt)])]
        self.run(s, cues, col=[
            (0, "C: PASS as well", "sand", 0, .3),
            (1, "no fact, so no fact fails", "plain", 0, .75),
            (3, "the leniency trap", "danger", 1, .4),
        ])
        self.close(s)

        # 7 · Read the critiques
        s = "read"; self.title(7, "Read the critiques")
        cr = node("C critique: “all facts supported”", GOLD, w=4.6, size=20).move_to([LX, 2.2, 0])
        te = T("true, and empty", 22, RED).next_to(cr, DOWN, buff=0.15)
        fl = node("a fail critique names the claim that broke", GREEN, w=5.0, size=20).move_to([LX, 0.2, 0])
        fx = T("disagree? the critique shows what to fix", 22, GREEN).next_to(fl, DOWN, buff=0.3)
        fit(fx, 6.6)
        cues = [(0, .6, [FadeIn(cr)]), (0, .9, [FadeIn(te)]), (1, .3, [FadeIn(fl)]), (1, .8, [FadeIn(fx)])]
        self.run(s, cues, col=[
            (0, "read the critiques too", "violet", 0, .2),
            (1, "C: “all facts supported”", "sand", 0, .6),
            (2, "true, and empty", "danger", 0, .9),
            (4, "each fail names its claim", "mint", 1, .3),
            (5, "disagree? fix the prompt", "mint", 1, .8),
        ])
        self.close(s)

        # 8 · The prompt
        s = "prompt"; self.title(8, "The prompt")
        pg = VGroup(T("judge prompt", 20, DIM), T("1. critique: name each unsupported fact,", 22, VIOLET), T("    or say all facts are supported", 22, VIOLET), T("2. one verdict: pass or fail", 22, VIOLET), T("the rule, in plain words", 22, INK), T("one fail example, with its critique", 22, GREEN)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).move_to([LX, 0.8, 0])
        fit(pg, 6.4)
        bx = SurroundingRectangle(pg, color=DIM, buff=0.25, corner_radius=0.1)
        cues = [(0, .2, [Create(bx), FadeIn(pg[0])]), (0, .25, [FadeIn(pg[1])]), (0, .55, [FadeIn(pg[2])]), (0, .9, [FadeIn(pg[3])]), (1, .3, [FadeIn(pg[4])]), (1, .6, [FadeIn(pg[5])])]
        self.run(s, cues, col=[
            (0, "1. critique first", "violet", 0, .25),
            (1, "name each unsupported fact", "plain", 0, .55),
            (2, "2. one verdict: pass or fail", "violet", 0, .9),
            (4, "one fail example + critique", "mint", 1, .6),
        ])
        self.close(s)

        # 9 · Why pass or fail
        s = "binary"; self.title(9, "Why pass or fail")
        sc = VGroup(*[node(str(i), GOLD if i in (3, 4) else DIM, w=0.7, h=0.6, size=22) for i in range(1, 6)]).arrange(RIGHT, buff=0.15).move_to([LX, 2.2, 0])
        rs = VGroup(T("uneven gaps: 3 vs 4", 22, GOLD), T("scales need bigger samples", 22, GOLD), T("everyone hedges in the middle", 22, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, 0.7, 0])
        sb = VGroup(*[node("pass" if i < 4 else "fail", GREEN if i < 4 else RED, w=1.0, h=0.5, size=18) for i in range(5)]).arrange(RIGHT, buff=0.12).move_to([LX, -1.0, 0])
        sl = T("4 of 5 facts: sub-checks, a pass-all rate", 20, GREEN).next_to(sb, DOWN, buff=0.2)
        fit(sl, 6.6)
        cues = [(0, .6, [FadeIn(sc)]), (1, .2, [FadeIn(rs[0])]), (1, .5, [FadeIn(rs[1])]), (1, .85, [FadeIn(rs[2])]), (2, .4, [FadeIn(sb)]), (2, .85, [FadeIn(sl)])]
        self.run(s, cues, col=[
            (0, "FAQ: three reasons", "plain", 0, .6),
            (1, "uneven gaps: 3 vs 4", "sand", 1, .2),
            (2, "scales need bigger samples", "sand", 1, .5),
            (3, "everyone hedges in the middle", "sand", 1, .85),
            (5, "sub-checks: pass or fail each", "mint", 2, .4),
            (6, "report a pass-all rate", "mint", 2, .85),
        ])
        self.close(s)

        # 10 · The limit
        s = "limit"; self.title(10, "The limit")
        fc = node("a fluent critique", VIOLET, w=2.6, size=22).move_to([LX - 1.8, 1.6, 0])
        wv = node("a wrong verdict", RED, w=2.4, size=22).move_to([LX + 1.9, 1.6, 0])
        aa = arr(fc, wv)
        tb = table([["a critique tells", ""], ["why it decided", "yes"], ["how often it is right", "no: measure it"]], size=24).move_to([LX, -0.8, 0])
        cues = [(0, .35, [FadeIn(fc), GrowArrow(aa), FadeIn(wv)]), (1, .3, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (1, .75, [FadeIn(tb[0][2])])]
        self.run(s, cues, col=[
            (0, "fluent can still be wrong", "danger", 0, .35),
            (1, "smart words prove nothing", "sand", 0, .8),
            (3, "critique: why it decided", "violet", 1, .3),
            (4, "how often right? measure it", "mint", 1, .75),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("critique first", 24, GREEN), T("one binary verdict", 24, GREEN), T("read the critiques", 24, GREEN), T("fix the prompt", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: measure the judge", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .6, [FadeIn(rs[2])]), (0, .85, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "critique first", "mint", 0, .2),
            (1, "one binary verdict", "mint", 0, .4),
            (2, "read the critiques", "mint", 0, .6),
            (3, "fix the prompt", "mint", 0, .85),
            (5, "next: measure the judge", "plain", 1, .4),
        ])
        self.close(s)
