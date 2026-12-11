"""3Blue1Brown-style twin of "The chat model as reranker" (w06d2-llm), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d2-llm.timeline.json manim -r 2560,1440 --fps 30 w06d2-llm.manim.py ChatReranker"""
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


class ChatReranker(Scene):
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

        # 1 · No extra model
        s = "pickup"; self.title(1, "No extra model")
        ms = VGroup(node("rent a reranker", GOLD, w=3.0), node("run a reranker", GOLD, w=3.0)).arrange(DOWN, buff=0.4).move_to([LX - 1.6, 1.0, 0])
        cm = node("the chat model", VIOLET, w=3.0).move_to([LX + 1.6, -1.2, 0])
        gr = T("grades the passages", 26, GREEN).next_to(cm, DOWN, buff=0.3)
        cues = [(0, .1, [FadeIn(ms)]), (0, .5, [FadeIn(cm), ms.animate.set_opacity(0.35)]), (0, .8, [FadeIn(gr)])]
        self.run(s, cues, col=[
            (0, "every reranker: one more model", "plain", 0, .2),
            (1, "or: ask the chat model", "violet", 0, .55),
            (2, "it grades the passages", "mint", 0, .85),
        ])
        self.close(s)

        # 2 · Pointwise and listwise
        s = "styles"; self.title(2, "Pointwise and listwise")
        ps = VGroup(*[node(f"passage {i}", BLUE, w=2.0, h=0.6, size=24) for i in range(1, 4)]).arrange(DOWN, buff=0.2).move_to([LX - 2.0, 1.3, 0])
        scs = VGroup(*[T(f"{v} / 10", 26, GOLD).next_to(p, RIGHT, buff=0.6) for v, p in zip([7, 2, 9], ps)])
        pl = T("pointwise", 28, VIOLET).next_to(ps, UP, buff=0.2)
        one = RoundedRectangle(corner_radius=0.15, width=2.6, height=1.6, color=VIOLET).move_to([LX - 2.0, -1.8, 0])
        ins = VGroup(*[Line(LEFT * 0.9, RIGHT * 0.9, color=BLUE, stroke_width=3) for _ in range(3)]).arrange(DOWN, buff=0.3).move_to(one)
        ll = T("listwise: one prompt", 26, VIOLET).next_to(one, UP, buff=0.15)
        order = T("3 > 1 > 2", 34, GREEN).next_to(one, RIGHT, buff=1.0)
        cues = [(0, .2, [FadeIn(pl), FadeIn(ps)]), (0, .7, [LaggedStart(*[FadeIn(s) for s in scs], lag_ratio=0.3)], 1.0),
                (1, .2, [FadeIn(one), FadeIn(ins), FadeIn(ll)]), (1, .7, [Write(order)])]
        self.run(s, cues, col=[
            (0, "pointwise: one at a time", "violet", 0, .3),
            (1, "a score, 0 to 10", "plain", 0, .75),
            (3, "listwise: all in one prompt", "violet", 1, .3),
            (4, "the model returns an order", "plain", 1, .75),
        ])
        self.close(s)

        # 3 · A reply in JSON
        s = "code"; self.title(3, "A reply in JSON")
        js = VGroup(T("{", 30, INK), T("“p1”: 7,", 28, GOLD), T("“p2”: 2,", 28, GOLD), T("“p3”: 9", 28, GOLD), T("}", 30, INK)).arrange(DOWN, aligned_edge=LEFT, buff=0.1)
        js[1:4].shift(RIGHT * 0.4)
        jb = VGroup(SurroundingRectangle(js, color=DIM, buff=0.25, corner_radius=0.1), js).move_to([LX - 1.8, 1.0, 0])
        jl = T("one call, JSON by passage id", 24, DIM).next_to(jb, DOWN, buff=0.2)
        bad = T("{“p1”: 7, “p2”", 28, RED).move_to([LX + 1.8, 1.4, 0])
        x = Cross(bad, stroke_color=RED, stroke_width=4)
        fb = node("keep the hybrid order", GREEN, w=3.6, size=26).move_to([LX + 1.0, -1.4, 0])
        a = arr(bad, fb)
        ok = T("the answer still goes out", 26, GREEN).next_to(fb, DOWN, buff=0.3)
        cues = [(0, .2, [FadeIn(jb)]), (0, .5, [FadeIn(jl)]), (1, .2, [FadeIn(bad)]), (1, .35, [Create(x)]), (1, .6, [GrowArrow(a), FadeIn(fb)]), (1, .85, [FadeIn(ok)])]
        self.run(s, cues, col=[
            (0, "pointwise, in one call", "violet", 0, .2),
            (1, "JSON keyed by passage id", "plain", 0, .5),
            (2, "easy to start, and slow", "sand", 0, .85),
            (4, "parse it with care", "danger", 1, .25),
            (5, "no parse: keep hybrid order", "mint", 1, .65),
            (6, "the answer still goes out", "mint", 1, .9),
        ])
        self.close(s)

        # 4 · A small gain, a big bill
        s = "study"; self.title(4, "A small gain, a big bill")
        sc = bars([1.0, 1.04], ["cross-encoder", "chat model"], [BLUE, VIOLET], h=2.4, w=1.1, gap=1.4, size=24, vmax=1.04, vals_txt=["", "slightly better"]).move_to([LX - 1.2, 0.6, 0])
        cs = T("9x the cost", 32, RED).move_to([LX + 2.2, 1.4, 0])
        lt = T("35x the latency", 32, RED).next_to(cs, DOWN, buff=0.35)
        src = T("ZeroEntropy, a vendor study", 24, DIM).move_to([LX, 2.6, 0])
        runs = VGroup(*[node(f"run {i}", GOLD, w=1.5, h=0.6, size=24) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.4).move_to([LX, -2.0, 0])
        runs.add(T("one passage, a different score each run", 24, GOLD).next_to(runs, UP, buff=0.2))
        tz = T("temperature 0", 24, DIM).next_to(runs, DOWN, buff=0.2)
        cues = [(0, .1, [FadeIn(src)]), (0, .35, [Create(sc[3]), GrowFromEdge(sc[0][0], DOWN), GrowFromEdge(sc[0][1], DOWN), FadeIn(sc[1]), FadeIn(sc[2])]),
                (0, .65, [FadeIn(cs)]), (0, .88, [FadeIn(lt)]), (1, .3, [LaggedStart(*[FadeIn(r) for r in runs], lag_ratio=0.3), FadeIn(tz)], 1.0)]
        self.run(s, cues, col=[
            (0, "ZeroEntropy, a vendor study", "plain", 0, .15),
            (1, "chat model: slightly better", "mint", 0, .4),
            (2, "9x the cost", "danger", 0, .7),
            (3, "35x the latency", "danger", 0, .9),
            (5, "scores vary between runs", "sand", 1, .4),
            (6, "even at temperature 0", "sand", 1, .8),
        ])
        self.close(s)

        # 5 · A real story in three acts
        s = "fin"; self.title(5, "A real story in three acts")
        f = node("Fin, at Intercom", INK, w=3.0).move_to([LX, 2.2, 0])
        a1 = VGroup(T("act 1", 26, DIM), node("Cohere Rerank 3.5", GOLD, w=3.2, size=24), T("costly", 26, RED)).arrange(RIGHT, buff=0.35).move_to([LX, 0.8, 0])
        a2 = VGroup(T("act 2", 26, DIM), node("a chat model reranks", VIOLET, w=3.4, size=24), T("better", 26, GREEN)).arrange(RIGHT, buff=0.35).move_to([LX, -0.5, 0])
        fit(a1, 6.8); fit(a2, 6.8)
        nl = NumberLine(x_range=[0, 5, 1], length=5.0, color=DIM).move_to([LX, -2.2, 0])
        nlab = VGroup(T("0 s", 22).next_to(nl.n2p(0), DOWN), T("5 s", 22).next_to(nl.n2p(5), DOWN))
        d = Dot(nl.n2p(5), color=RED, radius=0.12)
        dl = T("+5 s", 24, RED).next_to(d, UP, buff=0.15)
        cues = [(0, .1, [FadeIn(f)]), (0, .3, [FadeIn(a1[:2])]), (0, .75, [FadeIn(a1[2])]), (1, .15, [FadeIn(a2[:2])]), (1, .35, [FadeIn(a2[2])]),
                (1, .55, [Create(nl), FadeIn(nlab), FadeIn(d), FadeIn(dl)]), (1, .85, [d.animate.move_to(nl.n2p(0.9)).set_color(GREEN), dl.animate.become(T("0.9 s", 24, GREEN).next_to(nl.n2p(0.9), UP, buff=0.27))], 1.0)]
        self.run(s, cues, col=[
            (0, "act 1: rent a reranker", "violet", 0, .3),
            (1, "Cohere Rerank 3.5: costly", "sand", 0, .75),
            (3, "act 2: a chat model reranks", "violet", 1, .15),
            (4, "better answers", "mint", 1, .35),
            (5, "at first: about +5 s", "danger", 1, .55),
            (6, "tuned to about 0.9 s", "mint", 1, .85),
        ])
        self.close(s)

        # 6 · The chat model as teacher
        s = "teacher"; self.title(6, "The chat model as teacher")
        sr, ck, jr = person(VIOLET, label="senior"), page("checklist", GOLD, w=1.0, h=1.3, lines=3), person(GREEN, label="junior")
        VGroup(sr, ck, jr).arrange(RIGHT, buff=1.4).move_to([LX, 1.0, 0])
        aa = VGroup(arr(sr[:2], ck[0]), arr(ck[0], jr[:2]))
        s1 = T("slow, and good", 24, DIM).next_to(sr, DOWN, buff=0.15)
        s2 = T("applies it fast", 24, DIM).next_to(jr, DOWN, buff=0.15)
        mp = VGroup(T("senior → the chat model", 26, VIOLET), T("checklist → its scores", 26, VIOLET), T("junior → a small cross-encoder", 26, VIOLET)).arrange(DOWN, buff=0.15).move_to([LX, -1.9, 0])
        cues = [(0, .1, [FadeIn(sr)]), (0, .4, [FadeIn(s1), GrowArrow(aa[0]), FadeIn(ck)]), (0, .75, [GrowArrow(aa[1]), FadeIn(jr), FadeIn(s2)]),
                (1, .2, [FadeIn(mp[0])]), (1, .45, [FadeIn(mp[1])]), (1, .75, [FadeIn(mp[2])])]
        self.run(s, cues, col=[
            (0, "act 3: the model teaches", "violet", 0, .15),
            (1, "senior: slow and good", "plain", 0, .45),
            (2, "junior: applies it fast", "plain", 0, .85),
            (4, "senior: the chat model", "violet", 1, .2),
            (5, "checklist: its scores", "violet", 1, .45),
            (6, "junior: trained on them", "violet", 1, .8),
        ])
        self.close(s)

        # 7 · The student wins
        s = "result"; self.title(7, "The student wins")
        b = bars([0.570, 0.665], ["Cohere", "trained model"], [GOLD, GREEN], h=3.0, w=1.3, gap=1.6, size=26, vmax=0.7, fmt="{:.3f}").move_to([LX, 0.6, 0])
        nd = T("NDCG@10, offline", 26, DIM).next_to(b, UP, buff=0.3)
        cs = T("about 80% cheaper, same 150 ms", 28, GREEN).move_to([LX, -2.0, 0])
        src = T("numbers from Intercom", 22, DIM).next_to(cs, DOWN, buff=0.2)
        cues = [(0, .2, [FadeIn(nd), Create(b[3]), GrowFromEdge(b[0][0], DOWN), FadeIn(b[1][0]), FadeIn(b[2][0])]), (0, .8, [GrowFromEdge(b[0][1], DOWN), FadeIn(b[1][1]), FadeIn(b[2][1])]),
                (1, .35, [FadeIn(cs)]), (1, .8, [FadeIn(src)])]
        self.run(s, cues, col=[
            (0, "it beat Cohere offline", "mint", 0, .2),
            (1, "NDCG@10: a ranking score", "plain", 0, .45),
            (2, "0.570 to 0.665", "mint", 0, .85),
            (4, "about 80% cheaper", "mint", 1, .3),
            (5, "same 150 ms", "plain", 1, .55),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        cm = node("chat model", VIOLET, w=2.6)
        rr = T("reranks", 26, GREEN)
        tc = T("teaches a small reranker", 26, GREEN)
        VGroup(rr, tc).arrange(DOWN, buff=0.4, aligned_edge=LEFT)
        g = VGroup(cm, VGroup(rr, tc)).arrange(RIGHT, buff=0.6).move_to([LX, 1.4, 0])
        w = VGroup(T("measure the latency", 26, GOLD), T("parse with care", 26, GOLD)).arrange(RIGHT, buff=0.8).move_to([LX, -0.6, 0])
        nx = T("next: pool, price, and when it helps", 26, INK).move_to([LX, -2.4, 0])
        cues = [(0, .1, [FadeIn(cm), FadeIn(rr)]), (0, .4, [FadeIn(tc)]), (0, .7, [FadeIn(w)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "a chat model can rerank", "mint", 0, .2),
            (1, "and teach a small reranker", "violet", 0, .45),
            (2, "measure the latency", "sand", 0, .7),
            (3, "parse with care", "sand", 0, .9),
            (5, "next: pool, price, when", "plain", 1, .4),
        ])
        self.close(s)
