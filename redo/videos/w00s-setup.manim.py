"""Manim version of "The model runs outside the containers, so it can use the GPU" (w00s-setup).
Every animation starts at its line from the timeline in $TIMELINE (the estimate, or the voiced timeline).
The same four places as the House 3D video, drawn flat and mirrored about the centre line: your code at the top, the
Ollama app (left) and the Linux virtual machine with two containers (right) as a pair, the graphics processor at the
bottom. The part in speech is at full strength with one accent bar under its name; the other parts stay visible under a
veil (about 0.45 strength). One part in speech per line; the last line has none."""
import json, os
from manim import *

TL = json.load(open(os.environ["TIMELINE"]))
SC = {s["id"]: s for s in TL["scenes"]}
BG, INK, DIM = "#0f1013", "#ece6da", "#6b6f7a"
BLUE, GREEN, RED, VIOLET, ACCENT = "#58c4dd", "#83c167", "#fc6255", "#b294f0", "#F5B400"
config.background_color = BG

TEX_ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
           "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}


def tex(s):
    s = "".join(TEX_ESC.get(c, c) for c in s)
    return s.replace("·", r"$\cdot$")


def T(s, size=30, color=INK):
    return Tex(tex(s), font_size=size, color=color)


def node(label, color, w=2.6, h=0.85, size=28):
    box = RoundedRectangle(corner_radius=0.16, width=w, height=h, stroke_color=color, stroke_width=3, fill_color=color, fill_opacity=0.14)
    return VGroup(box, T(label, size)).arrange(ORIGIN)


def veil_for(m, pad=0.12):
    return Rectangle(width=m.width + 2 * pad, height=m.height + 2 * pad, stroke_width=0, fill_color=BG, fill_opacity=0).move_to(m)


RAIL = {"ask": "Three programs, one Mac", "vm": "A container gets no graphics processor",
        "gpu": "A model run needs the graphics processor", "split": "The model runs outside the containers",
        "call": "Each call stays on your Mac", "trap": "In a container, localhost is that container",
        "moral": "Code, model and services, each in its place"}
NOW = {"ask": ["code", "oll", "con", "con", "oll"], "vm": ["vm", "gpu"], "gpu": ["oll", "gpu", "vm"], "split": ["oll", "gpu", "con"],
       "call": ["code", "oll", "con"], "trap": ["con", "oll"], "moral": ["code", "oll", "con", None]}


