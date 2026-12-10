"""3Blue1Brown-style twin of "How the pieces fit on your Mac" (w00s-setup), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w00s-setup.timeline.json manim -r 2560,1440 --fps 30 w00s-setup.manim.py Setup"""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, GOLD, VIOLET = "#58c4dd", "#83c167", "#fc6255", "#f0c674", "#b294f0"
config.background_color = BG

# Scripts write plain text with a little markup; tex() turns it into LaTeX, so "$5,000" stays a price, not math.
TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
TEX_SUB = [("<b>", r"\textbf{"), ("</b>", "}"), ("<i>", r"\emph{"), ("</i>", "}"), ("<tt>", r"\texttt{"), ("</tt>", "}"),
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"), ("    ", r"\quad ")]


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


def varrow(a, b, color=INK, buff=0.12):  # top to bottom, or bottom to top
    down = a.get_y() > b.get_y()
    return Arrow(a.get_bottom() if down else a.get_top(), b.get_top() if down else b.get_bottom(), buff=buff, stroke_width=4, color=color,
                 max_tip_length_to_length_ratio=0.15)


def person(color, r=0.3):
    return VGroup(Circle(r, color=color, fill_opacity=0.3), RoundedRectangle(corner_radius=0.2, width=r * 2.8, height=r * 2.6, color=color, fill_opacity=0.15)).arrange(DOWN, buff=0.08)


class Setup(Scene):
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


    def rows(self, items, size=32, buff=0.28):
        return VGroup(*[T(t, size, c) for t, c in items]).arrange(DOWN, aligned_edge=LEFT, buff=buff)

    def chain(self, labels, colors, w=2.6, size=28, buff=1.0):  # nodes in one row, linked left to right
        n = [node(t, c, w=w, size=size) for t, c in zip(labels, colors)]
        g = VGroup(*n).arrange(RIGHT, buff=buff)
        return n, [arrow(n[i], n[i + 1]) for i in range(len(n) - 1)], g

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        mac = node("Your Mac", INK, w=2.6)
        parts = [node(t, c, w=2.6, size=28) for t, c in [("Your code", BLUE), ("Models", VIOLET), ("Databases", GOLD), ("API keys", GREEN)]]
        for r, d in zip(parts, [UL, UR, DL, DR]):
            r.move_to(mac.get_center() + d * [3.6, 1.5, 0])
        lines = VGroup(*[DashedLine(mac.get_corner(d), r.get_corner(-d), color=DIM, stroke_width=2) for r, d in zip(parts, [UL, UR, DL, DR])])
        grp = VGroup(mac, *parts, lines).shift(DOWN * 0.4)
        self.go(s, 0, FadeIn(mac))
        self.go(s, 1, LaggedStart(*[FadeIn(r) for r in parts], lag_ratio=0.3), Create(lines), rt=1.6)
        q = T("So where does each one live, and why there?", 40, GOLD).to_edge(UP, buff=1.2)
        self.go(s, 2, Write(q))
        self.close(s)

        # 2 · A Mac full of Pythons
        s = "pile"; self.title(2, "A Mac full of Pythons")
        k = T("Start with something that you know: a Mac that collects tools.", 34, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(k))
        pys = [node(t, GOLD, w=4.2, size=28) for t in ["python3 of macOS", "Python of Homebrew", "a library from plain pip"]]
        col = VGroup(*pys).arrange(DOWN, buff=0.45).shift(LEFT * 3.2 + DOWN * 0.3)
        code = node("Your code", BLUE, w=2.6).move_to(RIGHT * 3.0 + DOWN * 0.3)
        arr = VGroup(*[Arrow(p.get_right(), code.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.08) for p in pys])
        self.go(s, 1, FadeIn(code), LaggedStart(*[AnimationGroup(FadeIn(p), GrowArrow(a)) for p, a in zip(pys, arr)], lag_ratio=0.5), rt=2.2)
        w = self.rows([("window 1: the import works", GREEN), ("window 2: the import fails", RED)], 30, 0.25).next_to(code, DOWN, buff=0.5)
        self.go(s, 2, FadeIn(w, shift=UP * 0.2))
        wish = T("The wish: one place for each part, and one command that checks them all.", 32, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(wish))
        self.close(s)

        # 3 · All in containers?
        s = "box"; self.title(3, "All in containers?")
        t = T("Put everything in containers?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(t))
        pg, mdl = node("Postgres", GOLD, w=2.4), node("A model", VIOLET, w=2.4)
        inside = VGroup(pg, mdl).arrange(DOWN, buff=0.5)
        vm = DashedVMobject(RoundedRectangle(corner_radius=0.25, width=3.4, height=inside.height + 1.3, color=DIM, stroke_width=3), num_dashes=40)
        vml = T("a small Linux VM", 28, DIM).next_to(vm, UP, buff=0.15)
        box = VGroup(vm, inside, vml).shift(LEFT * 2.6 + DOWN * 0.5)
        inside.move_to(vm)
        self.go(s, 1, Create(vm), FadeIn(vml), FadeIn(inside), rt=1.2)
        gpu = node("Apple GPU", GREEN, w=2.6).move_to(RIGHT * 4.6 + DOWN * 0.5).align_to(mdl, DOWN)
        link = DashedLine(mdl.get_right(), gpu.get_left(), color=RED, stroke_width=3)
        cross = Cross(scale_factor=0.22, stroke_color=RED).move_to(link.get_center())
        slow = T("no GPU in the VM: the model runs on the CPU, and slowly", 30, RED).to_edge(DOWN, buff=0.9)
        self.go(s, 2, FadeIn(gpu), Create(link), rt=0.8)
        self.play(FadeIn(cross), FadeIn(slow), run_time=0.6)
        m = T("Containers suit the databases. The models need the GPU.", 34, GREEN).to_edge(DOWN, buff=0.9)
        self.go(s, 3, FadeOut(cross), FadeOut(link), FadeOut(slow), mdl.animate.next_to(gpu, LEFT, buff=0.9), rt=1.0)
        a2 = arrow(mdl, gpu, GREEN)
        self.play(GrowArrow(a2), Write(m), run_time=0.9)
        self.close(s)

        # 4 · Kitchen prep
        s = "kitchen"; self.title(4, "Kitchen prep")
        t = T("The prep in a kitchen, before the first dinner service.", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(t))
        mp = T("Map it, part by part.", 30, DIM).next_to(t, DOWN, buff=0.35)
        self.go(s, 1, FadeIn(mp))
        pairs = [("the tool wall", "Homebrew and uv"), ("ingredients in the fridge", "the models"), ("the walk-in cold room", "the containers"),
                 ("the safe", "the Keychain"), ("the checklist of the chef", "make doctor")]
        L, R = VGroup(*[T(a, 30, GOLD) for a, b in pairs]), VGroup(*[T(b, 30, VIOLET) for a, b in pairs])
        L.arrange(DOWN, aligned_edge=RIGHT, buff=0.32).next_to(mp, DOWN, buff=0.45).shift(LEFT * 1.6)
        for r, l in zip(R, L):
            r.next_to(l, RIGHT, buff=1.4)
        arr = VGroup(*[Arrow(l.get_right(), r.get_left(), buff=0.15, stroke_width=3, color=DIM, max_tip_length_to_length_ratio=0.2) for l, r in zip(L, R)])
        for i in range(5):
            self.go(s, i + 2, FadeIn(L[i]), GrowArrow(arr[i]), FadeIn(R[i]), rt=0.7)
        brk = T("It breaks here: a kitchen preps every day. You set up once.", 30, RED).to_edge(DOWN, buff=0.45)
        self.go(s, 7, Write(brk))
        self.close(s)

        # 5 · Three layers
        s = "layers"; self.title(5, "Three layers")
        bands = self.rows([("1  Tools, straight on macOS: Homebrew, uv with Python 3.13, the Ollama app", BLUE),
                           ("2  Services, in containers: Postgres with pgvector, Phoenix", GOLD),
                           ("3  Secrets, in the Keychain", GREEN)], 30, 0.25).to_edge(UP, buff=1.2)
        self.go(s, 0, LaggedStart(*[FadeIn(b, shift=RIGHT * 0.2) for b in bands], lag_ratio=0.4), rt=1.4)
        n, a, g = self.chain(["uv", "Your code", "Ollama app", "Apple GPU"], [GREEN, BLUE, VIOLET, GREEN], w=2.5, buff=0.9)
        g.move_to(DOWN * 0.3)
        run = T("uv run python, from the repo root", 26, DIM).next_to(g, DOWN, buff=0.35).align_to(n[0], LEFT)
        self.go(s, 1, bands[1].animate.set_opacity(0.35), bands[2].animate.set_opacity(0.35), FadeIn(n[0]), GrowArrow(a[0]), FadeIn(n[1]), FadeIn(run), rt=1.0)
        port = T("localhost:11434", 26, VIOLET).next_to(a[1], UP, buff=0.3)
        self.go(s, 2, GrowArrow(a[1]), FadeIn(n[2]), FadeIn(port), GrowArrow(a[2]), FadeIn(n[3]), rt=1.2)
        self.travel(a[1], GOLD)
        guess = T("32 GB. How much text does a local model see by default? Make a guess.", 30, VIOLET).to_edge(DOWN, buff=0.6)
        self.go(s, 3, Write(guess))
        ans = T("4,096 tokens, about 6 pages. Longer input is cut, with no error.", 30, RED).move_to(guess)
        self.go(s, 4, ReplacementTransform(guess, ans))
        self.close(s)

        # 6 · Containers and keys
        s = "keys"; self.title(6, "Containers and keys")
        n1, a1, g1 = self.chain(["Your code", "Postgres + pgvector"], [BLUE, GOLD], w=3.4, buff=1.2)
        ph = node("Phoenix", GOLD, w=2.4)
        top = VGroup(g1, ph).arrange(RIGHT, buff=0.9).to_edge(UP, buff=1.3)
        self.go(s, 0, FadeIn(g1), GrowArrow(a1[0]), FadeIn(ph), rt=1.0)
        net = self.rows([("every port binds to 127.0.0.1", GREEN), ("a container reaches Ollama at host.docker.internal:11434", VIOLET)], 28, 0.2).next_to(top, DOWN, buff=0.45)
        self.go(s, 1, FadeIn(net[0]))
        self.play(FadeIn(net[1]), run_time=0.6)
        n2, a2, g2 = self.chain(["Keychain", "direnv", "env variable", "the SDK"], [GREEN, DIM, GOLD, BLUE], w=2.5, buff=0.8)
        g2.next_to(net, DOWN, buff=0.7)
        self.go(s, 2, FadeIn(n2[0]), rt=0.4)
        for i in range(3):
            self.play(GrowArrow(a2[i]), FadeIn(n2[i + 1]), run_time=0.6)
        self.travel(a2[0], GOLD, 0.5); self.travel(a2[1], GOLD, 0.5); self.travel(a2[2], GOLD, 0.5)
        nk = T("No key ever sits in a file.", 34, GREEN).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(nk))
        self.close(s)

        # 7 · Name it
        s = "name"; self.title(7, "Name it")
        h = T("These ideas have names.", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        W, x0, segs = 11.0, -5.5, [(0.38, GOLD, "macOS and your apps"), (0.2, BLUE, "your containers"), (0.24, VIOLET, "a loaded model"), (0.18, DIM, "free")]
        bar, labs, x = VGroup(), VGroup(), x0
        for f, c, lab in segs:
            r = Rectangle(width=W * f - 0.06, height=0.55, stroke_color=c, stroke_width=3, fill_color=c, fill_opacity=0.25).move_to([x + W * f / 2, 1.3, 0])
            bar.add(r); labs.add(T(lab, 24, c).next_to(r, DOWN, buff=0.15)); x += W * f
        um = T("unified memory: one 32 GB pool for the CPU and the GPU", 30, VIOLET).next_to(bar, UP, buff=0.3)
        self.go(s, 1, FadeIn(um), LaggedStart(*[AnimationGroup(FadeIn(b), FadeIn(l)) for b, l in zip(bar, labs)], lag_ratio=0.4), rt=1.8)
        doc = T("make doctor: one line per part", 32, GREEN).next_to(labs, DOWN, buff=0.55)
        chk = self.rows([("ok  Homebrew, git, uv, Python 3.13", GREEN), ("ok  Ollama, 2 models, a test chat", GREEN), ("ok  container engine, Postgres", GREEN),
                         ("warn  a key not added yet", GOLD), ("ok  JDK 21", GREEN)], 26, 0.12).next_to(doc, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(doc), LaggedStart(*[FadeIn(c, shift=RIGHT * 0.2) for c in chk], lag_ratio=0.3), rt=1.8)
        self.close(s)

        # 8 · Read the doctor
        s = "limits"; self.title(8, "Read the doctor")
        h = T("How do you read the doctor?", 36, INK).to_edge(UP, buff=1.2)
        self.go(s, 0, Write(h))
        chk = self.rows([("FAIL  Ollama: nothing answers on port 11434", RED), ("FAIL  Postgres: nothing listens on 5432", RED),
                         ("warn  the key is in the Keychain, no direnv allow", GOLD), ("ok  JDK 21", GREEN)], 30, 0.25).next_to(h, DOWN, buff=0.6)
        self.play(LaggedStart(*[FadeIn(c, shift=RIGHT * 0.2) for c in chk], lag_ratio=0.3), run_time=1.6)
        rule = T("Red FAIL: fix it before the Quick tour. Yellow warn: it can wait.", 30, INK).next_to(chk, DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rule))
        st = T("← start here", 28, VIOLET).next_to(chk[0], RIGHT, buff=0.4)
        top = T("Fix from the top down, then run the doctor again.", 30, VIOLET).next_to(rule, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(st), FadeIn(top))
        lim = self.rows([("Set a spend limit before your first paid call.", GREEN), ("A runaway loop then ends in a failed call, not a large bill.", GREEN)], 28, 0.15).to_edge(DOWN, buff=0.5)
        self.go(s, 3, Write(lim))
        self.close(s)

        # 9 · The moral
        s = "moral"; self.title(9, "The moral")
        q = T("Where does each part live?", 38, INK).to_edge(UP, buff=1.3)
        self.go(s, 0, Write(q))
        four = self.rows([("Code in a uv project.", BLUE), ("Models on the GPU.", VIOLET), ("Databases in containers.", GOLD), ("Keys from the Keychain.", GREEN)], 36, 0.35).next_to(q, DOWN, buff=0.6)
        self.go(s, 1, LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in four], lag_ratio=0.5), rt=2.4)
        doc = T("And one doctor to check them all.", 36, GOLD).next_to(four, DOWN, buff=0.6)
        self.go(s, 2, Write(doc))
        nx = T("Next: The whole map, in one sitting.", 30, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 3, FadeIn(nx))
        self.close(s)
