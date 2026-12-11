"""3Blue1Brown-style twin of "Long-term memory, and what to keep out" (w08d6-longterm), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
Claude memory tool: view, create, str_replace, insert, delete, rename; client-side; /memories paths. memory.py remember() refuses card-like numbers and words such as password; facts older than 180 days drop.
render: TIMELINE=.../w08d6-longterm.timeline.json manim -r 2560,1440 --fps 30 w08d6-longterm.manim.py LongTermMemory"""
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


class LongTermMemory(Scene):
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
        # 1 · Memory that outlives the chat
        s = "pickup"; self.title(1, "Memory that outlives the chat")
        ch = node("chat", BLUE, w=2.0).shift(LEFT * 4 + UP * 0.8)
        end = T("ends", 26, DIM).next_to(ch, DOWN, buff=0.2)
        mem = node("long-term memory", GREEN, w=3.6).shift(RIGHT * 1.0 + UP * 0.8)
        self.go(s, 0, FadeIn(ch), FadeIn(end), GrowArrow(arr(ch, mem)), FadeIn(mem), rt=0.8)
        w = T("Willison: an extra set of tools, the most promising approach", 26, DIM).to_edge(DOWN, buff=0.8)
        self.mid(s, 0, 0.6, FadeIn(w), rt=0.5)
        tl = VGroup(node("save note", GOLD, w=2.4, h=0.7, size=24), node("read note", GOLD, w=2.4, h=0.7, size=24), node("get bill", DIM, w=2.4, h=0.7, size=24)).arrange(RIGHT, buff=0.4).shift(DOWN * 1.0)
        self.go(s, 1, FadeIn(tl), rt=0.6)
        self.close(s)

        # 2 · The memory tool
        s = "tool"; self.title(2, "The memory tool")
        h = VGroup(T("Claude memory tool", 34, VIOLET), T("files, on Claude 4 and later", 26, DIM)).arrange(DOWN, buff=0.15).shift(UP * 1.8)
        self.go(s, 0, FadeIn(h), rt=0.6)
        cm = VGroup(*[node(f"<tt>{x}</tt>", VIOLET, w=2.8, h=0.75, size=26) for x in ["view", "create", "str_replace", "insert", "delete", "rename"]]).arrange_in_grid(rows=2, cols=3, buff=(0.4, 0.35)).shift(DOWN * 0.5)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in cm], lag_ratio=0.25), rt=1.6)
        self.close(s)

        # 3 · It runs on your side
        s = "yourside"; self.title(3, "It runs on your side")
        q = T("“Memory lives entirely in your application.”", 32, GREEN).shift(UP * 1.9)
        self.go(s, 0, FadeIn(q), rt=0.6)
        p = code(["/memories/preferences.md"], 28).shift(LEFT * 4.2 + DOWN * 0.3)
        hd = node("your handler", GOLD, w=2.6).shift(RIGHT * 0.6 + DOWN * 0.3)
        st = code(["store/u-17/preferences.md"], 26).shift(RIGHT * 4.5 + DOWN * 1.6)
        self.go(s, 1, FadeIn(p), GrowArrow(arr(p, hd)), FadeIn(hd), rt=0.7)
        sa = Arrow(hd.get_bottom(), st.get_top(), buff=0.1, color=DIM, stroke_width=3)
        sl = T("a folder for each user", 24, DIM).next_to(st, LEFT, buff=0.3)
        self.mid(s, 1, 0.5, GrowArrow(sa), FadeIn(st), FadeIn(sl), rt=0.7)
        self.close(s)

        # 4 · Save a note, read it back
        s = "example"; self.title(4, "Save a note, read it back")
        c1 = code(["create /memories/preferences.md", '"prefers to pay on the first"'], 26).shift(LEFT * 3.0 + UP * 1.0)
        self.go(s, 0, FadeIn(c1), rt=0.7)
        fd = node("this user's folder", GOLD, w=3.4).shift(RIGHT * 3.4 + UP * 1.0)
        self.go(s, 1, GrowArrow(arr(c1, fd)), FadeIn(fd), rt=0.6)
        lt = VGroup(T("a later chat:", 28, DIM), T("<tt>view</tt> first", 28, VIOLET), T("“prefers to pay on the first”", 28, GREEN)).arrange(RIGHT, buff=0.4).shift(DOWN * 1.3)
        self.mid(s, 1, 0.5, FadeIn(lt), rt=0.6)
        self.close(s)

        # 5 · Two added instructions
        s = "prompt"; self.title(5, "Two added instructions")
        h = T("the API adds to the prompt:", 28, DIM).shift(UP * 2.0)
        i1 = node("“Always view your memory directory before doing anything else.”", VIOLET, w=11.0, h=0.9, size=26).shift(UP * 0.6)
        i2 = node("Expect a reset of the context window at any moment.", VIOLET, w=11.0, h=0.9, size=26).shift(DOWN * 0.8)
        self.go(s, 0, FadeIn(h), FadeIn(i1), rt=0.6)
        self.go(s, 1, FadeIn(i2), rt=0.6)
        self.close(s)

        # 6 · Products choose differently
        s = "products"; self.title(6, "Products choose differently")
        a = VGroup(T("ChatGPT", 32, BLUE), T("adds past details to the prompt automatically", 26, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 0.8)
        b = VGroup(T("Claude chat memory", 32, VIOLET), T("started blank each time,", 26, INK), T("searched past chats through tools", 26, INK)).arrange(DOWN, buff=0.15).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 0, FadeIn(a), rt=0.6)
        self.mid(s, 0, 0.45, FadeIn(b), rt=0.6)
        w = T("Willison preferred the visible tool approach", 30, GOLD).shift(DOWN * 1.5)
        self.go(s, 1, FadeIn(w), rt=0.6)
        self.close(s)

        # 7 · What to keep out
        s = "keepout"; self.title(7, "What to keep out")
        ks = VGroup(*[node(x, RED, w=5.4, h=0.75, size=26) for x in ["card numbers, CVVs, PINs", "passwords, API keys, session tokens", "full account and routing numbers", "balances, payment status"]]).arrange(DOWN, buff=0.25).shift(UP * 0.1)
        self.go(s, 0, FadeIn(ks[0]), rt=0.4)
        self.mid(s, 0, 0.45, FadeIn(ks[1]), rt=0.4)
        self.mid(s, 0, 0.75, FadeIn(ks[2]), rt=0.4)
        lk = T("only a fresh, authorized lookup can answer", 24, DIM).next_to(ks[3], DOWN, buff=0.2)
        self.go(s, 1, FadeIn(ks[3]), FadeIn(lk), rt=0.5)
        self.close(s)

        # 8 · Stale on Tuesday
        s = "monday"; self.title(8, "Stale on Tuesday")
        mo = VGroup(T("Monday", 28, DIM), T("balance: 420", 32, GREEN)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 1.0)
        tu = VGroup(T("Tuesday", 28, DIM), T("saved: 420", 32, RED), T("real: 180", 28, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + UP * 1.0)
        self.go(s, 0, FadeIn(mo), rt=0.5)
        self.mid(s, 0, 0.5, FadeIn(tu), rt=0.5)
        r = VGroup(T("save stable facts: prefers to pay on the first", 28, GREEN), T("read live state through tools, every time", 28, GOLD)).arrange(DOWN, buff=0.3).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(r), rt=0.6)
        self.close(s)

        # 9 · A filter, the last line
        s = "filter"; self.title(9, "A filter, the last line")
        d = T("Claude docs: the model usually refuses; also strip sensitive data in code", 26, DIM).shift(UP * 2.0)
        self.go(s, 0, FadeIn(d), rt=0.6)
        fn = code(["def remember(fact):", r"    if re.search(r'\d{13,19}', fact): refuse", '    if "password" in fact: refuse'], 26).shift(UP * 0.2)
        self.go(s, 1, FadeIn(fn), rt=0.7)
        ld = T("a crude regular expression: the last line of defense", 28, GOLD).to_edge(DOWN, buff=0.9)
        self.mid(s, 1, 0.6, FadeIn(ld), rt=0.5)
        self.close(s)

        # 10 · Three more habits
        s = "habits"; self.title(10, "Three more habits")
        h = VGroup(*[node(x, GREEN, w=3.6, h=0.9, size=26) for x in ["scope per user", "cap each file or fact", "expire unused facts"]]).arrange(RIGHT, buff=0.4).shift(UP * 0.5)
        self.go(s, 0, FadeIn(h[0]), rt=0.4)
        self.mid(s, 0, 0.6, FadeIn(h[1]), rt=0.4)
        self.go(s, 1, FadeIn(h[2]), rt=0.4)
        e = T("<tt>memory.py</tt>: facts older than 180 days drop", 28, GOLD).shift(DOWN * 1.2)
        self.mid(s, 1, 0.5, FadeIn(e), rt=0.5)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        it = rows([("memory as tools on your side", GREEN), ("save stable facts", GREEN), ("read live state through tools", GOLD), ("keep secrets out", RED)], 32, 0.35).shift(UP * 0.5)
        self.go(s, 0, LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in it], lag_ratio=0.6), rt=2.6)
        n = T("Next: memory as an attack surface", 28, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
