"""3Blue1Brown-style twin of "Rules that a model can follow" (w04d1-rules), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d1-rules.timeline.json manim -r 2560,1440 --fps 30 w04d1-rules.manim.py FollowRules"""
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
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("≈", r"$\approx$"), ("≤", r"$\leq$"), ("≥", r"$\geq$"), ("…", r"\dots{}"),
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


class FollowRules(Scene):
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
        rule = card(["<b>Prompt rule:</b> never use ellipses."], GOLD, 32).shift(UP * 2.1)
        self.go(s, 0, FadeIn(rule))
        llm, tts = node("Model", BLUE, w=2.2), node("speech engine", VIOLET, w=3.0)
        VGroup(llm, tts).arrange(RIGHT, buff=4.0).shift(UP * 0.1)
        a = arrow(llm, tts)
        rep = T("“Total: 42 * 3 ~ \\#5 / ok”".replace("\\", ""), 30, INK).next_to(a, UP, buff=0.2)
        self.go(s, 1, FadeIn(llm), FadeIn(tts), GrowArrow(a), FadeIn(rep), rt=0.8)
        bad = T("no ellipses, but other symbols it cannot say", 28, RED).next_to(tts, DOWN, buff=0.35).shift(LEFT * 2.5)
        self.play(FadeIn(bad), tts[0].animate.set_stroke(RED), run_time=0.6)
        q = T("It obeyed the rule. Why did it fail?", 40, VIOLET).to_edge(DOWN, buff=0.8)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · The babysitter note
        s = "sitter"; self.title(2, "The babysitter note")
        note = card(["<b>Note:</b> no sweets after 7."], GOLD, 30).shift(LEFT * 3.8 + UP * 1.8)
        self.go(s, 0, FadeIn(note))
        cola = VGroup(node("8 pm: a cola", RED, w=2.8), T("the note said nothing about cola", 24, RED)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.0 + UP * 1.8)
        self.go(s, 1, FadeIn(cola))
        why = T("<b>Why:</b> sugar keeps the kids awake at night.", 30, GREEN).next_to(note, DOWN, buff=0.4).align_to(note, LEFT)
        skip = T("the sitter skips the cola too", 28, GREEN).next_to(cola, DOWN, buff=0.3)
        self.go(s, 2, Write(why), rt=0.8)
        self.play(FadeIn(skip), cola[0][0].animate.set_stroke(GREEN), run_time=0.6)
        mp = VGroup(T("sitter = the model", 28, BLUE), T("note = the prompt", 28, GOLD), T("sweets = the ellipses", 28, INK),
                    T("cola = every symbol nobody listed", 28, RED), T("the reason covers them all", 28, GREEN)).arrange_in_grid(2, 3, buff=(0.6, 0.35)).to_edge(DOWN, buff=0.6)
        self.go(s, 3, FadeIn(mp[0]), FadeIn(mp[1]), rt=0.6)
        self.go(s, 4, LaggedStart(FadeIn(mp[2]), FadeIn(mp[3]), FadeIn(mp[4]), lag_ratio=0.5), rt=1.4)
        self.close(s)

        # 3 · Say why
        s = "why"; self.title(3, "Say why")
        r = card(["never use ellipses,", "<b>because a text-to-speech engine reads every reply</b>"], GREEN, 30).shift(UP * 1.6)
        self.go(s, 0, FadeIn(r))
        ok = T("“Total: 42 times 3, about 5.”", 32, GREEN).shift(DOWN * 0.1)
        self.go(s, 1, Write(ok))
        hb = VGroup(node("say what to do", BLUE, w=3.6), node("say why", GREEN, w=3.6)).arrange(RIGHT, buff=1.2).shift(DOWN * 1.7)
        lab = T("Anthropic: two habits that beginners skip", 26, DIM).next_to(hb, UP, buff=0.3)
        self.go(s, 2, FadeIn(lab), LaggedStart(FadeIn(hb[0]), FadeIn(hb[1]), lag_ratio=0.5), rt=1.0)
        self.close(s)

        # 4 · Say what to do
        s = "what"; self.title(4, "Say what to do")
        no = node("Do not use markdown.", RED, w=5.0).shift(LEFT * 3.3 + UP * 1.4)
        yes = node("Write in plain paragraphs.", GREEN, w=5.0).shift(RIGHT * 3.3 + UP * 1.4)
        self.go(s, 0, FadeIn(no), rt=0.5)
        self.play(FadeIn(yes), Indicate(yes, color=GREEN), run_time=0.8)
        p1, p2 = card(["\\#\\# Rules".replace("\\", ""), "- **short**", "- *calm*"], DIM, 26), card(["Write one short", "and calm reply."], DIM, 26)
        o1, o2 = card(["\\#\\# Reply".replace("\\", ""), "- **Hi**"], RED, 26), card(["Hi, your fee", "is waived."], GREEN, 26)
        r1 = VGroup(p1, T("→", 40, DIM), o1).arrange(RIGHT, buff=0.4).next_to(no, DOWN, buff=0.5)
        r2 = VGroup(p2, T("→", 40, DIM), o2).arrange(RIGHT, buff=0.4).next_to(yes, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(r1), FadeIn(r2), rt=0.9)
        m = T("The model continues the style that it reads.", 34, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 2, Write(m))
        self.close(s)

        # 5 · Be exact
        s = "exact"; self.title(5, "Be exact")
        sh = node("“Keep it short.”", GOLD, w=4.0).shift(UP * 2.0)
        self.go(s, 0, FadeIn(sh))
        a = VGroup(T("reader A: one line", 28), Rectangle(width=3.0, height=0.12, fill_color=INK, fill_opacity=0.7, stroke_width=0)).arrange(DOWN, buff=0.25)
        b = VGroup(T("reader B: a whole page", 28), VGroup(*[Rectangle(width=3.0, height=0.08, fill_color=INK, fill_opacity=0.5, stroke_width=0) for _ in range(10)]).arrange(DOWN, buff=0.08)).arrange(DOWN, buff=0.25)
        VGroup(a, b).arrange(RIGHT, buff=2.5, aligned_edge=UP).shift(UP * 0.1)
        self.go(s, 1, FadeIn(a), FadeIn(b))
        ex = node("3 bullets, at most 15 words each", GREEN, w=6.0).to_edge(DOWN, buff=0.6)
        one = T("one meaning for everyone", 26, GREEN).next_to(ex, UP, buff=0.2)
        self.go(s, 2, FadeIn(ex), FadeIn(one))
        self.close(s)

        # 6 · Make a guess
        s = "missing"; self.title(6, "Make a guess")
        tk = card(["<b>Ticket:</b> “I was charged twice.”", "amount: (none)"], BLUE, 28).shift(LEFT * 3.6 + UP * 1.0)
        sm = card(["<b>Summary</b>", "amount: ?"], DIM, 28).shift(RIGHT * 3.6 + UP * 1.0)
        a = arrow(tk, sm)
        self.go(s, 0, FadeIn(tk), GrowArrow(a), FadeIn(sm))
        inv = T("no rule: amount: $84.00 (invented)", 30, RED).shift(DOWN * 0.9)
        self.go(s, 1, Write(inv))
        rule = node("If the ticket has no amount, write unknown.", GREEN, w=7.0).shift(DOWN * 2.3)
        self.go(s, 2, FadeIn(rule), inv.animate.set_opacity(0.35))
        self.close(s)

        # 7 · Say it calmly
        s = "calm"; self.title(7, "Say it calmly")
        n = T("Newer Claude models follow the system prompt closely.", 32, DIM).shift(UP * 2.2)
        self.go(s, 0, FadeIn(n))
        loud = node("CRITICAL: you MUST keep replies short!!", RED, w=7.0).shift(UP * 0.5)
        over = T("can make the model overdo the rule", 28, RED).next_to(loud, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(loud), FadeIn(over))
        calm = node("Keep replies to two short paragraphs.", GREEN, w=7.0).shift(DOWN * 1.6)
        self.go(s, 2, FadeIn(calm, shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 8 · Rules that clash
        s = "clash"; self.title(8, "Rules that clash")
        src = T("OpenAI guide for GPT-5: a scheduling prompt", 30, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(src))
        r1 = node("Never schedule without explicit patient consent.", BLUE, w=6.2, size=26).shift(UP * 1.2)
        r2 = node("Book the earliest slot, with no call to the patient.", GOLD, w=6.2, size=26).shift(DOWN * 0.7)
        self.go(s, 1, FadeIn(r1))
        self.go(s, 2, FadeIn(r2))
        bolt = DoubleArrow(r1.get_bottom(), r2.get_top(), buff=0.08, color=RED, stroke_width=4, max_tip_length_to_length_ratio=0.25)
        tok = T("tokens spent to satisfy both", 26, RED).next_to(bolt, RIGHT, buff=0.3)
        win = node("When two rules can clash, say which one wins.", GREEN, w=7.5).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Create(bolt), FadeIn(tok), rt=0.6, tail=0.6)
        self.play(FadeIn(win), run_time=0.6)
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("The rule said what not to do, and never why.", 36, RED).shift(UP * 2.0)
        self.go(s, 0, Write(q))
        hs = VGroup(node("say what to do", BLUE, w=3.0), node("say why", GREEN, w=3.0), node("say how much", GOLD, w=3.0), node("say which rule wins", VIOLET, w=3.0)).arrange_in_grid(2, 2, buff=(0.6, 0.4)).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(h, shift=UP * 0.2) for h in hs], lag_ratio=0.4), rt=1.6)
        nx = T("Next: old tricks that no longer work", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
