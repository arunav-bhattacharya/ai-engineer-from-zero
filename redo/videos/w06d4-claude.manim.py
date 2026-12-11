"""3Blue1Brown-style twin of "Letting Claude cite" (w06d4-claude), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d4-claude.timeline.json manim -r 2560,1440 --fps 30 w06d4-claude.manim.py ClaudeCites"""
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


class ClaudeCites(Scene):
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

        # 1 · Claude cites for you
        s = "pickup"; self.title(1, "Claude cites for you")
        g2 = node("gate 2: your code checks ids", GOLD, w=5.0, size=26).move_to([LX, 1.4, 0])
        cl = node("Claude cites, the API checks", GREEN, w=5.0, size=26).move_to([LX, -0.6, 0])
        a = arr(g2, cl)
        cues = [(0, .1, [FadeIn(g2)]), (0, .5, [GrowArrow(a), FadeIn(cl)])]
        self.run(s, cues, col=[
            (0, "gate 2: in your code", "plain", 0, .2),
            (1, "Claude can cite for you", "violet", 0, .5),
            (2, "the API checks the pointers", "mint", 0, .85),
        ])
        self.close(s)

        # 2 · Content blocks
        s = "block"; self.title(2, "Content blocks")
        msg = VGroup(*[node(t, c, w=1.9, h=0.7, size=24) for t, c in [("text", INK), ("image", BLUE), ("text", INK)]]).arrange(RIGHT, buff=0.25)
        mb = VGroup(SurroundingRectangle(msg, color=DIM, buff=0.25, corner_radius=0.12), msg, T("a message: a list of content blocks", 22, DIM))
        mb[2].next_to(mb[0], UP, buff=0.12)
        mb.move_to([LX, 1.6, 0])
        sr = VGroup(*[node("search_result", VIOLET, w=2.6, h=0.6, size=22) for _ in range(3)]).arrange(DOWN, buff=0.15).move_to([LX - 1.8, -1.4, 0])
        cl = node("Claude", GREEN, w=1.6).move_to([LX + 1.0, -1.4, 0])
        ct = T("citations", 24, GREEN).move_to([LX + 2.6, -1.4, 0])
        aa = VGroup(*[arr(x, cl) for x in sr], arr(cl, ct))
        cues = [(0, .2, [FadeIn(mb)]), (1, .2, [FadeIn(sr)]), (1, .5, [Create(aa), FadeIn(cl), FadeIn(ct)])]
        self.run(s, cues, col=[
            (0, "a message: content blocks", "violet", 0, .3),
            (1, "typed: text, image, ...", "plain", 0, .75),
            (3, "each chunk: search_result", "violet", 1, .25),
            (4, "citations point back to it", "mint", 1, .6),
            (5, "rag/claude_cite.py", "plain", 1, .85),
        ])
        self.close(s)

        # 3 · Your chunk id as the source
        s = "source"; self.title(3, "Your chunk id as the source")
        code = VGroup(T('<tt>{"type": "search_result",</tt>', 24), T('<tt> "source": "autopay.md#2",</tt>', 24, VIOLET), T('<tt> "title": "AutoPay",</tt>', 24),
                      T('<tt> "content": [{"type": "text", "text": ...}],</tt>', 24, INK), T('<tt> "citations": {"enabled": true}}</tt>', 24, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        cb = VGroup(SurroundingRectangle(code, color=DIM, buff=0.25, corner_radius=0.1), code)
        fit(cb, 6.8).move_to([LX, 0.4, 0])
        note = T("any stable string: your chunk id", 24, VIOLET).next_to(cb, DOWN, buff=0.3)
        cues = [(0, .1, [FadeIn(cb[0]), FadeIn(code[0]), FadeIn(code[2])]), (0, .3, [FadeIn(code[1])]), (0, .75, [FadeIn(note)]), (1, .3, [FadeIn(code[3])]), (1, .75, [FadeIn(code[4])])]
        self.run(s, cues, col=[
            (0, "source = your chunk id", "violet", 0, .3),
            (1, "docs: any stable string", "plain", 0, .75),
            (3, "content: a text block", "violet", 1, .3),
            (4, "citations: enabled", "mint", 1, .75),
        ])
        self.close(s)

        # 4 · Read the citations
        s = "read"; self.title(4, "Read the citations")
        rp = VGroup(T("text block: “AutoPay runs 2 days before ...”", 24, INK), T("citations:", 24, DIM), T('<tt>  type: search_result_location</tt>', 22, DIM),
                    T('<tt>  source: autopay.md#2</tt>', 22, VIOLET), T('<tt>  cited_text: "AutoPay runs ..."</tt>', 22, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.12)
        rb = VGroup(SurroundingRectangle(rp, color=DIM, buff=0.25, corner_radius=0.1), rp)
        fit(rb, 6.8).move_to([LX, 0.8, 0])
        lk = T("source → a lookup in your app", 24, GREEN).move_to([LX, -1.6, 0])
        ot = T("cited_text: no output tokens", 24, GREEN).move_to([LX, -2.3, 0])
        cues = [(0, .2, [FadeIn(rb[0]), FadeIn(rp[0]), FadeIn(rp[1])]), (0, .5, [FadeIn(rp[2])]), (0, .85, [FadeIn(rp[3]), FadeIn(rp[4])]), (1, .3, [FadeIn(lk)]), (1, .8, [FadeIn(ot)])]
        self.run(s, cues, col=[
            (0, "citations per text block", "violet", 0, .25),
            (1, "search_result_location", "plain", 0, .5),
            (2, "source + cited_text", "violet", 0, .85),
            (4, "a link: a simple lookup", "mint", 1, .3),
            (5, "cited_text: no output tokens", "mint", 1, .8),
        ])
        self.close(s)

        # 5 · One run
        s = "run"; self.title(5, "One run")
        q = T("“When does AutoPay run?”", 30).move_to([LX, 2.3, 0])
        ch = VGroup(*[page(f"chunk {i}", BLUE, w=0.9, h=1.0, lines=3, size=20) for i in range(1, 5)]).arrange(RIGHT, buff=0.35).move_to([LX, 0.9, 0])
        pr = T("one call: far less than 1 cent", 24, GREEN).next_to(ch, DOWN, buff=0.2)
        out = VGroup(T("answer ...", 24, INK), T("[autopay.md, chunk 2] “AutoPay runs 2 days before”", 22, GOLD)).arrange(DOWN, aligned_edge=LEFT, buff=0.15)
        fit(out, 6.8).move_to([LX, -1.6, 0])
        cues = [(0, .1, [FadeIn(q)]), (0, .45, [FadeIn(ch)]), (0, .8, [FadeIn(pr)]), (1, .2, [FadeIn(out[0])]), (1, .5, [FadeIn(out[1])]), (1, .85, [Indicate(ch[1], color=GOLD)])]
        self.run(s, cues, col=[
            (0, "“When does AutoPay run?”", "plain", 0, .2),
            (1, "4 short chunks, 1 call", "plain", 0, .5),
            (2, "example Haiku price: < 1 cent", "mint", 0, .85),
            (4, "the answer, then citations", "violet", 1, .2),
            (5, "“AutoPay runs 2 days before”", "plain", 1, .55),
            (6, "compare with the chunk text", "mint", 1, .85),
        ])
        self.close(s)

        # 6 · Valid pointers, by promise
        s = "promise"; self.title(6, "Valid pointers, by promise")
        pm = T("“guaranteed to contain valid pointers”", 26, INK).move_to([LX, 2.3, 0])
        g2 = node("gate 2: done by the API", GREEN, w=4.4, size=26).move_to([LX, 1.3, 0])
        lines = VGroup(*[VGroup(T(f"line {i}", 22, INK), page(None, GREEN, w=0.5, h=0.6, lines=2)).arrange(RIGHT, buff=0.3) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.45).move_to([LX, 0.0, 0])
        st = T("each line: a real receipt stapled on", 22, GREEN).next_to(lines, DOWN, buff=0.2)
        ns = T("support: not guaranteed", 26, RED).move_to([LX, -1.8, 0])
        g1 = T("evals still apply, gate 1 stays in your code", 22, VIOLET).move_to([LX, -2.6, 0])
        cues = [(0, .2, [FadeIn(pm)]), (0, .8, [FadeIn(g2)]), (1, .2, [FadeIn(lines), FadeIn(st)]), (2, .3, [FadeIn(ns)]), (2, .7, [FadeIn(g1)])]
        self.run(s, cues, col=[
            (3, "every receipt: real", "mint", 1, .3),
            (4, "finance checks amounts", "violet", 1, .75),
            (0, "guaranteed: valid pointers", "plain", 0, .3),
            (1, "gate 2, done by the API", "mint", 0, .8),
            (6, "support: not guaranteed", "danger", 2, .3),
            (7, "evals still apply", "violet", 2, .55),
            (8, "gate 1: still your code", "violet", 2, .85),
        ])
        self.close(s)

        # 7 · Know the limits
        s = "limits"; self.title(7, "Know the limits")
        lm = VGroup(node("text only: no image citations", RED, w=5.2, size=24), node("all or nothing per request", GOLD, w=5.2, size=24)).arrange(DOWN, buff=0.35).move_to([LX, 1.4, 0])
        cb = VGroup(node("citations", GREEN, w=2.0, size=24), eq("+", 40), node("structured output", BLUE, w=3.0, size=24)).arrange(RIGHT, buff=0.3).move_to([LX, -0.8, 0])
        er = T("= a 400 error", 30, RED).next_to(cb, DOWN, buff=0.3)
        cues = [(0, .6, [FadeIn(lm[0])]), (1, .2, [FadeIn(lm[1])]), (1, .5, [FadeIn(cb)]), (1, .85, [FadeIn(er)])]
        self.run(s, cues, col=[
            (0, "know the limits", "sand", 0, .2),
            (1, "text only: no image citations", "danger", 0, .7),
            (3, "all or nothing per request", "sand", 1, .25),
            (4, "structured output: JSON shape", "plain", 1, .55),
            (5, "both at once: a 400 error", "danger", 1, .85),
        ])
        self.close(s)

        # 8 · Whole blocks
        s = "blocks"; self.title(8, "Whole blocks")
        big = page("one long block", BLUE, w=1.6, h=2.4, lines=7).move_to([LX - 1.8, 0.4, 0])
        sm = VGroup(*[page(None, GREEN, w=1.6, h=0.7, lines=2) for _ in range(3)]).arrange(DOWN, buff=0.15).move_to([LX + 1.8, 0.6, 0])
        sl = T("several blocks", 22, GREEN).next_to(sm, DOWN, buff=0.15)
        a = arr(big[0], sm)
        cues = [(0, .25, [FadeIn(big)]), (0, .8, [GrowArrow(a), FadeIn(sm), FadeIn(sl)])]
        self.run(s, cues, col=[
            (0, "Claude cites whole blocks", "violet", 0, .25),
            (1, "finer citations?", "plain", 0, .55),
            (2, "split into several blocks", "mint", 0, .85),
        ])
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("“Where does it say that?”", 30).move_to([LX, 2.3, 0])
        ss = VGroup(*[T(f"sentence {i}  [chunk id]", 24, GREEN) for i in (1, 2, 3)]).arrange(DOWN, aligned_edge=LEFT, buff=0.12).move_to([LX, 0.9, 0])
        ck = T("code checks each id", 24, GREEN).next_to(ss, DOWN, buff=0.2)
        vp = eq(r"\text{valid pointer} \neq \text{support}", 38, RED).move_to([LX, -1.3, 0])
        nx = T("next: Where RAG breaks", 26, INK).move_to([LX, -2.6, 0])
        cues = [(0, .1, [FadeIn(q)]), (0, .55, [FadeIn(ss)]), (0, .85, [FadeIn(ck)]), (1, .7, [Write(vp)]), (2, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "“Where does it say that?”", "plain", 0, .25),
            (1, "every sentence: a chunk id", "mint", 0, .6),
            (2, "code checks each id", "mint", 0, .9),
            (4, "source = your chunk id", "violet", 1, .3),
            (5, "valid pointer, not support", "danger", 1, .75),
            (7, "next: Where RAG breaks", "plain", 2, .4),
        ])
        self.close(s)
