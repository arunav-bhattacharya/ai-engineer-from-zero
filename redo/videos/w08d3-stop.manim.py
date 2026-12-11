"""3Blue1Brown-style twin of "Every way a loop can stop" (w08d3-stop), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Claude stop reasons: end_turn, tool_use, max_tokens, refusal, pause_turn. OpenAI: no function_call items. Ollama: no tool calls; finish_reason stop or length.
render: TIMELINE=.../w08d3-stop.timeline.json manim -r 2560,1440 --fps 30 w08d3-stop.manim.py StopReasons"""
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


def arr(a, b, color=DIM, buff=0.1):  # left to right, a box edge to a box edge
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=3, color=color, max_tip_length_to_length_ratio=0.25)


def chain(labels, colors, w=2.6, buff=0.8, h=0.9, size=28):
    boxes = VGroup(*[node(t, c, w=w, h=h, size=size) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[arr(boxes[i], boxes[i + 1]) for i in range(len(boxes) - 1)])
    return boxes, arrows


def code(lines, size=24, color=INK, w=None):  # a code card: <tt> lines in a dark box, leading spaces kept as indents
    cw = T("<tt>mmmmmmmmmm</tt>", size).width / 10
    body = VGroup(*[T(f"<tt>{l.strip()}</tt>" if l.strip() else "<tt>.</tt>", size, color) for l in lines]).arrange(DOWN, buff=0.14, aligned_edge=LEFT)
    for m, l in zip(body, lines):
        if not l.strip():
            m.set_opacity(0)
        m.shift(RIGHT * cw * (len(l) - len(l.lstrip())))
    box = RoundedRectangle(corner_radius=0.15, width=(w or body.width + 0.6), height=body.height + 0.5, stroke_color=DIM, stroke_width=2, fill_color="#1a1c22", fill_opacity=1)
    return VGroup(box, body.move_to(box))


def rows(items, size=30, buff=0.35):  # [(text, color)] as a left aligned list
    return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def bar_chart(vals, labels, colors, unit=0.22, w=1.1, buff=0.9, size=26):  # bars grow from one base line
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, unit * v), stroke_width=0, fill_color=c, fill_opacity=0.85) for v, c in zip(vals, colors)])
    bars.arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, c).next_to(b, DOWN, buff=0.2) for l, b, c in zip(labels, bars, colors)])
    return bars, labs


def strike(m, color=RED):  # a line through a word: it stays readable
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)


