"""3Blue1Brown-style twin of "Pairwise judging, and the habits of judges" (w07d5-pairwise), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d5-pairwise.timeline.json manim -r 2560,1440 --fps 30 w07d5-pairwise.manim.py Pairwise"""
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


class Pairwise(Scene):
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

        # 1 · No pass rule
        s = "pickup"; self.title(1, "No pass rule")
        qs = VGroup(T("kinder tone?", 24, GOLD), T("clearer answers?", 24, GOLD)).arrange(RIGHT, buff=1.0).move_to([LX, 2.4, 0])
        ab = VGroup(page("answer A", BLUE, w=1.4, h=1.6, lines=3), page("answer B", VIOLET, w=1.4, h=1.6, lines=3)).arrange(RIGHT, buff=0.8).move_to([LX - 1.0, 0.2, 0])
        jd = node("judge: which is better?", GREEN, w=2.6, size=20).next_to(ab, RIGHT, buff=0.4)
        cues = [(0, .4, [FadeIn(qs[0])]), (0, .8, [FadeIn(qs[1])]), (1, .4, [FadeIn(ab), FadeIn(jd)])]
        self.run(s, cues, col=[
            (0, "kinder tone?", "sand", 0, .4),
            (1, "clearer answers?", "sand", 0, .8),
            (3, "two answers: which is better?", "violet", 1, .4),
            (4, "pairwise judging", "mint", 1, .85),
        ])
        self.close(s)

        # 2 · One criterion
        s = "criterion"; self.title(2, "One criterion")
        sr = VGroup(node("OpenAI guide: next to pass or fail", INK, w=5.0, size=20), node("Eugene Yan: for tone", INK, w=5.0, size=20)).arrange(DOWN, buff=0.3).move_to([LX, 1.6, 0])
        oc = node("one criterion per judge", GREEN, w=4.0, size=22).move_to([LX, -0.8, 0])
        cues = [(0, .3, [FadeIn(sr[0])]), (0, .75, [FadeIn(sr[1])]), (1, .5, [FadeIn(oc)])]
        self.run(s, cues, col=[
            (0, "OpenAI: next to pass or fail", "plain", 0, .3),
            (1, "Eugene Yan: for tone", "plain", 0, .75),
            (3, "one criterion per judge", "mint", 1, .5),
        ])
        self.close(s)

        # 3 · Position bias
        s = "position"; self.title(3, "Position bias")
        r1 = VGroup(node("A", BLUE, w=1.0, size=24), node("B", VIOLET, w=1.0, size=24)).arrange(RIGHT, buff=0.3)
        r2 = VGroup(node("B", VIOLET, w=1.0, size=24), node("A", BLUE, w=1.0, size=24)).arrange(RIGHT, buff=0.3)
        rr = VGroup(r1, r2).arrange(DOWN, buff=0.5).move_to([LX + 0.4, 0.2, 0])
        l1 = T("ask 1", 20, DIM).next_to(r1, LEFT, buff=0.4)
        l2 = T("ask 2: swapped", 20, DIM).next_to(r2, LEFT, buff=0.4)
        pb = T("position bias: the first one often wins", 22, RED).move_to([LX, 2.4, 0])
        fit(pb, 6.6)
        pf = T("pairwise.py asks twice", 22, VIOLET).move_to([LX, -1.8, 0])
        cues = [(0, .3, [FadeIn(pb)]), (0, .75, [FadeIn(r1), FadeIn(l1)]), (1, .3, [FadeIn(pf)]), (1, .7, [FadeIn(r2), FadeIn(l2)])]
        self.run(s, cues, col=[
            (0, "position bias", "danger", 0, .3),
            (1, "the first answer often wins", "sand", 0, .75),
            (3, "pairwise.py asks twice", "violet", 1, .3),
            (4, "second ask: order swapped", "plain", 1, .7),
        ])
        self.close(s)

        # 4 · Ask twice
        s = "swap"; self.title(4, "Ask twice")
        tb = table([["ask 1", "ask 2", "result"], ["A wins", "A wins", "A wins"], ["A wins", "B wins", "a tie"]], size=24).move_to([LX, 1.5, 0])
        wr = eq(r"\text{win rate} = \frac{\text{wins} + \tfrac{1}{2}\,\text{ties}}{\text{comparisons}}", 34, VIOLET).move_to([LX, -0.6, 0])
        ev = T("near 50%: about even", 22, GOLD).move_to([LX, -2.0, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .35, [FadeIn(tb[0][1])]), (0, .8, [FadeIn(tb[0][2])]), (1, .4, [Write(wr)]), (1, .85, [FadeIn(ev)])]
        self.run(s, cues, col=[
            (0, "wins once, no loss: a win", "mint", 0, .35),
            (1, "each wins once: a tie", "plain", 0, .8),
            (3, "win rate: wins, ties as half", "violet", 1, .4),
            (4, "near 50%: about even", "sand", 1, .85),
        ])
        self.close(s)

        # 5 · A blind taste test
        s = "cups"; self.title(5, "A blind taste test")
        def cup(c, lb):
            b = Polygon([-0.4, 0.5, 0], [0.4, 0.5, 0], [0.3, -0.5, 0], [-0.3, -0.5, 0], stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.2)
            return VGroup(b, T(lb, 22, c).move_to(b))
        c1 = VGroup(cup(BLUE, "A"), cup(VIOLET, "B")).arrange(RIGHT, buff=0.5).move_to([LX - 1.6, 1.4, 0])
        c2 = VGroup(cup(VIOLET, "B"), cup(BLUE, "A")).arrange(RIGHT, buff=0.5).move_to([LX + 1.6, 1.4, 0])
        t1 = T("taster 1", 20, DIM).next_to(c1, DOWN, buff=0.2)
        t2 = T("taster 2: swapped", 20, DIM).next_to(c2, DOWN, buff=0.2)
        mp = VGroup(T("cups = the two answers", 22, VIOLET), T("swap = the run with B first", 22, VIOLET), T("wins both orders: better", 22, GREEN)).arrange(DOWN, buff=0.15).move_to([LX, -1.2, 0])
        cues = [(0, .35, [FadeIn(c1), FadeIn(t1)]), (0, .8, [FadeIn(c2), FadeIn(t2)]), (1, .2, [FadeIn(mp[0])]), (1, .5, [FadeIn(mp[1])]), (1, .85, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "the first sip often wins", "sand", 0, .35),
            (1, "next taster: order swapped", "mint", 0, .8),
            (3, "cups: the two answers", "violet", 1, .2),
            (4, "swap: the run with B first", "violet", 1, .5),
            (5, "wins both orders: better", "mint", 1, .85),
        ])
        self.close(s)

        # 6 · Bradley-Terry
        s = "strength"; self.title(6, "Bradley-Terry")
        vs = VGroup(*[node(f"v{i}", VIOLET, w=0.9, h=0.6, size=20) for i in range(1, 5)]).arrange(RIGHT, buff=0.25).move_to([LX, 2.4, 0])
        sl = T("each version: a strength (Bradley-Terry)", 20, DIM).next_to(vs, DOWN, buff=0.15)
        fit(sl, 6.6)
        fm = eq(r"P(A \text{ wins}) = \frac{3}{3 + 1} = 75\%", 40, VIOLET).move_to([LX, 0.2, 0])
        st = VGroup(T("A: 3", 24, BLUE), T("B: 1", 24, GOLD)).arrange(RIGHT, buff=1.0).next_to(fm, UP, buff=0.3)
        tm = T("three times out of four", 22, GREEN).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(vs)]), (0, .85, [FadeIn(sl)]), (1, .2, [FadeIn(st)]), (1, .45, [Write(fm)]), (1, .85, [FadeIn(tm)])]
        self.run(s, cues, col=[
            (0, "3+ versions: one score each", "plain", 0, .3),
            (1, "arena leaderboards", "plain", 0, .55),
            (2, "each version: a strength", "violet", 0, .85),
            (4, "A wins 3 ÷ (3 + 1)", "violet", 1, .45),
            (5, "three times out of four", "mint", 1, .85),
        ])
        self.close(s)

        # 7 · Why not Elo
        s = "elo"; self.title(7, "Why not Elo")
        o1 = VGroup(*[node(t, INK, w=1.2, h=0.5, size=18) for t in ["game 1", "game 2", "game 3"]]).arrange(RIGHT, buff=0.12)
        o2 = VGroup(*[node(t, INK, w=1.2, h=0.5, size=18) for t in ["game 3", "game 1", "game 2"]]).arrange(RIGHT, buff=0.12)
        oo = VGroup(o1, o2).arrange(DOWN, buff=0.3).move_to([LX - 0.8, 1.6, 0])
        rt = VGroup(T("a rating", 20, GOLD).next_to(o1, RIGHT, buff=0.3), T("a new rating", 20, RED).next_to(o2, RIGHT, buff=0.3))
        nn = T("same games, new order: new ratings", 22, RED).next_to(oo, DOWN, buff=0.3)
        fit(nn, 6.6)
        ar = node("arena.py: Bradley-Terry, a few lines", GREEN, w=5.0, size=20).move_to([LX, -1.2, 0])
        pl = T("players: your prompts and models", 20, DIM).next_to(ar, DOWN, buff=0.15)
        cues = [(0, .25, [FadeIn(o1)]), (0, .45, [FadeIn(rt[0])]), (0, .85, [FadeIn(o2), FadeIn(rt[1]), FadeIn(nn)]), (1, .35, [FadeIn(ar)]), (1, .75, [FadeIn(pl)])]
        self.run(s, cues, col=[
            (0, "Chatbot Arena left Elo", "plain", 0, .25),
            (1, "Elo: chess-style scores", "plain", 0, .45),
            (2, "new order: new ratings", "danger", 0, .85),
            (4, "Bradley-Terry in a few lines", "mint", 1, .35),
            (5, "players: prompts and models", "plain", 1, .75),
        ])
        self.close(s)

        # 8 · More habits
        s = "habits"; self.title(8, "More habits")
        bs = bars([90, 10], ["padded", "concise"], [GOLD, DIM], h=1.8, w=1.0, gap=1.3, vmax=100, vals_txt=["90%+", ""]).move_to([LX - 2.0, 1.2, 0])
        bl = T("length: longer often wins", 20, GOLD).next_to(bs, DOWN, buff=0.45)
        hb = VGroup(node("self-preference: its own style", GOLD, w=3.0, size=18), node("leniency: vague ones pass", GOLD, w=3.0, size=18)).arrange(DOWN, buff=0.3).move_to([LX + 2.0, 1.2, 0])
        fx = T("add a vague fail example", 22, GREEN).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(bs[3]), FadeIn(bs[0][0]), FadeIn(bs[1][0]), FadeIn(bs[2][0]), FadeIn(bl)]), (0, .75, [FadeIn(bs[0][1]), FadeIn(bs[1][1]), FadeIn(bs[2][1])]), (1, .15, [FadeIn(hb[0])]), (1, .6, [FadeIn(hb[1])]), (1, .85, [FadeIn(fx)])]
        self.run(s, cues, col=[
            (0, "length: longer often wins", "sand", 0, .2),
            (1, "padded: picked 90%+", "danger", 0, .75),
            (3, "self-preference", "sand", 1, .15),
            (4, "it likes its own style", "plain", 1, .35),
            (5, "leniency: vague ones pass", "sand", 1, .6),
            (6, "a vague fail example", "mint", 1, .85),
        ])
        self.close(s)

        # 9 · CALM, and Unknown
        s = "calm"; self.title(9, "CALM, and Unknown")
        gr = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.8, height=0.5, stroke_color=GOLD if i in (2, 7, 9) else VIOLET, stroke_width=2, fill_color=GOLD, fill_opacity=0.3 if i in (2, 7, 9) else 0) for i in range(12)]).arrange_in_grid(2, 6, buff=0.12).move_to([LX, 2.0, 0])
        gl = T("CALM: 12 kinds of judge bias", 22, VIOLET).next_to(gr, DOWN, buff=0.15)
        vd = VGroup(node("PASS", GREEN, w=1.4, size=20), node("FAIL", RED, w=1.4, size=20), node("Unknown", GOLD, w=1.6, size=20)).arrange(RIGHT, buff=0.3).move_to([LX, -0.6, 0])
        an = T("Anthropic: allow “Unknown”: fewer made-up verdicts", 20, GREEN).next_to(vd, DOWN, buff=0.25)
        fit(an, 6.6)
        cues = [(0, .3, [FadeIn(gr), FadeIn(gl)]), (1, .35, [FadeIn(vd[:2])]), (1, .6, [FadeIn(vd[2])]), (1, .8, [FadeIn(an)])]
        self.run(s, cues, col=[
            (0, "CALM: 12 kinds of bias", "violet", 0, .3),
            (1, "strong models: still biased", "sand", 0, .8),
            (3, "Anthropic: allow “Unknown”", "plain", 1, .35),
            (4, "fewer made-up verdicts", "mint", 1, .8),
        ])
        self.close(s)

        # 10 · Judges cost money
        s = "retire"; self.title(10, "Judges cost money")
        bs = bars([10, 80], ["code check", "judge"], [GREEN, GOLD], h=2.0, w=1.1, gap=1.6, vmax=100, vals_txt=["", ""]).move_to([LX, 1.2, 0])
        cl = T("cost on every run", 20, DIM).next_to(bs, UP, buff=0.15)
        rt = T("retire expensive judges faster", 24, VIOLET).move_to([LX, -1.0, 0])
        ap = T("always passes? it tells you little", 22, DIM).move_to([LX, -1.9, 0])
        cues = [(0, .3, [FadeIn(bs), FadeIn(cl)]), (0, .8, [FadeIn(rt)]), (1, .5, [FadeIn(ap)])]
        self.run(s, cues, col=[
            (0, "judges cost on every run", "sand", 0, .3),
            (1, "retire them faster", "violet", 0, .8),
            (3, "always passes? little news", "plain", 1, .5),
        ])
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        rs = VGroup(T("compare in both orders", 24, GREEN), T("report a win rate", 24, GREEN), T("watch position, length,", 24, GREEN), T("self-preference, leniency", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: Evaluating RAG", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .45, [FadeIn(rs[1])]), (1, .1, [FadeIn(rs[2:])]), (1, .5, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "compare in both orders", "mint", 0, .2),
            (1, "report a win rate", "mint", 0, .45),
            (2, "watch the four judge habits", "mint", 1, .1),
            (4, "next: Evaluating RAG", "plain", 1, .5),
        ])
        self.close(s)
