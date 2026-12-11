"""3Blue1Brown-style twin of "Streamlit, plain HTML, Gradio or Chainlit" (w10d8-frontends), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Facts: four front ends over one SSE API; EventSource cannot send a POST body, so fetch plus AbortController; Gradio has
a stop button and flagging; Chainlit is archived; Streamlit reruns the whole script; the event contract is the interface.
render: TIMELINE=.../w10d8-frontends.timeline.json manim -r 2560,1440 --fps 30 w10d8-frontends.manim.py FrontEnds"""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("×", r"$\times$"), ("·", r"$\cdot$"),
           ("≈", r"$\approx$"), ("…", r"\dots{}"), ("    ", r"\quad ")]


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


def link(a, b, color=DIM, buff=0.1, dashed=False):
    """An arrow between the nearest sides of two mobjects."""
    dx, dy = b.get_x() - a.get_x(), b.get_y() - a.get_y()
    if abs(dx) > abs(dy) * 1.2:
        A, B = (a.get_right(), b.get_left()) if dx > 0 else (a.get_left(), b.get_right())
    else:
        A, B = (a.get_bottom(), b.get_top()) if dy < 0 else (a.get_top(), b.get_bottom())
    ar = Arrow(A, B, buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25, max_stroke_width_to_length_ratio=8)
    return DashedVMobject(ar, num_dashes=12) if dashed else ar


def rows(items, size=30, buff=0.28):
    """A left-aligned list of (text, colour) rows."""
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bars(vals, labels, colors, unit=1.0, w=0.9, buff=0.7, size=26, tops=None):
    """Bars on a common floor, a label under each and an optional value on top."""
    g = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    g.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    ls = VGroup(*[T(l, size, DIM).next_to(b, DOWN, buff=0.18) for b, l in zip(g, labels)])
    ts = VGroup(*[T(t, size, c).next_to(b, UP, buff=0.12) for b, t, c in zip(g, tops, colors)]) if tops else VGroup()
    return g, ls, ts


