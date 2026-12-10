"""3Blue1Brown-style twin of "What the model sees, and why more can hurt" (w04d4-hurt), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d4-hurt.timeline.json manim -r 2560,1440 --fps 30 w04d4-hurt.manim.py MoreCanHurt"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$142.50" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}", "|": r"\textbar{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("−", r"$-$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad "), ("\x01", r"\textless{}"), ("\x02", r"\textgreater{}")]


def tex(s):
    s = s.replace("&lt;", "\x01").replace("&gt;", "\x02")  # angle brackets as text, after the escapes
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


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


def sticky(text, size=28):
    t = T(text, size, BG)
    return VGroup(Square(max(t.width, 1.6) + 0.5, fill_color=GOLD, fill_opacity=1, stroke_width=0).stretch_to_fit_height(t.height + 0.6), t).arrange(ORIGIN)


class MoreCanHurt(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(color=color, radius=0.1).move_to(a.get_start())
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def bars(self, rows, scale, color):  # labelled token bars, one per part of the context
        out = VGroup()
        for label, n, c in rows:
            bar = Rectangle(width=max(0.06, n * scale), height=0.32, stroke_width=0, fill_color=c, fill_opacity=0.85)
            out.add(VGroup(T(label, 26, c), bar))
        w = max(r[0].width for r in out)
        for r in out:
            r[1].next_to(r[0], RIGHT, buff=0.3 + w - r[0].width)
        return out.arrange(DOWN, aligned_edge=LEFT, buff=0.18)

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        win = Rectangle(width=11, height=1.0, color=BLUE, stroke_width=3).shift(DOWN * 0.6)
        wl = T("the window: 1,000,000 tokens", 32, BLUE).next_to(win, DOWN, buff=0.3)
        self.go(s, 0, Create(win), FadeIn(wl), rt=1.0)
        q = T("So why not send it everything?", 46).to_edge(UP, buff=1.2)
        # drawn ahead of the short last line, so the scene is complete 1.6 s before it ends
        self.until(self.line(s, 1) - 0.2)
        self.play(Write(q), run_time=0.5)
        self.close(s)

        # 2 · One good call
        s = "why"; self.title(2, "One good call")
        ask = T("``Why was I charged a late fee?''", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(ask))
        rows = [("rules", 600, VIOLET), ("3 policy sections", 1500, VIOLET), ("summary of old chat", 200, GOLD), ("last 4 turns", 400, GOLD), ("question", 10, GREEN)]
        b = self.bars(rows, 0.004, INK).shift(DOWN * 0.2 + LEFT * 0.6)
        for r, (_, _, c) in zip(b, rows):
            r[0].set_color(c)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in b[:4]], lag_ratio=0.3), rt=1.6)
        tot = T("about 2,700 tokens: the question is under 1%", 30, GREEN).next_to(b, DOWN, buff=0.45)
        self.go(s, 2, FadeIn(b[4], shift=RIGHT * 0.2), Write(tot), rt=1.0)
        hold = T("you hold a 60-page manual", 30, GOLD).to_edge(DOWN, buff=1.0)
        self.go(s, 3, FadeIn(hold))
        wish = T("The wish: send it all, and never miss a fact", 34, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 4, Write(wish))
        self.close(s)

        # 3 · The obvious fix
        s = "more"; self.title(3, "The obvious fix")
        fix = T("<b>Send the whole manual, and the full history.</b>", 36, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, Write(fix))
        rows = [("whole manual", 41000, RED), ("full history", 6200, GOLD), ("question", 25, GREEN)]
        b = self.bars(rows, 0.00022, INK).shift(UP * 0.3 + LEFT * 0.4)
        for r, (_, _, c) in zip(b, rows):
            r[0].set_color(c)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in b], lag_ratio=0.3), rt=1.4)
        ans = T("47,405 tokens. The bot: ``Your late fee is $35.''", 34, RED).next_to(b, DOWN, buff=0.6)
        src = T("from the fee table of last year", 28, DIM).next_to(ans, DOWN, buff=0.25)
        self.go(s, 2, Write(ans), rt=1.0)
        self.play(FadeIn(src), run_time=0.6)
        well = T("More facts: a worse answer, and a bigger bill.", 34, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(well))
        self.close(s)

        # 4 · A judge and a packet
        s = "judge"; self.title(4, "A judge and a packet")
        judge = person(BLUE).shift(UP * 1.9)
        jl = T("judge", 26).next_to(judge, DOWN, buff=0.2)
        self.go(s, 0, FadeIn(judge), FadeIn(jl))
        thin = VGroup(*[Rectangle(width=0.7, height=0.95, color=GREEN, fill_opacity=0.15).shift(RIGHT * 0.08 * k + UP * 0.08 * k) for k in range(3)]).move_to(LEFT * 4.6 + UP * 0.7)
        tl = T("3 documents: a fair ruling", 26, GREEN).next_to(thin, DOWN, buff=0.25)
        a1 = arrow(thin, judge, GREEN)
        self.go(s, 1, FadeIn(thin), FadeIn(tl), GrowArrow(a1))
        box = VGroup(*[Rectangle(width=0.7, height=0.95, color=RED, fill_opacity=0.08).shift(RIGHT * 0.05 * k + UP * 0.05 * k) for k in range(9)]).move_to(RIGHT * 4.6 + UP * 0.7)
        bl = T("400 pages: a tired judge", 26, RED).next_to(box, DOWN, buff=0.25)
        a2 = arrow(box, judge, RED)
        self.go(s, 2, FadeIn(box), FadeIn(bl), GrowArrow(a2))
        maps = [("the judge", "the model"), ("the packet", "the context"), ("the attention of the judge", "the attention budget"), ("the key page", "the line with the fee rule")]
        table = VGroup(*[VGroup(T(x, 28, GOLD), T("→", 28, DIM), T(y, 28)) for x, y in maps])
        w = max(r[0].width for r in table)
        for r in table:
            r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
        table.arrange(DOWN, aligned_edge=LEFT, buff=0.2).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(table[0], shift=RIGHT * 0.2), FadeIn(table[1], shift=RIGHT * 0.2), rt=0.7)
        self.go(s, 4, FadeIn(table[2], shift=RIGHT * 0.2), rt=0.6)
        self.go(s, 5, FadeIn(table[3], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 5 · Make a guess
        s = "bury"; self.title(5, "Make a guess")
        f = VGroup(T("<b>focused</b>: 1 doc", 32, GREEN), T("about 24 tokens", 28, DIM)).arrange(DOWN, buff=0.15).shift(LEFT * 3.4 + UP * 1.6)
        fa = T("$30", 40, GREEN).next_to(f, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(f), rt=0.7)
        self.play(Write(fa), run_time=0.6)
        p = VGroup(T("<b>padded</b>: the doc among 40", 32, GOLD), T("similar ones", 28, DIM)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.2 + UP * 1.6)
        q = T("?", 90, GOLD).next_to(p, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(p), Write(q), rt=0.8)
        pt = T("about 865 tokens: 35 times more", 30, RED).next_to(p, DOWN, buff=0.4)
        self.go(s, 2, FadeOut(q), FadeIn(pt), rt=0.6)
        pa = T("$35 or $39, from a near miss", 34, RED).next_to(pt, DOWN, buff=0.35)
        cost = T("Every call costs more.", 32, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(pa), FadeIn(cost), rt=1.0)
        self.close(s)

        # 6 · Name it
        s = "name"; self.title(6, "Name it")
        hd = T("Context rot", 60).shift(UP * 2.2)
        sub = T("answers get worse as the context grows, even well inside the limit", 30, DIM).next_to(hd, DOWN, buff=0.3)
        self.go(s, 0, Write(hd), FadeIn(sub), rt=1.0)
        ch = VGroup(T("Chroma: focused prompts, about 300 tokens", 30, GREEN), T("beat full prompts, about 113,000 tokens, on every model", 30, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(ch[0], shift=UP * 0.15), rt=0.6)
        self.play(FadeIn(ch[1], shift=UP * 0.15), run_time=0.6)
        ce = VGroup(T("Context engineering", 40, VIOLET), T("the smallest set of high-signal tokens", 30, VIOLET)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.6)
        self.go(s, 2, Write(ce[0]), FadeIn(ce[1]), rt=1.0)
        self.close(s)

        # 7 · Where it breaks
        s = "limits"; self.title(7, "Where it breaks")
        hd = T("Where does the picture break?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(hd))
        items = [(1, "A judge can ask for a page. A model needs a tool to fetch one.", BLUE),
                 (2, "Less is not always better: UiPath cut the input, and accuracy fell.", GOLD),
                 (3, "Context is not free: money, time and accuracy.", RED)]
        lst = VGroup(*[T(t, 32, c) for _, t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=0.5).shift(DOWN * 0.4)
        for k, (ln, _, _) in enumerate(items):
            self.go(s, ln, FadeIn(lst[k], shift=UP * 0.15), rt=0.6)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        q = T("Why not send the model everything?", 44).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(q))
        m1 = T("Every token spends attention. The key fact gets a thinner slice.", 34, GOLD).shift(UP * 0.6)
        self.go(s, 1, FadeIn(m1, shift=UP * 0.2))
        m2 = T("Send the smallest set of relevant tokens.", 42, GREEN).next_to(m1, DOWN, buff=0.6)
        self.go(s, 2, Write(m2), rt=1.2)
        nx = T("Next: the right order", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
