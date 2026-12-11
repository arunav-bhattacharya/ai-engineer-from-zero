"""3Blue1Brown-style twin of "Repair loops and execution accuracy" (w06d9-repair), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d9-repair.timeline.json manim -r 2560,1440 --fps 30 w06d9-repair.manim.py RepairLoop"""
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


class RepairLoop(Scene):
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

        # 1 · One question, the whole loop
        s = "pickup"; self.title(1, "One question, the whole loop")
        q = T("“Which payee has the largest total of unpaid bills?”", 26, VIOLET).move_to([LX, 2.2, 0])
        fit(q, 6.6)
        bx, ar = chain(["link", "SQL", "check", "run", "answer"], [BLUE, VIOLET, GREEN, GOLD, GREEN], w=1.15, buff=0.22)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 0.4, 0])
        wl = T("the walls stop a bad query", 24, GREEN).move_to([LX, -1.4, 0])
        cues = [(0, .2, [FadeIn(wl)]), (0, .5, [FadeIn(bx), Create(ar)]), (0, .85, [FadeIn(q)])]
        self.run(s, cues, col=[
            (0, "the walls stop a bad query", "mint", 0, .2),
            (1, "now: one question, end to end", "violet", 0, .5),
            (2, "which payee owes the most?", "plain", 0, .85),
        ])
        self.close(s)

        # 2 · Schema linking
        s = "link"; self.title(2, "Schema linking")
        ws = VGroup(T("bill", 28, VIOLET), T("payee", 28, VIOLET), T("unpaid", 28, GOLD)).arrange(DOWN, buff=0.5).move_to([LX - 2.2, 0.6, 0])
        vs = VGroup(node("v_bills", GREEN, w=2.4, size=24), node("v_payments", GOLD, w=2.4, size=24), node("a third view", DIM, w=2.4, size=22)).arrange(DOWN, buff=0.35).move_to([LX + 1.6, 0.6, 0])
        aa = VGroup(arr(ws[0], vs[0]), arr(ws[1], vs[0]), arr(ws[2], vs[1]))
        cr = T("keyword linking is crude", 24, VIOLET).move_to([LX, -2.0, 0])
        cues = [(0, .3, [FadeIn(ws[:2]), FadeIn(vs)]), (0, .6, [GrowArrow(aa[0]), GrowArrow(aa[1])]), (1, .2, [FadeIn(ws[2])]), (1, .45, [GrowArrow(aa[2])]), (1, .9, [FadeIn(cr)])]
        self.run(s, cues, col=[
            (0, "“bill”, “payee”: v_bills", "violet", 0, .5),
            (2, "“unpaid” contains “paid”", "sand", 1, .2),
            (3, "so v_payments comes too", "sand", 1, .45),
            (4, "harmless here", "mint", 1, .65),
            (5, "keyword linking is crude", "violet", 1, .9),
        ])
        self.close(s)

        # 3 · The first query fails
        s = "fail"; self.title(3, "The first query fails")
        bx, ar = chain(["try 1", "sqlglot", "SQLite"], [VIOLET, GREEN, RED], w=1.8, buff=0.5)
        g = fit(VGroup(bx, ar), 6.4).move_to([LX, 2.0, 0])
        ok = T("passes: knows no columns", 22, GREEN).next_to(bx[1], DOWN, buff=0.2)
        er = T("no such column", 22, RED).next_to(bx[2], DOWN, buff=0.2)
        tb = table([["", "column"], ["it wrote", "amount_due"], ["the view", "amount_due_usd"]], size=26).move_to([LX, -1.3, 0])
        cues = [(0, .2, [FadeIn(bx[:2]), Create(ar[0])]), (0, .45, [FadeIn(ok)]), (0, .8, [Create(ar[1]), FadeIn(bx[2]), FadeIn(er)]), (1, .3, [Create(tb[1]), FadeIn(tb[0][0]), FadeIn(tb[0][1]), tb[0][1][1].animate.set_color(RED)]), (1, .75, [FadeIn(tb[0][2]), tb[0][2][1].animate.set_color(GREEN)])]
        self.run(s, cues, col=[
            (0, "try 1: the check passes", "mint", 0, .3),
            (1, "sqlglot knows no columns", "sand", 0, .5),
            (2, "SQLite rejects it", "danger", 0, .85),
            (4, "it wrote: amount_due", "danger", 1, .35),
            (5, "the view: amount_due_usd", "mint", 1, .8),
        ])
        self.close(s)

        # 4 · Send the error back
        s = "loop"; self.title(4, "Send the error back")
        md = node("the model writes SQL", VIOLET, w=3.2, size=22).move_to([LX - 1.6, 1.8, 0])
        rn = node("run it", GOLD, w=1.8, size=22).move_to([LX + 2.0, 1.8, 0])
        em = node("the error message", RED, w=3.0, size=22).move_to([LX + 1.4, -0.2, 0])
        a1, a2 = arr(md, rn), arr(rn, em)
        a3 = CurvedArrow(em.get_left(), md.get_bottom(), angle=-PI / 3, color=VIOLET)
        sl = T("small slips: a column, a date", 22, GOLD).move_to([LX, 2.8, 0])
        cp = node("3 tries, then refuse", RED, w=3.4, size=24).move_to([LX, -2.0, 0])
        pr = T("like your payment retries, with a cap", 20, DIM).next_to(cp, DOWN, buff=0.15)
        cues = [(0, .2, [FadeIn(md), FadeIn(sl)]), (0, .5, [GrowArrow(a1), FadeIn(rn)]), (0, .8, [GrowArrow(a2), FadeIn(em)]), (1, .5, [Create(a3)]), (2, .25, [FadeIn(cp)]), (2, .75, [FadeIn(pr)])]
        self.run(s, cues, col=[
            (0, "small slips: a column, a date", "sand", 0, .35),
            (1, "the error says what broke", "violet", 0, .8),
            (3, "keep the error text", "plain", 1, .2),
            (4, "send failed query + error", "violet", 1, .55),
            (5, "ask for a corrected query", "mint", 1, .85),
            (7, "stop after 3 tries, refuse", "danger", 2, .25),
            (8, "payment retries, with a cap", "violet", 2, .75),
        ])
        self.close(s)

        # 5 · Two more messages
        s = "messages"; self.title(5, "Two more messages")
        ms = VGroup(node("system: the schema", INK, w=4.4, h=0.7, size=22), node("user: the question", INK, w=4.4, h=0.7, size=22),
                    node("assistant: the failed SQL", VIOLET, w=4.4, h=0.7, size=22), node("user: the error", GOLD, w=4.4, h=0.7, size=22),
                    node("try 2: it runs", GREEN, w=4.4, h=0.7, size=22)).arrange(DOWN, buff=0.2).move_to([LX, 0.4, 0])
        lm = T("LIMIT 1 was there: no change", 22, DIM).next_to(ms, DOWN, buff=0.25)
        cues = [(0, .05, [FadeIn(ms[:2])]), (0, .3, [FadeIn(ms[2])]), (0, .55, [FadeIn(ms[3])]), (1, .2, [FadeIn(ms[4])]), (1, .7, [FadeIn(lm)])]
        self.run(s, cues, col=[
            (0, "assistant: the failed SQL", "plain", 0, .3),
            (1, "user: the error", "sand", 0, .55),
            (2, "it sees exactly what broke", "violet", 0, .9),
            (4, "try 2 runs", "mint", 1, .2),
            (5, "LIMIT 1 was there: no change", "plain", 1, .7),
        ])
        self.close(s)

        # 6 · Check it by hand
        s = "hand"; self.title(6, "Check it by hand")
        bs = bars([91, 77], ["bill 1", "bill 2"], [BLUE, BLUE], h=1.6, w=0.9, gap=0.5, vals_txt=["$91", "$77"]).move_to([LX - 1.6, 1.5, 0])
        tt = VGroup(T("City Power", 26, INK), eq(r"\$91 + \$77 = \$168", 34, GREEN)).arrange(DOWN, buff=0.2).move_to([LX + 1.4, 1.6, 0])
        rw = VGroup(T("question", 22), T("SQL", 22), T("rows: “City Power”", 22, GOLD)).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        rb = SurroundingRectangle(rw, color=INK, buff=0.2, corner_radius=0.1)
        an = VGroup(rb, rw, T("the answer step sees", 20, DIM).next_to(rb, UP, buff=0.08)).move_to([LX, -1.3, 0])
        nt = T("no total: select it", 22, RED).next_to(rb, RIGHT, buff=0.3)
        cues = [(0, .2, [FadeIn(bs)]), (0, .4, [FadeIn(tt[0])]), (0, .8, [Write(tt[1])]), (1, .25, [FadeIn(an)]), (1, .5, [FadeIn(nt)])]
        self.run(s, cues, col=[
            (3, "it sees: question, SQL, rows", "plain", 1, .25),
            (4, "the rows hold no total", "danger", 1, .5),
            (5, "want the amount?", "violet", 1, .75),
            (6, "the SQL must select it", "violet", 1, .9),
            (0, "City Power: $91 + $77", "plain", 0, .35),
            (1, "= $168, the largest", "mint", 0, .8),
        ])
        self.close(s)

        # 7 · Runs, and wrong
        s = "wrong"; self.title(7, "Runs, and wrong")
        sq = VGroup(T("SELECT SUM(amount_due_usd)", 24, INK), T("FROM v_bills", 24, INK), T("-- forgets status = 'POSTED'", 24, RED)).arrange(DOWN, buff=0.15, aligned_edge=LEFT)
        sb = SurroundingRectangle(sq, color=VIOLET, buff=0.25, corner_radius=0.1)
        g = VGroup(sb, sq).move_to([LX, 1.4, 0])
        fit(g, 6.6)
        ok = node("runs: no error", GREEN, w=2.6, size=22).move_to([LX - 1.6, -1.0, 0])
        lp = node("the loop: nothing to fix", GOLD, w=3.4, size=22).move_to([LX + 1.6, -1.0, 0])
        a1 = arr(ok, lp)
        cues = [(0, .2, [Create(sb), FadeIn(sq[:2])]), (0, .85, [FadeIn(sq[2])]), (1, .3, [FadeIn(ok)]), (1, .7, [GrowArrow(a1), FadeIn(lp)])]
        self.run(s, cues, col=[
            (0, "repairs fix SQL that fails", "plain", 0, .25),
            (1, "bigger risk: runs, but wrong", "danger", 0, .6),
            (4, "no error comes back", "sand", 1, .3),
            (5, "the loop sees nothing", "sand", 1, .75),
        ])
        self.close(s)

        # 8 · Compare the rows
        s = "grade"; self.title(8, "Compare the rows")
        gq = node("gold set: question + SQL", GOLD, w=4.0, size=22).move_to([LX, 2.5, 0])
        ms_ = node("model SQL", VIOLET, w=2.2, size=22).move_to([LX - 1.6, 1.2, 0])
        gs = node("gold SQL", GOLD, w=2.2, size=22).move_to([LX + 1.6, 1.2, 0])
        r1 = table([["payee"], ["City Power"]], size=22).next_to(ms_, DOWN, buff=0.35)
        r2 = table([["payee"], ["City Power"]], size=22).next_to(gs, DOWN, buff=0.35)
        eqs = eq(r"=", 44, GREEN).move_to([LX, (r1.get_center()[1]), 0])
        st = VGroup(person(BLUE, label="student 1", size=20), person(BLUE, label="student 2", size=20)).arrange(RIGHT, buff=1.4).move_to([LX - 0.8, -1.9, 0])
        mk = T("marks the answer", 22, GREEN).next_to(st, RIGHT, buff=0.4)
        cues = [(0, .1, [FadeIn(gq)]), (0, .4, [FadeIn(ms_), FadeIn(gs)]), (0, .7, [FadeIn(r1), FadeIn(r2)]), (0, .85, [FadeIn(eqs)]), (1, .25, [FadeIn(st)]), (1, .7, [FadeIn(mk)])]
        self.run(s, cues, col=[
            (0, "execution accuracy", "violet", 0, .1),
            (1, "gold set: question + query", "plain", 0, .4),
            (2, "run both, compare rows", "mint", 0, .85),
            (4, "two ways to one answer", "sand", 1, .25),
            (5, "rows, not SQL text", "violet", 1, .7),
            (6, "two queries, both right", "mint", 1, .92),
        ])
        self.close(s)

        # 9 · Public boards
        s = "bench"; self.title(9, "Public boards")
        bs = bars([83, 93], ["best systems", "human experts"], [VIOLET, GREEN], h=2.2, w=1.1, gap=1.2, vmax=100, vals_txt=["about 83%", "about 93%"]).move_to([LX, 1.2, 0])
        bt = T("BIRD, test set", 22, DIM).next_to(bs, DOWN, buff=0.55)
        sp = T("Spider 2.0, at launch: about 1 in 5", 24, GOLD).move_to([LX, -1.3, 0])
        yo = node("30 questions on your own schema", GREEN, w=5.0, size=22).move_to([LX, -2.4, 0])
        cues = [(0, .2, [FadeIn(bs[3]), FadeIn(bt)]), (0, .5, [FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (0, .85, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))]), (1, .3, [FadeIn(sp)]), (1, .85, [FadeIn(yo)])]
        self.run(s, cues, col=[
            (0, "boards: the same score", "violet", 0, .2),
            (1, "BIRD: best about 83%", "plain", 0, .5),
            (2, "human experts: about 93%", "plain", 0, .85),
            (4, "Spider 2.0: about 1 in 5", "sand", 1, .3),
            (5, "the boards change monthly", "sand", 1, .6),
            (6, "30 of your own questions", "mint", 1, .85),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        lp = VGroup(node("error back", VIOLET, w=2.2, size=22), node("repair, capped", GREEN, w=2.6, size=22)).arrange(RIGHT, buff=0.6).move_to([LX, 1.8, 0])
        la = arr(lp[0], lp[1])
        ex = VGroup(node("model rows", VIOLET, w=2.2, size=22), node("gold rows", GOLD, w=2.2, size=22)).arrange(RIGHT, buff=1.0).move_to([LX, 0.0, 0])
        eqs = eq(r"=", 40, GREEN).move_to([LX, 0.0, 0])
        el = T("execution accuracy", 24, VIOLET).next_to(ex, DOWN, buff=0.25)
        nx = T("next: tables and pictures", 26).move_to([LX, -2.3, 0])
        cues = [(0, .2, [FadeIn(lp[0])]), (0, .45, [GrowArrow(la), FadeIn(lp[1])]), (0, .7, [FadeIn(el)]), (0, .92, [FadeIn(ex), FadeIn(eqs)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "errors go back", "violet", 0, .2),
            (1, "a capped number of repairs", "mint", 0, .45),
            (2, "score: execution accuracy", "violet", 0, .7),
            (3, "rows vs a gold query", "mint", 0, .92),
            (5, "next: tables and pictures", "plain", 1, .4),
        ])
        self.close(s)
