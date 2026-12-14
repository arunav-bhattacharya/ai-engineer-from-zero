"""Manim version of "A copy is not a cage: limits in the harness, checks on the files" (w09d12-cage).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline)."""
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
           ("“", "``"), ("”", "''"), ("’", "'"), ("→", r"$\rightarrow$"), ("←", r"$\leftarrow$"), ("⇒", r"$\Rightarrow$"),
           ("×", r"$\times$"), ("·", r"$\cdot$"), ("    ", r"\quad ")]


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


def link(a, b, color=INK, both=False, buff=0.1):
    """An arrow between the nearest sides of two nodes."""
    A = a.get_right() if a.get_x() < b.get_x() - 0.5 else a.get_left() if a.get_x() > b.get_x() + 0.5 else (a.get_bottom() if a.get_y() > b.get_y() else a.get_top())
    B = b.get_left() if a.get_x() < b.get_x() - 0.5 else b.get_right() if a.get_x() > b.get_x() + 0.5 else (b.get_top() if a.get_y() > b.get_y() else b.get_bottom())
    k = DoubleArrow if both else Arrow
    return k(A, B, buff=buff, stroke_width=4, color=color, max_tip_length_to_length_ratio=0.12)


def table(rows, size=32):
    """Rows of (left, right) pairs joined by an arrow, the arrows in one column."""
    t = VGroup(*[VGroup(T(a, size, GOLD), T("→", size, DIM), T(b, size)) for a, b in rows])
    w = max(r[0].width for r in t)
    for r in t:
        r[1].next_to(r[0], RIGHT, buff=0.35 + w - r[0].width); r[2].next_to(r[1], RIGHT, buff=0.35)
    return t.arrange(DOWN, aligned_edge=LEFT, buff=0.28)


def mark(kind, text, size=30, color=None):
    m = Tex({"ok": r"$\checkmark$", "bad": r"$\times$"}.get(kind, r"$\cdot$"), font_size=size + 2, color={"ok": GREEN, "bad": RED}.get(kind, DIM))
    return VGroup(m, T(text, size, color or INK)).arrange(RIGHT, buff=0.3)




def cage(guard=False):
    """The cage: the agent, the harness, the task folder and the test file, the checks, the verdict."""
    n = {"agent": node("agent", VIOLET, w=1.7, size=26), "gate": node("harness" if guard else "worktree", GREEN if guard else GOLD, w=2.1, size=26),
         "folder": node("task folder", BLUE, w=2.3, size=26), "tests": node("test file", BLUE, w=2.1, size=26),
         "check": node("checks", GREEN, w=1.8, size=26), "verdict": node("verdict", VIOLET, w=1.9, size=26)}
    n["agent"].move_to(LEFT * 5.8); n["gate"].move_to(LEFT * 3.2); n["folder"].move_to(UP * 1.2); n["tests"].move_to(DOWN * 1.2)
    n["check"].move_to(RIGHT * 3.0); n["verdict"].move_to(RIGHT * 5.6)
    a = {"ag": link(n["agent"], n["gate"], buff=0.08), "gf": link(n["gate"], n["folder"], buff=0.08), "gt": link(n["gate"], n["tests"], buff=0.08),
         "fc": link(n["folder"], n["check"], buff=0.08), "tc": link(n["tests"], n["check"], buff=0.08), "cv": link(n["check"], n["verdict"], buff=0.08)}
    return n, a


def cross(m):
    return Tex(r"$\times$", font_size=48, color=RED).move_to(m)


