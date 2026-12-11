"""3Blue1Brown-style twin of "Reference scores, guardrails and gates" (w07d4-reference), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d4-reference.timeline.json manim -r 2560,1440 --fps 30 w07d4-reference.manim.py RefScores"""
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


class RefScores(Scene):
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

        # 1 · A reference answer
        s = "pickup"; self.title(1, "A reference answer")
        rf = page("reference answer", VIOLET, w=1.5, h=1.8, lines=4).move_to([LX - 2.0, 1.0, 0])
        bt = page("bot answer", BLUE, w=1.5, h=1.8, lines=4).move_to([LX + 2.0, 1.0, 0])
        dd = DoubleArrow(rf[0].get_right(), bt[0].get_left(), color=DIM, buff=0.2)
        hc = T("how close?", 24, GREEN).next_to(dd, UP, buff=0.15)
        wa = T("written in advance", 20, DIM).next_to(rf, DOWN, buff=0.15)
        cues = [(0, .35, [FadeIn(rf)]), (0, .6, [FadeIn(wa), FadeIn(bt)]), (0, .9, [GrowFromCenter(dd), FadeIn(hc)])]
        self.run(s, cues, col=[
            (0, "reference: known good answer", "violet", 0, .35),
            (1, "written in advance", "plain", 0, .6),
            (2, "score: how close", "mint", 0, .9),
        ])
        self.close(s)

        # 2 · Four families
        s = "families"; self.title(2, "Four families")
        fm = VGroup(node("1. exact match", VIOLET, w=3.0, size=22), node("2. lexical", VIOLET, w=3.0, size=22), node("3. semantic", VIOLET, w=3.0, size=22), node("4. functional", VIOLET, w=3.0, size=22)).arrange(DOWN, buff=0.25).move_to([LX - 1.6, 0.6, 0])
        ds = VGroup(T("labels, IDs, amounts", 20, DIM), T("shared words: BLEU, ROUGE", 20, DIM), T("embeddings: meaning", 20, DIM), T("run it, test it: pass@k", 20, DIM))
        for d, f in zip(ds, fm):
            d.next_to(f, RIGHT, buff=0.25)
        ax = Arrow([LX - 3.4, 1.9, 0], [LX - 3.4, -0.7, 0], color=DIM, buff=0, stroke_width=3)
        cues = [(0, .25, [FadeIn(fm[0]), GrowArrow(ax)]), (0, .8, [FadeIn(ds[0])]), (1, .4, [FadeIn(fm[1])]), (1, .7, [FadeIn(ds[1])]), (2, .25, [FadeIn(fm[2]), FadeIn(ds[2])]), (2, .6, [FadeIn(fm[3])]), (2, .85, [FadeIn(ds[3])])]
        self.run(s, cues, col=[
            (0, "1. exact match", "violet", 0, .25),
            (1, "labels, IDs, amounts", "plain", 0, .8),
            (2, "2. lexical: shared words", "violet", 1, .4),
            (3, "BLEU, ROUGE", "plain", 1, .7),
            (4, "3. semantic: embeddings", "violet", 2, .25),
            (5, "4. functional: run, test", "violet", 2, .6),
            (6, "pass@k for code", "plain", 2, .85),
        ])
        self.close(s)

        # 3 · The overlap trap
        s = "rouge"; self.title(3, "The overlap trap")
        hd = T("reference_scores.py: ROUGE-1 = shared single words", 20, DIM).move_to([LX, 2.6, 0])
        fit(hd, 6.6)
        bs = bars([12, 80], ["right, new words", "wrong: $300"], [GREEN, RED], h=2.4, w=1.3, gap=1.8, vmax=100, vals_txt=["0.12", "0.80"]).move_to([LX, 0.2, 0])
        cp = T("a copy with one new number", 22, GOLD).move_to([LX, -2.2, 0])
        cues = [(0, .3, [FadeIn(hd), FadeIn(bs[3])]), (0, .75, [FadeIn(bs[0][0]), FadeIn(bs[1][0]), FadeIn(bs[2][0])]), (1, .3, [FadeIn(bs[0][1]), FadeIn(bs[1][1]), FadeIn(bs[2][1])]), (1, .75, [FadeIn(cp)])]
        self.run(s, cues, col=[
            (0, "ROUGE-1: shared single words", "plain", 0, .3),
            (1, "right answer: 0.12", "mint", 0, .75),
            (3, "wrong “$300”: 0.80", "danger", 1, .3),
            (4, "a copy with one new number", "sand", 1, .75),
        ])
        self.close(s)

        # 4 · Each one misleads
        s = "mislead"; self.title(4, "Each one misleads")
        tb = table([["family", "misleads by"], ["word overlap", "rewarding copies"], ["embeddings", "missing a negation"], ["exact match", "failing rewordings"], ["a run", "code or SQL only"]], size=24).move_to([LX, 0.6, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .2, [FadeIn(tb[0][1])]), (0, .6, [FadeIn(tb[0][2])]), (1, .25, [FadeIn(tb[0][3])]), (1, .6, [FadeIn(tb[0][4]), tb[0][4][0].animate.set_color(GREEN)])]
        self.run(s, cues, col=[
            (0, "word overlap: rewards copies", "danger", 0, .2),
            (1, "embeddings: new words, fine", "plain", 0, .5),
            (2, "they miss a negation", "danger", 0, .85),
            (3, "exact: rewordings fail", "danger", 1, .25),
            (4, "a run: the strongest test", "mint", 1, .55),
            (5, "code or SQL only", "sand", 1, .85),
        ])
        self.close(s)

        # 5 · Signals, not verdicts
        s = "signals"; self.title(5, "Signals, not verdicts")
        sg = node("score: a cheap signal, not a verdict", GOLD, w=5.2, size=22).move_to([LX, 2.0, 0])
        r1 = VGroup(node("a fact matters", INK, w=2.4, size=22), node("a code check", GREEN, w=2.4, size=22)).arrange(RIGHT, buff=0.8).move_to([LX, 0.3, 0])
        r2 = VGroup(node("meaning matters", INK, w=2.4, size=22), node("a judge", GREEN, w=2.4, size=22)).arrange(RIGHT, buff=0.8).move_to([LX, -1.0, 0])
        aa = VGroup(arr(r1[0], r1[1]), arr(r2[0], r2[1]))
        cues = [(0, .4, [FadeIn(sg)]), (1, .3, [FadeIn(r1), GrowArrow(aa[0])]), (1, .75, [FadeIn(r2), GrowArrow(aa[1])])]
        self.run(s, cues, col=[
            (0, "scores: cheap signals", "violet", 0, .3),
            (1, "they are not verdicts", "sand", 0, .75),
            (3, "a fact matters: code check", "mint", 1, .3),
            (4, "meaning matters: a judge", "mint", 1, .75),
        ])
        self.close(s)

        # 6 · Guardrail or evaluator
        s = "roles"; self.title(6, "Guardrail or evaluator")
        bt = node("bot", BLUE, w=1.3, size=22).move_to([LX - 2.6, 1.6, 0])
        gr = node("guardrail", VIOLET, w=1.8, size=22).move_to([LX, 1.6, 0])
        us = person(INK, label="the user", size=18).move_to([LX + 2.6, 1.6, 0])
        aa = VGroup(arr(bt, gr), arr(gr, us[:2]))
        gn = T("inline, tiny time budget, can block", 20, VIOLET).next_to(gr, DOWN, buff=0.25)
        ev = node("evaluator", VIOLET, w=1.8, size=22).move_to([LX - 1.2, -1.0, 0])
        rp = node("reports", GREEN, w=1.6, size=22).move_to([LX + 1.6, -1.0, 0])
        ea = arr(ev, rp)
        en = T("after, in batches, can be a judge", 20, VIOLET).next_to(VGroup(ev, rp), DOWN, buff=0.25)
        cues = [(0, .3, [FadeIn(bt), FadeIn(gr), GrowArrow(aa[0])]), (0, .55, [FadeIn(gn)]), (0, .85, [GrowArrow(aa[1]), FadeIn(us)]), (1, .3, [FadeIn(ev)]), (1, .65, [FadeIn(en)]), (1, .9, [GrowArrow(ea), FadeIn(rp)])]
        self.run(s, cues, col=[
            (0, "guardrail: before the user", "violet", 0, .3),
            (1, "a tiny time budget", "plain", 0, .55),
            (2, "it can block the reply", "danger", 0, .85),
            (4, "evaluator: after, in batches", "violet", 1, .3),
            (5, "heavier: a model judge", "plain", 1, .65),
            (6, "it feeds reports", "plain", 1, .9),
        ])
        self.close(s)

        # 7 · Write time, nightly
        s = "nightly"; self.title(7, "Write time, nightly")
        tb = table([["", "when", "role"], ["a constraint", "at write time", "the guardrail"], ["the nightly report", "after the fact", "the evaluator"]], size=24).move_to([LX, 1.0, 0])
        fit(tb, 6.6)
        on = T("one rule, both places", 24, GREEN).move_to([LX, -1.4, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .35, [FadeIn(tb[0][1][0]), FadeIn(tb[0][1][1])]), (0, .85, [FadeIn(tb[0][2][0]), FadeIn(tb[0][2][1])]), (1, .25, [FadeIn(tb[0][1][2])]), (1, .5, [FadeIn(tb[0][2][2])]), (1, .85, [FadeIn(on)])]
        self.run(s, cues, col=[
            (0, "constraint: at write time", "violet", 0, .35),
            (1, "nightly report: after", "violet", 0, .85),
            (3, "constraint: the guardrail", "mint", 1, .25),
            (4, "nightly report: the evaluator", "mint", 1, .5),
            (5, "one rule, both places", "plain", 1, .85),
        ])
        self.close(s)

        # 8 · One check, two roles
        s = "card"; self.title(8, "One check, two roles")
        ck = node("no_card_number", VIOLET, w=3.0, size=24).move_to([LX, 2.2, 0])
        s1 = node("suite: scores answers", INK, w=3.0, size=20).move_to([LX - 1.7, 0.8, 0])
        s2 = node("later: live guardrail", GREEN, w=3.0, size=20).move_to([LX + 1.7, 0.8, 0])
        aa = VGroup(arr(ck, s1), arr(ck, s2))
        rl = VGroup(T("false alarms: real bugs", 22, RED), T("rules in version control", 22, GREEN), T("log every time one fires", 22, GREEN)).arrange(DOWN, buff=0.18).move_to([LX, -1.2, 0])
        cues = [(0, .3, [FadeIn(ck), GrowArrow(aa[0]), FadeIn(s1)]), (0, .75, [GrowArrow(aa[1]), FadeIn(s2)]), (1, .25, [FadeIn(rl[0])]), (1, .6, [FadeIn(rl[1])]), (1, .85, [FadeIn(rl[2])])]
        self.run(s, cues, col=[
            (0, "suite: it scores answers", "plain", 0, .3),
            (1, "later: a live guardrail", "violet", 0, .75),
            (3, "false alarms: real bugs", "danger", 1, .25),
            (4, "rules in version control", "mint", 1, .6),
            (5, "log every time one fires", "mint", 1, .85),
        ])
        self.close(s)

        # 9 · Hard gates and rates
        s = "gates"; self.title(9, "Hard gates and rates")
        hg = node("hard gate: 1 fail stops the build", RED, w=4.8, size=22).move_to([LX, 2.2, 0])
        lk = T("a leaked card: fails, always", 22, RED).next_to(hg, DOWN, buff=0.2)
        ax = Axes(x_range=[0, 6, 1], y_range=[50, 100, 25], x_length=5.0, y_length=1.8, tips=False, axis_config={"color": DIM, "include_ticks": False}).move_to([LX, -0.6, 0])
        ln = ax.plot_line_graph([0, 1, 2, 3, 4, 5, 6], [70, 74, 72, 80, 83, 82, 86], line_color=VIOLET, add_vertex_dots=False)
        tg = DashedLine(ax.c2p(0, 85), ax.c2p(6, 85), color=GOLD)
        tl = T("target: a product call, not 100%", 20, GOLD).next_to(ax, DOWN, buff=0.15)
        cues = [(0, .3, [FadeIn(hg)]), (0, .75, [FadeIn(lk)]), (1, .25, [Create(ax), Create(ln)]), (1, .6, [Create(tg)]), (1, .9, [FadeIn(tl)])]
        self.run(s, cues, col=[
            (0, "hard gate: 1 fail stops it", "danger", 0, .3),
            (1, "a leaked card: fails, always", "danger", 0, .75),
            (3, "other checks: a rate", "plain", 1, .25),
            (4, "the target: a product call", "violet", 1, .6),
            (5, "not a fixed 100%", "sand", 1, .9),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(T("reference scores: signals", 24, GREEN), T("code guards the facts", 24, GREEN), T("one rule, two roles", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: LLM as judge", 26).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(rs[0])]), (0, .5, [FadeIn(rs[1])]), (0, .8, [FadeIn(rs[2])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "reference scores: signals", "mint", 0, .25),
            (1, "code guards the facts", "mint", 0, .5),
            (2, "one rule, two roles", "mint", 0, .8),
            (4, "next: LLM as judge", "plain", 1, .4),
        ])
        self.close(s)
