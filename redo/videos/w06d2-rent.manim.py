"""3Blue1Brown-style twin of "Hosted and open rerankers" (w06d2-rent), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d2-rent.timeline.json manim -r 2560,1440 --fps 30 w06d2-rent.manim.py RentRerankers"""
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


class RentRerankers(Scene):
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

    def at(self, sid, k, frac, rt):  # cue time of a fraction of line k, so that every cue ends 1.6 s before the scene ends
        ln = SC[sid]["lines"][k]
        return min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.6 - rt)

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
        rows, end = {}, SC[sid]["end"] - 1.6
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

        # 1 · Rent a reranker
        s = "pickup"; self.title(1, "Rent a reranker")
        mac = node("your Mac: small cross-encoder", GREEN, w=4.8, size=26).move_to([LX, 1.2, 0])
        api = node("rent one from a vendor", VIOLET, w=4.8, size=26).move_to([LX, -0.6, 0])
        cues = [(0, .1, [FadeIn(mac)]), (0, .5, [FadeIn(api)])]
        self.run(s, cues, col=[
            (0, "the small one: on your Mac", "plain", 0, .2),
            (1, "or rent one from a vendor", "violet", 0, .55),
            (2, "two vendors lead", "sand", 0, .85),
        ])
        self.close(s)

        # 2 · Two vendors
        s = "vendors"; self.title(2, "Two vendors")
        tb = table([["vendor", "models", "price"], ["Cohere", "Rerank 4, Rerank 5 (Pro, Fast)", "check its page"], ["Voyage AI", "rerank-3", "$0.05 / M tokens"],
                    ["Voyage AI", "rerank-3-lite", "$0.02 / M tokens"]], size=24).move_to([LX, 0.6, 0])
        fit(tb, 6.9)
        cues = [(0, .1, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .25, [FadeIn(tb[0][1][:2])]), (0, .85, [FadeIn(tb[0][2][:2]), FadeIn(tb[0][3][:2])]),
                (1, .2, [FadeIn(tb[0][2][2])]), (1, .45, [FadeIn(tb[0][3][2])]), (1, .8, [FadeIn(tb[0][1][2])])]
        self.run(s, cues, col=[
            (0, "Cohere: Rerank 4, Rerank 5", "violet", 0, .25),
            (1, "each: Pro and Fast", "plain", 0, .5),
            (2, "Voyage AI: rerank-3, lite", "violet", 0, .85),
            (4, "rerank-3: $0.05 / M tokens", "sand", 1, .2),
            (5, "lite: $0.02 / M tokens", "sand", 1, .45),
            (6, "Cohere: check its pricing", "plain", 1, .8),
        ])
        self.close(s)

        # 3 · Claims that disagree
        s = "bench"; self.title(3, "Claims that disagree")
        v = node("Voyage: rerank-3 wins", BLUE, w=3.4, size=24)
        c = node("Cohere: Rerank 5 Pro wins", GOLD, w=3.4, size=24)
        VGroup(v, c).arrange(RIGHT, buff=0.3).move_to([LX, 1.8, 0])
        fit(VGroup(v, c), 6.5).move_to([LX, 1.8, 0])
        vs = eq(r"\neq", 54, RED).move_to([LX, 1.8, 0])
        sr = T("self-reported", 28, GOLD).move_to([LX, 0.4, 0])
        y = node("your questions decide", GREEN, w=4.0).move_to([LX, -1.4, 0])
        cues = [(0, .4, [FadeIn(v)]), (0, .8, [FadeIn(c)]), (1, .1, [FadeIn(sr)]), (1, .7, [FadeIn(y)])]
        self.run(s, cues, col=[
            (0, "vendor benchmarks disagree", "danger", 0, .2),
            (1, "Voyage: rerank-3 wins", "plain", 0, .5),
            (2, "Cohere: Rerank 5 Pro wins", "plain", 0, .85),
            (4, "a reason to try a model", "sand", 1, .4),
            (5, "never proof for your data", "violet", 1, .8),
        ])
        self.close(s)

        # 4 · Two signs, one street
        s = "pizza"; self.title(4, "Two signs, one street")
        s1, s2 = node("best pizza in town", GOLD, w=3.2, size=24), node("best pizza in town", GOLD, w=3.2, size=24)
        VGroup(s1, s2).arrange(RIGHT, buff=0.4).move_to([LX, 2.0, 0])
        r1, r2 = T("restaurant 1", 22, DIM).next_to(s1, DOWN, buff=0.15), T("restaurant 2", 22, DIM).next_to(s2, DOWN, buff=0.15)
        you = person(GREEN, label="your taste test").move_to([LX, -0.3, 0])
        mp = VGroup(T("signs → vendor benchmarks", 24, VIOLET), T("taste test → your questions", 24, VIOLET)).arrange(DOWN, buff=0.15).move_to([LX, -2.6, 0])
        cues = [(0, .2, [FadeIn(s1), FadeIn(s2), FadeIn(r1), FadeIn(r2)]), (0, .8, [FadeIn(you)]), (1, .3, [FadeIn(mp[0])]), (1, .8, [FadeIn(mp[1])])]
        self.run(s, cues, col=[
            (0, "two signs: best in town", "plain", 0, .3),
            (1, "true for some judge", "sand", 0, .6),
            (2, "not for your taste", "danger", 0, .9),
            (4, "signs: vendor benchmarks", "violet", 1, .3),
            (5, "the judge: their test set", "violet", 1, .6),
            (6, "taste test: your questions", "violet", 1, .85),
        ])
        self.close(s)

        # 5 · Run your own
        s = "open"; self.title(5, "Run your own")
        sv = node("your own server", GREEN, w=3.4).move_to([LX, 1.4, 0])
        ms = VGroup(node("Qwen3-Reranker", VIOLET, w=3.0, size=24), node("bge-reranker family", VIOLET, w=3.0, size=24)).arrange(RIGHT, buff=0.4).move_to([LX, -0.6, 0])
        aa = VGroup(arr(sv, ms[0]), arr(sv, ms[1]))
        cues = [(0, .15, [FadeIn(sv)]), (0, .5, [FadeIn(ms[0]), Create(aa[0])]), (0, .75, [FadeIn(ms[1]), Create(aa[1])])]
        self.run(s, cues, col=[
            (0, "open models: run them", "violet", 0, .2),
            (1, "Qwen3-Reranker", "plain", 0, .55),
            (2, "the bge-reranker family", "plain", 0, .8),
        ])
        self.close(s)

        # 6 · Not a probability
        s = "scores"; self.title(6, "Not a probability")
        g = Arc(radius=1.6, start_angle=PI, angle=-PI, color=DIM, stroke_width=6).move_to([LX, 0.6, 0])
        nd = Line(g.get_center() + DOWN * 0.8, g.get_center() + DOWN * 0.8 + 1.5 * np.array([np.cos(PI * 0.2), np.sin(PI * 0.2), 0]), color=GOLD, stroke_width=5)
        sv = T("score: 0.8", 32, GOLD).next_to(g, DOWN, buff=0.4)
        no = eq(r"0.8 \neq 80\%\ \text{relevant}", 40, RED).move_to([LX, -2.0, 0])
        cues = [(0, .2, [Create(g), Create(nd), FadeIn(sv)]), (1, .7, [Write(no)])]
        self.run(s, cues, col=[
            (0, "scores are not probabilities", "danger", 0, .5),
            (2, "Cohere: query-dependent", "plain", 1, .3),
            (3, "0.8 is not 80% relevant", "danger", 1, .75),
        ])
        self.close(s)

        # 7 · Calibrate a cutoff
        s = "cutoff"; self.title(7, "Calibrate a cutoff")
        tb = table([["question", "borderline chunk", "score"], ["question 1", "chunk 1", "s1"], ["question 2", "chunk 2", "s2"], ["...", "...", "..."], ["question 40", "chunk 40", "s40"]], size=24).move_to([LX, 1.0, 0])
        avg = eq(r"\text{cutoff} = \text{average score}", 40, GREEN).move_to([LX, -1.8, 0])
        ag = T("new model: do it again", 24, VIOLET).next_to(avg, DOWN, buff=0.25)
        cues = [(0, .4, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1:], lag_ratio=0.2)], 1.0), (1, .1, [Indicate(VGroup(*[r[2] for r in tb[0][1:]]), color=GOLD)]),
                (1, .4, [Write(avg)]), (1, .8, [FadeIn(ag)])]
        self.run(s, cues, col=[
            (0, "Cohere: a cutoff recipe", "violet", 0, .2),
            (1, "30 to 50 typical questions", "plain", 0, .55),
            (2, "each with a borderline chunk", "plain", 0, .85),
            (4, "rerank the pairs", "sand", 1, .15),
            (5, "the average: your cutoff", "mint", 1, .4),
            (6, "new model: do it again", "violet", 1, .8),
        ])
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        r = VGroup(node("rent", VIOLET, w=1.8), node("run", VIOLET, w=1.8)).arrange(RIGHT, buff=0.6).move_to([LX, 1.8, 0])
        t = node("test on your own questions", GREEN, w=4.6, size=26).move_to([LX, 0.3, 0])
        aa = VGroup(arr(r[0], t), arr(r[1], t))
        c = T("calibrate any cutoff yourself", 26, GREEN).move_to([LX, -1.0, 0])
        nx = T("next: the chat model reranks", 26, INK).move_to([LX, -2.5, 0])
        cues = [(0, .1, [FadeIn(r)]), (0, .45, [Create(aa), FadeIn(t)]), (0, .8, [FadeIn(c)]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "rent one, or run one", "plain", 0, .2),
            (1, "test on your own questions", "mint", 0, .5),
            (2, "calibrate your own cutoff", "mint", 0, .85),
            (4, "next: the chat model reranks", "plain", 1, .4),
        ])
        self.close(s)
