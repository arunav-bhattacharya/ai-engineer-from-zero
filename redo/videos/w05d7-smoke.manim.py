"""3Blue1Brown-style twin of "Switching models, and reading the smoke test" (w05d7-smoke), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w05d7-smoke.timeline.json manim -r 2560,1440 --fps 30 w05d7-smoke.manim.py SmokeTest"""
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
    m = Tex(r"\mbox{" + tex(s) + "}", font_size=size, color=color)  # one line: LaTeX never wraps it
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


class SmokeTest(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def go(self, sid, k, *anims, rt=0.8, tail=0.0):  # at the start of line k; this play and `tail` seconds of plays after it end by the scene end minus 2 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 2.0 - (rt if anims else 0) - tail))
        if anims:
            self.play(*anims, run_time=rt)

    def mid(self, sid, k, frac, *anims, rt=0.5):  # an animation part way through line k
        ln = SC[sid]["lines"][k]
        self.until(min(ln["start"] + frac * (ln["end"] - ln["start"]), SC[sid]["end"] - 2.0 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        # Split the last wait at end - 2 s: x264 puts a keyframe every 250 frames inside one long still wait,
        # and a keyframe inside the last 1.6 s reads as a late change to latelines.py. The split moves it earlier.
        self.until(SC[sid]["end"] - 2.0)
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
        # 1 · Switch to Claude
        s = "ask"; self.title(1, "Switch to Claude")
        st = card(["<tt>provider = claude</tt>"], VIOLET, 30).shift(LEFT * 3.4 + UP * 1.2)
        p = VGroup(person(GOLD), T("“Tell me about the late fee.”", 26, GOLD)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.2 + UP * 1.0)
        self.go(s, 0, FadeIn(st), FadeIn(p))
        a = T("The answer reads differently. And the sources?", 32, VIOLET).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(a))
        self.close(s)

        # 2 · Two separate settings
        s = "split"; self.title(2, "Two separate settings")
        a = T("the sources and the scores stay the same", 30, GREEN).shift(UP * 2.4)
        self.go(s, 0, FadeIn(a))
        ix = node("the index", BLUE, w=2.6).shift(LEFT * 4.2 + UP * 1.0)
        em = node("embedding model", BLUE, w=3.2).shift(LEFT * 0.4 + UP * 1.0)
        pv = node("provider setting", VIOLET, w=2.6).shift(LEFT * 4.2 + DOWN * 0.4)
        cm = node("chat model", VIOLET, w=3.2).shift(LEFT * 0.4 + DOWN * 0.4)
        self.go(s, 1, FadeIn(ix), FadeIn(em), FadeIn(pv), FadeIn(cm), Create(arrow(ix, em)), Create(arrow(pv, cm)))
        ex = VGroup(T("search: Ollama embeddings of the index", 24, BLUE), T("words: Claude", 24, VIOLET), T("only the words of the answer change", 24, GREEN)).arrange(DOWN, aligned_edge=LEFT, buff=0.2).shift(RIGHT * 4.0 + UP * 0.3)
        self.go(s, 2, FadeIn(ex))
        mv = T("Embeddings to OpenAI? Rebuild with the embed provider set to OpenAI, then tune the minimum score again.", 22, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(mv))
        self.close(s)

        # 3 · The context limit
        s = "limit"; self.title(3, "The context limit")
        W = 10.0
        box = Rectangle(width=W, height=0.8, color=DIM).shift(DOWN * 0.2)
        bl = T("Ollama default: about 4,000 tokens (under 24 GB of GPU memory)", 26, INK).next_to(box, UP, buff=0.35)
        self.go(s, 0, Create(box), FadeIn(bl))
        f4 = Rectangle(width=W * 0.24, height=0.8, stroke_width=0, fill_color=GREEN, fill_opacity=0.7).move_to(box, aligned_edge=LEFT)
        f4l = T("4 chunks of at most 800 characters: about 800 tokens, + rules + question", 22, GREEN).next_to(box, DOWN, buff=0.3)
        self.go(s, 1, GrowFromEdge(f4, LEFT), FadeIn(f4l), rt=0.8)
        f20 = Rectangle(width=W * 1.12, height=0.8, stroke_width=0, fill_color=RED, fill_opacity=0.55).move_to(box, aligned_edge=LEFT)
        cut = T("20 chunks: about 4,000 tokens alone. Ollama can cut the prompt, with no warning.", 22, RED).next_to(f4l, DOWN, buff=0.25)
        self.go(s, 2, FadeOut(f4), GrowFromEdge(f20, LEFT), FadeIn(cut), rt=0.9)
        fx = T("Raise the limit first: the context length slider in the Ollama app. Then <tt>ollama ps</tt>, the context column.", 22, GOLD).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(fx))
        self.close(s)

        # 4 · The librarian
        s = "books"; self.title(4, "The librarian")
        lb = VGroup(person(BLUE), T("the librarian", 22, BLUE)).arrange(DOWN, buff=0.15).shift(LEFT * 4.6 + UP * 1.0)
        self.go(s, 0, FadeIn(lb))
        bk = Rectangle(width=0.9, height=1.2, color=GOLD, fill_opacity=0.3).shift(LEFT * 1.6 + UP * 1.0)
        es = card(["the essay", "..."], DIM, 22).shift(RIGHT * 1.6 + UP * 1.0)
        ok = T("✓ the right book?", 26, GREEN).next_to(bk, DOWN, buff=0.25)
        nr = T("not read", 22, DIM).next_to(es, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(bk), FadeIn(ok), FadeIn(es), FadeIn(nr), Create(arrow(lb, bk)))
        mp = T("right book = the expected doc among the hits    essay = the answer    quick check = smoke test", 22, VIOLET).shift(DOWN * 1.3)
        self.go(s, 2, FadeIn(mp))
        br = T("It breaks: a librarian brings one book; retrieve brings up to four chunks.", 24, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 3, FadeIn(br))
        self.close(s)

        # 5 · The smoke test
        s = "smoke"; self.title(5, "The smoke test")
        def row(a, b, i, ca=INK, cb=DIM):
            y = 2.0 - 0.42 * i
            return VGroup(T(a, 24, ca).move_to([-4.0, y, 0], aligned_edge=LEFT), T(b, 24, cb).move_to([-0.6, y, 0], aligned_edge=LEFT), T("✓", 28, GREEN).move_to([3.4, y, 0]))
        rws = VGroup(*[row(f"question {i + 1}", "expected doc in the hits?", i) for i in range(7)])
        self.go(s, 0, LaggedStart(*[FadeIn(r) for r in rws], lag_ratio=0.15), rt=1.2)
        off = row("question 8, off-topic", "expects no sources", 7, VIOLET, VIOLET)
        self.go(s, 1, FadeIn(off))
        ps = T("a pass: the expected doc was among the hits", 26, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(ps))
        self.close(s)

        # 6 · Read the misses
        s = "read"; self.title(6, "Read the misses")
        a = T("a miss on a real question: the right chunk scored too low. Check with retrieve.", 24, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(a))
        b = T("a miss on the off-topic question: the minimum score is too low", 24, GOLD).next_to(a, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(b))
        c = T("A pass can still carry a wrong answer, or no citation. Read every answer.", 26, VIOLET).next_to(b, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(c))
        d = card(["<b>minimum score 0.9</b>", "almost every real question becomes a miss", "it looks just like a broken bot"], RED, 26).shift(DOWN * 1.6)
        self.go(s, 3, FadeIn(d))
        self.close(s)

        # 7 · Keep them
        s = "keep"; self.title(7, "Keep them")
        a = T("Anthropic: “Always run evals on your own use case.”", 32, BLUE).shift(UP * 1.2)
        self.go(s, 0, FadeIn(a))
        b = node("keep these 8 questions: a later lesson makes them a test set", GREEN, h=0.8, size=26).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(b))
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        a = T("Claude and the late fee: the words changed, the sources did not.", 32, GOLD).shift(UP * 1.8)
        self.go(s, 0, FadeIn(a))
        bx = VGroup(node("the index pins the embeddings", BLUE, w=3.6, size=22), node("the provider picks the chat model", VIOLET, w=3.6, size=22), node("smoke test checks retrieval", GREEN, w=3.6, size=22)).arrange(RIGHT, buff=0.3)
        rd = T("so read the answers too", 26, GREEN).next_to(bx, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(bx), FadeIn(rd))
        nx = T("Next: Shrinking vectors", 26, DIM).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
