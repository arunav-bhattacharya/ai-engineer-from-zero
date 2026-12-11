"""3Blue1Brown-style twin of "When to write evals, and what to read first" (w07d1-start), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d1-start.timeline.json manim -r 2560,1440 --fps 30 w07d1-start.manim.py WhenToWrite"""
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


class WhenToWrite(Scene):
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

        # 1 · Evals before the feature?
        s = "pickup"; self.title(1, "Evals before the feature?")
        tm = VGroup(person(BLUE, size=20), person(BLUE, size=20), person(BLUE, size=20)).arrange(RIGHT, buff=0.3).move_to([LX - 1.8, 1.5, 0])
        tl = T("your team", 22, BLUE).next_to(tm, DOWN, buff=0.15)
        ft = node("returned payments", VIOLET, w=2.8, size=22).move_to([LX + 1.9, 1.5, 0])
        a1 = arr(tm, ft)
        qq = T("evals before the feature?", 28, VIOLET).move_to([LX, -1.2, 0])
        cues = [(0, .4, [FadeIn(tm), FadeIn(tl)]), (0, .75, [GrowArrow(a1), FadeIn(ft)]), (1, .3, [FadeIn(qq)])]
        self.run(s, cues, col=[
            (0, "experts disagree: when?", "sand", 0, .2),
            (1, "Monday: a new feature", "plain", 0, .55),
            (2, "it explains returned payments", "plain", 0, .85),
            (4, "evals before the feature?", "violet", 1, .3),
        ])
        self.close(s)

        # 2 · Camp one: evals first
        s = "pro"; self.title(2, "Camp one: evals first")
        bx, ar = chain(["success defined", "build", "vs baseline"], [GREEN, VIOLET, GOLD], w=2.6, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 0.8, 0])
        nm = T("eval-driven development", 28, VIOLET).move_to([LX, 2.4, 0])
        wh = T("Anthropic, OpenAI, Eugene Yan", 22, DIM).move_to([LX, -1.0, 0])
        cues = [(0, .4, [FadeIn(nm)]), (1, .2, [FadeIn(wh)]), (1, .45, [FadeIn(bx[0])]), (1, .65, [Create(ar[0]), FadeIn(bx[1])]), (1, .85, [Create(ar[1]), FadeIn(bx[2])])]
        self.run(s, cues, col=[
            (0, "camp one: yes", "violet", 0, .2),
            (1, "eval-driven development", "violet", 0, .5),
            (2, "like test-driven development", "plain", 0, .85),
            (4, "Anthropic, OpenAI, Eugene Yan", "plain", 1, .2),
            (5, "define success, then build", "mint", 1, .45),
            (6, "baseline: the score you have", "mint", 1, .8),
        ])
        self.close(s)

        # 3 · Camp two: errors first
        s = "con"; self.title(3, "Camp two: errors first")
        bx, ar = chain(["real outputs", "a real error", "an evaluator"], [BLUE, RED, GREEN], w=2.1, buff=0.4)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.2, 0])
        nm = T("Hamel and Shreya: errors first", 24, VIOLET).move_to([LX, 2.6, 0])
        ex = node("exception: “never name a competitor”", GREEN, w=5.4, size=22).move_to([LX, -1.0, 0])
        cues = [(0, .15, [FadeIn(nm)]), (0, .6, [FadeIn(bx[0])]), (0, .75, [Create(ar[0]), FadeIn(bx[1])]), (0, .9, [Create(ar[1]), FadeIn(bx[2])]), (1, .4, [FadeIn(ex)])]
        self.run(s, cues, col=[
            (0, "camp two: Hamel and Shreya", "violet", 0, .15),
            (1, "“generally not recommended”", "sand", 0, .45),
            (2, "evaluators for real errors", "plain", 0, .85),
            (4, "exception: an explicit rule", "mint", 1, .3),
            (5, "“never name a competitor”", "mint", 1, .75),
        ])
        self.close(s)

        # 4 · A rule for both camps
        s = "rule"; self.title(4, "A rule for both camps")
        tb = table([["write", "when"], ["tasks: input + expected result", "early"], ["rule checks: cites, refuses, no card numbers", "early"], ["LLM judges", "after error analysis"]], size=22).move_to([LX, 0.8, 0])
        fit(tb, 6.6)
        nt = T("20 to 50 tasks, from real failures", 22, DIM).move_to([LX, -1.3, 0])
        cues = [(0, .6, [FadeIn(tb[0][0]), Create(tb[1])]), (1, .35, [FadeIn(tb[0][1])]), (1, .8, [FadeIn(nt)]), (2, .35, [FadeIn(tb[0][2])]), (3, .5, [FadeIn(tb[0][3])])]
        self.run(s, cues, col=[
            (0, "a rule for both camps", "violet", 0, .6),
            (1, "tasks: input + expected result", "mint", 1, .35),
            (2, "20 to 50, from real failures", "plain", 1, .8),
            (3, "checks: what the bot promises", "mint", 2, .3),
            (4, "it cites, it refuses", "plain", 2, .6),
            (5, "it never repeats a card number", "plain", 2, .85),
            (7, "judges: after error analysis", "violet", 3, .5),
        ])
        self.close(s)

        # 5 · Read the outputs first
        s = "read"; self.title(5, "Read the outputs first")
        yo = person(GOLD, label="you, reading", size=20).move_to([LX - 2.2, 0.8, 0])
        op = VGroup(*[page(None, BLUE, w=0.6, h=0.75, lines=2) for _ in range(10)]).arrange_in_grid(2, 5, buff=0.15).move_to([LX + 1.2, 0.8, 0])
        a1 = arr(op, yo)
        fq = T("about 30 minutes, 20 to 50 outputs", 24, GREEN).move_to([LX, -1.2, 0])
        ag = T("again after each big change", 22, DIM).next_to(fq, DOWN, buff=0.2)
        cues = [(0, .3, [FadeIn(op)]), (0, .7, [FadeIn(yo), GrowArrow(a1)]), (1, .7, [FadeIn(fq)]), (1, .9, [FadeIn(ag)])]
        self.run(s, cues, col=[
            (0, "both camps: read first", "violet", 0, .2),
            (1, "before any score", "plain", 0, .7),
            (3, "the cheapest eval", "mint", 1, .15),
            (4, "finds untested failures", "mint", 1, .35),
            (5, "FAQ: 30 min, 20 to 50 outputs", "plain", 1, .7),
            (6, "again after each big change", "plain", 1, .9),
        ])
        self.close(s)

        # 6 · A new teller
        s = "teller"; self.title(6, "A new teller")
        sp = person(GOLD, label="the supervisor", size=20).move_to([LX - 2.4, 1.2, 0])
        tx = VGroup(*[RoundedRectangle(corner_radius=0.05, width=0.42, height=0.3, stroke_color=BLUE, stroke_width=2) for _ in range(20)]).arrange_in_grid(4, 5, buff=0.12).move_to([LX + 0.9, 1.3, 0])
        tl = T("20 transactions", 20, BLUE).next_to(tx, DOWN, buff=0.15)
        mp = VGroup(T("transactions → the bot's outputs", 22), T("notes → your first evals", 22), T("the scorecard → last", 22, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, -1.4, 0])
        cues = [(0, .3, [FadeIn(sp)]), (0, .5, [FadeIn(tx), FadeIn(tl)]), (0, .75, [tx[3].animate.set_color(RED), tx[11].animate.set_color(RED)]), (1, .3, [FadeIn(mp[0])]), (1, .6, [FadeIn(mp[1])]), (1, .85, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "watch 20 transactions", "plain", 0, .45),
            (1, "note what goes wrong", "plain", 0, .7),
            (2, "the scorecard comes later", "sand", 0, .9),
            (4, "transactions: the outputs", "violet", 1, .3),
            (5, "notes: your first evals", "violet", 1, .6),
            (6, "the scorecard comes last", "violet", 1, .85),
        ])
        self.close(s)

        # 7 · The adapter: bot.py
        s = "adapter"; self.title(7, "The adapter: bot.py")
        bt = node("your bot", BLUE, w=1.7, size=22).move_to([LX - 2.45, 1.6, 0])
        ad = node("bot.py: ask()", VIOLET, w=2.1, size=22).move_to([LX, 1.6, 0])
        ev = node("the eval code", GREEN, w=1.9, size=22).move_to([LX + 2.45, 1.6, 0])
        aa = VGroup(arr(bt, ad), arr(ad, ev))
        sh = T("(text, hits)", 24, VIOLET).next_to(ad, DOWN, buff=0.25)
        ex = VGroup(T("hit: late-fees.md > Fee amount", 22), T("[autopay.md#2] → [n]", 22), T("[n] → a name", 22)).arrange(DOWN, buff=0.12, aligned_edge=LEFT).move_to([LX, -0.9, 0])
        nb = T("new bot? edit only bot.py", 22, GREEN).move_to([LX, -2.4, 0])
        cues = [(0, .3, [FadeIn(bt), FadeIn(ev)]), (0, .75, [FadeIn(ad), GrowArrow(aa[0]), GrowArrow(aa[1])]), (1, .5, [FadeIn(sh)]), (2, .2, [FadeIn(ex[0])]), (2, .45, [FadeIn(ex[1])]), (2, .65, [FadeIn(ex[2])]), (2, .9, [FadeIn(nb)])]
        self.run(s, cues, col=[
            (0, "evals/bot.py", "plain", 0, .3),
            (1, "adapter: a thin layer", "violet", 0, .75),
            (2, "it knows (text, hits)", "violet", 1, .5),
            (4, "late-fees.md > Fee amount", "plain", 2, .2),
            (5, "[autopay.md#2] becomes [n]", "plain", 2, .45),
            (6, "each [n] maps to a name", "plain", 2, .65),
            (7, "new bot? edit only bot.py", "mint", 2, .9),
        ])
        self.close(s)

        # 8 · collect.py
        s = "collect"; self.title(8, "collect.py")
        qs = VGroup(*[VGroup(*[Dot(radius=0.07, color=VIOLET) for _ in range(3)]).arrange(RIGHT, buff=0.08) for _ in range(10)]).arrange_in_grid(5, 2, buff=(0.6, 0.2)).move_to([LX - 2.3, 0.6, 0])
        ql = T("10 questions x 3 trials", 20, VIOLET).next_to(qs, DOWN, buff=0.2)
        ad = node("ask()", VIOLET, w=1.4, size=22).move_to([LX + 0.1, 0.6, 0])
        fl = page("outputs.jsonl", BLUE, w=1.3, h=1.6, lines=5).move_to([LX + 2.2, 0.6, 0])
        aa = VGroup(arr(qs, ad), arr(ad, fl[:2]))
        tr = T("3 trials: see the answers that move", 22, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .35, [FadeIn(qs), FadeIn(ql)]), (0, .65, [GrowArrow(aa[0]), FadeIn(ad)]), (0, .9, [GrowArrow(aa[1]), FadeIn(fl)]), (1, .5, [FadeIn(tr)])]
        self.run(s, cues, col=[
            (0, "10 questions x 3 trials", "violet", 0, .35),
            (1, "each output saved", "plain", 0, .65),
            (2, "JSONL: one record a line", "plain", 0, .9),
            (4, "3 trials: answers that move", "mint", 1, .5),
        ])
        self.close(s)

        # 9 · Messy questions
        s = "messy"; self.title(9, "Messy questions")
        ms = VGroup(node("typos and lowercase", GOLD, w=3.8, size=22), node("two questions in one", GOLD, w=3.8, size=22), node("questions the docs skip", GOLD, w=3.8, size=22)).arrange(DOWN, buff=0.3).move_to([LX, 0.9, 0])
        tl = T("a file of outputs, and your eyes", 24, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .4, [FadeIn(ms[0])]), (0, .65, [FadeIn(ms[1])]), (0, .9, [FadeIn(ms[2])]), (1, .4, [FadeIn(tl)])]
        self.run(s, cues, col=[
            (0, "typos and lowercase", "sand", 0, .4),
            (1, "two questions in one", "sand", 0, .65),
            (2, "questions the docs skip", "sand", 0, .9),
            (4, "a file of outputs, your eyes", "mint", 1, .4),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        bx, ar = chain(["read", "tasks, rules", "judges"], [BLUE, GREEN, VIOLET], w=2.0, buff=0.45)
        g = fit(VGroup(bx, ar), 6.6).move_to([LX, 1.2, 0])
        nx = T("next: Error analysis", 26).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(bx[1])]), (0, .5, [Create(ar[1]), FadeIn(bx[2])]), (0, .8, [FadeIn(bx[0]), Create(ar[0])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "tasks + rule checks: early", "mint", 0, .25),
            (1, "judges: after error analysis", "mint", 0, .5),
            (2, "read before any score", "mint", 0, .8),
            (4, "next: Error analysis", "plain", 1, .4),
        ])
        self.close(s)
