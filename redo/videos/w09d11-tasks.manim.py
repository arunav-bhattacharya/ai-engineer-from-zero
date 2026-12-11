"""3Blue1Brown-style twin of "Tasks, messages, parts and artifacts" (w09d11-tasks), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
One call end to end (message, task working -> completed, artifact with text + data parts); message, task, part, artifact; task states; input required; wait, stream, push; ADK helpers; wrap with the A2A Python SDK; three surprises.
render: TIMELINE=.../w09d11-tasks.timeline.json manim -r 2560,1440 --fps 30 w09d11-tasks.manim.py A2ATasks"""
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
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=2.5)


class A2ATasks(Scene):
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
        # x264 puts a keyframe every 8.33 s inside one long wait, and latelines sees it as a change.
        # A wait that ends 4.3 s before the fade starts a new segment before the 4 s check window.
        if SC[sid]["end"] - 0.55 - self.renderer.time > 4.5:
            self.until(SC[sid]["end"] - 4.85)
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
        # 1 · The call itself
        s = "pickup"; self.title(1, "The call itself")
        c = node("coordinator reads the Agent Card", BLUE, w=5.6).shift(UP * 1.4)
        self.go(s, 0, FadeIn(c), rt=0.5)
        q = rows([("What comes back?", VIOLET), ("How do you follow a job that takes minutes?", VIOLET)], 30, 0.3).shift(DOWN * 0.4)
        self.mid(s, 0, 0.4, FadeIn(q), rt=0.6)
        self.close(s)

        # 2 · One call, start to end
        s = "call"; self.title(2, "One call, start to end")
        co = node("coordinator", BLUE, w=2.8).shift(LEFT * 3.6 + UP * 2.0)
        hp = node("help agent", VIOLET, w=2.8).shift(RIGHT * 3.6 + UP * 2.0)
        ms = code(['text: "Is there a fee if I pay by debit card?"'], 22).move_to(UP * 1.05)
        self.go(s, 0, FadeIn(co), FadeIn(hp), rt=0.4)
        self.mid(s, 0, 0.35, GrowArrow(arr(co, hp)), FadeIn(ms), rt=0.6)
        st = VGroup(node("task: working", GOLD, w=3.2, h=0.8, size=26), node("task: completed", GREEN, w=3.4, h=0.8, size=26)).arrange(RIGHT, buff=1.0).shift(DOWN * 0.3)
        sa = arr(st[0], st[1])
        self.go(s, 1, FadeIn(st[0]), rt=0.5)
        self.mid(s, 1, 0.3, GrowArrow(sa), FadeIn(st[1]), rt=0.5)
        af = VGroup(T("artifact", 28, GREEN), T("text part: the answer", 24, INK), T("data part: the sources", 24, INK)).arrange(DOWN, buff=0.15).next_to(st[1], DOWN, buff=0.35)
        self.mid(s, 1, 0.6, FadeIn(af), rt=0.6)
        self.close(s)

        # 3 · The four nouns
        s = "nouns"; self.title(3, "The four nouns")
        nn = VGroup(*[VGroup(node(a, c, w=2.6), T(b, 22, INK)).arrange(DOWN, buff=0.25) for a, b, c in [
            ("message", "one turn: role, ID, parts", BLUE), ("task", "unit of work: ID, state, history", GOLD), ("part", "text, bytes, file link, JSON", VIOLET), ("artifact", "a task output, made of parts", GREEN)]]).arrange(RIGHT, buff=0.45).shift(UP * 0.3)
        self.go(s, 0, FadeIn(nn[0]), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(nn[1]), rt=0.5)
        self.go(s, 1, FadeIn(nn[2]), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(nn[3]), rt=0.5)
        self.close(s)

        # 4 · A job for a contractor
        s = "contractor"; self.title(4, "A job for a contractor")
        nt = VGroup(node("note: fix the leak under the sink", BLUE, w=5.0), T("a job number", 26, GOLD), T("the work + a receipt + photos", 26, GREEN)).arrange(DOWN, buff=0.35).shift(UP * 0.9)
        self.go(s, 0, FadeIn(nt[0]), rt=0.5)
        self.mid(s, 0, 0.4, FadeIn(nt[1]), rt=0.4)
        self.mid(s, 0, 0.7, FadeIn(nt[2]), rt=0.4)
        mp = VGroup(T("note = message     job number = task", 28, VIOLET), T("receipt, photos = parts     the work = the artifact", 28, VIOLET)).arrange(DOWN, buff=0.2).to_edge(DOWN, buff=0.8)
        self.go(s, 1, FadeIn(mp[0]), rt=0.5)
        self.mid(s, 1, 0.5, FadeIn(mp[1]), rt=0.5)
        self.close(s)

        # 5 · The states of a task
        s = "states"; self.title(5, "The states of a task")
        sb, sar = chain(["submitted", "working"], [DIM, GOLD], w=2.6, buff=0.8)
        VGroup(sb, sar).shift(UP * 1.6 + LEFT * 2.2)
        ir = VGroup(node("input required", VIOLET, w=3.2, h=0.8, size=26), node("auth required", VIOLET, w=3.2, h=0.8, size=26)).arrange(DOWN, buff=0.3).next_to(sb[1], RIGHT, buff=1.0)
        self.go(s, 0, FadeIn(sb), Create(sar), rt=0.6)
        self.mid(s, 0, 0.35, FadeIn(ir[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(ir[1]), rt=0.4)
        en = VGroup(*[node(x, c, w=2.6, h=0.8, size=26) for x, c in [("failed", RED), ("completed", GREEN), ("rejected", RED), ("canceled", DIM)]]).arrange(RIGHT, buff=0.35).shift(DOWN * 1.2)
        el = T("end states", 24, DIM).next_to(en, UP, buff=0.2)
        self.go(s, 1, FadeIn(el), LaggedStart(*[FadeIn(e_) for e_ in en], lag_ratio=0.3), rt=1.2)
        self.close(s)

        # 6 · The agent asks back
        s = "guess"; self.title(6, "The agent asks back")
        ab = T("“Which card network do you mean?”", 32, INK).shift(UP * 1.6)
        g = T("Which state is the task in?", 30, VIOLET).shift(UP * 0.4)
        self.go(s, 0, FadeIn(ab), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(g), rt=0.4)
        a = VGroup(node("input required", VIOLET, w=3.6), T("waits for your next message, on the same task ID", 26, INK)).arrange(DOWN, buff=0.3).shift(DOWN * 0.8)
        self.go(s, 1, FadeOut(g), FadeIn(a), rt=0.5)
        self.close(s)

        # 7 · Three ways to get results
        s = "ways"; self.title(7, "Three ways to get results")
        w3 = VGroup(*[VGroup(node(a, c, w=3.0), T(b, 22, INK), T(b2, 22, INK)).arrange(DOWN, buff=0.15) for a, b, b2, c in [
            ("wait", "send message returns at the end", "or when it needs input", BLUE), ("stream", "connection stays open", "server-sent events per change", GREEN), ("push", "agent posts to your webhook", "when the task changes", GOLD)]]).arrange(RIGHT, buff=0.6).shift(UP * 0.6)
        self.go(s, 0, FadeIn(w3[0]), rt=0.5)
        self.mid(s, 0, 0.45, FadeIn(w3[1]), rt=0.5)
        self.go(s, 1, FadeIn(w3[2]), rt=0.5)
        pl = T("or poll with get task at any time", 26, DIM).shift(DOWN * 1.5)
        self.mid(s, 1, 0.7, FadeIn(pl), rt=0.4)
        self.close(s)

        # 8 · A2A in Google ADK
        s = "adk"; self.title(8, "A2A in Google ADK")
        h1 = VGroup(node("helper 1", GOLD, w=2.4), T("ADK agent → a web app: serves its card and tasks", 26, INK)).arrange(RIGHT, buff=0.5)
        h2 = VGroup(node("helper 2", GOLD, w=2.4), T("a remote agent used as a sub-agent", 26, INK)).arrange(RIGHT, buff=0.5)
        hh = VGroup(h1, h2).arrange(DOWN, buff=0.6, aligned_edge=LEFT).shift(UP * 0.2)
        self.go(s, 0, FadeIn(h1), rt=0.5)
        self.mid(s, 0, 0.55, FadeIn(h2), rt=0.5)
        self.close(s)

        # 9 · Wrap your own agent
        s = "wrap"; self.title(9, "Wrap your own agent")
        h = T("plain Python help agent + the A2A Python SDK", 28, DIM).shift(UP * 2.2)
        ex = VGroup(node("executor", BLUE, w=2.6), node("help agent", VIOLET, w=2.8)).arrange(RIGHT, buff=1.2).shift(UP * 1.1)
        self.go(s, 0, FadeIn(h), FadeIn(ex[0]), rt=0.5)
        self.mid(s, 0, 0.5, GrowArrow(arr(ex[0], ex[1])), FadeIn(ex[1]), rt=0.5)
        bx, ar = chain(["started", "artifact", "complete"], [GOLD, GREEN, GREEN], w=2.6, buff=0.8)
        VGroup(bx, ar).shift(DOWN * 0.6)
        tu = T("task updater, in order", 24, DIM).next_to(bx, UP, buff=0.2)
        self.go(s, 1, FadeIn(tu), FadeIn(bx), Create(ar), rt=1.0)
        il = T("the coordinator changes one import line", 28, GREEN).shift(DOWN * 2.0)
        self.mid(s, 1, 0.6, FadeIn(il), rt=0.5)
        self.close(s)

        # 10 · Three surprises
        s = "surprise"; self.title(10, "Three surprises")
        it = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(a, 26, INK)).arrange(RIGHT, buff=0.4) for i, a in [
            (1, "send the task before any status update, or the client errors"), (2, "ADK's default reply put the internal tool call in history"), (3, "a number in a data part comes back as a float: 4 → 4.0")]]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        h = T("found by the offline runs", 26, DIM).next_to(it, UP, buff=0.5)
        self.go(s, 0, FadeIn(h), FadeIn(it[0], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(it[1], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.6, FadeIn(it[2], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = rows([("a message carries one turn", BLUE), ("a task carries the job and its state", GOLD), ("parts carry the content", VIOLET), ("an artifact holds the result", GREEN)], 30, 0.3).shift(UP * 0.6)
        self.go(s, 0, LaggedStart(*[FadeIn(x_, shift=RIGHT * 0.2) for x_ in it], lag_ratio=0.5), rt=2.4)
        n = T("Next: what changes when the call crosses a network", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
