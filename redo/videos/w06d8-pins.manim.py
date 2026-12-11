"""3Blue1Brown-style twin of "The version trap, and when to use a framework" (w06d8-pins), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The left half draws the idea; the right column shows the same short notes as the House 3D video, each on its line.
render: TIMELINE=.../w06d8-pins.timeline.json manim -r 2560,1440 --fps 30 w06d8-pins.manim.py VersionTrap"""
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


class VersionTrap(Scene):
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

        # 1 · Swap the model
        s = "pickup"; self.title(1, "Swap the model")
        st = node("LLM_PROVIDER", GOLD, w=3.0, size=24).move_to([LX, 2.3, 0])
        lc = VGroup(T("LangChain", 28, VIOLET), T("init_chat_model(provider)", 22)).arrange(DOWN, buff=0.15)
        li = VGroup(T("LlamaIndex", 28, VIOLET), T("one class per provider", 22), T("from its own package", 22)).arrange(DOWN, buff=0.15)
        VGroup(lc, li).arrange(RIGHT, buff=0.8, aligned_edge=UP).move_to([LX, 0.2, 0])
        fit(VGroup(lc, li), 6.6)
        aa = VGroup(arr(st, lc), arr(st, li))
        ll = T("just like llm.py", 26, VIOLET).move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(lc[0]), FadeIn(li[0])]), (0, .4, [FadeIn(lc[1])]), (0, .75, [FadeIn(li[1])]), (0, .9, [FadeIn(li[2])]), (1, .3, [FadeIn(st), GrowArrow(aa[0]), GrowArrow(aa[1])]), (1, .7, [FadeIn(ll)])]
        self.run(s, cues, col=[
            (0, "swap the chat model: short", "mint", 0, .15),
            (1, "LangChain: provider name", "plain", 0, .4),
            (2, "LlamaIndex: a class each", "plain", 0, .75),
            (3, "from its own package", "plain", 0, .9),
            (5, "both read the setting", "violet", 1, .3),
            (6, "just like llm.py", "violet", 1, .7),
        ])
        self.close(s)

        # 2 · The version trap
        s = "trap"; self.title(2, "The version trap")
        ip = node("integration package", VIOLET, w=3.0, size=22).move_to([LX - 1.8, 2.0, 0])
        sd = node("provider SDK", BLUE, w=2.2, size=22).move_to([LX + 2.0, 2.0, 0])
        a1 = arr(ip, sd)
        tr = T("trails", 20, GOLD).next_to(a1, UP, buff=0.12)
        pj = RoundedRectangle(corner_radius=0.15, width=5.6, height=2.0, stroke_color=INK, stroke_width=2).move_to([LX, -0.6, 0])
        pl = T("your project (the pantry)", 22, DIM).next_to(pj, UP, buff=0.08).align_to(pj, LEFT)
        oc = node("your other code", INK, w=2.4, size=22).move_to([LX - 1.4, -0.6, 0])
        oi = node("SDK (the oil)", BLUE, w=2.2, size=22).move_to([LX + 1.5, -0.6, 0])
        a2 = arr(oc, oi)
        ch = T("install one: an older SDK", 24, RED).move_to([LX, -2.3, 0])
        cues = [(0, .1, [FadeIn(ip)]), (0, .35, [FadeIn(sd), GrowArrow(a1), FadeIn(tr)]), (0, .6, [Create(pj), FadeIn(pl), FadeIn(oc), FadeIn(oi), GrowArrow(a2)]), (0, .85, [oi.animate.set_color(RED), FadeIn(ch)])]
        self.run(s, cues, col=[
            (0, "the trap: versions", "violet", 0, .1),
            (1, "integrations trail the SDKs", "sand", 0, .35),
            (2, "install one: the SDK changes", "danger", 0, .8),
            (4, "kit swaps your oil", "sand", 1, .3),
            (5, "pantry: your project", "violet", 1, .7),
            (6, "oil: the SDK of your code", "violet", 1, .9),
        ])
        self.close(s)

        # 3 · Case one: a downgrade
        s = "case1"; self.title(3, "Case one: a downgrade")
        tb = table([["package", "requires"], ["langchain-anthropic 1.7.6", "anthropic < 2.0"], ["your project", "anthropic >= 2.3"]], size=26).move_to([LX, 1.8, 0])
        fit(tb, 6.6)
        pp = T("pip: the Claude SDK went down", 26, RED).move_to([LX, 0.0, 0])
        uv = T("uv add: no solution found", 26, GOLD).move_to([LX, -1.1, 0])
        fx = T("1.7.7 dropped that cap", 26, GREEN).move_to([LX, -2.2, 0])
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1]), FadeIn(tb[0][1])]), (0, .85, [FadeIn(pp)]), (1, .25, [FadeIn(uv)]), (1, .55, [FadeIn(tb[0][2])]), (1, .9, [FadeIn(fx)])]
        self.run(s, cues, col=[
            (0, "three real cases", "violet", 0, .1),
            (1, "requires anthropic < 2.0", "sand", 0, .45),
            (2, "pip: downgraded the SDK", "danger", 0, .85),
            (4, "uv add: no solution found", "sand", 1, .25),
            (5, "project: anthropic>=2.3", "plain", 1, .55),
            (6, "1.7.7 dropped that cap", "mint", 1, .9),
        ])
        self.close(s)

        # 4 · Case two: an old release
        s = "case2"; self.title(4, "Case two: an old release")
        pk = node("llama-index-llms-openai", VIOLET, w=4.4, size=24).move_to([LX, 2.2, 0])
        vs = VGroup(node("0.8.3: openai < 3", GOLD, w=3.0, size=22), node("0.1.26: old", RED, w=3.0, size=22)).arrange(RIGHT, buff=0.4).move_to([LX, 0.5, 0])
        nv = T("no version given: uv picks the newest that fits", 22, RED).move_to([LX, -1.0, 0])
        fit(nv, 6.6)
        nf = T("uv does not fail", 26, GOLD).move_to([LX, -2.1, 0])
        cues = [(0, .2, [FadeIn(pk)]), (0, .55, [FadeIn(vs[0])]), (0, .9, [FadeIn(nf)]), (1, .2, [FadeIn(nv)]), (1, .45, [FadeIn(vs[1])])]
        self.run(s, cues, col=[
            (0, "llama-index-llms-openai 0.8.3", "plain", 0, .3),
            (1, "requires openai < 3", "sand", 0, .6),
            (2, "uv does not fail", "sand", 0, .9),
            (4, "no version given", "plain", 1, .15),
            (5, "uv picks 0.1.26, quietly", "danger", 1, .45),
            (6, "the newest one that fits", "danger", 1, .85),
        ])
        self.close(s)

        # 5 · Case three: a temperature
        s = "case3"; self.title(5, "Case three: a temperature")
        md = node("gpt-6-luna", BLUE, w=2.2, size=24).move_to([LX + 2.2, 1.0, 0])
        oc = node("OpenAI class, older", RED, w=2.8, size=22).move_to([LX - 1.8, 2.0, 0])
        nr = node("OpenAIResponses", GREEN, w=2.8, size=22).move_to([LX - 1.8, 0.1, 0])
        a1, a2 = arr(oc, md), arr(nr, md)
        l1 = T("sends a temperature", 20, RED).next_to(oc, DOWN, buff=0.1)
        l2 = T("sends none", 20, GREEN).next_to(nr, DOWN, buff=0.1)
        e4 = node("error 400", RED, w=2.2, size=24).move_to([LX, -2.1, 0])
        rl = T("GPT-6: temperature only with effort none", 22, GOLD).move_to([LX, -1.2, 0])
        cues = [(0, .2, [FadeIn(md), FadeIn(oc), GrowArrow(a1), FadeIn(l1)]), (0, .75, [FadeIn(nr), GrowArrow(a2), FadeIn(l2)]), (1, .3, [FadeIn(rl)]), (1, .8, [FadeIn(e4)])]
        self.run(s, cues, col=[
            (0, "older class: a temperature", "danger", 0, .3),
            (1, "OpenAIResponses: none sent", "mint", 0, .8),
            (3, "GPT-6: no temperature", "sand", 1, .2),
            (4, "unless reasoning effort: none", "plain", 1, .45),
            (5, "a real call: error 400", "danger", 1, .85),
        ])
        self.close(s)

        # 6 · Pin and separate
        s = "fix"; self.title(6, "Pin and separate")
        ev = VGroup(VGroup(node("envs/langchain", VIOLET, w=2.8, size=22), T("uv.lock", 20, DIM)).arrange(DOWN, buff=0.1),
                    VGroup(node("envs/llamaindex", VIOLET, w=2.8, size=22), T("uv.lock", 20, DIM)).arrange(DOWN, buff=0.1)).arrange(RIGHT, buff=0.4).move_to([LX, 0.9, 0])
        ss = node("fw/setup_envs.sh", INK, w=3.0, size=22).move_to([LX, 2.6, 0])
        aa = VGroup(arr(ss, ev[0]), arr(ss, ev[1]))
        rs = VGroup(T("pin what you tested", 24, GREEN), T("lower bound: fails loudly", 24, GREEN), T("read the docs, then upgrade", 24, VIOLET)).arrange(DOWN, buff=0.15).move_to([LX, -1.3, 0])
        cues = [(0, .4, [FadeIn(ev)]), (0, .85, [FadeIn(ss), Create(aa)]), (1, .15, [FadeIn(rs[0])]), (1, .6, [FadeIn(rs[1])]), (1, .9, [FadeIn(rs[2])])]
        self.run(s, cues, col=[
            (0, "the fix: plain, and it works", "plain", 0, .1),
            (1, "one uv project each", "mint", 0, .4),
            (2, "setup_envs.sh creates both", "plain", 0, .85),
            (4, "pin what you tested", "mint", 1, .15),
            (5, "uv.lock records the rest", "plain", 1, .3),
            (6, "lower bound: fails loudly", "mint", 1, .6),
            (7, "read the docs, then upgrade", "violet", 1, .9),
        ])
        self.close(s)

        # 7 · When a framework pays off
        s = "when"; self.title(7, "When a framework pays off")
        fw = node("a framework", VIOLET, w=2.6, size=26).move_to([LX - 1.7, 0.3, 0])
        ld = VGroup(node("PDFs", INK, w=1.6, h=0.6, size=22), node("a wiki", INK, w=1.6, h=0.6, size=22), node("tickets", INK, w=1.6, h=0.6, size=22)).arrange(DOWN, buff=0.25).move_to([LX + 1.9, 0.3, 0])
        aa = VGroup(*[arr(ld[i], fw) for i in range(3)])
        tm = T("one shared team shape", 24, GREEN).move_to([LX, -1.5, 0])
        ex = T("agent features, hosted tracing, a quick prototype", 22, GREEN).move_to([LX, -2.4, 0])
        fit(ex, 6.6)
        cues = [(0, .1, [FadeIn(fw)]), (0, .35, [FadeIn(ld[0]), GrowArrow(aa[0])]), (0, .55, [FadeIn(ld[1:]), GrowArrow(aa[1]), GrowArrow(aa[2])]), (0, .85, [FadeIn(tm)]), (1, .4, [FadeIn(ex)])]
        self.run(s, cues, col=[
            (0, "it must save real work", "violet", 0, .1),
            (1, "many loaders or stores, fast", "mint", 0, .35),
            (2, "PDFs, a wiki, tickets", "plain", 0, .55),
            (3, "one shared team shape", "mint", 0, .85),
            (5, "ready agent features", "mint", 1, .25),
            (6, "hosted tracing", "mint", 1, .45),
            (7, "a prototype, defaults checked", "sand", 1, .85),
        ])
        self.close(s)

        # 8 · When plain code wins
        s = "plain"; self.title(8, "When plain code wins")
        bx, ar = chain(["rewrite", "answer"], [VIOLET, GREEN], w=2.0, buff=0.6)
        g = VGroup(bx, ar).move_to([LX, 2.0, 0])
        fl = T("a small, fixed flow", 24, GREEN).next_to(g, DOWN, buff=0.2)
        rv = T("every prompt reviewed: payments, audits", 24, GREEN).move_to([LX, 0.2, 0])
        fit(rv, 6.6)
        ct = VGroup(node("retries", INK, w=1.7, size=22), node("timeouts", INK, w=1.7, size=22), node("idempotency", INK, w=2.1, size=22)).arrange(RIGHT, buff=0.2).move_to([LX, -1.1, 0])
        pf = T("pins that fight your SDKs", 24, RED).move_to([LX, -2.4, 0])
        cues = [(0, .2, [FadeIn(g), FadeIn(fl)]), (0, .75, [FadeIn(rv)]), (1, .3, [FadeIn(ct[:2])]), (1, .5, [FadeIn(ct[2])]), (1, .85, [FadeIn(pf)])]
        self.run(s, cues, col=[
            (0, "a small, fixed flow", "mint", 0, .2),
            (1, "like your two-step RAG", "plain", 0, .45),
            (2, "every prompt reviewed", "mint", 0, .75),
            (3, "payments or audits", "plain", 0, .92),
            (5, "exact retries and timeouts", "mint", 1, .3),
            (6, "idempotency", "plain", 1, .5),
            (7, "pins that fight your SDKs", "danger", 1, .85),
        ])
        self.close(s)

        # 9 · Two sides
        s = "voices"; self.title(9, "Two sides")
        tb = table([["who", "said or did"], ["Anthropic", "start with LLM APIs directly"], ["Octomind", "removed LangChain"], ["Thoughtworks", "LangChain on Hold"], ["LangChain", "90 million downloads a month"]], size=24).move_to([LX, 1.0, 0])
        fit(tb, 6.6)
        nt = T("both moves: before version 1.0", 22, DIM).move_to([LX, -1.3, 0])
        mp = T("middle path: one part, such as a splitter", 24, VIOLET).move_to([LX, -2.3, 0])
        fit(mp, 6.6)
        cues = [(0, .2, [FadeIn(tb[0][0]), Create(tb[1])]), (0, .4, [FadeIn(tb[0][1])]), (1, .3, [FadeIn(tb[0][2])]), (1, .55, [FadeIn(tb[0][3])]), (1, .85, [FadeIn(nt)]), (2, .2, [FadeIn(tb[0][4])]), (2, .8, [FadeIn(mp)])]
        self.run(s, cues, col=[
            (0, "Anthropic: APIs directly", "plain", 0, .4),
            (1, "framework? know its code", "violet", 0, .85),
            (2, "Octomind: removed LangChain", "sand", 1, .3),
            (3, "Thoughtworks: on Hold", "sand", 1, .55),
            (4, "both: before version 1.0", "plain", 1, .85),
            (6, "90 million downloads a month", "mint", 2, .2),
            (7, "the company figure", "plain", 2, .45),
            (8, "middle path: one part only", "violet", 2, .8),
        ])
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        pn = node("own uv project, pinned", GREEN, w=4.4, size=24).move_to([LX, 2.0, 0])
        ch = VGroup(VGroup(T("framework", 28, VIOLET), T("many integrations", 22), T("a team standard", 22)).arrange(DOWN, buff=0.12),
                    VGroup(T("plain code", 28, VIOLET), T("small flows", 22), T("reviewed flows", 22)).arrange(DOWN, buff=0.12)).arrange(RIGHT, buff=1.4).move_to([LX, 0.0, 0])
        nx = T("next: RAG beyond text", 26).move_to([LX, -2.2, 0])
        cues = [(0, .3, [FadeIn(pn)]), (0, .6, [FadeIn(ch[0])]), (0, .9, [FadeIn(ch[1])]), (1, .4, [FadeIn(nx)])]
        self.run(s, cues, col=[
            (0, "own uv project, pinned", "mint", 0, .3),
            (1, "framework: many integrations", "violet", 0, .6),
            (2, "or a team standard", "violet", 0, .72),
            (3, "plain: small, reviewed flows", "violet", 0, .9),
            (5, "next: RAG beyond text", "plain", 1, .4),
        ])
        self.close(s)
