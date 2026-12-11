"""3Blue1Brown-style twin of "One adapter hides the shape of your bot" (w07d7-adapter), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w07d7-adapter.timeline.json manim -r 2560,1440 --fps 30 w07d7-adapter.manim.py Adapter"""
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


class Adapter(Scene):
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

        # 1 · The suite talks through one file
        s = "pickup"; self.title(1, "The suite talks through one file")
        gt = node("the gate: every pull request", RED, w=4.4, size=22).move_to([LX, 2.3, 0])
        bx, ar = chain(["the suite", "bot.py", "your bot"], [VIOLET, GREEN, BLUE], w=1.8, buff=0.75)
        g = VGroup(bx, ar).move_to([LX, 0.8, 0])
        al = T("the adapter", 20, GREEN).next_to(bx[1], DOWN, buff=0.15)
        qq = T("the bot changes. then what?", 24, GOLD).move_to([LX, -1.3, 0])
        cues = [(0, .3, [FadeIn(gt)]), (0, .8, [FadeIn(bx), Create(ar), FadeIn(al)]), (1, .6, [FadeIn(qq)])]
        self.run(s, cues, col=[
            (0, "the gate: every pull request", "plain", 0, .3),
            (1, "one small file: the adapter", "violet", 0, .8),
            (3, "the bot changes. then what?", "sand", 1, .6),
        ])
        self.close(s)

        # 2 · When the bot changes
        s = "breaks"; self.title(2, "When the bot changes")
        bt = node("your bot", BLUE, w=2.0, size=22).move_to([LX - 2.2, 1.2, 0])
        cs = VGroup(*[node(f"check {i}", INK, w=1.6, h=0.5, size=18) for i in range(1, 5)]).arrange(DOWN, buff=0.15).move_to([LX + 1.6, 1.2, 0])
        aa = VGroup(*[arr(bt, c) for c in cs])
        ch = VGroup(T("new search settings", 20, DIM), T("later: an agent", 20, DIM)).arrange(DOWN, buff=0.1).next_to(bt, DOWN, buff=0.3)
        br = T("every check knows the shape: every check breaks", 20, RED).move_to([LX, -1.4, 0])
        fit(br, 6.6)
        cues = [(0, .3, [FadeIn(bt), FadeIn(ch[0])]), (0, .8, [FadeIn(ch[1])]), (1, .4, [FadeIn(cs), Create(aa)]), (1, .8, [cs.animate.set_color(RED), FadeIn(br)])]
        self.run(s, cues, col=[
            (0, "new search settings", "plain", 0, .3),
            (1, "later: an agent", "plain", 0, .8),
            (3, "checks know the bot shape", "sand", 1, .4),
            (4, "every check breaks", "danger", 1, .8),
        ])
        self.close(s)

        # 3 · bot.py: a plain dict
        s = "shape"; self.title(3, "bot.py: a plain dict")
        bt = node("answer(): text + hits", BLUE, w=3.2, size=20).move_to([LX - 1.6, 2.2, 0])
        bp = node("bot.py: ask()", GREEN, w=2.4, size=20).move_to([LX + 2.0, 2.2, 0])
        a1 = arr(bt, bp)
        dc = VGroup(T("{", 30), T("question,", 22, GREEN), T("answer,", 22, GREEN), T("chunks,", 22, GREEN), T("cited", 22, GREEN), T("}", 30)).arrange(RIGHT, buff=0.12).move_to([LX, 0.6, 0])
        fit(dc, 6.0)
        rd = VGroup(node("checks", VIOLET, w=1.6, size=20), node("judge", VIOLET, w=1.6, size=20), node("runner", VIOLET, w=1.6, size=20)).arrange(RIGHT, buff=0.3).move_to([LX, -1.2, 0])
        ra = VGroup(*[Arrow(dc.get_bottom(), r.get_top(), color=DIM, buff=0.1, stroke_width=2) for r in rd])
        cues = [(0, .3, [FadeIn(bt)]), (0, .8, [GrowArrow(a1), FadeIn(bp)]), (1, .3, [FadeIn(dc[:3]), FadeIn(dc[5])]), (1, .45, [FadeIn(dc[3:5])]), (1, .85, [FadeIn(rd), Create(ra)])]
        self.run(s, cues, col=[
            (0, "only bot.py knows the bot", "violet", 0, .3),
            (1, "hits: the chunks found", "plain", 0, .8),
            (3, "keys: question and answer", "mint", 1, .3),
            (4, "keys: chunks and cited", "mint", 1, .45),
            (5, "everyone reads only the dict", "violet", 1, .85),
        ])
        self.close(s)

        # 4 · A travel plug adapter
        s = "plug"; self.title(4, "A travel plug adapter")
        cg = node("charger", VIOLET, w=1.8, size=22).move_to([LX - 2.4, 1.4, 0])
        ad = node("adapter", GREEN, w=1.4, size=22).move_to([LX, 1.4, 0])
        wl = node("the wall", BLUE, w=1.6, size=22).move_to([LX + 2.4, 1.4, 0])
        aa = VGroup(arr(cg, ad), arr(ad, wl))
        mp = VGroup(T("charger = checks, runner", 22, VIOLET), T("wall = your bot", 22, BLUE), T("adapter = bot.py", 22, GREEN)).arrange(DOWN, buff=0.15).move_to([LX, -0.8, 0])
        cues = [(0, .4, [FadeIn(cg)]), (0, .85, [GrowArrow(aa[0]), FadeIn(ad), GrowArrow(aa[1]), FadeIn(wl)]), (1, .2, [FadeIn(mp[0])]), (1, .45, [FadeIn(mp[1])]), (1, .8, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "the charger stays the same", "plain", 0, .4),
            (1, "the adapter fits the wall", "plain", 0, .85),
            (3, "charger: checks, runner", "violet", 1, .2),
            (4, "wall: your bot", "violet", 1, .45),
            (5, "adapter: bot.py", "mint", 1, .8),
        ])
        self.close(s)

        # 5 · Change bot.py only
        s = "changes"; self.title(5, "Change bot.py only")
        hd = node("change bot.py, nothing else", VIOLET, w=4.4, size=22).move_to([LX, 2.4, 0])
        tb = table([["the bot changes", "in bot.py"], ["new name for answer()", "the import"], ["new hit keys", "chunk_id()"], ["returns cited IDs", "fill cited; no [n] parse"]], size=22).move_to([LX, 0.2, 0])
        fit(tb, 6.6)
        cues = [(0, .3, [FadeIn(hd)]), (0, .85, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (1, .3, [FadeIn(tb[0][2])]), (1, .65, [FadeIn(tb[0][3])])]
        self.run(s, cues, col=[
            (0, "change bot.py, nothing else", "violet", 0, .3),
            (1, "new name? change the import", "plain", 0, .85),
            (2, "new hit keys? chunk_id()", "plain", 1, .3),
            (3, "cited IDs? fill cited", "plain", 1, .65),
            (4, "no [n] parse needed", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · One question to check
        s = "smoke"; self.title(6, "One question to check")
        q = node("ask(“when does AutoPay run?”)", VIOLET, w=4.8, size=20).move_to([LX, 2.2, 0])
        dc = VGroup(T("chunks: [real chunk names]", 22, GREEN), T("cited: [real chunk names]", 22, GREEN)).arrange(DOWN, buff=0.2, aligned_edge=LEFT).move_to([LX, 0.6, 0])
        ok = T("the suite works as before", 22, DIM).move_to([LX, -1.0, 0])
        cues = [(0, .4, [FadeIn(q)]), (1, .3, [FadeIn(dc[0])]), (1, .5, [FadeIn(dc[1])]), (1, .85, [FadeIn(ok)])]
        self.run(s, cues, col=[
            (0, "after any change: one question", "violet", 0, .4),
            (2, "real chunk names in chunks", "mint", 1, .3),
            (3, "real chunk names in cited", "mint", 1, .5),
            (4, "the suite works as before", "plain", 1, .85),
        ])
        self.close(s)

        # 7 · Two of three
        s = "flip"; self.title(7, "Two of three")
        cs = node("one case", INK, w=1.6, size=22).move_to([LX - 2.6, 1.6, 0])
        rs = VGroup(node("pass", GREEN, w=1.2, h=0.5, size=20), node("fail", RED, w=1.2, h=0.5, size=20), node("pass", GREEN, w=1.2, h=0.5, size=20)).arrange(RIGHT, buff=0.2).move_to([LX + 1.0, 1.6, 0])
        aa = arr(cs, rs)
        f2 = T("a flip: 2/3", 24, GOLD).next_to(rs, DOWN, buff=0.25)
        lk = T("look, even at a fine rate", 22, VIOLET).move_to([LX, -0.3, 0])
        wr = T("a flip now: a wrong answer for one customer later", 20, RED).move_to([LX, -1.3, 0])
        fit(wr, 6.6)
        cues = [(0, .3, [FadeIn(cs), GrowArrow(aa), FadeIn(rs)]), (0, .8, [FadeIn(f2)]), (1, .3, [FadeIn(lk)]), (1, .8, [FadeIn(wr)])]
        self.run(s, cues, col=[
            (0, "ask() three times a case", "plain", 0, .3),
            (1, "a flip shows as 2/3", "sand", 0, .8),
            (3, "look, even at a fine rate", "violet", 1, .3),
            (4, "a flip: a wrong answer later", "danger", 1, .8),
        ])
        self.close(s)

        # 8 · Must-pass tags
        s = "tags"; self.title(8, "Must-pass tags")
        tg = VGroup(node("pii: personal data", GOLD, w=3.0, size=20), node("adversarial: a trick", GOLD, w=3.0, size=20)).arrange(RIGHT, buff=0.4).move_to([LX, 2.2, 0])
        bl = T("these two block, at any rate", 22, VIOLET).next_to(tg, DOWN, buff=0.2)
        bx, ar = chain(["1 fail", "exit code 1", "CI: no merge"], [RED, RED, GREEN], w=1.8, buff=0.6)
        g = VGroup(bx, ar).move_to([LX, -0.6, 0])
        cues = [(0, .2, [FadeIn(bl)]), (0, .5, [FadeIn(tg[0])]), (0, .85, [FadeIn(tg[1])]), (1, .4, [FadeIn(bx[:2]), Create(ar[0])]), (1, .8, [Create(ar[1]), FadeIn(bx[2])])]
        self.run(s, cues, col=[
            (0, "two tags block, any rate", "violet", 0, .2),
            (1, "pii: personal data", "plain", 0, .5),
            (2, "adversarial: tries a trick", "plain", 0, .85),
            (4, "one fail: exit code 1", "danger", 1, .4),
            (5, "CI stops the merge", "mint", 1, .8),
        ])
        self.close(s)

        # 9 · The margin
        s = "margin"; self.title(9, "The margin")
        nl = NumberLine(x_range=[50, 100, 10], length=5.6, color=DIM, include_numbers=True, font_size=20).move_to([LX, 1.4, 0])
        iv = Line(nl.n2p(63), nl.n2p(97), color=GOLD, stroke_width=10, stroke_opacity=0.5)
        md = Dot(nl.n2p(80), color=GOLD, radius=0.1)
        il = T("21 cases at 80%: about ±17", 22, GOLD).next_to(nl, UP, buff=0.35)
        nl2 = nl.copy().move_to([LX, -0.6, 0])
        i1 = Line(nl2.n2p(63), nl2.n2p(97), color=BLUE, stroke_width=10, stroke_opacity=0.5).shift(UP * 0.12)
        i2 = Line(nl2.n2p(68), nl2.n2p(100), color=VIOLET, stroke_width=10, stroke_opacity=0.5).shift(DOWN * 0.12)
        ov = T("intervals overlap: no telling apart", 22, RED).next_to(nl2, DOWN, buff=0.4)
        qd = T("Quarkus LangChain4j docs", 18, DIM).next_to(nl2, UP, buff=0.3)
        cues = [(0, .25, [Create(nl)]), (0, .8, [GrowFromCenter(iv), FadeIn(md), FadeIn(il)]), (1, .25, [FadeIn(qd), FadeIn(nl2)]), (1, .6, [GrowFromCenter(i1), GrowFromCenter(i2)]), (1, .8, [FadeIn(ov)])]
        self.run(s, cues, col=[
            (0, "the margin of error", "violet", 0, .25),
            (1, "21 cases at 80%: ±17", "sand", 0, .8),
            (3, "Quarkus LangChain4j docs", "plain", 1, .25),
            (4, "overlap: no telling apart", "danger", 1, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        rs = VGroup(T("the bot shape: one file", 24, GREEN), T("the suite: a plain dict", 24, GREEN), T("read the flips", 24, GREEN), T("respect the margin", 24, GREEN)).arrange(DOWN, buff=0.2).move_to([LX, 0.8, 0])
        nx = T("next: read the scorecard", 26).move_to([LX, -1.8, 0])
        cues = [(0, .2, [FadeIn(rs[0])]), (0, .45, [FadeIn(rs[1])]), (0, .65, [FadeIn(rs[2])]), (0, .85, [FadeIn(rs[3])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "the bot shape: one file", "mint", 0, .2),
            (1, "the suite: a plain dict", "mint", 0, .45),
            (2, "read the flips", "mint", 0, .65),
            (3, "respect the margin", "mint", 0, .85),
            (5, "next: read the scorecard", "plain", 1, .4),
        ])
        self.close(s)