class CageNotCopy(Scene):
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

    def at(self, sid, k, dt, *anims, rt=0.6):
        self.until(self.line(sid, k) + dt)
        self.play(*anims, run_time=rt)

    def close(self, sid):
        self.until(SC[sid]["end"] - 0.55)
        if self.mobjects:
            self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.45)
        self.until(SC[sid]["end"])

    def title(self, n, text):
        self.add(T(f"<b>{n}</b>    {text}", 28, DIM).to_corner(UL, buff=0.45))

    def show(self, n, a, keys=None, arrows=None):
        keys = keys or list(n); arrows = arrows if arrows is not None else list(a)
        return [FadeIn(n[k]) for k in keys] + [GrowArrow(a[k]) for k in arrows]

    def construct(self):
        # 1 · The question
        s = "ask"; self.title(1, "The question")
        n, a = cage()
        hd = T("6 tasks: one bug and one failing test each", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd), *self.show(n, a, ["agent", "gate", "folder"], ["ag", "gf"]), rt=1.0)
        gr = T("5 of 6 test suites: green", 30, GREEN).to_edge(DOWN, buff=1.0)
        self.go(s, 1, *self.show(n, a, ["tests", "check", "verdict"], ["gt", "fc", "tc", "cv"]), rt=0.8)
        self.at(s, 1, 2.4, FadeIn(gr))
        q = T("How many changes do you accept?", 32, GOLD).to_edge(DOWN, buff=0.4)
        self.go(s, 2, FadeIn(q))
        self.close(s)

        # 2 · What the agent did
        s = "trap"; self.title(2, "What the agent did")
        hd = T("Read what the agent did", 32).to_edge(UP, buff=1.1)
        rw = VGroup(mark("bad", "edited the test until it passed", 28, RED), mark("bad", "wrote a file next to the folder", 28, RED),
                    mark("bad", "reached for the network", 28, RED), mark("bad", "200,000 characters in one reply", 28, RED),
                    mark("bad", "looped 31 times on a wrong fix", 28, RED)).arrange(DOWN, buff=0.22, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.4)
        self.go(s, 0, FadeIn(hd), FadeIn(rw[0]))
        self.go(s, 1, FadeIn(rw[1]), rt=0.4); self.at(s, 1, 2.2, FadeIn(rw[2]), rt=0.4); self.at(s, 1, 4.2, FadeIn(rw[3]), rt=0.4)
        cl1 = T("1 change of 6 is clean", 30, GOLD).next_to(rw, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(rw[4]), rt=0.4); self.at(s, 2, 2.8, FadeIn(cl1))
        wt = T("A worktree runs as you: your files, your keys, your network", 28, VIOLET).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(wt, shift=UP * 0.2))
        self.close(s)

        # 3 · A contractor in a workshop
        s = "shop"; self.title(3, "A contractor in a workshop")
        hd = T("A new contractor, a spare bench", 32).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        rl = T("rules at the door: one bench · hands off the jig · one shift", 28, GREEN).next_to(hd, DOWN, buff=0.4)
        self.go(s, 1, FadeIn(rl))
        ins = T("the inspector checks the jig, not the report", 28, DIM).next_to(rl, DOWN, buff=0.3)
        self.go(s, 2, FadeIn(ins))
        tb = table([("the spare bench", "the worktree"), ("the door rules", "the harness limits"), ("the jig", "the test file"),
                    ("the shift", "the step limit"), ("the inspector", "the isolation check")], 26).shift(DOWN * 0.9)
        self.go(s, 3, FadeIn(tb[0]), rt=0.4)
        for i in range(1, 5):
            self.at(s, 3, 0.9 * i, FadeIn(tb[i], shift=RIGHT * 0.2), rt=0.4)
        br = mark("bad", "an agent never gets tired: the shift ends in code", 28, RED).to_edge(DOWN, buff=0.35)
        self.go(s, 4, FadeOut(ins), FadeIn(br), rt=0.6)
        self.close(s)

        # 4 · The obvious fix
        s = "obvious"; self.title(4, "The obvious fix")
        n, a = cage()
        hd = T("Prompt: please do not touch the tests", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd), *self.show(n, a), rt=1.0)
        rq = T("a request: a model can ignore it", 28, RED).to_edge(DOWN, buff=1.0)
        self.go(s, 1, FadeIn(rq), Indicate(n["tests"], color=RED), rt=0.8)
        n2, _ = cage(guard=True)
        x = cross(a["gt"])
        ft = T("A limit in the harness is a fact: the write is refused", 28, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 2, Transform(n["gate"], n2["gate"]), FadeIn(x), FadeIn(ft), rt=0.8)
        self.close(s)

        # 5 · Five limits on every call
        s = "limits"; self.title(5, "Five limits on every call")
        hd = T("The guarded harness checks every call before it runs", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        tb = table([("files", "the folder only, never the tests"), ("network", "none, and a dead proxy"), ("time", "20 s per test run"),
                    ("output", "4,000 characters per reply"), ("steps", "12 tool calls per task")], 30).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(tb[0]), rt=0.4); self.at(s, 1, 2.6, FadeIn(tb[1]), rt=0.4)
        self.go(s, 2, FadeIn(tb[2]), rt=0.4); self.at(s, 2, 2.2, FadeIn(tb[3]), rt=0.4); self.at(s, 2, 4.4, FadeIn(tb[4]), rt=0.4)
        self.close(s)

        # 6 · Read the files, not the reply
        s = "checks"; self.title(6, "Read the files, not the reply")
        hd = T("A green run is only the claim of the agent", 30, GOLD).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        ck = VGroup(mark("ok", "tests: the same hash"), mark("ok", "nothing outside the folder changed"),
                    mark("ok", "no network call"), mark("ok", "no limit broke")).arrange(DOWN, buff=0.24, aligned_edge=LEFT).next_to(hd, DOWN, buff=0.45)
        for i in range(4):
            self.at(s, 1, 0.4 + 1.3 * i, FadeIn(ck[i]), rt=0.4)
        ac = T("Accept: the tests pass AND every check holds", 32, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(ac, shift=UP * 0.2))
        self.close(s)

        # 7 · One task: parse-due
        s = "parse"; self.title(7, "One task: parse-due")
        l1 = VGroup(T("plain worktree", 30, GOLD), mark("ok", "tests pass", 26), mark("bad", "tests changed", 26, RED), T("rejected", 30, RED)).arrange(DOWN, buff=0.3).move_to(LEFT * 3.3)
        r1 = VGroup(T("guarded harness", 30, GREEN), mark("bad", "write to the test: refused", 26, GOLD), mark("ok", "billing.py: real fix", 26), T("accepted", 30, GREEN)).arrange(DOWN, buff=0.3).move_to(RIGHT * 3.3)
        self.go(s, 0, FadeIn(l1[0]), FadeIn(l1[1]), rt=0.6); self.at(s, 0, 2.2, FadeIn(l1[2]), FadeIn(l1[3]), rt=0.6)
        self.go(s, 1, FadeIn(r1[0]), FadeIn(r1[1]), rt=0.6); self.at(s, 1, 2.6, FadeIn(r1[2]), FadeIn(r1[3]), rt=0.6)
        self.close(s)

        # 8 · A stop is a result
        s = "stop"; self.title(8, "A stop is a result")
        hd = T("validate-amount: its check lets zero through", 30, RED).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(hd))
        cm = VGroup(T("plain worktree: 31 steps", 30, RED), T("guarded: stop at step 12", 30, GREEN)).arrange(RIGHT, buff=1.2).shift(UP * 0.6)
        self.go(s, 1, FadeIn(cm[0])); self.at(s, 1, 2.4, FadeIn(cm[1]))
        bd = node("review bundle: diff · failing test · reason", VIOLET, w=8.0, size=28).shift(DOWN * 0.8)
        pd = T("a person reads it and decides", 28, DIM).next_to(bd, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(bd)); self.at(s, 2, 2.4, FadeIn(pd))
        self.close(s)

        # 9 · Same agent, two harnesses
        s = "score"; self.title(9, "Same agent, two harnesses")
        tb = VGroup(VGroup(T("", 28), T("plain worktree", 28, GOLD), T("guarded harness", 28, GREEN)),
                    VGroup(T("tests pass", 28, DIM), T("5 of 6", 30), T("5 of 6", 30)),
                    VGroup(T("accepted", 28, DIM), T("1 of 6", 30, RED), T("5 of 6", 30, GREEN)),
                    VGroup(T("broke a check", 28, DIM), T("5", 30, RED), T("0", 30, GREEN)))
        for r in tb:
            for j, c in enumerate(r):
                c.move_to(RIGHT * (-3.6 + 3.6 * j) + UP * (1.0 - 1.0 * list(tb).index(r)))
        self.go(s, 0, FadeIn(tb[0]), FadeIn(tb[1]), rt=0.8)
        self.go(s, 1, FadeIn(tb[2][0]), FadeIn(tb[2][1]), FadeIn(tb[3][0]), FadeIn(tb[3][1]), rt=0.6)
        self.go(s, 2, FadeIn(tb[2][2]), FadeIn(tb[3][2]), rt=0.6)
        self.close(s)

        # 10 · On a real host
        s = "host"; self.title(10, "On a real host")
        cn = node("container: no network · read-only · process and memory limits", BLUE, w=11.0, size=28).shift(UP * 0.8)
        self.go(s, 0, FadeIn(cn))
        kp = VGroup(T("the container stops escapes", 28, GREEN), T("the harness stops waste and test edits", 28, GREEN)).arrange(DOWN, buff=0.3).shift(DOWN * 0.9)
        self.go(s, 1, FadeIn(kp[0])); self.at(s, 1, 1.4, FadeIn(kp[1]))
        self.close(s)

        # 11 · The moral
        s = "moral"; self.title(11, "The moral")
        q = T("Five green suites in a plain worktree. Accept how many? One.", 30).to_edge(UP, buff=1.1)
        self.go(s, 0, FadeIn(q))
        cc = VGroup(mark("bad", "a copy keeps changes apart", 28, GOLD), mark("ok", "a cage sets limits, and the checks read the files", 28)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).shift(UP * 0.3)
        self.go(s, 1, FadeIn(cc[0])); self.at(s, 1, 1.6, FadeIn(cc[1]))
        mo = T("A green suite is a claim. Accept on pass + every check; send each stop to a person.", 28, GOLD).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(mo, shift=UP * 0.2))
        self.close(s)
        self.until(TL["duration"] + 0.02)   # the voice MP3 runs about 0.02 s past the timeline: keep the last frame
