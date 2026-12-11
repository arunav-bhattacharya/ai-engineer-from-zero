"""3Blue1Brown-style twin of "One check, one function, with its own tests" (w07d4-check), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d4-check.timeline.json manim -r 2560,1440 --fps 30 w07d4-check.manim.py OneCheck"""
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


class OneCheck(Scene):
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

        # 1 · One check, one function
        s = "pickup"; self.title(1, "One check, one function")
        ins = VGroup(node("the case", BLUE, w=1.7, size=22), node("the output", BLUE, w=1.7, size=22)).arrange(DOWN, buff=0.25).move_to([LX - 2.5, 1.4, 0])
        ck = node("one check", VIOLET, w=1.7, size=24).move_to([LX, 1.4, 0])
        out = VGroup(node("pass flag", GREEN, w=1.7, size=22), node("a reason", GREEN, w=1.7, size=22)).arrange(DOWN, buff=0.25).move_to([LX + 2.5, 1.4, 0])
        aa = VGroup(arr(ins, ck), arr(ck, out))
        va = VGroup(node("a request", INK, w=1.6, size=20), node("a validator", INK, w=1.7, size=20), node("valid? a message", INK, w=2.2, size=20)).arrange(RIGHT, buff=0.55).move_to([LX, -1.2, 0])
        fit(va, 6.6)
        vaa = VGroup(arr(va[0], va[1]), arr(va[1], va[2]))
        cues = [(0, .2, [FadeIn(ins), FadeIn(ck), GrowArrow(aa[0])]), (0, .75, [GrowArrow(aa[1]), FadeIn(out)]), (1, .5, [FadeIn(va), Create(vaa)])]
        self.run(s, cues, col=[
            (0, "in: the case, the output", "plain", 0, .35),
            (1, "out: pass, plus a reason", "mint", 0, .75),
            (3, "the shape of a validator", "violet", 1, .5),
        ])
        self.close(s)

        # 2 · One rule, one name, a reason
        s = "habits"; self.title(2, "One rule, one name, a reason")
        ck = node("has_citation", VIOLET, w=2.8, size=24).move_to([LX, 2.0, 0])
        on = T("one rule, one meaning", 22, DIM).next_to(ck, DOWN, buff=0.15)
        sc = table([["scorecard", "verdict"], ["has_citation", "pass"], ["has_facts", "fail"], ["refuses_unknown", "pass"]], size=24).move_to([LX, 0.0, 0])
        rs = T("reason: missing ['$30']", 24, GREEN).move_to([LX, -2.0, 0])
        cues = [(0, .2, [FadeIn(ck)]), (0, .45, [FadeIn(on)]), (0, .85, [FadeIn(sc)]), (1, .4, [FadeIn(rs)])]
        self.run(s, cues, col=[
            (0, "one rule per check", "violet", 0, .2),
            (1, "a failure has one meaning", "plain", 0, .45),
            (2, "named after its rule", "violet", 0, .7),
            (3, "scorecard reads like a spec", "plain", 0, .9),
        ])
        self.close(s)

        # 3 · Checks per case type
        s = "pertype"; self.title(3, "Checks per case type")
        tb = table([["case type", "checks"], ["answer", "citation, facts"], ["refuse", "a refusal check"]], size=26).move_to([LX, 1.6, 0])
        gr = VGroup(*[Square(0.4, stroke_color=GREEN if (i, j) != (1, 2) else RED, stroke_width=2, fill_color=GREEN if (i, j) != (1, 2) else RED, fill_opacity=0.3) for i in range(3) for j in range(4)]).arrange_in_grid(3, 4, buff=0.1).move_to([LX, -1.1, 0])
        gl = T("every check on every case", 20, DIM).next_to(gr, DOWN, buff=0.15)
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .5, [FadeIn(tb[0][1])]), (0, .85, [FadeIn(tb[0][2])]), (1, .3, [FadeIn(gr), FadeIn(gl)])]
        self.run(s, cues, col=[
            (0, "answer: citation, facts", "violet", 0, .5),
            (1, "refuse: a refusal check", "violet", 0, .85),
            (3, "every check, every case", "mint", 1, .3),
            (4, "even after one fails", "plain", 1, .6),
        ])
        self.close(s)

        # 4 · A weighted blend
        s = "blend"; self.title(4, "A weighted blend")
        ws = VGroup(T("citations: 40%", 24), T("facts: 60%", 24)).arrange(RIGHT, buff=0.8).move_to([LX, 2.3, 0])
        bs = bars([100, 70], ["before", "facts drop to half"], [GREEN, GOLD], h=2.2, w=1.2, gap=1.6, vmax=100, vals_txt=["100", "70"]).move_to([LX, 0.0, 0])
        hd = T("which rule moved? hidden", 24, RED).move_to([LX, -2.2, 0])
        cues = [(0, .5, [FadeIn(ws[0])]), (0, .8, [FadeIn(ws[1])]), (1, .35, [FadeIn(bs[3]), FadeIn(VGroup(bs[0][0], bs[1][0], bs[2][0]))]), (1, .65, [FadeIn(VGroup(bs[0][1], bs[1][1], bs[2][1]))]), (1, .9, [FadeIn(hd)])]
        self.run(s, cues, col=[
            (0, "citations: 40%", "plain", 0, .5),
            (1, "facts: 60%", "plain", 0, .8),
            (3, "facts drop to half", "danger", 1, .35),
            (4, "the blend: 100 to 70", "sand", 1, .65),
            (5, "which rule moved? hidden", "danger", 1, .9),
        ])
        self.close(s)

        # 5 · Pass all
        s = "passall"; self.title(5, "Pass all")
        ck = VGroup(*[node(t, GREEN, w=1.8, h=0.6, size=20) for t in ["citation", "facts", "refusal"]]).arrange(RIGHT, buff=0.2).move_to([LX, 2.0, 0])
        an = T("AND", 24, VIOLET).next_to(ck, DOWN, buff=0.2)
        pa = node("case passes", GREEN, w=2.4, size=22).next_to(an, DOWN, buff=0.2)
        rt = table([["check", "pass rate"], ["citation", "100%"], ["facts", "50%"]], size=24).move_to([LX, -1.6, 0])
        cues = [(0, .25, [FadeIn(ck)]), (0, .75, [FadeIn(an), FadeIn(pa)]), (1, .3, [FadeIn(rt[0][0]), Create(rt[1])]), (1, .7, [FadeIn(rt[0][1:]), rt[0][2][1].animate.set_color(RED)])]
        self.run(s, cues, col=[
            (0, "FAQ: no weighted composite", "sand", 0, .25),
            (1, "pass all: every check passes", "mint", 0, .75),
            (3, "Promptfoo: the same default", "plain", 1, .3),
            (4, "a rate for each check", "violet", 1, .7),
        ])
        self.close(s)

        # 6 · Checks have bugs
        s = "buggy"; self.title(6, "Checks have bugs")
        ck = node("a buggy check", RED, w=2.8, size=24).move_to([LX, 1.4, 0])
        vd = VGroup(node("fail (wrong)", RED, w=2.2, h=0.55, size=20), node("pass (wrong)", RED, w=2.2, h=0.55, size=20)).arrange(RIGHT, buff=0.4).move_to([LX, -0.2, 0])
        aa = VGroup(arr(ck, vd[0]), arr(ck, vd[1]))
        sr = T("fully sure", 22, RED).next_to(vd, DOWN, buff=0.25)
        cues = [(0, .3, [FadeIn(ck)]), (0, .6, [Create(aa), FadeIn(vd)]), (0, .85, [FadeIn(sr)])]
        self.run(s, cues, col=[
            (0, "a check is code", "plain", 0, .2),
            (1, "code can have bugs", "sand", 0, .45),
            (2, "wrong verdicts, fully sure", "danger", 0, .8),
        ])
        self.close(s)

        # 7 · test_checks.py
        s = "tests"; self.title(7, "test_checks.py")
        tf = page("test_checks.py", VIOLET, w=1.5, h=1.8, lines=4).move_to([LX - 2.2, 1.0, 0])
        cs = VGroup(node("good: must pass", GREEN, w=2.8, h=0.6, size=20), node("bad: must fail", RED, w=2.8, h=0.6, size=20), node("tricky", GOLD, w=2.8, h=0.6, size=20)).arrange(DOWN, buff=0.2).move_to([LX + 1.2, 1.0, 0])
        ci = node("CI job: with your unit tests", VIOLET, w=4.4, size=22).move_to([LX, -1.6, 0])
        nm = T("under a second, no model", 20, DIM).next_to(ci, UP, buff=0.15)
        cues = [(0, .2, [FadeIn(tf)]), (0, .45, [FadeIn(cs[0])]), (0, .65, [FadeIn(cs[1])]), (0, .85, [FadeIn(cs[2])]), (1, .3, [FadeIn(nm)]), (1, .75, [FadeIn(ci)])]
        self.run(s, cues, col=[
            (0, "a good one: must pass", "mint", 0, .45),
            (1, "a bad one: must fail", "danger", 0, .65),
            (2, "one tricky case", "sand", 0, .85),
            (4, "under a second, no model", "plain", 1, .3),
            (5, "same CI job as unit tests", "violet", 1, .75),
        ])
        self.close(s)

        # 8 · A constraint gets a test
        s = "rows"; self.title(8, "A constraint gets a test")
        tb = node("payments table: amount > 0", BLUE, w=4.4, size=22).move_to([LX, 2.3, 0])
        r1 = node("amount 30: accepted", GREEN, w=3.0, size=20).move_to([LX - 1.6, 0.8, 0])
        r2 = node("amount -5: rejected", RED, w=3.0, size=20).move_to([LX + 1.6, 0.8, 0])
        mp = VGroup(T("accepted row → good output", 22), T("rejected row → bad output", 22), T("tricky: an amount of 0", 22, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, -1.3, 0])
        cues = [(0, .2, [FadeIn(tb)]), (0, .6, [FadeIn(r1)]), (0, .85, [FadeIn(r2)]), (1, .2, [FadeIn(mp[0])]), (1, .4, [FadeIn(mp[1])]), (1, .8, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "one row: must go in", "mint", 0, .6),
            (1, "one row: must stay out", "danger", 0, .85),
            (3, "accepted row: good output", "violet", 1, .2),
            (4, "rejected row: bad output", "violet", 1, .4),
            (5, "tricky: an amount of 0", "sand", 1, .8),
        ])
        self.close(s)

        # 9 · Run it again on old results
        s = "rerun"; self.title(9, "Run it again on old results")
        sv = page("saved outputs", BLUE, w=1.5, h=1.8, lines=4).move_to([LX - 2.6, 1.0, 0])
        nc = node("a changed check", VIOLET, w=2.0, size=20).move_to([LX, 1.0, 0])
        fl = VGroup(*[Square(0.35, stroke_color=GOLD if i in (2, 5) else DIM, stroke_width=2, fill_color=GOLD, fill_opacity=0.35 if i in (2, 5) else 0) for i in range(8)]).arrange_in_grid(2, 4, buff=0.08).move_to([LX + 2.5, 1.0, 0])
        aa = VGroup(arr(sv[:2], nc), arr(nc, fl))
        ft = T("read the flipped verdicts", 22, GOLD).next_to(fl, DOWN, buff=0.2)
        ev = T("every eval run: saved", 24, GREEN).move_to([LX, -1.6, 0])
        cues = [(0, .2, [FadeIn(sv)]), (0, .5, [GrowArrow(aa[0]), FadeIn(nc)]), (0, .85, [GrowArrow(aa[1]), FadeIn(fl), FadeIn(ft)]), (1, .4, [FadeIn(ev)])]
        self.run(s, cues, col=[
            (0, "checks run on saved outputs", "plain", 0, .2),
            (1, "changed check: run it again", "violet", 0, .5),
            (2, "read the flipped verdicts", "mint", 0, .85),
            (4, "every eval run: saved", "mint", 1, .4),
        ])
        self.close(s)

        # 10 · Hundreds of small checks
        s = "rechat"; self.title(10, "Hundreds of small checks")
        rp = node("reply: “... ID 3f2a9c1e-...”", GOLD, w=4.4, size=22).move_to([LX, 2.2, 0])
        rx = node("one regex", VIOLET, w=2.0, size=22).move_to([LX - 1.4, 0.7, 0])
        fl = node("fail", RED, w=1.4, size=22).move_to([LX + 1.6, 0.7, 0])
        aa = VGroup(arr(rp, rx), arr(rx, fl))
        mn = VGroup(*[RoundedRectangle(corner_radius=0.04, width=0.4, height=0.25, stroke_color=VIOLET, stroke_width=1.5) for _ in range(36)]).arrange_in_grid(3, 12, buff=0.06).move_to([LX, -1.2, 0])
        ml = T("hundreds of small checks", 20, VIOLET).next_to(mn, DOWN, buff=0.15)
        cues = [(0, .4, [FadeIn(rp)]), (1, .2, [GrowArrow(aa[0]), FadeIn(rx)]), (1, .35, [GrowArrow(aa[1]), FadeIn(fl)]), (1, .75, [FadeIn(mn), FadeIn(ml)])]
        self.run(s, cues, col=[
            (0, "CRM: internal IDs", "plain", 0, .35),
            (1, "3f2a9c1e-...", "sand", 0, .55),
            (2, "prompt: never show them", "plain", 0, .85),
            (4, "leaked ID: the reply fails", "mint", 1, .3),
            (5, "hundreds of small checks", "violet", 1, .75),
        ])
        self.close(s)

        # 11 · Grade the end state
        s = "endstate"; self.title(11, "Grade the end state")
        ag = node("an agent", VIOLET, w=1.7, size=22).move_to([LX - 2.6, 1.4, 0])
        tc = VGroup(*[node(f"tool {i}", DIM, w=1.1, h=0.5, size=18) for i in range(1, 4)]).arrange(RIGHT, buff=0.12).move_to([LX + 0.9, 1.4, 0])
        dbt = node("payment row", GREEN, w=2.0, size=22).move_to([LX + 2.4, -0.2, 0])
        aa = VGroup(arr(ag, tc), arr(tc, dbt))
        gl = T("grade the end state: does the row exist?", 22, GREEN).move_to([LX, -1.6, 0])
        fit(gl, 6.6)
        cues = [(0, .3, [FadeIn(ag)]), (0, .55, [GrowArrow(aa[0]), FadeIn(tc)]), (0, .75, [GrowArrow(aa[1]), FadeIn(dbt)]), (1, .3, [FadeIn(gl)])]
        self.run(s, cues, col=[
            (0, "agent: a model that acts", "plain", 0, .3),
            (1, "grade the end state", "violet", 0, .75),
            (3, "the payment row exists?", "mint", 1, .3),
            (4, "call order matters less", "plain", 1, .75),
        ])
        self.close(s)

        # 12 · The moral
        s = "moral"; self.title(12, "The moral")
        rs = VGroup(T("one rule per function, a reason", 24, GREEN), T("combine with pass all", 24, GREEN), T("every check: its own tests", 24, GREEN), T("rerun on old results", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: text traps", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .5, [FadeIn(rs[1])]), (0, .7, [FadeIn(rs[2])]), (0, .9, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "one rule per function", "mint", 0, .15),
            (1, "a reason with every verdict", "mint", 0, .3),
            (2, "combine with pass all", "mint", 0, .5),
            (3, "every check: its own tests", "mint", 0, .7),
            (4, "rerun on old results", "mint", 0, .9),
            (6, "next: text traps", "plain", 1, .4),
        ])
        self.close(s)
