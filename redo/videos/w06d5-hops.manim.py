"""3Blue1Brown-style twin of "Multi-hop questions and agentic search" (w06d5-hops), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d5-hops.timeline.json manim -r 2560,1440 --fps 30 w06d5-hops.manim.py MultiHop"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"$\sim$", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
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


class MultiHop(Scene):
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

        # 1 · Two facts at once
        s = "pickup"; self.title(1, "Two facts at once")
        one = node("missing or stale: one fact", GOLD, w=4.6, size=26).move_to([LX, 2.0, 0])
        q = VGroup(T("“My AutoPay came back with R01.", 28, VIOLET), T("Will AutoPay still run next month?”", 28, VIOLET)).arrange(DOWN, buff=0.12).move_to([LX, 0.0, 0])
        fit(q, 6.8)
        cues = [(0, .2, [FadeIn(one)]), (1, .3, [FadeIn(q[0])]), (1, .7, [FadeIn(q[1])])]
        self.run(s, cues, col=[
            (0, "missing, stale: one fact", "plain", 0, .3),
            (1, "some need two facts", "violet", 0, .75),
            (3, "“AutoPay came back with R01”", "plain", 1, .35),
            (4, "“will it run next month?”", "plain", 1, .75),
        ])
        self.close(s)

        # 2 · Two hops
        s = "hops"; self.title(2, "Two hops")
        q = node("the question", VIOLET, w=2.6).move_to([LX - 2.0, 0.4, 0])
        h1 = node("hop 1: R01 means ...", BLUE, w=3.4, size=24).move_to([LX + 1.6, 1.4, 0])
        h2 = node("hop 2: a return pauses AutoPay", BLUE, w=3.4, size=22).move_to([LX + 1.6, -0.6, 0])
        fit(VGroup(q, h1, h2), 6.8)
        aa = VGroup(arr(q, h1), arr(q, h2))
        nm = T("multi-hop: 2 or more chunks", 28, VIOLET).move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(q), FadeIn(nm)]), (0, .5, [GrowArrow(aa[0]), FadeIn(h1)]), (0, .8, [GrowArrow(aa[1]), FadeIn(h2)])]
        self.run(s, cues, col=[
            (0, "multi-hop: 2+ chunks", "violet", 0, .25),
            (1, "hop 1: what R01 means", "plain", 0, .55),
            (2, "hop 2: a return pauses AutoPay", "plain", 0, .85),
        ])
        self.close(s)

        # 3 · One hop falls out
        s = "rank"; self.title(3, "One hop falls out")
        tb = table([["rank", "chunk (BM25)"], ["1", "autopay.md"], ["2", "autopay.md"], ["3", "late-fees.md"], ["4", "return codes file"], ["5", "the R01 chunk"]], size=26).move_to([LX, 0.6, 0])
        cut = DashedLine(LEFT * 3, RIGHT * 3, color=RED).move_to([LX, (tb[0][4].get_bottom()[1] + tb[0][5].get_top()[1]) / 2, 0])
        cl = T("top 4: what the model sees", 22, RED).next_to(cut, RIGHT, buff=0.1).shift(LEFT * 2.6 + UP * 0.2)
        cues = [(0, .3, [FadeIn(tb[0][:4]), Create(tb[1])]), (1, .3, [FadeIn(tb[0][4])]), (1, .6, [FadeIn(tb[0][5]), tb[0][5].animate.set_color(RED)]), (1, .85, [Create(cut)])]
        self.run(s, cues, col=[
            (0, "each chunk vs whole question", "plain", 0, .3),
            (1, "one hop can fall out", "danger", 0, .8),
            (3, "return codes file: rank 4", "sand", 1, .3),
            (4, "the R01 chunk: rank 5", "danger", 1, .6),
            (5, "the model sees the top 4", "danger", 1, .9),
        ])
        self.close(s)

        # 4 · Wider, or split it
        s = "fixes"; self.title(4, "Wider, or split it")
        q1 = VGroup(T("quick: raise k a little", 26, GOLD), T("or retrieve wide, then rerank", 26, GOLD)).arrange(DOWN, buff=0.15).move_to([LX, 2.1, 0])
        q = node("question", VIOLET, w=2.0).move_to([LX - 2.4, -0.6, 0])
        sq = VGroup(node("sub-question 1", BLUE, w=2.4, h=0.6, size=22), node("sub-question 2", BLUE, w=2.4, h=0.6, size=22)).arrange(DOWN, buff=0.4).move_to([LX + 0.3, -0.6, 0])
        an = node("answer", GREEN, w=1.6).move_to([LX + 2.7, -0.6, 0])
        aa = VGroup(arr(q, sq[0]), arr(q, sq[1]), arr(sq[0], an), arr(sq[1], an))
        dl = T("better: decompose", 26, GREEN).move_to([LX, 0.8, 0])
        cues = [(0, .2, [FadeIn(q1[0])]), (0, .5, [FadeIn(q1[1])]), (0, .85, [FadeIn(dl)]), (1, .2, [FadeIn(q), Create(aa[:2]), FadeIn(sq)]), (1, .8, [Create(aa[2:]), FadeIn(an)])]
        self.run(s, cues, col=[
            (0, "quick fix: raise k a little", "sand", 0, .25),
            (1, "or retrieve wide, rerank", "sand", 0, .55),
            (2, "better fix: decompose", "mint", 0, .85),
            (4, "split into sub-questions", "violet", 1, .2),
            (5, "retrieve for each one", "violet", 1, .5),
            (6, "answer with all the chunks", "mint", 1, .85),
        ])
        self.close(s)

        # 5 · Two shops, one dinner
        s = "trips"; self.title(5, "Two shops, one dinner")
        ch = person(GOLD, label="the chef").move_to([LX - 2.6, 0.6, 0])
        bk = node("bakery: bread", BLUE, w=2.6, size=24).move_to([LX + 1.4, 1.6, 0])
        mk = node("market: fish", BLUE, w=2.6, size=24).move_to([LX + 1.4, -0.4, 0])
        aa = VGroup(arr(ch[:2], bk), arr(ch[:2], mk))
        mp = T("dinner → question, shop → hop, trip → sub-question", 22, VIOLET).move_to([LX, -2.2, 0])
        fit(mp, 6.8)
        cues = [(0, .2, [FadeIn(ch), FadeIn(bk), FadeIn(mk)]), (0, .5, [GrowArrow(aa[0])]), (0, .85, [GrowArrow(aa[1])]), (1, .4, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "bread and fish: two shops", "plain", 0, .3),
            (1, "one trip: half a meal", "danger", 0, .6),
            (2, "so: two trips", "mint", 0, .9),
            (4, "dinner: the question", "violet", 1, .25),
            (5, "each shop: one hop", "violet", 1, .45),
            (6, "each trip: a sub-question", "violet", 1, .65),
            (7, "each hop: its own chance", "mint", 1, .9),
        ])
        self.close(s)

        # 6 · An agent
        s = "agent"; self.title(6, "An agent")
        lp = VGroup(node("look up", BLUE, w=2.0), node("decide next", VIOLET, w=2.2)).arrange(RIGHT, buff=1.2).move_to([LX, 0.6, 0])
        c1 = CurvedArrow(lp[0].get_top(), lp[1].get_top(), angle=-PI / 2, color=DIM)
        c2 = CurvedArrow(lp[1].get_bottom(), lp[0].get_bottom(), angle=-PI / 2, color=DIM)
        cues = [(0, .2, [FadeIn(lp[0])]), (0, .5, [Create(c1), FadeIn(lp[1])]), (0, .75, [Create(c2)])]
        self.run(s, cues, col=[
            (0, "longer chains: an agent", "violet", 0, .2),
            (1, "look up, then decide", "plain", 0, .55),
            (2, "what to look up next", "plain", 0, .85),
        ])
        self.close(s)

        # 7 · Mixed evidence
        s = "evidence"; self.title(7, "Mixed evidence")
        tb = table([["who", "found"], ["Claude Code", "grep agent: “by a lot”, “just vibes”"], ["Cursor", "+12.5% accuracy with semantic search"],
                    ["", "grep + semantic: best"], ["LlamaIndex", "5 long PDFs: agent, slower"], ["", "100 to 1,000 docs: RAG"]], size=24).move_to([LX, 0.4, 0])
        fit(tb, 6.8)
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .3, [FadeIn(tb[0][1])]), (1, .4, [FadeIn(tb[0][2])]), (1, .8, [FadeIn(tb[0][3])]), (2, .3, [FadeIn(tb[0][4])]), (2, .75, [FadeIn(tb[0][5])])]
        self.run(s, cues, col=[
            (0, "Claude Code: dropped vectors", "plain", 0, .2),
            (1, "agentic search with grep", "plain", 0, .4),
            (2, "“by a lot”, and “just vibes”", "sand", 0, .8),
            (3, "Cursor: +12.5% accuracy", "mint", 1, .45),
            (4, "grep + semantic: best", "mint", 1, .85),
            (6, "5 long PDFs: agent wins", "plain", 2, .3),
            (7, "100 to 1,000 docs: RAG wins", "plain", 2, .75),
        ])
        self.close(s)

        # 8 · Which one, when
        s = "choose"; self.title(8, "Which one, when")
        ag = VGroup(T("agents", 30, VIOLET), T("small, fast-changing", 24), T("background work", 24)).arrange(DOWN, buff=0.15)
        rg = VGroup(T("RAG", 30, BLUE), T("large collections", 24), T("real-time chat", 24)).arrange(DOWN, buff=0.15)
        VGroup(ag, rg).arrange(RIGHT, buff=1.6).move_to([LX, 1.2, 0])
        cb = node("retrieval as a tool the agent calls", GREEN, w=5.6, size=24).move_to([LX, -1.4, 0])
        cues = [(0, .2, [FadeIn(ag)]), (0, .7, [FadeIn(rg)]), (1, .4, [FadeIn(cb)])]
        self.run(s, cues, col=[
            (0, "agents: small, fast-changing", "violet", 0, .25),
            (1, "and background work", "plain", 0, .45),
            (2, "RAG: large collections", "violet", 0, .7),
            (3, "and real-time chat", "plain", 0, .9),
            (5, "many systems combine them", "mint", 1, .5),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        rs = VGroup(node("retrieve wider", INK, w=2.4, size=24), node("decompose", VIOLET, w=2.4, size=24), node("an agent", INK, w=2.4, size=24)).arrange(RIGHT, buff=0.2).move_to([LX, 1.6, 0])
        fit(rs, 6.8)
        ms = T("mixed evidence: measure on your data", 26, GREEN).move_to([LX, 0.0, 0])
        nx = T("next: the wrong person", 26, INK).move_to([LX, -1.8, 0])
        cues = [(0, .15, [FadeIn(rs[0])]), (0, .35, [FadeIn(rs[1])]), (0, .55, [FadeIn(rs[2])]), (0, .85, [FadeIn(ms)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "retrieve wider", "plain", 0, .2),
            (1, "decompose", "violet", 0, .4),
            (2, "or use an agent", "plain", 0, .6),
            (3, "mixed evidence: measure", "mint", 0, .85),
            (5, "next: the wrong person", "plain", 1, .4),
        ])
        self.close(s)