class FrontEnds(Scene):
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

    def fin(self, sid, k, *anims, rt=0.6):  # the last line: drawn by the scene end minus 1.6 s
        self.until(min(self.line(sid, k), SC[sid]["end"] - 1.75 - rt))
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def construct(self):
        # 1 · The right page?
        s = "ask"; self.title(1, "The right page?")
        fe = VGroup(node("Streamlit", RED, w=2.6), node("plain HTML", BLUE, w=2.6), node("Gradio", GOLD, w=2.6), node("Chainlit", VIOLET, w=2.6)).arrange(RIGHT, buff=0.4).shift(UP * 1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in fe], lag_ratio=0.25), rt=1.0)
        d = T("the default here: stay in Python, a working page in about 100 lines", 28, INK).shift(DOWN * 0.4)
        self.mid(s, 0, 0.3, Indicate(fe[0], color=RED), FadeIn(d), rt=0.7)
        q = T("But is it the right page for your customers?", 30, GOLD).shift(DOWN * 1.8)
        self.mid(s, 0, 0.75, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · One courier, three screens
        s = "parcel"; self.title(2, "One courier, three screens")
        cr = node("courier: one set of named updates", GOLD, w=5.6).shift(LEFT * 3.0)
        sc = VGroup(node("web page", BLUE, w=2.6), node("phone app", BLUE, w=2.6), node("text message", BLUE, w=2.6)).arrange(DOWN, buff=0.45).shift(RIGHT * 4.2)
        self.go(s, 0, FadeIn(cr), rt=0.5)
        self.mid(s, 0, 0.3, LaggedStart(*[AnimationGroup(FadeIn(x), GrowArrow(link(cr, x))) for x in sc], lag_ratio=0.3), rt=1.0)
        mp = VGroup(T("updates = events from your server", 28, GOLD), T("each screen = a front end you can swap", 28, BLUE)).arrange(DOWN, buff=0.25).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(mp[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(mp[1]), rt=0.4)
        self.close(s)

        # 3 · Plain HTML and JavaScript
        s = "html"; self.title(3, "Plain HTML and JavaScript")
        hd = T("full control, no extra server", 30, GREEN).shift(UP * 2.3)
        self.go(s, 0, FadeIn(hd), rt=0.5)
        es = VGroup(node("EventSource", RED, w=2.8), T("takes only a URL: no POST body", 26, RED)).arrange(RIGHT, buff=0.5).shift(UP * 0.8)
        ft = VGroup(node("fetch", GREEN, w=2.8), T("reads the stream", 26, INK)).arrange(RIGHT, buff=0.5).shift(DOWN * 0.3)
        ab = VGroup(node("AbortController", GREEN, w=2.8), T("stops it", 26, INK)).arrange(RIGHT, buff=0.5).shift(DOWN * 1.4)
        for g in (ft, ab): g.align_to(es, LEFT)
        self.go(s, 1, FadeIn(es), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(ft), rt=0.4)
        self.mid(s, 1, 0.8, FadeIn(ab), rt=0.4)
        yr = T("stop, sources and feedback: yours to write", 28, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(yr), rt=0.5)
        self.close(s)

        # 4 · Gradio
        s = "gradio"; self.title(4, "Gradio")
        g = node("Gradio: a Python library for model pages", GOLD, w=6.2).shift(UP * 1.8)
        f = VGroup(T("chat interface: a stop button by default", 28, INK), T("manual flagging: thumbs up and down", 28, INK),
                   T("a tool step can show as a thought", 28, INK)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(g), rt=0.4)
        self.mid(s, 0, 0.35, FadeIn(f[0]), rt=0.4)
        self.mid(s, 0, 0.65, FadeIn(f[1]), rt=0.4)
        self.go(s, 1, FadeIn(f[2]), rt=0.4)
        qd = T("suits quick demos", 30, GREEN).shift(DOWN * 2.0)
        self.mid(s, 1, 0.55, FadeIn(qd), rt=0.4)
        self.close(s)

        # 5 · Chainlit
        s = "chainlit"; self.title(5, "Chainlit")
        c = node("Chainlit: a Python framework for chat, steps for tool calls", VIOLET, w=8.4).shift(UP * 1.8)
        q = T("A good choice for a new project? Make a guess.", 30, VIOLET).shift(UP * 0.4)
        self.go(s, 0, FadeIn(c), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(q), rt=0.4)
        no = VGroup(T("No. The original team no longer runs it.", 28, RED), T("Its GitHub repository is archived.", 28, RED),
                    T("Do not start new work on it.", 30, GOLD)).arrange(DOWN, buff=0.25).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(no[0]), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(no[1]), rt=0.4)
        self.mid(s, 1, 0.7, FadeIn(no[2]), rt=0.4)
        self.close(s)

        # 6 · Streamlit
        s = "streamlit"; self.title(6, "Streamlit")
        f = VGroup(node("one Python file", RED, w=3.0), node("chat elements", RED, w=2.8), node("a stop mode", RED, w=2.4), node("AppTest", RED, w=2.2)).arrange(RIGHT, buff=0.3).shift(UP * 1.4)
        at = T("AppTest: tests without a browser", 24, DIM).next_to(f, DOWN, buff=0.3)
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in f], lag_ratio=0.3), rt=1.2)
        self.mid(s, 0, 0.7, FadeIn(at), rt=0.4)
        rr = VGroup(T("every click runs the whole script again", 30, GOLD), T("a busy page needs care with state", 28, RED)).arrange(DOWN, buff=0.25).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(rr[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(rr[1]), rt=0.4)
        self.close(s)

        # 7 · Pick by the reader
        s = "pick"; self.title(7, "Pick by the reader")
        a = VGroup(node("internal tool or demo", BLUE, w=4.0), T("Streamlit or Gradio", 30, GOLD)).arrange(DOWN, buff=0.4).shift(LEFT * 3.2)
        b = VGroup(node("a page your customers use", GREEN, w=4.4), T("a plain web front end", 30, GOLD), T("full control of design and accessibility", 24, DIM)).arrange(DOWN, buff=0.3).shift(RIGHT * 3.2)
        self.go(s, 0, FadeIn(a[0]), rt=0.4)
        self.mid(s, 0, 0.5, FadeIn(a[1]), rt=0.4)
        self.go(s, 1, FadeIn(b[0]), rt=0.4)
        self.mid(s, 1, 0.4, FadeIn(b[1:]), rt=0.4)
        self.close(s)

        # 8 · The event contract
        s = "contract"; self.title(8, "The event contract")
        api = node("the same API", VIOLET, w=3.0).shift(UP * 2.0)
        ev = VGroup(*[node(t, c, w=1.9, h=0.7, size=24) for t, c in [("start", BLUE), ("status", BLUE), ("sources", BLUE), ("tokens", BLUE), ("done", GREEN), ("error", RED)]]).arrange(RIGHT, buff=0.2).shift(UP * 0.4)
        self.go(s, 0, FadeIn(api), rt=0.4)
        self.mid(s, 0, 0.4, LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in ev], lag_ratio=0.2), rt=1.2)
        r = VGroup(T("The event contract is the real interface.", 32, GOLD), T("The page is a client that you can replace.", 28, INK)).arrange(DOWN, buff=0.3).shift(DOWN * 1.6)
        self.go(s, 1, Write(r[0]), rt=0.6)
        self.mid(s, 1, 0.55, FadeIn(r[1]), rt=0.4)
        self.close(s)

        # 9 · One stream, many pages
        s = "moral"; self.title(9, "One stream, many pages")
        st = node("one event stream", VIOLET, w=3.6).shift(DOWN * 0.9)
        top = VGroup(node("demo: Streamlit or Gradio", GOLD, w=4.6), node("customers: a plain web page", GREEN, w=4.8)).arrange(RIGHT, buff=0.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(top[0]), rt=0.4)
        self.mid(s, 0, 0.3, FadeIn(top[1]), rt=0.4)
        a1 = Arrow(st.get_top() + LEFT * 0.6, top[0].get_bottom(), buff=0.12, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.15)
        a2 = Arrow(st.get_top() + RIGHT * 0.6, top[1].get_bottom(), buff=0.12, color=DIM, stroke_width=3, max_tip_length_to_length_ratio=0.15)
        self.mid(s, 0, 0.6, FadeIn(st), GrowArrow(a1), GrowArrow(a2), rt=0.6)
        nx = T("Next, in CI/CD, eval gates and deploy: the checks on every pull request", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.fin(s, 1, FadeIn(nx), rt=0.5)
        self.close(s)
