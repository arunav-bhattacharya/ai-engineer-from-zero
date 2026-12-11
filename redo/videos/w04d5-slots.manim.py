"""3Blue1Brown-style twin of "Template files, slots, and where prompts live" (w04d5-slots), Manim CE with LaTeX.
Each scene waits for its narration lines by their start times in the timeline, and is padded to its exact length.
render: TIMELINE=.../w04d5-slots.timeline.json manim -r 2560,1440 --fps 30 w04d5-slots.manim.py TemplateSlots"""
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


class TemplateSlots(Scene):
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
        tpl = card(["<tt>Summarize the ticket for {customer}.</tt>", "<tt>Reply as JSON, like this:</tt>", '<tt>{"issue": "late fee", "amount": 25}</tt>'], GOLD, 28).shift(UP * 0.8)
        eng = node("template engine", BLUE, w=3.6).next_to(tpl, DOWN, buff=0.8)
        self.go(s, 0, FadeIn(tpl[0]), FadeIn(tpl[1][:2]), FadeIn(eng), GrowArrow(arrow(tpl, eng)), rt=0.9)
        self.go(s, 1, FadeIn(tpl[1][2]), rt=0.5, tail=0.6)
        q = T("?", 64, VIOLET).next_to(tpl, RIGHT, buff=0.4).align_to(tpl[1][2], DOWN)
        self.play(FadeIn(q), Indicate(tpl[1][2], color=VIOLET), run_time=0.6)
        self.close(s)

        # 2 · Slot syntax
        s = "syntax"; self.title(2, "Slot syntax")
        h = T("the same rules as a builder function; only the syntax differs", 28, DIM).shift(UP * 2.4)
        self.go(s, 0, FadeIn(h))
        tb = [("LangChain4j", "{{name}}", BLUE), ("Quarkus LangChain4j (Qute)", "{name}", GOLD), ("Spring AI (StringTemplate)", "{name}", GOLD), ("Langfuse (a registry)", "{{name}}", BLUE)]
        rws = VGroup(*[VGroup(T(a, 30), T(f"<tt>{b}</tt>", 32, c)).arrange(RIGHT, buff=0.6) for a, b, c in tb])
        w = max(r[0].width for r in rws)
        for r in rws:
            r[1].next_to(r[0], RIGHT, buff=0.6 + w - r[0].width)
        rws.arrange(DOWN, aligned_edge=LEFT, buff=0.35).shift(DOWN * 0.2)
        self.go(s, 1, FadeIn(rws[0]), FadeIn(rws[1]))
        self.go(s, 2, FadeIn(rws[2]), FadeIn(rws[3]))
        self.close(s)

        # 3 · Braces clash
        s = "clash"; self.title(3, "Braces clash")
        js = T('<tt>{"issue": "late fee"}</tt>', 34, RED).shift(UP * 1.8)
        br = SurroundingRectangle(js, color=RED, buff=0.12)
        sl = T("a single-brace engine: “a slot!” and the fill can fail", 28, RED).next_to(br, DOWN, buff=0.25)
        self.go(s, 0, FadeIn(js), Create(br), FadeIn(sl))
        sp = VGroup(T("Spring AI:", 28, GOLD), T("<tt>&lt;name&gt;</tt> as delimiters", 28)).arrange(RIGHT, buff=0.3).shift(DOWN * 0.3)
        qt = T("Qute: check its documentation", 26, DIM).next_to(sp, DOWN, buff=0.2)
        self.go(s, 1, FadeIn(sp), FadeIn(qt))
        qk = T("or the framework adds the JSON schema (Quarkus, typed return values)", 28, GREEN).to_edge(DOWN, buff=0.6)
        self.go(s, 2, FadeIn(qk))
        self.close(s)

        # 4 · The form letter
        s = "letter"; self.title(4, "The form letter")
        let = card(["Dear ______,", "your fee is ______.", "<i>Customer wrote: “...”</i>"], INK, 28).shift(LEFT * 3.0 + UP * 0.5)
        c1 = VGroup(person(GREEN), T("clerk 1", 22)).arrange(DOWN, buff=0.1).shift(RIGHT * 1.6 + UP * 1.2)
        self.go(s, 0, FadeIn(let), FadeIn(c1))
        c2 = VGroup(person(RED), T("clerk 2", 22)).arrange(DOWN, buff=0.1).shift(RIGHT * 4.0 + UP * 1.2)
        n = T("fills anything that looks like a blank, even in the customer's words", 26, RED).shift(DOWN * 1.2)
        self.go(s, 1, FadeIn(c2), FadeIn(n))
        mp = VGroup(T("letter = template", 26, VIOLET), T("blanks = slots", 26, VIOLET), T("customer's words = user data", 26, VIOLET), T("clerk 2 = a second pass", 26, RED)).arrange(RIGHT, buff=0.45).to_edge(DOWN, buff=0.5)
        self.go(s, 2, LaggedStart(*[FadeIn(m) for m in mp], lag_ratio=0.4), rt=1.6)
        self.close(s)

        # 5 · One pass
        s = "once"; self.title(5, "One pass")
        tk = node("ticket: “Please check {account_id}.”", BLUE, w=6.6).shift(UP * 2.0)
        self.go(s, 0, FadeIn(tk))
        one = VGroup(T("one pass:", 28, GREEN), T("“Please check {account_id}.”", 28, GREEN)).arrange(RIGHT, buff=0.3).shift(UP * 0.4 + LEFT * 0.5)
        two = VGroup(T("second pass:", 28, RED), T("“Please check 7731 0042.”", 28, RED)).arrange(RIGHT, buff=0.3).next_to(one, DOWN, buff=0.4).align_to(one, LEFT)
        self.go(s, 1, FadeIn(one), rt=0.5, tail=0.5)
        self.play(FadeIn(two), run_time=0.5)
        r = T("Fill every slot in one pass. Text in user data is never filled again.", 28, GREEN).to_edge(DOWN, buff=0.7)
        self.go(s, 2, FadeIn(r))
        self.close(s)

        # 6 · No slot left
        s = "left"; self.title(6, "No slot left")
        out = card(["Summarize the ticket for Ana.", "Fee rule: {fee_rule}"], GOLD, 30).shift(UP * 1.0)
        ck = T("after the fill: is any slot left?", 30, GOLD).next_to(out, UP, buff=0.3)
        self.go(s, 0, FadeIn(ck), FadeIn(out))
        hl = SurroundingRectangle(out[1][1], color=RED, buff=0.08)
        w = T("an empty slot: a strange prompt, and no error at all", 30, RED).shift(DOWN * 1.4)
        self.go(s, 1, Create(hl), FadeIn(w))
        self.close(s)

        # 7 · Where prompts live
        s = "where"; self.title(7, "Where prompts live")
        rp = card(["<b>your repo</b>", "code or files", "simple, versioned for free"], GREEN, 26).shift(LEFT * 3.6 + UP * 0.6)
        self.go(s, 0, FadeIn(rp))
        rg = card(["<b>a prompt registry</b>", "when people outside engineering", "edit prompts without a deploy"], BLUE, 26).shift(RIGHT * 3.0 + UP * 0.6)
        self.go(s, 1, FadeIn(rg), GrowArrow(arrow(rp, rg)))
        vs = VGroup(*[node(f"v{i}", BLUE, w=1.0, h=0.55, size=24) for i in (1, 2, 3)]).arrange(RIGHT, buff=0.2).shift(DOWN * 1.5 + RIGHT * 1.0)
        lb = node("production", GOLD, w=2.2, h=0.5, size=22).next_to(vs[1], DOWN, buff=0.25)
        vl = T("Langfuse: a save with the same name = a new version", 24, DIM).next_to(vs, LEFT, buff=0.5)
        VGroup(vs, vl).shift(RIGHT * 1.2)
        lb.next_to(vs[1], DOWN, buff=0.25)
        self.go(s, 2, FadeIn(vs), FadeIn(vl), FadeIn(lb), GrowArrow(Arrow(lb.get_top(), vs[1].get_bottom(), buff=0.05, color=GOLD, stroke_width=3)))
        self.close(s)

        # 8 · A registry
        s = "registry"; self.title(8, "A registry")
        reg, app = node("Langfuse", BLUE, w=2.6), node("your app + cached prompt", GREEN, w=4.4)
        VGroup(reg, app).arrange(RIGHT, buff=2.2).shift(UP * 1.6)
        a = arrow(reg, app)
        dn = T("registry down: the app keeps the cached prompt", 26, GREEN).next_to(VGroup(reg, app), DOWN, buff=0.3)
        self.go(s, 0, FadeIn(reg), GrowArrow(a), FadeIn(app), rt=0.6, tail=0.6)
        self.play(reg[0].animate.set_stroke(RED), FadeIn(dn), run_time=0.6)
        tr = T("prompt version ↔ traces: compare versions on real traffic".replace("↔", "→"), 28, VIOLET).shift(DOWN * 0.4)
        self.go(s, 1, FadeIn(tr))
        ac = T("access control and its own tests, like any config store", 28, GOLD).shift(DOWN * 1.5)
        self.go(s, 2, FadeIn(ac))
        self.close(s)

        # 9 · Three rules
        s = "rules"; self.title(9, "Three rules")
        rs = VGroup(*[VGroup(T(f"<b>{n}</b>", 32, GOLD), T(t, 30, c)).arrange(RIGHT, buff=0.4) for n, t, c in
                      [("1", "The running app logs which version it used.", INK), ("2", "No secrets or customer data in prompts.", INK), ("3", "A store owned by one vendor can go away.", RED)]]).arrange(DOWN, aligned_edge=LEFT, buff=0.6)
        for k in range(3):
            self.go(s, k, FadeIn(rs[k], shift=RIGHT * 0.2), rt=0.6)
        self.close(s)

        # 10 · The moral
        s = "moral"; self.title(10, "The moral")
        m = T("A single-brace engine reads JSON braces as slots.", 36, GOLD).shift(UP * 1.6)
        self.go(s, 0, Write(m))
        st, ar = chain(["fill once", "check for leftovers", "log the version"], [GREEN, RED, BLUE], w=3.0, buff=0.8)
        VGroup(st, ar).shift(DOWN * 0.2)
        self.go(s, 1, LaggedStart(*[FadeIn(x) for x in st], lag_ratio=0.3), Create(ar), rt=1.2)
        nx = T("Next: a version number and a test for each prompt", 28, DIM).to_edge(DOWN, buff=0.5)
        self.go(s, 2, FadeIn(nx))
        self.close(s)
        self.until(TL["duration"])
