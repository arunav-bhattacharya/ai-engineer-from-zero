"""3Blue1Brown-style twin of "Trim in code, summarize with care" (w04d4-trim), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d4-trim.timeline.json manim -r 2560,1440 --fps 30 w04d4-trim.manim.py TrimInCode"""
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


class TrimInCode(Scene):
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
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        turns = VGroup(*[Rectangle(width=0.3, height=0.55, stroke_width=0, fill_color=DIM if i % 5 else BLUE, fill_opacity=0.7) for i in range(31)]).arrange(RIGHT, buff=0.06).shift(UP * 1.2)
        tl = T("31 turns about a late fee, mostly small talk", 28, DIM).next_to(turns, UP, buff=0.3)
        md = node("model reads all of it, every call", RED, w=5.6).next_to(turns, DOWN, buff=0.5)
        self.go(s, 0, FadeIn(tl), LaggedStart(*[FadeIn(t) for t in turns], lag_ratio=0.03), FadeIn(md), rt=1.2)
        q = VGroup(node("your code", GREEN, w=2.6), T("or", 32, DIM), node("the model", VIOLET, w=2.6)).arrange(RIGHT, buff=0.5).shift(DOWN * 1.4)
        ql = T("Who decides what to forget?", 34, VIOLET).next_to(q, DOWN, buff=0.3)
        self.go(s, 1, FadeIn(q), Write(ql))
        self.close(s)

        # 2 · Your code decides
        s = "code"; self.title(2, "Your code decides")
        c, m = node("your code: trim rules", GREEN, w=4.0), node("model", BLUE, w=2.2)
        VGroup(c, m).arrange(RIGHT, buff=2.5).shift(UP * 1.0)
        a = arrow(c, m)
        bf = T("before the call", 24, DIM).next_to(a, UP, buff=0.15)
        self.go(s, 0, FadeIn(c), GrowArrow(a), FadeIn(m), FadeIn(bf))
        t = card(["<tt>def test\\_keeps\\_question():</tt>".replace("\\_", "_"), "<tt>    assert trim(chat)[-1] == question</tt>"], GREEN, 26).shift(DOWN * 1.2)
        tl = T("a rule you can unit test is safer", 28, GREEN).next_to(t, DOWN, buff=0.25)
        self.go(s, 1, FadeIn(t), FadeIn(tl))
        self.close(s)

        # 3 · Trim rules
        s = "rules"; self.title(3, "Trim rules")
        rs = [("keep the last few turns, or what fits a token budget", BLUE), ("a big tool output → one line after first use: “status: settled”", GOLD),
              ("send the top few chunks, never the top 50; cut internal IDs and raw HTML", VIOLET), ("never trim the system rules, or the current question", RED)]
        lst = rows(rs, 28, 0.6).shift(DOWN * 0.1)
        light = T("Anthropic: the lightest form of compaction", 22, DIM).next_to(lst[1], DOWN, buff=0.08).align_to(lst[1], LEFT)
        for k in range(4):
            self.go(s, k, FadeIn(lst[k], shift=RIGHT * 0.2), *([FadeIn(light)] if k == 1 else []), rt=0.6)
        self.close(s)

        # 4 · Meeting minutes
        s = "minutes"; self.title(4, "Meeting minutes")
        mt = VGroup(*[Rectangle(width=3.6, height=0.09, fill_color=DIM, fill_opacity=0.6, stroke_width=0) for _ in range(16)]).arrange(DOWN, buff=0.07).shift(LEFT * 3.8 + UP * 0.3)
        ml = T("a long meeting", 26, DIM).next_to(mt, UP, buff=0.2)
        self.go(s, 0, FadeIn(mt), FadeIn(ml))
        mn = card(["<b>Minutes</b>", "decisions", "amounts", "reference numbers"], GOLD, 26).shift(RIGHT * 2.6 + UP * 0.3)
        self.go(s, 1, GrowArrow(arrow(mt, mn)), FadeIn(mn))
        mp = VGroup(T("meeting = the older chat", 26, VIOLET), T("minutes = a short summary", 26, VIOLET), T("the step = compaction", 26, VIOLET)).arrange(RIGHT, buff=0.6).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(mp))
        self.close(s)

        # 5 · Compaction
        s = "compact"; self.title(5, "Compaction")
        old = VGroup(*[Rectangle(width=0.3, height=0.5, stroke_width=0, fill_color=DIM, fill_opacity=0.6) for _ in range(27)]).arrange(RIGHT, buff=0.06).shift(UP * 2.0)
        ol = T("27 turns", 24, DIM).next_to(old, LEFT, buff=0.3)
        sm = card(["• Autopay failed.", "• A $25 late fee posted."], GOLD, 28).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(old), FadeIn(ol), rt=0.5, tail=0.8)
        self.play(ReplacementTransform(old.copy(), sm), run_time=0.8)
        sm2 = card(["• Autopay failed.", "• A $25 late fee posted.", "• Waiver asked, reference BP48213.", "• We said that billing decides."], GOLD, 28).move_to(sm, aligned_edge=UP)
        self.go(s, 1, ReplacementTransform(sm, sm2))
        k = T("keep amounts and reference numbers word for word", 28, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(k), Indicate(sm2[1][1], color=GREEN), Indicate(sm2[1][2], color=GREEN))
        self.close(s)

        # 6 · Precise recall
        s = "recall"; self.title(6, "Precise recall")
        w = T("Anthropic: compaction fits badly when you need precise recall of early details.", 28, RED).shift(UP * 2.2)
        self.go(s, 0, FadeIn(w))
        db = VGroup(Ellipse(width=2.2, height=0.5, color=BLUE), Rectangle(width=2.2, height=1.4, color=BLUE, stroke_width=0, fill_color=BLUE, fill_opacity=0.15), T("full history", 24, BLUE)).arrange(DOWN, buff=-0.1).shift(LEFT * 3.0 + DOWN * 0.3)
        db[2].move_to(db[1])
        tn = node("turn 3, exact", GOLD, w=2.8).shift(RIGHT * 2.6 + DOWN * 0.3)
        a = arrow(db, tn)
        r = T("fetch the exact turn: play back the recording", 26, GOLD).next_to(VGroup(db, tn), DOWN, buff=0.4)
        self.go(s, 1, FadeIn(db), GrowArrow(a), FadeIn(tn), FadeIn(r), rt=1.0)
        self.close(s)

        # 7 · Long tasks
        s = "long"; self.title(7, "Long tasks")
        h = T("an agent works through a queue of failed payments for an hour", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        cols = VGroup(card(["<b>compaction</b>", "summarize near the limit,", "carry on from it", "<i>long chats</i>"], GOLD, 24),
                      card(["<b>structured notes</b>", "a notes file outside", "the window, read back", "<i>clear milestones</i>"], GREEN, 24),
                      card(["<b>sub-agents</b>", "clean windows, one job each,", "return 1,000 to 2,000 tokens", "<i>parallel research</i>"], VIOLET, 24)).arrange(RIGHT, buff=0.4, aligned_edge=UP).shift(DOWN * 0.1)
        for k in range(3):
            self.go(s, k + 1, FadeIn(cols[k], shift=UP * 0.2), rt=0.6)
        self.close(s)

        # 8 · Just in time
        s = "jit"; self.title(8, "Just in time")
        ptr = card(["<tt>policy/fees.md</tt>", "<tt>tickets/4821</tt>"], BLUE, 26).shift(LEFT * 4.0 + UP * 0.8)
        pl = T("light pointers in the context", 24, BLUE).next_to(ptr, UP, buff=0.2)
        tool = node("tool: load when needed", GOLD, w=4.0).shift(RIGHT * 2.4 + UP * 0.8)
        self.go(s, 0, FadeIn(ptr), FadeIn(pl), GrowArrow(arrow(ptr, tool)), FadeIn(tool), rt=0.9)
        cc = T("Claude Code reads part of a file, not the whole file.", 28).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(cc))
        ad = T("Some upfront context plus exploration. Do the simplest thing that works.", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ad))
        self.close(s)

        # 9 · Tools too
        s = "tools"; self.title(9, "Tools too")
        bs, ls = bars([1, 3], [DIM, GREEN], ["all tools", "fewer than 30 relevant tools"], maxh=2.4, w=1.4, buff=2.4)
        VGroup(bs, ls).shift(DOWN * 0.4)
        h = T("tool selection, up to 3x better (Drew Breunig reports)", 28, GOLD).shift(UP * 2.3)
        self.go(s, 0, FadeIn(h), GrowFromEdge(bs[0], DOWN), GrowFromEdge(bs[1], DOWN), FadeIn(ls), rt=0.9)
        g = T("Give each task only the tools that it needs.", 30, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 1, FadeIn(g))
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("Your code decides, with rules that you can test.", 36, GREEN).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["trim in code", "compact with care", "fetch just in time"], [GREEN, GOLD, BLUE], w=3.0, buff=0.8)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: a bot that got worse after a small change", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
