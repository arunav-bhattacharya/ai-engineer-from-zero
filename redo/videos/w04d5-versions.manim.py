"""3Blue1Brown-style twin of "Versions, pinning, and a golden set" (w04d5-versions), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d5-versions.timeline.json manim -r 2560,1440 --fps 30 w04d5-versions.manim.py PromptVersions"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≠", r"$\neq$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
           ("✓", r"$\checkmark$"), ("✗", r"$\times$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]
MAXW = 13.0  # the frame is 14.2 wide: a long line shrinks to fit


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    m = Tex(tex(s), font_size=size, color=color)
    if m.width > MAXW:
        m.scale_to_fit_width(MAXW)
    return m


def node(label, color, w=2.3, h=0.9, size=28):
    t = T(label, size)
    w = max(w, t.width + 0.4)
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, t).arrange(ORIGIN)


def arrow(a, b, color=DIM, buff=0.12, sw=3):
    if abs(a.get_x() - b.get_x()) >= abs(a.get_y() - b.get_y()):
        p, q = (a.get_right(), b.get_left()) if a.get_x() < b.get_x() else (a.get_left(), b.get_right())
    else:
        p, q = (a.get_bottom(), b.get_top()) if a.get_y() > b.get_y() else (a.get_top(), b.get_bottom())
    return Arrow(p, q, buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.15)


def chain(labels, colors, w=2.4, buff=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arrow(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def card(lines, color=DIM, size=26, buff=0.25, tcolor=INK):  # a framed block of text lines
    body = VGroup(*[T(l, size, tcolor) if isinstance(l, str) else l for l in lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.16)
    return VGroup(SurroundingRectangle(body, color=color, buff=buff, corner_radius=0.12, stroke_width=2.5), body)


def rows(items, size=30, buff=0.4):  # [(text, color)] as a left-aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)


def bars(vals, colors, labels, maxh=3.0, w=1.0, buff=0.8, size=26):  # a bar chart on a base line, labels below
    top = max(vals)
    bs = VGroup(*[Rectangle(width=w, height=max(0.04, maxh * v / top), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bs.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bs)])
    return bs, ls


class PromptVersions(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 1.7 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.7 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 1.7 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        live = card(["<b>live prompt</b>", "line 1 ...", "line 2 ...", "line 3 ..."], GOLD, 28).shift(LEFT * 3.0 + UP * 0.4)
        bad = node("one bad answer", RED, w=3.2).shift(RIGHT * 3.0 + UP * 0.4)
        self.go(s, 0, FadeIn(live), FadeIn(bad), rt=0.5, tail=0.7)
        self.play(live[1][2].animate.set_color(GREEN), Transform(bad, node("bad answer: gone", GREEN, w=3.2).move_to(bad)), run_time=0.7)
        q = T("Is the job done?", 40, VIOLET).to_edge(DOWN, buff=0.9)
        self.go(s, 1, Write(q))
        self.close(s)

        # 2 · Not yet
        s = "break"; self.title(2, "Not yet")
        cs = VGroup(*[Square(0.6, color=GREEN if i not in (2, 5) else RED, fill_opacity=0.3) for i in range(8)]).arrange(RIGHT, buff=0.2).shift(UP * 1.6)
        cl = T("other cases that nobody looked at", 26, RED).next_to(cs, DOWN, buff=0.25)
        wh = T("Which version caused it? Nobody can tell.", 30, RED).next_to(cl, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(cs), FadeIn(cl), FadeIn(wh), rt=0.8)
        st, ar = chain(["new version", "test it", "switch in config"], [BLUE, GOLD, GREEN], w=3.0, buff=0.8)
        VGroup(st, ar).shift(DOWN * 1.6)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        self.close(s)

        # 3 · Like a migration
        s = "migrate"; self.title(3, "Like a migration")
        h = T("Change a prompt the way you ship a database migration.", 32).shift(UP * 2.3)
        self.go(s, 0, Write(h))
        steps = VGroup(*[node(t, c, w=2.7, h=0.9, size=24) for t, c in [("1. copy, change the copy", BLUE), ("2. run the golden set", GOLD), ("3. switch in config", GREEN), ("4. keep the old one", VIOLET)]]).arrange(RIGHT, buff=0.35).shift(UP * 0.2)
        self.go(s, 1, FadeIn(steps[0]), FadeIn(steps[1]))
        rb = T("a rollback = one config change", 28, VIOLET).next_to(steps, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(steps[2]), FadeIn(steps[3]), FadeIn(rb))
        self.close(s)

        # 4 · Version and hash
        s = "hash"; self.title(4, "Version and hash")
        lg = card(["<tt>prompt=ticket\\_summary v3 hash=9f2c1a</tt>".replace("\\_", "_"), "<tt>prompt=ticket\\_summary v3 hash=9f2c1a</tt>".replace("\\_", "_")], DIM, 28).shift(UP * 1.0)
        lab = T("log the version and a short hash, with every call", 28, GOLD).next_to(lg, UP, buff=0.3)
        self.go(s, 0, FadeIn(lab), FadeIn(lg))
        nw = T("<tt>prompt=ticket\\_summary v3 hash=b71e04</tt>".replace("\\_", "_"), 28, RED).next_to(lg, DOWN, buff=0.3).align_to(lg[1], LEFT)
        ed = T("same version, new hash: someone edited the text", 28, RED).next_to(nw, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(nw), FadeIn(ed))
        self.close(s)

        # 5 · Pin it all
        s = "pin"; self.title(5, "Pin it all")
        bx = card(["prompt v3", "model: a specific snapshot", "effort: medium"], GREEN, 30).shift(LEFT * 3.4 + UP * 0.6)
        n1 = T("OpenAI: specific snapshots; Quarkus: prompts are not universal", 24, DIM).next_to(bx, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(bx[0]), FadeIn(bx[1][:2]), FadeIn(n1))
        n2 = T("a new effort between requests breaks the cache", 24, RED).next_to(n1, DOWN, buff=0.15)
        self.go(s, 1, FadeIn(bx[1][2]), FadeIn(n2))
        chg = card(["v3: unknown rule for no amount (12/12)"], GOLD, 26).shift(RIGHT * 3.2 + UP * 1.6)
        cl = T("one changelog line per version", 24, GOLD).next_to(chg, UP, buff=0.15)
        bar = VGroup(Rectangle(width=4.0, height=0.5, stroke_color=DIM), Rectangle(width=0.4, height=0.5, stroke_width=0, fill_color=GREEN, fill_opacity=0.8)).shift(RIGHT * 3.2 + DOWN * 0.4)
        bar[1].align_to(bar[0], LEFT)
        bl = T("a canary: a slice of traffic first", 24, GREEN).next_to(bar, DOWN, buff=0.2)
        self.go(s, 2, FadeIn(chg), FadeIn(cl), FadeIn(bar), FadeIn(bl))
        self.close(s)

        # 6 · A golden set
        s = "golden"; self.title(6, "A golden set")
        gs = VGroup(*[VGroup(node(f"input {i}", BLUE, w=1.8, h=0.55, size=22), T("→", 26, DIM), node(f"expected {i}", GOLD, w=2.2, h=0.55, size=22)).arrange(RIGHT, buff=0.2) for i in range(1, 5)]).arrange(DOWN, buff=0.15).shift(LEFT * 3.0 + DOWN * 0.1)
        gl = T("golden set", 30, GOLD).next_to(gs, UP, buff=0.3)
        self.go(s, 0, FadeIn(gl), LaggedStart(*[FadeIn(g) for g in gs], lag_ratio=0.2), rt=1.0)
        tr = VGroup(node("prompt change", VIOLET, w=3.0), node("model change", VIOLET, w=3.0)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.4 + UP * 0.4)
        rs = T("a regression suite for behavior", 28, GREEN).next_to(tr, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(tr), *[GrowArrow(arrow(t, gs)) for t in tr], FadeIn(rs))
        self.close(s)

        # 7 · Rules from an evals FAQ
        s = "hamel"; self.title(7, "Rules from an evals FAQ")
        h = T("Hamel Husain, evals FAQ", 28, DIM).shift(UP * 2.4)
        r = rows([("error analysis first, not infrastructure", GREEN), ("read real outputs first", GREEN), ("a big change: review 20 to 50 outputs by hand", GOLD), ("binary pass or fail; generic scores create false confidence", GOLD)], 30, 0.4).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(h), FadeIn(r[0]), FadeIn(r[1]))
        self.go(s, 1, FadeIn(r[2]), rt=0.5, tail=0.5)
        self.play(FadeIn(r[3]), run_time=0.5)
        self.close(s)

        # 8 · A pass rate
        s = "rate"; self.title(8, "A pass rate")
        cc = VGroup(node("valid JSON?", GREEN, w=3.0), node("allowed label?", GREEN, w=3.0)).arrange(RIGHT, buff=0.6).shift(UP * 2.0)
        cl = T("code checks what code can check", 24, GREEN).next_to(cc, DOWN, buff=0.15)
        self.go(s, 0, FadeIn(cc), FadeIn(cl))
        n = T("Outputs vary; temperature 0 is not fully repeatable on hosted models.", 26, DIM).shift(UP * 0.6)
        self.go(s, 1, FadeIn(n))
        grid = VGroup(*[Square(0.32, stroke_width=1.5, color=GREEN if i not in (5, 17, 29) else RED, fill_opacity=0.35) for i in range(36)]).arrange_in_grid(3, 12, buff=0.08).shift(DOWN * 0.9)
        gl = T("12 cases × 3 runs = 36 runs; 33 pass", 28).next_to(grid, DOWN, buff=0.25)
        pr = T("pass rate ≈ 92\\%".replace("\\", ""), 34, GREEN).next_to(gl, DOWN, buff=0.2)
        self.go(s, 2, LaggedStart(*[FadeIn(g) for g in grid], lag_ratio=0.02), FadeIn(gl), rt=1.0, tail=0.5)
        self.play(Write(pr), run_time=0.5)
        self.close(s)

        # 9 · Review a change
        s = "review"; self.title(9, "Review a change")
        df = card(["<tt>+ Be concise.</tt>", "<tt>- If the ticket has no amount, write unknown.</tt>"], DIM, 28).shift(UP * 1.8)
        df[1][0].set_color(GREEN); df[1][1].set_color(RED)
        pl = T("pull request: ticket summary v4", 26, DIM).next_to(df, UP, buff=0.2)
        self.go(s, 0, FadeIn(pl), FadeIn(df))
        self.go(s, 1, Indicate(df[1][1], color=RED), rt=0.8)
        bs, ls = bars([12, 8], [GREEN, RED], ["v3: 12/12", "v4: 8/12"], maxh=2.0, w=1.2, buff=1.2)
        VGroup(bs, ls).shift(LEFT * 3.0 + DOWN * 1.2)
        f = T("every failure: no amount → “$0”", 28, RED).next_to(bs, RIGHT, buff=1.5)
        self.go(s, 2, GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), FadeIn(f))
        self.close(s)

        # 10 · The fix
        s = "fix"; self.title(10, "The fix")
        fx = card(["<tt>If the ticket has no amount, write unknown.</tt>", "<tt>Keep the issue under 10 words,</tt>", "<tt>because pager screens are small.</tt>"], GREEN, 28).shift(UP * 1.4)
        self.go(s, 0, FadeIn(fx))
        r = VGroup(T("revised: 12/12, shorter summaries", 30, GREEN), T("v3 stays in the repo, one config change away", 28, VIOLET)).arrange(DOWN, buff=0.3).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(r))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        m = T("Done only when a new version passes the golden set.", 36, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["new version", "golden set", "config switch", "log line"], [BLUE, GOLD, GREEN, VIOLET], w=2.4, buff=0.6)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: why models make things up", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
