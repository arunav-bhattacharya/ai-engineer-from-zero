"""3Blue1Brown-style twin of "Test it, connect it, take it remote" (w09d2-connect), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
check script over stdio; MCP Inspector (keep it updated); Claude Desktop starts servers from the Finder (absolute paths, full restart); claude mcp add with --scope local, project or user; HTTP transport at /mcp; a state handle is not authentication.
render: TIMELINE=.../w09d2-connect.timeline.json manim -r 2560,1440 --fps 30 w09d2-connect.manim.py ConnectRemote"""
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


class ConnectRemote(Scene):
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
        # 1 · A failed connection
        s = "pickup"; self.title(1, "A failed connection")
        ed = node("works in your editor", GREEN, w=4.0).shift(LEFT * 3.2 + UP * 0.8)
        cd = node("Claude Desktop", VIOLET, w=3.2).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 0, FadeIn(ed), rt=0.5)
        fl = T("connection failed (no details)", 28, RED).next_to(cd, DOWN, buff=0.3)
        self.mid(s, 0, 0.5, FadeIn(cd), FadeIn(fl), rt=0.6)
        q = T("Where do you look first?", 32, GOLD).shift(DOWN * 1.4)
        self.go(s, 1, FadeIn(q), rt=0.5)
        self.close(s)

        # 2 · Test the server alone
        s = "alone"; self.title(2, "Test the server alone")
        h = T("a chat app is a slow place to find a bug", 28, DIM).shift(UP * 2.0)
        self.go(s, 0, FadeIn(h), rt=0.5)
        bx, ar = chain(["check script", "start over stdio", "list tools", "call one"], [GOLD, BLUE, GREEN, GREEN], w=2.8, buff=0.5, size=26)
        VGroup(bx, ar).shift(UP * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.4), Create(ar), rt=1.6)
        self.close(s)

        # 3 · The MCP Inspector
        s = "inspector"; self.title(3, "The MCP Inspector")
        br = RoundedRectangle(corner_radius=0.15, width=7.0, height=2.6, stroke_color=BLUE, stroke_width=3).shift(UP * 0.6)
        bl = T("MCP Inspector, in your browser", 26, BLUE).next_to(br, UP, buff=0.15)
        it = VGroup(T("tools: list, call by hand", 28, INK), T("late_fee(bill_id) → result", 26, GREEN)).arrange(DOWN, buff=0.3).move_to(br)
        self.go(s, 0, Create(br), FadeIn(bl), FadeIn(it), rt=0.8)
        up = T("keep it updated: an old version let a web page run commands", 28, RED).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(up), rt=0.6)
        self.close(s)

        # 4 · Works in your terminal
        s = "guess"; self.title(4, "Works in your terminal")
        cf = code(['"command": "uv",', '"args": ["run", "server.py"]'], 26).shift(UP * 1.4)
        self.go(s, 0, FadeIn(cf), rt=0.6)
        g = T("Works in your terminal. In the app?", 32, GOLD).shift(DOWN * 0.1)
        self.mid(s, 0, 0.7, FadeIn(g), rt=0.5)
        no = T("Often, no: started from the Finder, no path list, no repo folder", 28, RED).shift(DOWN * 1.3)
        self.go(s, 1, FadeIn(no), rt=0.6)
        self.close(s)

        # 5 · Take me home
        s = "taxi"; self.title(5, "Take me home")
        a = VGroup(T("“Take me home.”", 30, DIM), T("“12 Elm Road, Springfield.”", 30, GREEN)).arrange(DOWN, buff=0.4).shift(LEFT * 3.0 + UP * 0.8)
        self.go(s, 0, FadeIn(a[0]), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(a[1]), rt=0.5)
        mp = rows([("driver = Claude Desktop", VIOLET), ("home = the folder your shell knows", VIOLET), ("full address = an absolute path", VIOLET)], 26, 0.2).shift(RIGHT * 3.2 + UP * 0.8)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in mp], lag_ratio=0.6), rt=1.8)
        br = T("Where it breaks: a driver asks you. The app only fails.", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(br), rt=0.5)
        self.close(s)

        # 6 · Absolute paths, then restart
        s = "fix"; self.title(6, "Absolute paths, then restart")
        cf = code(['"command": "/Users/you/.local/bin/uv",', '"args": ["--directory", "/Users/you/repo", "run", "server.py"]'], 24).shift(UP * 1.0)
        self.go(s, 0, FadeIn(cf), rt=0.6)
        q = T("then quit the app fully, and open it again", 30, GREEN).shift(DOWN * 0.8)
        self.mid(s, 0, 0.6, FadeIn(q), rt=0.5)
        self.close(s)

        # 7 · Claude Code
        s = "code"; self.title(7, "Claude Code")
        c = code(["claude mcp add late-fees -- uv run server.py"], 28).shift(UP * 1.4)
        bl = T("after the two dashes: the start command", 26, GOLD).next_to(c, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(c), rt=0.6)
        self.mid(s, 0, 0.6, FadeIn(bl), rt=0.5)
        sc = VGroup(node("local (default)", BLUE, w=3.2), node("project: shared file", GREEN, w=3.8), node("user", BLUE, w=2.0)).arrange(RIGHT, buff=0.4).shift(DOWN * 1.2)
        sl = T("<tt>--scope</tt>", 28, INK).next_to(sc, UP, buff=0.25)
        self.go(s, 1, FadeIn(sl), FadeIn(sc), rt=0.6)
        self.close(s)

        # 8 · The usual failures
        s = "list"; self.title(8, "The usual failures")
        f = VGroup(*[VGroup(T(f"<b>{i}</b>", 30, GOLD), T(x, 28, INK)).arrange(RIGHT, buff=0.4) for i, x in enumerate(
            ["a relative path, or a bare python with no MCP package", "a print to standard output", "a crash at start: run the exact command in a terminal", "no restart; after it, read the server log"], 1)]).arrange(DOWN, buff=0.4, aligned_edge=LEFT)
        self.go(s, 0, FadeIn(f[0], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 0, 0.75, FadeIn(f[1], shift=RIGHT * 0.2), rt=0.5)
        self.go(s, 1, FadeIn(f[2], shift=RIGHT * 0.2), rt=0.5)
        self.mid(s, 1, 0.55, FadeIn(f[3], shift=RIGHT * 0.2), rt=0.5)
        self.close(s)

        # 9 · Take it remote
        s = "remote"; self.title(9, "Take it remote")
        a = VGroup(T("stdio", 30, GREEN), T("one machine", 26, INK)).arrange(DOWN, buff=0.2).shift(LEFT * 3.4 + UP * 0.8)
        b = VGroup(T("HTTP", 30, BLUE), T("the team", 26, INK)).arrange(DOWN, buff=0.2).shift(RIGHT * 3.4 + UP * 0.8)
        self.go(s, 0, FadeIn(a), rt=0.5)
        self.mid(s, 0, 0.6, FadeIn(b), GrowArrow(arr(a, b)), rt=0.6)
        c = code(["https://fees.example.com/mcp"], 28).shift(DOWN * 1.2)
        ol = T("one option in the run command switches the transport", 26, DIM).next_to(c, UP, buff=0.3)
        self.go(s, 1, FadeIn(ol), FadeIn(c), rt=0.6)
        self.close(s)

        # 10 · A handle is not a password
        s = "handle"; self.title(10, "A handle is not a password")
        h = node("handle: PAY-0043", GOLD, w=3.4).shift(LEFT * 3.4 + UP * 1.2)
        self.go(s, 0, FadeIn(h), rt=0.5)
        nt = T("“The handle proves who you are.”  It does not.", 28, RED).shift(UP * 0.0)
        self.mid(s, 0, 0.6, FadeIn(nt), rt=0.5)
        g = T("guidance: never treat a state handle as authentication", 28, DIM).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(g), rt=0.6)
        u = node("user ID: who asks", GREEN, w=3.4).shift(RIGHT * 3.4 + UP * 1.2)
        hl = T("which payment", 24, GOLD).next_to(h, DOWN, buff=0.15)
        ck = T("the tool checks both", 32, GREEN).shift(DOWN * 1.9)
        self.go(s, 2, FadeIn(u), FadeIn(hl), rt=0.5)
        self.mid(s, 2, 0.6, FadeIn(ck), rt=0.4)
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        bx, ar = chain(["test alone", "absolute paths", "restart", "read the log"], [GOLD, GREEN, GREEN, BLUE], w=2.7, buff=0.5, size=26)
        VGroup(bx, ar).shift(UP * 0.9)
        self.go(s, 0, LaggedStart(*[FadeIn(b_) for b_ in bx], lag_ratio=0.3), Create(ar), rt=1.4)
        sh = T("share over HTTP; check the user on every handle", 30, GOLD).shift(DOWN * 0.6)
        self.mid(s, 0, 0.65, FadeIn(sh), rt=0.5)
        n = T("Next: Human approval steps", 30, GOLD).to_edge(DOWN, buff=0.6)
        self.go(s, 1, FadeIn(n), rt=0.5)
        self.close(s)