class ModelOutside(Scene):
    def until(self, t):
        dt = t - self.renderer.time
        if dt > 1e-3:
            self.wait(dt)

    def line(self, sid, k):
        return SC[sid]["lines"][k]["start"]

    def build(self):
        P = {}
        P["code"] = node("Your code", BLUE).move_to(UP * 1.75)
        P["oll"] = node("Ollama app", VIOLET, w=2.4).move_to(LEFT * 3.7 + DOWN * 0.05)
        pg = node("Postgres", BLUE, w=1.5, h=0.7, size=24)
        px = node("Phoenix", GREEN, w=1.5, h=0.7, size=24)
        P["con"] = VGroup(pg, px).arrange(DOWN, buff=0.16).move_to(RIGHT * 3.7 + DOWN * 0.05)
        P["gpu"] = node("Graphics processor", GREEN, w=3.4).move_to(DOWN * 2.4)
        # the two regions, a mirror pair of the same size
        self.reg = {
            "mac": DashedVMobject(RoundedRectangle(corner_radius=0.25, width=3.5, height=3.0, stroke_color=DIM, stroke_width=2.5), num_dashes=44).move_to(LEFT * 3.7 + DOWN * 0.05),
            "vm": DashedVMobject(RoundedRectangle(corner_radius=0.25, width=3.5, height=3.0, stroke_color=DIM, stroke_width=2.5), num_dashes=44).move_to(RIGHT * 3.7 + DOWN * 0.05),
        }
        self.rlab = {"mac": T("Normal Mac apps", 24, DIM).move_to(self.reg["mac"].get_top() + DOWN * 0.3),
                     "vm": T("Linux virtual machine", 24, DIM).move_to(self.reg["vm"].get_top() + DOWN * 0.3)}
        A = {}
        A["co"] = Arrow(P["code"].get_left(), self.reg["mac"].get_top() + RIGHT * 0.6 + UP * 0.05, buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.08)
        A["cc"] = Arrow(P["code"].get_right(), self.reg["vm"].get_top() + LEFT * 0.6 + UP * 0.05, buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.08)
        A["og"] = Arrow(self.reg["mac"].get_bottom() + RIGHT * 0.6, P["gpu"].get_left(), buff=0.12, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.08)
        vg = DashedLine(self.reg["vm"].get_bottom() + LEFT * 0.6, P["gpu"].get_right() + RIGHT * 0.12, stroke_width=4, color=RED, dash_length=0.14)
        cross = Cross(scale_factor=0.16, stroke_width=5, stroke_color=RED).move_to(vg.get_center())
        A["vg"] = VGroup(vg, cross)
        A["trap"] = Arrow(P["con"].get_left(), P["oll"].get_right(), buff=0.14, stroke_width=4, color=INK, max_tip_length_to_length_ratio=0.05)
        self.P, self.A = P, A
        self.veil = {k: veil_for(m) for k, m in P.items()}   # the regions dim by their own stroke, not by a veil
        self.bar = Line(LEFT * 0.35, RIGHT * 0.35, stroke_width=7, color=ACCENT)
        self.rail = None

    def under(self, key):
        m = self.rlab["vm"] if key == "vm" else self.P[key]
        return m.get_bottom() + DOWN * (0.12 if key != "vm" else 0.08)

    def focus(self, key, rt=0.5):
        """The part in speech at full strength, the others under the veil; the accent bar moves under its name."""
        anims = []
        lit = {key} if key else set(self.veil)
        if key == "vm":
            lit = {"vm", "con"}
        for k, v in self.veil.items():
            if v not in self.mobjects:
                continue
            anims.append(v.animate.set_fill(opacity=0 if k in lit else 0.55))
        for r, inner in (("mac", "oll"), ("vm", "con")):
            if self.reg[r] not in self.mobjects:
                continue
            on = key is None or r in lit or inner in lit
            anims.append(self.reg[r].animate.set_stroke(opacity=1 if on else 0.45))
            anims.append(self.rlab[r].animate.set_opacity(1 if on else 0.45))
        if key:
            tgt = self.under(key) if key != "vm" else self.rlab["vm"].get_bottom() + DOWN * 0.1
            if self.bar in self.mobjects:
                anims.append(self.bar.animate.move_to(tgt))
            else:
                self.bar.move_to(tgt); anims.append(FadeIn(self.bar))
        elif self.bar in self.mobjects:
            anims.append(FadeOut(self.bar))
        if anims:
            self.play(*anims, run_time=rt)

    def set_rail(self, sid):
        r = T(RAIL[sid], 34).move_to(UP * 3.25)
        if self.rail is None:
            self.play(FadeIn(r), run_time=0.4)
        else:
            self.play(FadeOut(self.rail), FadeIn(r), run_time=0.4)
        self.rail = r

    def step(self, sid, k, *extra, rt=0.5):
        self.until(self.line(sid, k))
        self.focus(NOW[sid][k], rt=rt)
        if extra:
            self.play(*extra, run_time=0.6)

    def construct(self):
        self.build()
        P, A = self.P, self.A
        # 1 · ask: three programs; no regions yet
        s = "ask"
        self.until(SC[s]["start"] + 0.1)
        self.set_rail(s)
        self.play(*[FadeIn(P[k]) for k in ("code", "oll", "con")], GrowArrow(A["co"]), GrowArrow(A["cc"]), run_time=0.6)
        self.add(*[self.veil[k] for k in ("code", "oll", "con")])
        q = T("Should the model go in a container?", 28, INK).move_to(DOWN * 2.4)
        for k in range(5):
            self.step(s, k)
            if k == 4:
                self.play(FadeIn(q), run_time=0.4)
        # 2 · vm: the two regions and the graphics processor come in together
        s = "vm"
        self.until(SC[s]["start"] + 0.1)
        self.play(FadeOut(q), run_time=0.3)
        self.set_rail(s)
        self.play(Create(self.reg["mac"]), Create(self.reg["vm"]), FadeIn(self.rlab["mac"]), FadeIn(self.rlab["vm"]),
                  FadeIn(P["gpu"]), GrowArrow(A["og"]), Create(A["vg"]), run_time=0.8)
        self.add(self.veil["gpu"])
        for k in range(2):
            self.step(s, k)
        # 3 · gpu: why the model needs it
        s = "gpu"
        self.until(SC[s]["start"] + 0.1); self.set_rail(s)
        for k in range(3):
            self.step(s, k)
            if k == 1:
                d = Dot(A["og"].get_start(), radius=0.09, color=ACCENT)
                self.play(MoveAlongPath(d, Line(A["og"].get_start(), A["og"].get_end())), run_time=0.9)
                self.remove(d)
        # 4 · split: the answer
        s = "split"
        self.until(SC[s]["start"] + 0.1); self.set_rail(s)
        for k in range(3):
            self.step(s, k)
        # 5 · call: localhost and 127.0.0.1
        s = "call"
        self.until(SC[s]["start"] + 0.1); self.set_rail(s)
        notes = VGroup(T("localhost:11434", 26, DIM).move_to(LEFT * 3.7 + DOWN * 3.35), T("ports on 127.0.0.1 only", 26, DIM).move_to(RIGHT * 3.7 + DOWN * 3.35))
        self.play(FadeIn(notes), run_time=0.4)
        for k in range(3):
            self.step(s, k)
            if k in (0, 1):
                a, b = (A["co"].get_start(), A["co"].get_end()) if k == 0 else (A["co"].get_end(), A["co"].get_start())
                d = Dot(a, radius=0.09, color=GREEN if k else BLUE)
                self.play(MoveAlongPath(d, Line(a, b)), run_time=1.0)
                self.remove(d)
        self.until(SC[s]["end"] - 0.5); self.play(FadeOut(notes), run_time=0.4)
        # 6 · trap: host.docker.internal
        s = "trap"
        self.until(SC[s]["start"] + 0.1); self.set_rail(s)
        cap = T("host.docker.internal:11434", 24, DIM).next_to(A["trap"], DOWN, buff=0.12)
        self.step(s, 0)
        self.step(s, 1, GrowArrow(A["trap"]), FadeIn(cap))
        # 7 · moral
        s = "moral"
        self.until(SC[s]["start"] + 0.1); self.set_rail(s)
        self.play(FadeOut(cap), A["trap"].animate.set_opacity(0.45), run_time=0.4)
        for k in range(4):
            self.step(s, k)
        self.until(TL["duration"] - 0.6)
        self.play(*[FadeOut(m) for m in self.mobjects], run_time=0.5)
        self.until(TL["duration"])
