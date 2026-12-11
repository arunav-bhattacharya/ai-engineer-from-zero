"""3Blue1Brown-style twin of "The answer half, in three relationships" (w07d6-faithful), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d6-faithful.timeline.json manim -r 2560,1440 --fps 30 w07d6-faithful.manim.py AnswerHalf"""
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


class AnswerHalf(Scene):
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

        # 1 · A score for each half
        s = "pickup"; self.title(1, "A score for each half")
        q = node("a 9 pm question", BLUE, w=2.6, size=22).move_to([LX - 2.0, 2.2, 0])
        nd = VGroup(T("needs: After the cutoff", 20, INK), T("needs: On-time rule", 20, INK)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).next_to(q, RIGHT, buff=0.4)
        rk = VGroup(*[node(t, c, w=3.0, h=0.5, size=18) for t, c in [("1. another chunk", DIM), ("2. On-time rule", GREEN), ("3. another chunk", DIM), ("4. another chunk", DIM)]]).arrange(DOWN, buff=0.12).move_to([LX, -0.2, 0])
        tl = T("top 4", 20, DIM).next_to(rk, LEFT, buff=0.3)
        hf = T("each half: its own score", 22, VIOLET).move_to([LX, -2.1, 0])
        cues = [(0, .3, [FadeIn(hf)]), (0, .75, [FadeIn(q)]), (1, .3, [FadeIn(nd[0])]), (1, .45, [FadeIn(nd[1])]), (1, .8, [FadeIn(rk), FadeIn(tl)])]
        self.run(s, cues, col=[
            (0, "each half: its own score", "violet", 0, .3),
            (1, "search: four numbers", "plain", 0, .75),
            (3, "needs: After the cutoff", "plain", 1, .3),
            (4, "needs: On-time rule", "plain", 1, .45),
            (5, "top 4: On-time rule, rank 2", "sand", 1, .8),
        ])
        self.close(s)

        # 2 · The 9 pm question
        s = "worked"; self.title(2, "The 9 pm question")
        tb = table([["metric", "value", "why"], ["hit@4", "1", "a right chunk"], ["recall@4", "0.5", "1 of 2 needed"], ["precision@4", "0.25", "1 of 4"], ["reciprocal rank", "1/2", "right chunk second"]], size=24).move_to([LX, 0.6, 0])
        fit(tb, 6.6)
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .2, [FadeIn(tb[0][1])]), (0, .5, [FadeIn(tb[0][2])]), (0, .8, [FadeIn(tb[0][3])]), (1, .45, [FadeIn(tb[0][4])])]
        self.run(s, cues, col=[
            (0, "hit@4: a right chunk, 1", "violet", 0, .2),
            (1, "recall@4: 1 of 2 needed", "violet", 0, .5),
            (2, "precision@4: 1 of 4", "violet", 0, .8),
            (4, "right chunk second: 1/2", "mint", 1, .45),
        ])
        self.close(s)

        # 3 · The answer half
        s = "liu"; self.title(3, "The answer half")
        qn = node("question", BLUE, w=2.0, size=22).move_to([LX, 2.0, 0])
        ch = node("chunks", GOLD, w=2.0, size=22).move_to([LX - 2.0, -0.6, 0])
        an = node("answer", GREEN, w=2.0, size=22).move_to([LX + 2.0, -0.6, 0])
        ed = VGroup(Line(qn.get_bottom(), ch.get_top(), color=DIM), Line(qn.get_bottom(), an.get_top(), color=DIM), Line(ch.get_right(), an.get_left(), color=DIM))
        jl = T("Jason Liu: relationships", 20, DIM).move_to([LX, 2.8, 0])
        th = T("three do most of the work", 22, GREEN).move_to([LX, -1.9, 0])
        cues = [(0, .45, [FadeIn(jl)]), (0, .85, [FadeIn(qn), FadeIn(ch), FadeIn(an)]), (1, .5, [Create(ed), FadeIn(th)])]
        self.run(s, cues, col=[
            (0, "now: the answer half", "violet", 0, .15),
            (1, "Jason Liu: relationships", "plain", 0, .45),
            (2, "question, chunks, answer", "plain", 0, .85),
            (4, "three do most of the work", "mint", 1, .5),
        ])
        self.close(s)

        # 4 · Three relationships
        s = "three"; self.title(4, "Three relationships")
        qn = node("question", BLUE, w=2.0, size=22).move_to([LX, 2.2, 0])
        ch = node("chunks", GOLD, w=2.0, size=22).move_to([LX - 2.2, -0.8, 0])
        an = node("answer", GREEN, w=2.0, size=22).move_to([LX + 2.2, -0.8, 0])
        e1 = Line(qn.get_bottom(), ch.get_top(), color=VIOLET, stroke_width=4)
        e2 = Line(ch.get_right(), an.get_left(), color=VIOLET, stroke_width=4)
        e3 = Line(qn.get_bottom(), an.get_top(), color=VIOLET, stroke_width=4)
        l1 = T("context relevance", 20, VIOLET).next_to(e1.get_center(), LEFT, buff=0.45)
        l2 = T("faithfulness", 20, VIOLET).next_to(e2, DOWN, buff=0.15)
        l3 = T("answer relevance", 20, VIOLET).next_to(e3.get_center(), RIGHT, buff=0.45)
        cues = [(0, .05, [FadeIn(qn), FadeIn(ch), FadeIn(an)]), (0, .1, [Create(e1), FadeIn(l1)]), (0, .55, [Create(e2), FadeIn(l2)]), (1, .2, [Create(e3), FadeIn(l3)])]
        self.run(s, cues, col=[
            (0, "context relevance", "violet", 0, .1),
            (1, "chunks fit the question?", "plain", 0, .3),
            (2, "faithfulness", "violet", 0, .55),
            (3, "chunks back every claim?", "plain", 0, .8),
            (4, "answer relevance", "violet", 1, .2),
            (5, "answer meets the question?", "plain", 1, .6),
        ])
        self.close(s)

        # 5 · An expense report
        s = "expense"; self.title(5, "An expense report")
        fn = node("finance: one trip?", BLUE, w=2.8, size=20).move_to([LX - 1.6, 2.2, 0])
        rc = VGroup(*[page("receipt", GOLD, w=0.9, h=1.0, lines=2, size=16) for _ in range(2)]).arrange(RIGHT, buff=0.2).move_to([LX - 1.6, 0.6, 0])
        rp = page("the report", GREEN, w=1.3, h=1.6, lines=4).move_to([LX + 1.8, 1.2, 0])
        nr = T("a line with no receipt: fails faithfulness", 20, RED).move_to([LX, -1.9, 0])
        fit(nr, 6.6)
        mp = T("question, chunks, answer", 20, VIOLET).move_to([LX, -1.1, 0])
        cues = [(0, .3, [FadeIn(fn)]), (0, .75, [FadeIn(rc), FadeIn(rp)]), (1, .45, [FadeIn(mp)]), (1, .85, [FadeIn(nr)])]
        self.run(s, cues, col=[
            (0, "finance: one trip", "plain", 0, .3),
            (1, "you: receipts, a report", "plain", 0, .75),
            (3, "receipts: the chunks", "violet", 1, .35),
            (4, "report: the answer", "violet", 1, .55),
            (5, "no receipt? fails faithfulness", "danger", 1, .85),
        ])
        self.close(s)

        # 6 · Faithfulness, in two steps
        s = "ragas"; self.title(6, "Faithfulness, in two steps")
        an = node("answer", GREEN, w=1.8, size=22).move_to([LX - 2.4, 1.4, 0])
        cl = VGroup(node("claim 1", INK, w=1.6, h=0.5, size=18), node("claim 2", INK, w=1.6, h=0.5, size=18), node("claim 3", INK, w=1.6, h=0.5, size=18)).arrange(DOWN, buff=0.15).move_to([LX, 1.4, 0])
        mk = VGroup(T("supported", 18, GREEN).next_to(cl[0], RIGHT, buff=0.25), T("supported", 18, GREEN).next_to(cl[1], RIGHT, buff=0.25), T("not found", 18, RED).next_to(cl[2], RIGHT, buff=0.25))
        aa = arr(an, cl)
        sc = eq(r"\text{faithfulness} = \frac{\text{supported}}{\text{all claims}} = \frac{2}{3}", 32, GREEN).move_to([LX, -0.8, 0])
        jd = T("your judge: one verdict, pass or fail", 20, DIM).move_to([LX, -2.1, 0])
        cues = [(0, .2, [FadeIn(an)]), (0, .55, [GrowArrow(aa), FadeIn(cl)]), (0, .85, [FadeIn(mk)]), (1, .3, [Write(sc)]), (1, .75, [FadeIn(jd)])]
        self.run(s, cues, col=[
            (0, "faithfulness: made-up facts", "violet", 0, .2),
            (1, "Ragas: split into claims", "plain", 0, .55),
            (2, "check each against chunks", "plain", 0, .85),
            (4, "supported ÷ all claims", "mint", 1, .3),
            (5, "your judge: pass or fail", "mint", 1, .75),
        ])
        self.close(s)

        # 7 · Correctness, in code
        s = "correct"; self.title(7, "Correctness, in code")
        cc = node("includes_facts", VIOLET, w=2.8, size=22).move_to([LX, 2.0, 0])
        fs = VGroup(T("expected: $30", 22, INK), T("in the answer?", 22, GREEN)).arrange(RIGHT, buff=0.4).move_to([LX, 0.6, 0])
        nm = T("no model call", 24, GREEN).move_to([LX, -1.0, 0])
        cues = [(0, .3, [FadeIn(cc)]), (0, .8, [FadeIn(fs)]), (1, .5, [FadeIn(nm)])]
        self.run(s, cues, col=[
            (0, "correctness: its own question", "violet", 0, .3),
            (1, "each expected fact present?", "plain", 0, .8),
            (3, "no model call", "mint", 1, .5),
        ])
        self.close(s)

        # 8 · Domain errors
        s = "domain"; self.title(8, "Domain errors")
        tb = table([["domain", "domain error"], ["medicine", "an adult dose for a child"], ["law", "the wrong jurisdiction"], ["bill pay", "$25 quoted for the $30 late fee"]], size=22).move_to([LX, 0.8, 0])
        fit(tb, 6.6)
        fp = T("both in the docs: faithfulness passes it", 22, RED).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .45, [FadeIn(tb[0][1])]), (0, .8, [FadeIn(tb[0][2])]), (1, .6, [FadeIn(tb[0][3])]), (2, .6, [FadeIn(fp)])]
        self.run(s, cues, col=[
            (0, "medicine: an adult dose", "sand", 0, .45),
            (1, "law: the wrong jurisdiction", "sand", 0, .8),
            (3, "$25: returned-payment fee", "danger", 1, .45),
            (4, "asked: the $30 late fee", "plain", 1, .8),
            (5, "faithfulness passes it", "danger", 2, .6),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        rs = VGroup(T("three relationships", 24, GREEN), T("lean on faithfulness", 24, GREEN), T("correctness: a code check", 24, GREEN), T("domain errors: own checks", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: the two halves together", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .4, [FadeIn(rs[1])]), (0, .65, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "three relationships", "mint", 0, .2),
            (1, "lean on faithfulness", "mint", 0, .4),
            (2, "correctness: a code check", "mint", 0, .65),
            (3, "domain errors: own checks", "mint", 0, .9),
            (5, "next: the two halves together", "plain", 1, .4),
        ])
        self.close(s)