class StopReasons(Scene):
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

    def travel(self, a, color=GOLD, rt=0.9):  # a dot along an arrow
        d = Dot(a.get_start(), radius=0.09, color=color)
        self.add(d)
        self.play(MoveAlongPath(d, Line(a.get_start(), a.get_end())), run_time=rt)
        self.remove(d)

    def construct(self):
        # 1 · Why did the model stop?
        s = "pickup"; self.title(1, "Why did the model stop?")
        sr = code(['"stop_reason": "tool_use"'], 32).shift(UP * 1.6)
        self.go(s, 0, FadeIn(sr), rt=0.7)
        sm = T("your loop: a small state machine over this field", 30, INK).next_to(sr, DOWN, buff=0.5)
        self.mid(s, 0, 0.6, FadeIn(sm), rt=0.6)
        lp = code(['while stop_reason == "tool_use":', "    run the tools, call again"], 28).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(lp), rt=0.6)
        self.close(s)

        # 2 · A payment status field
        s = "status"; self.title(2, "A payment status field")
        st = VGroup(*[node(x, c, w=2.4, h=0.75, size=26) for x, c in [("settled", GREEN), ("pending", GOLD), ("failed", RED), ("returned", VIOLET)]]).arrange(DOWN, buff=0.25).shift(LEFT * 3.4 + DOWN * 0.1)
        ac = VGroup(*[T(x, 28, INK) for x in ["close the case", "check again later", "alert the payer", "credit the money back"]])
        for a_, b_ in zip(ac, st): a_.next_to(b_, RIGHT, buff=1.6)
        ars = VGroup(*[arr(b_, a_) for a_, b_ in zip(ac, st)])
        self.go(s, 0, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.2), rt=0.9)
        self.mid(s, 0, 0.6, LaggedStart(*[AnimationGroup(GrowArrow(a_), FadeIn(b_)) for a_, b_ in zip(ars, ac)], lag_ratio=0.2), rt=1.0)
        mp = T("status = the stop reason    each action = one branch of your loop", 28, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(mp), rt=0.6)
        self.close(s)

        # 3 · end_turn and tool_use
        s = "two"; self.title(3, "end_turn and tool_use")
        a = VGroup(node("<tt>end_turn</tt>", GREEN, w=3.0), T("finished: return its text", 30, GREEN)).arrange(DOWN, buff=0.35)
        b = VGroup(node("<tt>tool_use</tt>", BLUE, w=3.0), T("run the tools, and loop", 30, BLUE)).arrange(DOWN, buff=0.35)
        VGroup(a, b).arrange(RIGHT, buff=2.0).shift(UP * 0.3)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(b), rt=0.5)
        lb = CurvedArrow(b[0].get_corner(DR) + RIGHT * 0.15 + UP * 0.1, b[0].get_corner(UR) + RIGHT * 0.15 + DOWN * 0.1, angle=PI * 0.9, color=BLUE)
        self.mid(s, 0, 0.75, Create(lb), rt=0.5)
        self.close(s)

        # 4 · max_tokens: a cut-off
        s = "maxtok"; self.title(4, "max_tokens: a cut-off")
        cap = DashedLine(UP * 1.8, DOWN * 0.6, color=RED).shift(RIGHT * 2.0)
        cl = T("<tt>max_tokens</tt> cap", 26, RED).next_to(cap, UP, buff=0.15)
        bar = Rectangle(width=0.1, height=0.6, stroke_width=0, fill_color=INK, fill_opacity=0.8).move_to(LEFT * 4.5 + UP * 0.9, aligned_edge=LEFT)
        self.go(s, 0, Create(cap), FadeIn(cl), FadeIn(bar), rt=0.6)
        self.play(bar.animate.stretch_to_fit_width(6.5).move_to(LEFT * 4.5 + UP * 0.9, aligned_edge=LEFT), run_time=1.2)
        mid_ = T("stopped in the middle", 28, RED).next_to(bar, DOWN, buff=0.3)
        self.mid(s, 0, 0.75, FadeIn(mid_), rt=0.4)
        th = Rectangle(width=6.5, height=0.6, stroke_width=0, fill_color=VIOLET, fill_opacity=0.6).move_to(LEFT * 4.5 + DOWN * 0.3, aligned_edge=LEFT)
        thl = T("hidden thinking, no text yet", 26, INK).move_to(th)
        self.go(s, 1, mid_.animate.set_opacity(0), FadeIn(th), FadeIn(thl), rt=0.7)
        fl = T("Treat it as a failure, not as an answer.", 32, RED).to_edge(DOWN, buff=0.7)
        self.mid(s, 1, 0.6, Write(fl), rt=0.8)
        self.close(s)

        # 5 · refusal
        s = "refusal"; self.title(5, "refusal")
        r = node("<tt>refusal</tt>: the model declined", RED, w=6.0).shift(UP * 0.8)
        no = T("Do not send the same request again in a loop.", 32, GOLD).shift(DOWN * 0.8)
        self.go(s, 0, FadeIn(r), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(no), rt=0.6)
        self.close(s)

        # 6 · pause_turn
        s = "pause"; self.title(6, "pause_turn")
        lp = node("server-side tool loop (web search)", GOLD, w=6.4).shift(UP * 1.4)
        cp = T("hit its cap: <tt>pause_turn</tt>", 30, GOLD).next_to(lp, DOWN, buff=0.3)
        self.go(s, 0, FadeIn(lp), FadeIn(cp), rt=0.7)
        ar_ = T("tools that Anthropic runs for you", 26, DIM).next_to(cp, DOWN, buff=0.25)
        self.mid(s, 0, 0.6, FadeIn(ar_), rt=0.5)
        conv = VGroup(node("conversation", BLUE, w=2.8, h=0.75, size=26), node("+ paused reply", GOLD, w=2.8, h=0.75, size=26)).arrange(RIGHT, buff=0.2)
        mdl = node("model continues", GREEN, w=3.2, h=0.75, size=26)
        VGroup(conv, mdl).arrange(RIGHT, buff=1.0).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(conv), GrowArrow(arr(conv, mdl)), FadeIn(mdl), rt=0.8)
        self.close(s)

        # 7 · OpenAI: no more calls
        s = "openai"; self.title(7, "OpenAI: no more calls")
        f = T("a response with no <tt>function_call</tt> items: the final one", 30, BLUE).shift(UP * 1.6)
        self.go(s, 0, FadeIn(f), rt=0.7)
        g = T("Agents guide: two ways for a run to end", 28, DIM).shift(UP * 0.4)
        w1 = node("a call to the final-output tool", GREEN, w=5.2, h=0.8, size=26)
        w2 = node("a reply with no tool calls", GREEN, w=5.2, h=0.8, size=26)
        VGroup(w1, w2).arrange(RIGHT, buff=0.6).shift(DOWN * 0.8)
        self.go(s, 1, FadeIn(g), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(w1), rt=0.5)
        self.mid(s, 1, 0.75, FadeIn(w2), rt=0.5)
        self.close(s)

        # 8 · Ollama: finish_reason
        s = "ollama"; self.title(8, "Ollama: finish_reason")
        o = T("a message with no tool calls ends the loop", 30, GREEN).shift(UP * 1.8)
        self.go(s, 0, FadeIn(o), rt=0.6)
        fr = T("OpenAI-style endpoint: <tt>finish_reason</tt>", 28, DIM).shift(UP * 0.7)
        c1 = VGroup(node("<tt>stop</tt>", GREEN, w=2.0), T("an answer", 28, GREEN)).arrange(DOWN, buff=0.25)
        c2 = VGroup(node("<tt>length</tt>", RED, w=2.0), T("cut off", 28, RED)).arrange(DOWN, buff=0.25)
        VGroup(c1, c2).arrange(RIGHT, buff=2.4).shift(DOWN * 0.8)
        self.mid(s, 0, 0.4, FadeIn(fr), FadeIn(c1), FadeIn(c2), rt=0.8)
        fl = T("<tt>agent_loop_local.py</tt>: length is a failure", 28, GOLD).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(fl), rt=0.6)
        self.close(s)

        # 9 · Add a step limit
        s = "warn"; self.title(9, "Add a step limit")
        ex = code(["while True:", "    resp = chat(...)", "    if not resp.tool_calls: break"], 28).shift(LEFT * 2.6 + UP * 0.4)
        nl = T("Ollama example: no step limit", 28, RED).next_to(ex, DOWN, buff=0.35)
        fx = code(["for step in range(MAX_STEPS):"], 28).shift(RIGHT * 3.4 + UP * 0.4)
        self.go(s, 0, FadeIn(ex), FadeIn(nl), rt=0.7)
        self.mid(s, 0, 0.55, FadeIn(fx), GrowArrow(Arrow(ex.get_right(), fx.get_left(), buff=0.15, color=GREEN, stroke_width=3)), rt=0.7)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        it = VGroup(*[VGroup(T(a_, 30, c_), T(b_, 30, INK)).arrange(RIGHT, buff=0.4) for a_, b_, c_ in
                      [("<tt>tool_use</tt>", "loop", BLUE), ("<tt>end_turn</tt>", "return", GREEN), ("<tt>max_tokens</tt>, <tt>refusal</tt>", "failures", RED), ("<tt>pause_turn</tt>", "send it back", GOLD)]]).arrange(DOWN, buff=0.4, aligned_edge=LEFT).shift(UP * 0.4)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=3.0)
        n = T("Next: guards that the model cannot talk past", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
