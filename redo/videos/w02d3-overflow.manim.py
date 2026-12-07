"""3Blue1Brown-style twin of "What happens when the window overflows" (w02d3-overflow), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The window is a bar of 16 cells (about 256 tokens each, illustrative). Parts fill it from the left; cells past the
red wall hang off the end in red: the overflow. Turn sizes come from history_growth.py: 560 + 310 (n - 1).
render: TIMELINE=.../w02d3-overflow.timeline.json manim -r 2560,1440 --fps 30 w02d3-overflow.manim.py WindowOverflow"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("≥", r"$\geq$"), (">", r"$>$"), ("×", r"$\times$"),
           ("·", r"\textperiodcentered{}"), ("    ", r"\quad ")]


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    for a, b in TEX_SUB:
        s = s.replace(a, b)
    return s


def T(s, size=36, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.3, h=0.9, size=30):
    box = RoundedRectangle(corner_radius=0.18, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.12)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def arrow(a, b, color=INK, buff=0.12):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


SYS, HIST, Q = (2, BLUE, "system"), (None, VIOLET, ""), (1, GOLD, "")


def hist(n, label=""):
    return (n, VIOLET, label)


CUT = [SYS, hist(3, "start"), (7, VIOLET, "cut", "ghost"), hist(3, "end"), Q]
NOTES = [SYS, hist(21, "12 case notes"), Q]


class Window(VGroup):
    """A window of `cap` cells: a frame, a red end wall, and parts that fill it from the left.
    fill(parts) returns the part rectangles; a part past the wall hangs off the end, lower down, in red."""

    def __init__(self, cap=16, cw=0.46, h=0.62, **kw):
        super().__init__(**kw)
        self.cap, self.cw, self.h = cap, cw, h
        self.frame = Rectangle(width=cap * cw, height=h + 0.16, stroke_color=DIM, stroke_width=3)
        self.wall = Line(UP * (h / 2 + 0.25), DOWN * (h / 2 + 0.25), color=RED, stroke_width=8).move_to(self.frame.get_right())
        self.add(self.frame, self.wall)

    def x0(self):
        return self.frame.get_left()[0]

    def fill(self, parts):
        g, c = VGroup(), 0.0
        y = self.frame.get_center()[1]
        for p in parts:
            n, col, label = p[0], p[1], p[2]
            ghost = len(p) > 3
            inside = max(0.0, min(n, self.cap - c))
            out = n - inside
            if inside > 0:
                r = Rectangle(width=inside * self.cw - 0.05, height=self.h, stroke_color=col, stroke_width=2.5,
                              fill_color=col, fill_opacity=0.08 if ghost else 0.35, stroke_opacity=0.35 if ghost else 1)
                r.move_to([self.x0() + (c + inside / 2) * self.cw, y, 0])
                if ghost:
                    r = DashedVMobject(r, num_dashes=40)
                g.add(r)
                if label and inside * self.cw > 0.9:
                    g.add(T(label, 24, DIM if ghost else INK).move_to(r))
            if out > 0:
                r = Rectangle(width=out * self.cw - 0.05, height=self.h * 0.8, stroke_color=RED, stroke_width=2.5, fill_color=RED, fill_opacity=0.3)
                r.move_to([self.x0() + (self.cap + 0.25 + (c + inside - self.cap) + out / 2) * self.cw, y - 0.55, 0])
                g.add(r)
            c += n
        return g


class WindowOverflow(Scene):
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

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def window(self, label="context window: 4,096 tokens", shift=LEFT * 1.6 + DOWN * 0.4):
        w = Window().shift(shift)
        lab = T(label, 28, DIM).next_to(w.frame, UP, buff=0.25).align_to(w.frame, LEFT)
        return w, lab

    def swap(self, old, new, rt=0.6):
        self.play(FadeOut(old), FadeIn(new), run_time=rt)
        return new

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        docs, app, model = node("12 case notes", VIOLET, w=2.6), node("Your app", BLUE), node("Local model", BLUE, w=2.5)
        row = VGroup(docs, app, model).arrange(RIGHT, buff=1.0).shift(UP * 1.5)
        a1, a2 = arrow(docs, app), arrow(app, model)
        self.go(s, 0, FadeIn(docs), FadeIn(app), FadeIn(model), GrowArrow(a1), GrowArrow(a2))
        summ = T("Summary: the customer disputes a charge and asks for a review.", 32, BLUE).next_to(row, DOWN, buff=0.8)
        self.play(Write(summ), run_time=1.0)
        ref = T("note 3: the refund", 34, RED).next_to(summ, DOWN, buff=0.6)
        cross = Line(ref.get_left(), ref.get_right(), color=RED, stroke_width=4)
        self.go(s, 1, FadeIn(ref))
        self.play(Create(cross), run_time=0.5)
        logs = T("logs: no error", 32, DIM).next_to(ref, DOWN, buff=0.4)
        self.go(s, 2, FadeIn(logs))
        q = T("Where did note 3 go?", 40).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(q))
        self.close(s)

        # 2 · A chat resends it all
        s = "resend"; self.title(2, "A chat resends it all")
        head = T("The model is stateless: the app resends it all.", 34).to_edge(UP, buff=1.1)
        w, lab = self.window()
        self.go(s, 0, Write(head), FadeIn(w), FadeIn(lab))
        turn = T("turn 1: 560 tokens", 32, GOLD).next_to(w.frame, DOWN, buff=1.1).align_to(w.frame, LEFT)
        parts = w.fill([SYS, Q])
        self.go(s, 1, FadeIn(parts), FadeIn(turn))
        t10 = T("turn 10: 3,350 tokens", 32, GOLD).move_to(turn, aligned_edge=LEFT)
        p10 = w.fill([SYS, hist(10, "9 turns"), Q])
        self.go(s, 2, ReplacementTransform(parts, p10), ReplacementTransform(turn, t10), rt=1.0)
        t13 = T("turn 13: 4,280 > 4,096 tokens", 32, RED).move_to(t10, aligned_edge=LEFT)
        p13 = w.fill([SYS, hist(14, "12 turns"), Q])
        self.go(s, 3, ReplacementTransform(p10, p13), ReplacementTransform(t10, t13), rt=1.0)
        self.play(Indicate(w.wall, color=RED), run_time=0.7)
        self.close(s)

        # 3 · It adds up
        s = "square"; self.title(3, "It adds up")
        sent = [560 + 310 * (n - 1) for n in range(1, 21)]
        H, bw = 4.2 / 6450, 0.26
        base = Line(LEFT * 3.2, RIGHT * 3.2, color=DIM, stroke_width=3).shift(LEFT * 3.0 + DOWN * 2.4)
        cols = VGroup(*[Rectangle(width=bw, height=v * H, stroke_color=RED if v > 4096 else VIOLET, stroke_width=2,
                                  fill_color=RED if v > 4096 else VIOLET, fill_opacity=0.35)
                        .move_to(base.get_left() + RIGHT * (0.35 + i * 0.3) + UP * v * H / 2) for i, v in enumerate(sent)])
        cap = T("input tokens per turn", 28, DIM).next_to(base, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(base), FadeIn(cap))
        self.play(LaggedStart(*[GrowFromEdge(c, DOWN) for c in cols], lag_ratio=0.12), run_time=2.4)
        sq = T("1 + 2 + ... + 20 = 210 turns of messages", 28, VIOLET).move_to(RIGHT * 3.95 + UP * 1.6)
        self.go(s, 1, FadeIn(sq))
        tot = T("20 turns: 70,100 input tokens", 32, RED).next_to(sq, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(tot))
        once = T("one message per turn: 11,200", 32, INK).next_to(tot, DOWN, buff=0.35)
        self.go(s, 3, FadeIn(once))
        lim = DashedLine(base.get_left() + UP * 4096 * H, base.get_right() + UP * 4096 * H, color=RED, stroke_width=3)
        limt = T("4,096", 26, RED).next_to(lim, UP, buff=0.1).align_to(lim, LEFT)
        must = T("Something must go.", 34, GOLD).next_to(once, DOWN, buff=0.6)
        self.go(s, 4, Create(lim), FadeIn(limt))
        self.play(Write(must), run_time=0.7)
        self.close(s)

        # 4 · Loud and quiet
        s = "loud"; self.title(4, "Loud and quiet")
        think = T("``The server tells me when it is too big.''", 34).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(think))
        app = node("Your app", BLUE).move_to(LEFT * 5 + DOWN * 0.3)
        api = node("Claude API", GREEN, w=2.4).move_to(LEFT * 1.2 + UP * 1.0)
        a1 = Arrow(app.get_right(), api.get_left(), buff=0.12, stroke_width=4, color=INK)
        err = T("400 error: prompt is too long", 30, RED).next_to(api, RIGHT, buff=0.4)
        self.go(s, 1, FadeIn(app), FadeIn(api), GrowArrow(a1))
        self.play(FadeIn(err, shift=LEFT * 0.2), run_time=0.6)
        w = Window(cap=16, cw=0.32, h=0.5).move_to(LEFT * 0.2 + DOWN * 1.3)
        a2 = Arrow(app.get_right(), w.frame.get_left(), buff=0.12, stroke_width=4, color=INK)
        oll = T("Ollama: cuts to fit, no error at all", 30, GOLD).next_to(w.frame, DOWN, buff=0.9)
        full = w.fill(NOTES)
        self.go(s, 2, FadeIn(w), GrowArrow(a2), FadeIn(full))
        self.play(FadeIn(oll), run_time=0.5)
        cut = w.fill(CUT)
        self.go(s, 3, ReplacementTransform(full, cut), rt=1.0)
        well = T("Well. So much for the server telling us.", 30, DIM).to_edge(DOWN, buff=0.45)
        self.go(s, 4, FadeIn(well))
        self.close(s)

        # 5 · A suitcase at the gate
        s = "bag"; self.title(5, "A suitcase at the gate")
        head = T("A suitcase at the gate", 44).to_edge(UP, buff=1.1)
        w, lab = self.window(shift=UP * 0.4 + LEFT * 1.6)
        full = w.fill(NOTES)
        self.go(s, 0, Write(head), FadeIn(w), FadeIn(full))
        cut = w.fill(CUT)
        self.go(s, 1, ReplacementTransform(full, cut), rt=1.0)
        later = T("you find out at the hotel", 32, RED).next_to(w.frame, DOWN, buff=1.0)
        self.go(s, 2, FadeIn(later))
        rows = [("the suitcase", "the window", BLUE), ("the size limit", "the context length", BLUE),
                ("the gate agent", "Ollama", GOLD), ("the hotel", "the summary", VIOLET)]
        maps = VGroup(*[T(f"{a} → {b}", 30, c) for a, b, c in rows]).arrange(DOWN, aligned_edge=LEFT, buff=0.25)
        maps.next_to(w.frame, DOWN, buff=0.7)
        self.go(s, 3, FadeOut(later), FadeIn(maps[0]), FadeIn(maps[1]), rt=0.8)
        self.go(s, 4, FadeIn(maps[2]), FadeIn(maps[3]))
        self.close(s)

        # 6 · How big is the window?
        s = "default"; self.title(6, "How big is the window?")
        head = T("Ollama default, by graphics-chip memory", 32, DIM).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(head))
        rows = VGroup(*[T(t, 32, INK) for t in ["under 24 GiB → about 4,000", "24 to 48 GiB → about 32,000", "48 GiB or more → about 256,000"]])
        rows.arrange(DOWN, aligned_edge=LEFT, buff=0.3).next_to(head, DOWN, buff=0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.5), rt=2.0)
        mac = T("32 GB Mac → expect 4,096", 34, GREEN).next_to(rows, DOWN, buff=0.4)
        self.go(s, 2, Indicate(rows[0], color=GREEN), FadeIn(mac))
        w, lab = self.window(shift=DOWN * 2.3 + LEFT * 1.6)
        guess = MathTex(r"12 \times 450 = 5{,}400", font_size=40, color=GOLD).next_to(w.frame, RIGHT, buff=0.5).shift(UP * 0.9)
        fits = T("Do they fit?", 34, GOLD).next_to(guess, DOWN, buff=0.25)
        self.go(s, 3, FadeIn(w), FadeIn(lab), Write(guess))
        self.play(FadeIn(fits), run_time=0.5)
        full = w.fill(NOTES)
        no = T("no: text gets cut", 32, RED).move_to(fits)
        self.go(s, 4, FadeIn(full), ReplacementTransform(fits, no), rt=1.0)
        self.close(s)

        # 7 · The cheap check
        s = "check"; self.title(7, "The cheap check")
        w, lab = self.window(shift=UP * 1.3 + LEFT * 1.6)
        cut = w.fill(CUT)
        rep = T("<tt>prompt_tokens</tt>: reported on every call", 32, VIOLET).next_to(w.frame, DOWN, buff=0.7).align_to(w.frame, LEFT)
        self.go(s, 0, FadeIn(w), FadeIn(lab), FadeIn(cut), FadeIn(rep))
        far = T("far below your estimate → text was cut", 32, RED).next_to(rep, DOWN, buff=0.3).align_to(rep, LEFT)
        self.go(s, 1, FadeIn(far))
        big = Window(cap=16, cw=0.46, h=0.62).move_to(w)
        lab2 = T("context window: 16,384 tokens", 28, GREEN).move_to(lab, aligned_edge=LEFT)
        fit = big.fill([(0.5, BLUE, ""), (5.3, VIOLET, "12 case notes"), (0.25, GOLD, "")])
        how = T("set <tt>OLLAMA_CONTEXT_LENGTH</tt>, or <tt>num_ctx</tt> for one request", 30, GREEN).next_to(far, DOWN, buff=0.3).align_to(rep, LEFT)
        self.go(s, 2, ReplacementTransform(cut, fit), ReplacementTransform(lab, lab2), FadeIn(how), rt=1.0)
        ps = T("<tt>ollama ps</tt> → read CONTEXT", 30, INK).next_to(how, DOWN, buff=0.3).align_to(rep, LEFT)
        self.go(s, 3, FadeIn(ps))
        mem = T("a bigger window → more memory", 30, GOLD).next_to(ps, DOWN, buff=0.3).align_to(rep, LEFT)
        self.go(s, 4, FadeIn(mem))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Where did note 3 go?", 40).to_edge(UP, buff=1.1)
        w, lab = self.window(shift=UP * 0.6 + LEFT * 1.6)
        cut = w.fill(CUT)
        ans = T("Ollama cut it, and it told nobody.", 32, RED).next_to(w.frame, DOWN, buff=0.6)
        self.go(s, 0, Write(q), FadeIn(w), FadeIn(lab), FadeIn(cut))
        self.play(FadeIn(ans), run_time=0.5)
        rows = VGroup(T("loud failures: easy to spot", 32, INK), T("quiet ones: check <tt>prompt_tokens</tt> on every call", 32, GREEN))
        rows.arrange(DOWN, buff=0.3).next_to(ans, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rows[0]), FadeIn(rows[1]))
        nxt = T("Next: a bigger window fixes the cut. Does it fix the answer?", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nxt))
        self.close(s)
