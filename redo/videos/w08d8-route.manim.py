"""3Blue1Brown-style twin of "One fixed pass, or a loop that decides" (w08d8-route), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w08d8-route.timeline.json manim -r 2560,1440 --fps 30 w08d8-route.manim.py RouteOrLoop"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$84.20" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("×", r"$\times$"),
           ("≈", r"$\approx$"), ("    ", r"\quad ")]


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
    return Arrow(a.get_right() if a.get_x() < b.get_x() else a.get_left(), b.get_left() if a.get_x() < b.get_x() else b.get_right(),
                 buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def down(a, b, color=INK, buff=0.12):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


class RouteOrLoop(Scene):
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

    def fit(self, sid, need, lead=1.7):  # k for a scene's last steps (need s at k = 1), so they end by the scene end - lead (rule: 1.6 s)
        return max(0.3, min(1.0, (SC[sid]["end"] - lead - self.renderer.time) / need))

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def travel(self, arrows, color=GOLD, rt=0.9):  # dots along arrows, all at once
        dots = [Dot(color=color, radius=0.1).move_to(a.get_start()) for a in arrows]
        self.add(*dots)
        self.play(*[MoveAlongPath(d, Line(a.get_start(), a.get_end())) for d, a in zip(dots, arrows)], run_time=rt)
        self.remove(*dots)

    def construct(self):
        ch = lambda a, b: Arrow(a.get_right(), b.get_left(), buff=0.12, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.3)
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        say = T("“PAY-0043 failed. Will you try it again?”", 36, GOLD).to_edge(UP, buff=1.0)
        wk = T("Your RAG bot: one fixed path", 28, DIM).next_to(say, DOWN, buff=0.35)
        self.go(s, 0, Write(say), rt=0.9)
        self.wait(1.4); self.play(FadeIn(wk), run_time=0.5)
        chain = VGroup(node("rewrite", DIM, w=2.2), node("search once", GREEN, w=2.8), node("check the score", DIM, w=3.2),
                       node("answer", BLUE, w=2.0)).arrange(RIGHT, buff=1.0).shift(UP * 0.2)
        ar = [ch(chain[i], chain[i + 1]) for i in range(3)]
        self.go(s, 1, FadeIn(chain), *[GrowArrow(a) for a in ar], rt=0.9)
        for a in ar: self.travel([a], GOLD, 0.45)
        found = T("found: the rule about retries", 30, GREEN).next_to(chain, DOWN, buff=0.6)
        self.play(FadeIn(found, shift=DOWN * 0.1), run_time=0.5)
        never = T("PAY-0043: never looked up", 32, RED).next_to(found, DOWN, buff=0.35)
        q = T("When is one search not enough?", 36, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(never), rt=0.5)
        k = self.fit(s, 3.1)
        self.wait(2.2 * k); self.play(Write(q), run_time=0.9 * k)
        self.close(s)

        # 2 · The request slip
        s = "slip"; self.title(2, "The request slip")
        hd = T("A library help desk", 36, GOLD).to_edge(UP, buff=1.1)
        rows = [("the request slip", "your pipeline: a fixed path", VIOLET), ("the reference librarian", "the agent", GREEN),
                ("each search", "a tool call", BLUE), ("when to search again", "the model decides", GOLD)]
        table = VGroup(*[VGroup(T(a, 32, INK), T("→", 32, DIM), T(b, 32, c)) for a, b, c in rows])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.4 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.4)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.38).next_to(hd, DOWN, buff=0.7)
        sub = T("You fill in a slip. A clerk fetches the 4 best matches.", 28, DIM).to_edge(DOWN, buff=1.0)
        self.go(s, 0, Write(hd), rt=0.8)
        self.wait(2.0); self.play(FadeIn(sub), run_time=0.5)
        self.go(s, 1, FadeIn(table[0], shift=RIGHT * 0.15), rt=0.5)
        lib = T("The librarian asks first, searches, and goes back for more.", 28, GREEN).move_to(sub)
        self.go(s, 2, FadeOut(sub), rt=0.4)
        self.play(FadeIn(lib), run_time=0.5)
        self.go(s, 3, FadeIn(table[1], shift=RIGHT * 0.15), rt=0.5)
        k = self.fit(s, 4.2)
        self.wait(2.2 * k); self.play(FadeIn(table[2], shift=RIGHT * 0.15), run_time=0.5 * k)
        self.wait(1.0 * k); self.play(FadeIn(table[3], shift=RIGHT * 0.15), run_time=0.5 * k)
        self.close(s)

        # 3 · The router
        s = "route"; self.title(3, "The router")
        msg, rt_ = node("message", DIM, w=2.4), node("router", VIOLET, w=2.4)
        VGroup(msg, rt_).arrange(RIGHT, buff=1.2).shift(UP * 1.9)
        cheap = T("one cheap model call", 26, DIM).next_to(rt_, UP, buff=0.25)
        a0 = arrow(msg, rt_, DIM)
        paths = VGroup(node("direct", DIM, w=2.4), node("docs", GREEN, w=2.4), node("account", GOLD, w=2.6)).arrange(RIGHT, buff=1.3).shift(DOWN * 0.6)
        ar = [Arrow(rt_.get_bottom(), p.get_top(), buff=0.15, stroke_width=4, color=DIM, max_tip_length_to_length_ratio=0.12) for p in paths]
        notes = [T("no search", 26, DIM), T("2 search tools", 26, GREEN), T("+ 3 bill-pay tools", 26, GOLD)]
        for n_, p in zip(notes, paths): n_.next_to(p, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(msg), FadeIn(rt_), GrowArrow(a0), rt=0.8)
        self.wait(0.6); self.play(FadeIn(cheap), run_time=0.4)
        self.travel([a0], GOLD, 0.7)
        self.go(s, 1, GrowArrow(ar[0]), FadeIn(paths[0]), FadeIn(notes[0]), rt=0.6)
        self.wait(2.4); self.play(GrowArrow(ar[1]), FadeIn(paths[1]), FadeIn(notes[1]), run_time=0.6)
        self.go(s, 2, GrowArrow(ar[2]), FadeIn(paths[2]), FadeIn(notes[2]), rt=0.6)
        uns = T("Unsure? The router picks docs.", 32, GOLD).to_edge(DOWN, buff=0.6)
        self.wait(3.0); self.play(FadeIn(uns), Indicate(paths[1], color=GREEN), run_time=0.8)
        self.close(s)

        # 4 · Two hops
        s = "hops"; self.title(4, "Two hops")
        say = T("“PAY-0043 failed. Will you try it again?”", 34, GOLD).to_edge(UP, buff=1.0)
        h1, st, h2 = node("get_payment_status", GOLD, w=4.0, size=28), node("FAILED", RED, w=2.0, size=28), node("search: returned payment", GREEN, w=4.4, size=28)
        hops = VGroup(h1, st, h2).arrange(RIGHT, buff=1.1).shift(UP * 0.6)
        b1, b2 = ch(h1, st), ch(st, h2)
        l1, l2 = T("hop 1", 26, DIM).next_to(h1, UP, buff=0.25), T("hop 2", 26, DIM).next_to(h2, UP, buff=0.25)
        self.go(s, 0, Write(say), rt=0.8)
        self.wait(1.4); self.play(FadeIn(h1), FadeIn(l1), run_time=0.5)
        self.go(s, 1, GrowArrow(b1), FadeIn(st), rt=0.5)
        self.wait(1.8); self.play(GrowArrow(b2), FadeIn(h2), FadeIn(l2), run_time=0.6)
        self.travel([b2], GOLD, 0.6)
        mh = T("Multi-hop: one answer decides the next search.", 34, INK).shift(DOWN * 1.3)
        half = T("One search with the whole sentence: half the answer.", 30, RED).next_to(mh, DOWN, buff=0.4)
        self.go(s, 2, Write(mh), rt=0.9)
        self.wait(2.4); self.play(FadeIn(half), run_time=0.5)
        self.close(s)

        # 5 · Make a guess
        s = "weak"; self.title(5, "Make a guess")
        say = T("“Can I pay with a crypto wallet?”", 34, GOLD).to_edge(UP, buff=1.0)
        ax = Line(LEFT * 4, RIGHT * 4, color=DIM, stroke_width=3).shift(UP * 1.3)
        z, o = T("0", 24, DIM).next_to(ax, DOWN, buff=0.15).align_to(ax, LEFT), T("1", 24, DIM).next_to(ax, DOWN, buff=0.15).align_to(ax, RIGHT)
        lim = DashedLine(UP * 1.85, UP * 0.75, color=GOLD, stroke_width=3)
        limt = T("the limit: 0.5", 24, GOLD).next_to(lim, UP, buff=0.12)
        best = Dot(LEFT * 1.6 + UP * 1.3, radius=0.13, color=RED)
        bestt = T("best chunk", 24, RED).next_to(best, DOWN, buff=0.18)
        self.go(s, 0, Write(say), rt=0.8)
        self.wait(0.6); self.play(Create(ax), FadeIn(z), FadeIn(o), FadeIn(lim), FadeIn(limt), run_time=0.7)
        self.wait(0.4); self.play(FadeIn(best, scale=1.4), FadeIn(bestt), run_time=0.5)
        ask = T("What does the tool hand back?", 38, INK).shift(DOWN * 0.4)
        guess = T("The 3 closest chunks?", 30, DIM).next_to(ask, DOWN, buff=0.35)
        self.go(s, 1, Write(ask), rt=0.8)
        self.wait(1.0); self.play(FadeIn(guess), run_time=0.5)
        weak = node("WEAK: try other words", RED, w=4.6, size=30).move_to(guess)
        none = T("no chunks at all", 28, RED).next_to(weak, RIGHT, buff=0.4)
        inv = T("Weak chunks only invite a guess.", 32, GOLD).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeOut(guess), FadeIn(weak), rt=0.6)
        self.wait(0.6); self.play(FadeIn(none), run_time=0.4)
        self.wait(1.4); self.play(FadeIn(inv), run_time=0.5)
        retry = T("one retry: “payment methods” · WEAK again", 30, VIOLET).move_to(ask)
        ref = T("“I don’t know based on the Acme BillPay docs.”", 30, GREEN).move_to(weak)
        self.go(s, 3, FadeOut(ask), FadeIn(retry), rt=0.5)
        self.wait(2.4); self.play(FadeOut(weak), FadeOut(none), FadeIn(ref), run_time=0.6)
        self.close(s)

        # 6 · Enough evidence
        s = "guard"; self.title(6, "Enough evidence")
        chain = VGroup(node("draft reply", BLUE, w=2.6), node("checker", VIOLET, w=2.4), node("gate 2", GREEN, w=2.2),
                       node("customer", DIM, w=2.4)).arrange(RIGHT, buff=1.1).shift(UP * 1.5)
        ar = [ch(chain[i], chain[i + 1]) for i in range(3)]
        ev = T("Is the evidence enough?", 28, VIOLET).next_to(chain[1], DOWN, buff=0.35)
        yn = T("yes, or no plus what it lacks", 24, DIM).next_to(ev, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(chain[0]), FadeIn(chain[1]), GrowArrow(ar[0]), rt=0.8)
        self.wait(0.6); self.play(FadeIn(ev), run_time=0.5)
        self.wait(1.4); self.play(FadeIn(yn), run_time=0.4)
        cid = T("every cited id was seen", 24, GREEN).next_to(chain[2], DOWN, buff=0.35)
        caps = T("Caps for each run: 6 model calls · 4 searches", 30, GOLD).shift(DOWN * 0.8)
        self.go(s, 1, GrowArrow(ar[1]), FadeIn(chain[2]), FadeIn(cid), rt=0.6)
        self.wait(1.6); self.play(FadeIn(caps), run_time=0.5)
        self.play(GrowArrow(ar[2]), FadeIn(chain[3]), run_time=0.5)
        self.travel(ar, GOLD, 0.8)
        cost = T("The cost: up to 3.6 × a tuned pipeline", 34, RED).shift(DOWN * 1.9)
        study = T("One study, on four public datasets", 26, DIM).next_to(cost, DOWN, buff=0.3)
        self.go(s, 2, Write(cost), rt=0.9)
        self.wait(1.8); self.play(FadeIn(study), run_time=0.5)
        self.close(s)

        # 7 · The moral
        s = "moral"; self.title(7, "The moral")
        q = T("When is one search not enough?", 42).to_edge(UP, buff=1.2)
        m = VGroup(T("Questions in many parts.", 32, GREEN), T("Questions about the account.", 32, GREEN)).arrange(DOWN, buff=0.28).next_to(q, DOWN, buff=0.5)
        self.go(s, 0, Write(q), rt=0.8)
        self.wait(2.0); self.play(FadeIn(m[0]), run_time=0.4)
        self.wait(1.0); self.play(FadeIn(m[1]), run_time=0.4)
        r = VGroup(T("Send those to the agent.", 32, VIOLET), T("Send the simple ones down the fixed path.", 32, DIM)).arrange(DOWN, buff=0.28).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(r[0]), rt=0.4)
        self.wait(2.0); self.play(FadeIn(r[1]), run_time=0.4)
        ck = T("Let your own numbers decide.", 34, GOLD).to_edge(DOWN, buff=1.0)
        nx = T("Next: the queries that the model writes", 28, DIM).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Write(ck), rt=0.8)
        self.wait(2.4); self.play(FadeIn(nx), run_time=0.5)
        self.close(s)
        self.until(TL["duration"])
