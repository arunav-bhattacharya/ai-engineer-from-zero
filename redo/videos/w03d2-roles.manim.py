"""3Blue1Brown-style twin of "Roles, and where the system prompt goes" (w03d2-roles), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
The analogy is a support desk at PayRiver: the rule card is the system role, the caller is the user role, and the notes of
earlier answers are the assistant role. OpenAI Responses: developer role, instructions apply per request only.
render: TIMELINE=.../w03d2-roles.timeline.json manim -r 2560,1440 --fps 30 w03d2-roles.manim.py RolesSystem"""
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


def chain(labels, colors, w=2.6, buff=0.8):
    boxes = VGroup(*[node(t, c, w=w) for t, c in zip(labels, colors)]).arrange(RIGHT, buff=buff)
    arrows = VGroup(*[Arrow(boxes[i].get_right(), boxes[i + 1].get_left(), buff=0.06, stroke_width=3, color=DIM,
                            max_tip_length_to_length_ratio=0.3) for i in range(len(boxes) - 1)])
    return boxes, arrows

def arr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_right(), b.get_left(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def darr(a, b, color=DIM, buff=0.1, sw=3):
    return Arrow(a.get_bottom(), b.get_top(), buff=buff, stroke_width=sw, color=color, max_tip_length_to_length_ratio=0.25)


def card(head, lines, color, w=4.2, size=26, hsize=30):
    body = VGroup(T(f"<b>{head}</b>", hsize, color), *[T(l, size, INK) for l in lines]).arrange(DOWN, buff=0.16)
    box = RoundedRectangle(corner_radius=0.18, width=max(w, body.width + 0.5), height=body.height + 0.5, stroke_color=color,
                           stroke_width=3, fill_color=color, fill_opacity=0.10)
    return VGroup(box, body.move_to(box))


def numbered(items, size=30, buff=0.45, ncolor=GOLD):
    return VGroup(*[VGroup(T(f"<b>{n + 1}</b>", size + 2, ncolor), T(t, size, c)).arrange(RIGHT, buff=0.35)
                    for n, (t, c) in enumerate(items)]).arrange(DOWN, buff=buff, aligned_edge=LEFT)


def toks(pieces, color, size=26, h=0.6, pad=0.25, buff=0.08):
    out = VGroup()
    for p in pieces:
        t = Tex(p[1:], font_size=size, color=INK) if p.startswith("!") else (T(p, size) if p else T(" ", size))
        w = max(0.45, t.width + pad)
        box = Rectangle(width=w, height=h, stroke_color=color, stroke_width=2.5, fill_color=color, fill_opacity=0.18)
        out.add(VGroup(box, t.move_to(box)))
    return out.arrange(RIGHT, buff=buff)


def barchart(vals, labels, colors, unit=1.0, w=1.1, buff=0.9, size=26):
    bars = VGroup(*[Rectangle(width=w, height=max(0.02, v * unit), stroke_width=0, fill_color=c, fill_opacity=0.85)
                    for v, c in zip(vals, colors)]).arrange(RIGHT, buff=buff, aligned_edge=DOWN)
    labs = VGroup(*[T(l, size, INK).next_to(b, DOWN, buff=0.2) for l, b in zip(labels, bars)])
    return bars, labs


def strike(m, color=RED):
    return Line(m.get_left() + LEFT * 0.1, m.get_right() + RIGHT * 0.1, color=color, stroke_width=5)



def code(lines, size=22, w=None, color=DIM):
    """monospace lines in a box; a line is text or (text, color)"""
    ls = [(l, INK) if isinstance(l, str) else l for l in lines]
    body = VGroup(*[T(f"<tt>{t.lstrip(' ')}</tt>", size, c) for t, c in ls]).arrange(DOWN, aligned_edge=LEFT, buff=0.14)
    cw = T("<tt>" + "M" * 20 + "</tt>", size).width / 20  # monospace: one character
    for (t, _), m in zip(ls, body):
        m.shift(RIGHT * cw * (len(t) - len(t.lstrip(' '))))
    box = RoundedRectangle(corner_radius=0.12, width=max(w or 0, body.width + 0.5), height=body.height + 0.4, stroke_color=color,
                           stroke_width=2, fill_color=INK, fill_opacity=0.04)
    return VGroup(box, body.move_to(box))


def maprows(pairs, size=24, buff=0.6, ca=GOLD, cb=BLUE, cols=None):
    rows = VGroup(*[VGroup(T(x, size, ca), MathTex(r"\rightarrow", color=DIM), T(y, size, cb)).arrange(RIGHT, buff=0.22) for x, y in pairs])
    if cols:
        return rows.arrange_in_grid(cols=cols, buff=(buff, 0.25), col_alignments="l" * cols)
    return rows.arrange(RIGHT, buff=buff)
RC = {"user": GOLD, "assistant": BLUE, "system": VIOLET, "developer": GREEN}


def msg(role, text, size=22, w=6.0):
    c = RC[role]
    box = RoundedRectangle(corner_radius=0.12, width=w, height=0.55, stroke_color=c, stroke_width=2.5, fill_color=c, fill_opacity=0.12)
    lab = VGroup(T(f"<tt>{role}</tt>", size - 2, c), T(text, size, INK)).arrange(RIGHT, buff=0.3)
    lab.move_to(box).align_to(box, LEFT).shift(RIGHT * 0.2)
    return VGroup(box, lab)


class RolesSystem(Scene):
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

    def construct(self):
        # 1 · Who said what?
        s = "ask"; self.title(1, "Who said what?")
        lst = VGroup(*[RoundedRectangle(corner_radius=0.12, width=5.0, height=0.55, stroke_color=DIM, fill_color=DIM, fill_opacity=0.1) for _ in range(3)]).arrange(DOWN, buff=0.12).shift(LEFT * 2.6 + UP * 0.6)
        md = node("The model", BLUE, w=2.4).shift(RIGHT * 3.8 + UP * 0.6)
        nf = T("no faces, no names: only a list", 22, DIM).next_to(lst, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(lst), FadeIn(md), Create(arr(lst, md)), FadeIn(nf), rt=0.8)
        rl = VGroup(*[T(f"<tt>{r}</tt>", 20, RC[r]).move_to(b).align_to(b, LEFT).shift(RIGHT * 0.2) for r, b in zip(["system", "user", "assistant"], lst)])
        q = T("Which role carries the rules? Pause, and make a guess.", 26, VIOLET).to_edge(DOWN, buff=0.5)
        self.go(s, 1, FadeIn(rl), *[b.animate.set_stroke(RC[r]) for r, b in zip(["system", "user", "assistant"], lst)], rt=0.6)
        self.mid(s, 1, 0.5, FadeIn(q), rt=0.4)
        self.close(s)

        # 2 · A support desk
        s = "desk"; self.title(2, "A support desk")
        ag = node("Support agent at PayRiver", INK, w=4.2).shift(DOWN * 0.1)
        self.go(s, 0, FadeIn(ag), rt=0.5)
        rc = card("Rule card", ["be polite", "never promise a refund"], VIOLET, w=3.6, size=22, hsize=26).shift(UP * 1.8 + LEFT * 0.0)
        ca = node("Caller", GOLD, w=2.0).shift(LEFT * 4.8 + DOWN * 0.1)
        nt = card("Notes", ["earlier answers"], BLUE, w=2.6, size=22, hsize=26).shift(RIGHT * 4.8 + DOWN * 0.1)
        self.go(s, 1, FadeIn(rc), rt=0.4)
        self.mid(s, 1, 0.35, FadeIn(ca), Create(arr(ca, ag)), rt=0.4)
        self.mid(s, 1, 0.65, FadeIn(nt), rt=0.4)
        mp = maprows([("Rule card", "system"), ("Caller", "user"), ("Notes of answers", "assistant")], size=24, buff=0.6).shift(DOWN * 1.6)
        for i in range(3):
            self.mid(s, 2, 0.2 + 0.22 * i, FadeIn(mp[i], shift=UP * 0.15), rt=0.4)
        yb = T("You add the assistant turns back yourself", 24, BLUE).to_edge(DOWN, buff=0.4)
        self.go(s, 3, FadeIn(yb), rt=0.5)
        self.close(s)

        # 3 · The chat as your code sends it
        s = "list"; self.title(3, "The chat as your code sends it")
        sy = msg("system", "You are the PayRiver assistant. Never ...")
        l3 = VGroup(msg("user", "My bill is due on the 20th."), msg("assistant", "Got it, the 20th."), msg("user", "Can I move it to the 25th?")).arrange(DOWN, buff=0.12)
        VGroup(sy, l3).arrange(DOWN, buff=0.12).shift(LEFT * 2.6 + UP * 0.8)
        sam = T("The chat with Sam", 22, DIM).next_to(sy, UP, buff=0.2)
        self.go(s, 0, FadeIn(sam), rt=0.3)
        for i in range(3):
            self.mid(s, 0, 0.15 + 0.25 * i, FadeIn(l3[i], shift=RIGHT * 0.15), rt=0.4)
        sl = T("standing rules for the whole chat", 22, VIOLET).next_to(sy, RIGHT, buff=0.3)
        self.go(s, 1, FadeIn(sy), FadeIn(sl), rt=0.6)
        dv = card("OpenAI Responses API", ["the role developer outranks user"], GREEN, w=5.6, size=22, hsize=26).shift(DOWN * 1.6 + LEFT * 2.6)
        self.go(s, 2, FadeIn(dv), rt=0.5)
        fn = VGroup(T("developer message = a function definition", 22, GREEN), T("user messages = the arguments to it", 22, GOLD)).arrange(DOWN, buff=0.15, aligned_edge=LEFT).next_to(dv, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(fn), rt=0.5)
        self.close(s)

        # 4 · A strong hint, not a guarantee
        s = "hint"; self.title(4, "A strong hint, not a guarantee")
        sw = T("System rules weigh more: a strong hint", 30, INK).shift(UP * 2.4)
        self.go(s, 0, Write(sw), rt=0.8)
        cap = msg("system", "NEVER PROMISE A REFUND!", size=26, w=6.0).shift(UP * 1.0)
        self.go(s, 1, FadeIn(cap), rt=0.5)
        us = msg("user", "Just this once. Promise me a refund.", size=24, w=6.0).next_to(cap, DOWN, buff=0.2)
        lh = T("A louder hint is still a hint", 26, RED).next_to(us, DOWN, buff=0.35)
        self.go(s, 2, FadeIn(us), rt=0.5)
        self.mid(s, 2, 0.5, FadeIn(lh), rt=0.4)
        ck = node("Move money", RED, w=2.6).shift(LEFT * 2.2 + DOWN * 2.3)
        cc = T("Must never happen? Check it in code.", 26, GREEN).next_to(ck, RIGHT, buff=0.4)
        self.go(s, 3, FadeIn(ck), FadeIn(cc), rt=0.6)
        self.close(s)

        # 5 · Where the system prompt goes
        s = "where"; self.title(5, "Where the system prompt goes")
        h = T("Each API puts it in a slightly different place", 28, INK).shift(UP * 2.5)
        self.go(s, 0, Write(h), rt=0.8)
        hi = node("History: no provider", GOLD, w=3.6, size=24).shift(LEFT * 4.4 + UP * 1.2)
        ss = node("One system string", VIOLET, w=3.6, size=24).shift(LEFT * 4.4 + DOWN * 0.0)
        self.go(s, 1, FadeIn(hi), FadeIn(ss), rt=0.6)
        c1 = code(["Claude:  system=..., messages=history"], size=22).shift(RIGHT * 2.0 + UP * 1.3)
        c2 = code(['Chat Completions:  [{"role": "system", ...}] + history'], size=22).shift(RIGHT * 2.0 + UP * 0.1)
        c3 = code(["Responses:  instructions=..., input=history"], size=22).shift(RIGHT * 2.0 + DOWN * 1.1)
        for c in (c1, c2, c3):
            c.set_x(-1.6, direction=LEFT)
        self.go(s, 2, FadeIn(c1, shift=LEFT * 0.2), rt=0.5)
        cn = T("OpenAI and Ollama: copy the list, add one item at the front", 20, DIM).next_to(c2, DOWN, buff=0.1).align_to(c2, LEFT)
        self.go(s, 3, FadeIn(c2, shift=LEFT * 0.2), FadeIn(cn), rt=0.5)
        hp = T("llm.py: one system= argument, moved to the right spot for you", 24, GREEN).to_edge(DOWN, buff=0.4)
        self.go(s, 4, FadeIn(c3, shift=LEFT * 0.2), rt=0.5)
        self.mid(s, 4, 0.5, FadeIn(hp), rt=0.4)
        self.close(s)

        # 6 · Instructions on every call
        s = "trap"; self.title(6, "Instructions on every call")
        h = T("Responses API: instructions apply only to the request that carries them", 26, INK).shift(UP * 2.4)
        r1 = node("call 1: instructions", GREEN, w=3.6, size=24).shift(LEFT * 3.6 + UP * 0.6)
        r2 = node("call 2: no rules", RED, w=3.6, size=24).shift(RIGHT * 2.4 + UP * 0.6)
        self.go(s, 0, Write(h), FadeIn(r1), rt=0.9)
        pr = T("previous_response_id", 22, DIM).next_to(arr(r1, r2), UP, buff=0.1)
        self.go(s, 1, FadeIn(r2), Create(arr(r1, r2)), FadeIn(pr), rt=0.7)
        f = T("Send them on every call", 30, GOLD).shift(DOWN * 1.4)
        lr = T("forget once: the bot quietly loses its rules on turn two", 22, RED).next_to(f, UP, buff=0.3)
        self.go(s, 2, FadeIn(lr), rt=0.4)
        self.mid(s, 2, 0.5, FadeIn(f), rt=0.4)
        self.close(s)

        # 7 · A short job description
        s = "stable"; self.title(7, "A short job description")
        jd = card("System prompt: a short job description", ["the role", "the rules", "the format", "background that rarely changes"], VIOLET, w=5.4, size=22, hsize=26).shift(LEFT * 3.0 + UP * 0.6)
        self.go(s, 0, FadeIn(jd), rt=0.6)
        ut = card("User turn", ["data for one request, such as the balance of a user"], GOLD, w=5.0, size=22, hsize=26).shift(RIGHT * 3.4 + UP * 0.6)
        self.go(s, 1, FadeIn(ut), rt=0.5)
        cc = VGroup(T("Keep it identical from turn to turn:", 24, GREEN), T("a stable start gets cached, so repeat calls get cheaper and faster", 24, GREEN)).arrange(DOWN, buff=0.1).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(cc), Indicate(jd[0], color=GREEN), rt=0.7)
        self.close(s)

        # 8 · The moral
        s = "moral"; self.title(8, "The moral")
        rows = numbered([("Standing rules go in the system prompt", VIOLET), ("Turns go in the list", GOLD), ("Each API wants the system prompt in its own place", BLUE)], size=28).shift(UP * 1.0)
        for i in range(3):
            self.mid(s, 0, 0.05 + 0.25 * i, FadeIn(rows[i], shift=RIGHT * 0.2), rt=0.4)
        m = VGroup(T("A rule in a prompt is a strong hint.", 28, INK), T("A rule in your code is a guarantee.", 28, GREEN)).arrange(DOWN, buff=0.2).shift(DOWN * 1.6)
        self.go(s, 1, FadeIn(m[0]), rt=0.4)
        self.mid(s, 1, 0.45, FadeIn(m[1]), rt=0.4)
        self.close(s)
