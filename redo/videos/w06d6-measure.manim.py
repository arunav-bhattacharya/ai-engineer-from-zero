"""3Blue1Brown-style twin of "Measure the change, then read the log" (w06d6-measure), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d6-measure.timeline.json manim -r 2560,1440 --fps 30 w06d6-measure.manim.py MeasureLog"""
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


class MeasureLog(Scene):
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

        # 1 · Two numbers, one log
        s = "pickup"; self.title(1, "Two numbers, one log")
        bx, ar = chain(["question", "your bot", "counter"], [BLUE, VIOLET, GOLD], w=1.9, buff=0.45)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.8, 0])
        nums = VGroup(T("hit@4", 30, VIOLET), T("MRR", 30, VIOLET)).arrange(RIGHT, buff=1.4).move_to([LX + 1.2, 0.2, 0])
        lg = page("log.jsonl", BLUE, w=1.4, h=1.7, lines=4).move_to([LX - 2.2, -0.6, 0])
        fe = T("“it feels better”", 28, GOLD).move_to([LX, -2.4, 0])
        cues = [(0, .1, [FadeIn(bx), Create(ar)]), (0, .3, [FadeIn(nums)]), (0, .6, [FadeIn(lg)]), (1, .3, [FadeIn(fe)]), (1, .55, [fe.animate.set_color(RED)])]
        self.run(s, cues, col=[
            (0, "the counter: two numbers", "violet", 0, .25),
            (1, "the log: why they moved", "violet", 0, .55),
            (2, "numbers first", "plain", 0, .85),
            (4, "a feeling is not proof", "sand", 1, .3),
            (5, "one bad answer ends it", "sand", 1, .5),
        ])
        self.close(s)

        # 2 · Three versions
        s = "versions"; self.title(2, "Three versions")
        qs = page("same questions", BLUE, w=1.8, h=2.0, lines=4).move_to([LX - 2.4, 0.4, 0])
        vs = VGroup(node("v1: vector, no threshold", INK, w=3.6, size=22), node("v2: hybrid", INK, w=3.6, size=22), node("v2 + --rerank", INK, w=3.6, size=22)).arrange(DOWN, buff=0.3).move_to([LX + 1.3, 0.4, 0])
        aa = VGroup(*[arr(qs, v) for v in vs])
        cues = [(0, .2, [FadeIn(qs)]), (0, .6, [FadeIn(vs[0]), GrowArrow(aa[0])]), (1, .15, [FadeIn(vs[1]), GrowArrow(aa[1])]), (1, .55, [FadeIn(vs[2]), GrowArrow(aa[2])])]
        self.run(s, cues, col=[
            (0, "same questions, 3 versions", "violet", 0, .3),
            (1, "1. v1 vector: your first bot", "plain", 0, .65),
            (2, "no threshold", "plain", 0, .9),
            (4, "2. v2 hybrid", "plain", 1, .2),
            (5, "3. v2 rerank: --rerank", "plain", 1, .6),
        ])
        self.close(s)

        # 3 · Hit rate and MRR
        s = "numbers"; self.title(3, "Hit rate and MRR")
        rk = VGroup(*[node(f"rank {i}", BLUE if i > 1 else GREEN, w=1.2, h=0.6, size=22) for i in range(1, 5)]).arrange(RIGHT, buff=0.2).move_to([LX, 2.0, 0])
        br = Brace(rk, DOWN, color=VIOLET)
        hl = T("hit@4: a right chunk in here?", 26, VIOLET).next_to(br, DOWN, buff=0.15)
        m1 = eq(r"\mathrm{MRR} = \frac{1}{n}\sum_{q} \frac{1}{\mathrm{rank}_q}", 40, VIOLET).move_to([LX, -0.9, 0])
        m2 = eq(r"\tfrac{1}{1} = 1, \quad \tfrac{1}{2} = 0.5", 36, GREEN).move_to([LX, -2.4, 0])
        cues = [(0, .25, [FadeIn(rk)]), (0, .6, [GrowFromCenter(br), FadeIn(hl)]), (1, .3, [Write(m1)]), (1, .75, [FadeIn(m2)])]
        self.run(s, cues, col=[
            (0, "two numbers per version", "plain", 0, .25),
            (1, "hit@4: right doc in top 4?", "violet", 0, .6),
            (2, "the share of questions", "plain", 0, .9),
            (4, "MRR: 1 / first right rank", "violet", 1, .35),
            (5, "rank 1: 1, rank 2: 0.5", "mint", 1, .8),
        ])
        self.close(s)

        # 4 · Worked by hand
        s = "worked"; self.title(4, "Worked by hand")
        tb = table([["question", "first right rank", "1 / rank"], ["q1", "1", "1"], ["q2", "2", "0.5"], ["q3", "not in the list", "0"]], size=26).move_to([LX, 1.3, 0])
        fit(tb, 6.6)
        h4 = eq(r"\mathrm{hit@4} = \tfrac{2}{3} \approx 0.67", 36, VIOLET).move_to([LX, -0.9, 0])
        mr = eq(r"\mathrm{MRR} = \frac{1 + 0.5 + 0}{3} = 0.5", 36, GREEN).move_to([LX, -2.3, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .4, [FadeIn(tb[0][1])]), (0, .65, [FadeIn(tb[0][2])]), (0, .85, [FadeIn(tb[0][3]), tb[0][3].animate.set_color(RED)]), (1, .25, [Write(h4)]), (1, .65, [Write(mr)])]
        self.run(s, cues, col=[
            (0, "q1: rank 1", "plain", 0, .4),
            (1, "q2: rank 2", "plain", 0, .65),
            (2, "q3: not in the list", "danger", 0, .85),
            (4, "hit@4: 2 of 3, about 0.67", "violet", 1, .25),
            (5, "MRR: (1 + 0.5 + 0) / 3", "violet", 1, .6),
            (6, "= 0.5", "mint", 1, .9),
        ])
        self.close(s)

        # 5 · Keys in four drawers
        s = "drawers"; self.title(5, "Keys in four drawers")
        dr = VGroup(*[node(f"drawer {i}", BLUE, w=1.5, h=0.7, size=22) for i in range(1, 5)]).arrange(RIGHT, buff=0.15).move_to([LX, 1.4, 0])
        fit(dr, 6.6)
        ky = node("keys", GOLD, w=1.1, h=0.55, size=22).next_to(dr[1], UP, buff=0.2)
        op = VGroup(*[Cross(dr[0], stroke_color=DIM, stroke_width=3)])
        oc = T("open 2 drawers: MRR 0.5", 24, VIOLET).next_to(dr, DOWN, buff=0.35)
        mp = VGroup(T("drawers → the top 4 ranks", 26), T("keys → the right chunk", 26), T("hit rate: found at all?", 26, GREEN), T("MRR: how high?", 26, GREEN)).arrange(DOWN, buff=0.18, aligned_edge=LEFT).move_to([LX, -1.5, 0])
        cues = [(0, .2, [FadeIn(dr)]), (0, .4, [FadeIn(ky)]), (0, .75, [Create(op), FadeIn(oc)]), (1, .2, [FadeIn(mp[0])]), (1, .4, [FadeIn(mp[1])]), (1, .65, [FadeIn(mp[2])]), (1, .9, [FadeIn(mp[3])])]
        self.run(s, cues, col=[
            (0, "hit rate: in any drawer?", "violet", 0, .35),
            (1, "MRR: how many you open", "violet", 0, .8),
            (3, "drawers: the top 4 ranks", "plain", 1, .2),
            (4, "keys: the right chunk", "plain", 1, .4),
            (5, "hit rate: found at all?", "mint", 1, .65),
            (6, "MRR: how high?", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · One feature at a time
        s = "one"; self.title(6, "One feature at a time")
        st = VGroup(node("feature 1", VIOLET, w=2.0, size=24), node("measure", GOLD, w=2.0, size=24), node("feature 2", VIOLET, w=2.0, size=24), node("measure", GOLD, w=2.0, size=24)).arrange_in_grid(2, 2, buff=(0.8, 0.4)).move_to([LX, 1.5, 0])
        aa = VGroup(arr(st[0], st[1]), arr(st[2], st[3]))
        cm = T("commit: “hybrid: hit@4 and MRR up”", 24, GREEN).move_to([LX, 0.0, 0])
        sm = VGroup(*[page(None, BLUE, w=0.55, h=0.7, lines=2) for _ in range(6)]).arrange(RIGHT, buff=0.15).move_to([LX, -1.5, 0])
        sl = T("6 questions: a smoke test", 24, GOLD).next_to(sm, DOWN, buff=0.2)
        cues = [(0, .2, [FadeIn(st[0])]), (0, .45, [FadeIn(st[1]), GrowArrow(aa[0])]), (0, .7, [FadeIn(st[2:]), GrowArrow(aa[1])]), (0, .92, [FadeIn(cm)]), (1, .4, [FadeIn(sm), FadeIn(sl)]), (1, .65, [sm[3].animate.set_stroke(RED)])]
        self.run(s, cues, col=[
            (0, "one feature at a time", "violet", 0, .2),
            (1, "measure after each", "violet", 0, .45),
            (2, "keep what improves the numbers", "mint", 0, .7),
            (3, "numbers in the commit", "plain", 0, .92),
            (5, "read every miss", "violet", 1, .15),
            (6, "6 questions: a smoke test", "sand", 1, .4),
            (7, "1 question: maybe noise", "sand", 1, .65),
            (8, "real evals: later lessons", "plain", 1, .9),
        ])
        self.close(s)

        # 7 · One line per turn
        s = "log"; self.title(7, "One line per turn")
        lg = page("rag/log.jsonl", BLUE, w=2.0, h=2.0, lines=5).move_to([LX - 2.0, 1.5, 0])
        tb = table([["field", "this turn"], ["question", "“and on weekends?”"], ["search", "weekend payments, same day?"]], size=24).move_to([LX, -1.7, 0])
        fit(tb, 6.6)
        ln = T("one line per turn", 26, VIOLET).next_to(lg, RIGHT, buff=0.4)
        cues = [(0, .3, [FadeIn(lg), FadeIn(ln)]), (1, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .45, [FadeIn(tb[0][1])]), (1, .8, [FadeIn(tb[0][2])])]
        self.run(s, cues, col=[
            (0, "one line per turn", "violet", 0, .3),
            (1, "each field: one question", "plain", 0, .75),
            (3, "question: “and on weekends?”", "plain", 1, .45),
            (4, "search: weekend payments?", "violet", 1, .8),
        ])
        self.close(s)

        # 8 · Read it field by field
        s = "read"; self.title(8, "Read it field by field")
        tb = table([["field", "value", "check"], ["search", "weekend payments ...", "rewrite ok"], ["best_cos", "0.71", "MIN_SCORE?"], ["cited", "cutoff-times.md#1", "right chunk"], ["note", "ok", "both gates"]], size=24).move_to([LX, 0.6, 0])
        fit(tb, 6.6)
        wr = T("cites AutoPay? check retrieval", 26, GOLD).move_to([LX, -2.2, 0])
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .25, [FadeIn(tb[0][1])]), (0, .45, [tb[0][1][2].animate.set_color(GREEN)]), (0, .8, [FadeIn(tb[0][2])]), (1, .3, [FadeIn(tb[0][3]), tb[0][3][2].animate.set_color(GREEN)]), (1, .55, [FadeIn(tb[0][4]), tb[0][4][2].animate.set_color(GREEN)]), (1, .85, [FadeIn(wr)])]
        self.run(s, cues, col=[
            (0, "rewrite first: search", "violet", 0, .15),
            (1, "topic kept, subject added", "mint", 0, .4),
            (2, "best_cos 0.71: MIN_SCORE ok?", "plain", 0, .8),
            (4, "cited: cutoff-times.md#1", "mint", 1, .3),
            (5, "note: ok, both gates passed", "mint", 1, .55),
            (6, "cites AutoPay? check retrieval", "sand", 1, .85),
        ])
        self.close(s)

        # 9 · The cost field
        s = "cost"; self.title(9, "The cost field")
        sc = T("seconds: 2.4", 34, INK).move_to([LX, 2.3, 0])
        bs = bars([1, 0.4, 1], ["rewrite", "search", "answer"], [VIOLET, BLUE, VIOLET], h=2.0, vals_txt=["", "", ""]).move_to([LX, 0.3, 0])
        rr = T("RERANK=1: compare this field", 26, GOLD).move_to([LX, -1.5, 0])
        kp = T("keep log.jsonl: evals, then tracing", 26, GREEN).move_to([LX, -2.5, 0])
        cues = [(0, .15, [FadeIn(sc)]), (0, .45, [FadeIn(bs)]), (0, .85, [FadeIn(rr)]), (1, .4, [FadeIn(kp)])]
        self.run(s, cues, col=[
            (0, "last: the cost", "plain", 0, .15),
            (1, "mostly 2 model calls", "violet", 0, .45),
            (2, "RERANK=1: compare seconds", "sand", 0, .85),
            (4, "evals: real questions as tests", "plain", 1, .4),
            (5, "later: tracing", "plain", 1, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        pc = VGroup(*[RoundedRectangle(corner_radius=0.1, width=0.7, height=0.6, stroke_color=INK, stroke_width=3) for _ in range(6)]).arrange(RIGHT, buff=0.3).move_to([LX, 2.3, 0])
        bx, ar = chain(["one bot", "a number", "a log line"], [VIOLET, GOLD, BLUE], w=1.9, buff=0.45)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 0.7, 0])
        rs = VGroup(T("hit rate and MRR", 26, GREEN), T("one feature at a time", 26, GREEN), T("then read the log", 26, GREEN)).arrange(DOWN, buff=0.15).move_to([LX, -1.2, 0])
        nx = T("next: LangChain and LlamaIndex", 26).move_to([LX, -2.7, 0])
        cues = [(0, .1, [FadeIn(pc)]), (0, .3, [ReplacementTransform(pc, bx[0])]), (0, .55, [Create(ar[0]), FadeIn(bx[1])]), (0, .85, [Create(ar[1]), FadeIn(bx[2])]), (1, .2, [FadeIn(rs[0])]), (1, .45, [FadeIn(rs[1])]), (1, .8, [FadeIn(rs[2])]), (2, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "a number: did it help?", "violet", 0, .55),
            (1, "a log line: why?", "violet", 0, .85),
            (3, "hit rate and MRR", "mint", 1, .2),
            (4, "one feature at a time", "mint", 1, .45),
            (5, "then read the log", "mint", 1, .8),
            (7, "next: LangChain and LlamaIndex", "plain", 2, .4),
        ])
        self.close(s)
