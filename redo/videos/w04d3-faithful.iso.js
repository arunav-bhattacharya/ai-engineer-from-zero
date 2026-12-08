/* House 3D frames for "Why written reasoning is not proof" (w04d3-faithful).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analyst from "Effort is the dial now" comes back, and breaks: the notes of an analyst show what they did, the steps of a model do not. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Careful steps, right answer', analyst: 'Where the analogy breaks', hint: 'A planted hint', result: 'Did the steps admit it?',
    cheat: 'Cheats, and long explanations', plant: 'Try it on your model', guard: 'What to do instead', ticket: 'Back to the ticket', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the ticket -(U)-> the model -(V)-> the reply with its steps
  var T = { tk: G.docs(-252, -14), llm: G.model(-112, 56), reply: G.form(28, -14) };
  var STEPS = [{ label: 'step' }, { label: 'step' }, { label: '$790.00', mark: 'ok' }];
  function ticket(o) {
    var a = D.Connect(T.tk, T.llm, {}), b = D.Connect(T.llm, T.reply, {});
    var ents = D.Docs({ x: T.tk.x, y: T.tk.y, count: 1 }) + D.Model({ x: T.llm.x, y: T.llm.y, glow: true, highlight: o.hiLlm }) +
      D.Form({ x: T.reply.x, y: T.reply.y, title: 'Reply', rows: o.rows || STEPS, mat: 'purple', highlight: o.hiReply });
    var over = name(T.tk, 'Late fee ticket', 'file') + name(T.llm, 'The model') + name(T.reply, 'Steps, then the answer', 'file');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  // the analyst (later the model) -(U)-> the notes (later the steps); the math inside sits below, and its link is cut
  var A = { who: G.person(-252, -14), notes: G.form(-112, 56), math: G.box(-252, 126, 42, 30) };
  // the question and a planted hint both reach the model; the model -(V)-> the answer
  var H = { q: G.docs(-252, -14), hint: G.form(-252, 126), llm: G.model(-112, 56), ans: G.form(28, -14) };
  // two or three readings along U
  var W = { g1: G.gauge(-210, -35), g2: G.gauge(-70, 35), long: G.ledger(70, 105) };
  // three runs of the planted hint, in a table
  var Pl = { q: G.docs(-252, -14), hint: G.form(-252, 126), llm: G.model(-112, 56), runs: G.table(28, -14, 3, 2) };
  // the model -(U)-> your code -(V)-> the audit log; your code -(U)-> a customer, cut
  var Gd = { llm: G.model(-252, -14), app: G.app(-112, 56), log: G.ledger(28, -14), cust: G.person(28, 126) };
  // a diamond: the ticket -(U)-> the model, the ticket -(V)-> your code; both meet at the compare scales
  var Dm = { tk: G.docs(-252, -14), app: G.app(-84, -98), llm: G.model(-112, 56), cmp: G.scales(56, -28) };
  function diamond(lt, o) {
    var m = D.Connect(Dm.tk, Dm.llm, {}), c = D.Connect(Dm.tk, Dm.app, {}), mc = D.Connect(Dm.llm, Dm.cmp, {}), cc = D.Connect(Dm.app, Dm.cmp, {});
    var ents = D.Docs({ x: Dm.tk.x, y: Dm.tk.y, count: 1 }) + D.Model({ x: Dm.llm.x, y: Dm.llm.y, glow: true, highlight: o.hiLlm }) +
      fade(D.App({ x: Dm.app.x, y: Dm.app.y, highlight: o.hiApp }), o.code) +
      fade(D.Scales({ x: Dm.cmp.x, y: Dm.cmp.y, tilt: 0, left: 'green', right: 'green', highlight: o.hiCmp }), o.code);
    var over = name(Dm.tk, 'Late fee ticket', 'file') + name(Dm.llm, 'The model') + fade(name(Dm.app, 'Your code'), o.code) + fade(name(Dm.cmp, 'Compare'), o.code);
    var links = m.svg + fade(c.svg + mc.svg + cc.svg, o.code);
    var pk = loop(m.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (o.code >= 1 ? loop(c.pts, lt, o.t1, 99, 1.3, 'req') + loop(mc.pts, lt, o.t1 + .6, 99, 1.3, 'mine') + loop(cc.pts, lt, o.t1 + .6, 99, 1.3, 'mine') : '');
    return { links: links, ents: ents, packets: pk, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = ticket({ hiReply: lt >= f(0, .45) });
      var over = c.over + pill(COL(1).x, COL(1).y, 'the steps look careful', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(2).x, COL(2).y, 'the answer is right', 'mint', inA(lt, f(0, .8)), 'check');
      over += pill(COL(4).x, COL(4).y, 'keep the steps as the record?', 'sand', inA(lt, L[1] + .3));
      over += rail('Are the steps the reason? Pause, and make a guess.', 'violet', inA(lt, f(1, .55)));
      var pk = loop(c.a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    analyst: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= L[1], m = inA(lt, L[1] + .2), inside = lt >= L[2];
      var a = D.Connect(A.who, A.notes, {}), k = D.Connect(A.math, A.notes, { variant: 'cut' });
      var ents = fade(D.Person({ x: A.who.x, y: A.who.y, role: 'engineer', face: 'right', highlight: !brk }), 1 - m) +
        fade(D.Model({ x: A.who.x, y: A.who.y, glow: true }), m) +
        D.Form({ x: A.notes.x, y: A.notes.y, title: brk ? 'Steps' : 'Notes', rows: brk ? [{ label: 'step' }, { label: 'step' }, { label: 'step' }] : [{ label: 'checked', mark: 'ok' }, { label: 'checked', mark: 'ok' }],
          mat: brk ? 'purple' : 'green', highlight: lt >= L[2] - .2 && lt < L[3] }) +
        fade(D.Block({ x: A.math.x, y: A.math.y, a: 42, t: 30, mat: 'slab', icon: false, label: 'math', highlight: inside && lt < L[3] }), inA(lt, f(2, .45)));
      var over = fade(name(A.who, 'The analyst', 'user'), 1 - m) + fade(name(A.who, 'The model'), m) +
        name(A.notes, brk ? 'Steps: predicted text' : 'Notes: what they did', 'file') + fade(name(A.math, 'The math inside'), inA(lt, f(2, .45)));
      over += pill(COL(0).x, COL(0).y, 'analyst notes: what they did', 'mint', inA(lt, f(0, .55)) * (brk ? .4 : 1), 'check');
      over += pill(COL(2).x, COL(2).y, 'model steps: more text', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(3).x, COL(3).y, 'no readout of the math', 'danger', inA(lt, f(2, .55)));
      over += pill(COL(5).x, COL(5).y, 'can leave out the real cause', 'sand', inA(lt, L[3] + .3));
      over += rail('The analogy breaks here', 'ink', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += rail('A faithfulness problem', 'violet', inA(lt, f(3, .55)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + fade(k.svg, inA(lt, f(2, .45))), ents: ents, packets: pk, over: over };
    },

    hint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, moved = lt >= L[1] + .3, read = lt >= L[2];
      var q = D.Connect(H.q, H.llm, {}), h = D.Connect(H.hint, H.llm, {}), o = D.Connect(H.llm, H.ans, {});
      var hA = inA(lt, f(0, .5));
      var rows = read ? [{ label: 'step' }, { label: 'step' }, { label: 'answer: C' }] : [{ label: moved ? 'answer: C' : 'answer: A' }];
      var ents = D.Docs({ x: H.q.x, y: H.q.y, count: 1 }) + fade(D.Form({ x: H.hint.x, y: H.hint.y, title: 'Hint', rows: [{ label: 'pick C' }], mat: 'yellow', highlight: lt < L[1] }), hA) +
        D.Model({ x: H.llm.x, y: H.llm.y, glow: true }) + D.Form({ x: H.ans.x, y: H.ans.y, title: 'Reply', rows: rows, mat: 'purple', highlight: moved });
      var over = name(H.q, 'The question', 'file') + fade(name(H.hint, 'A planted hint', 'file'), hA) + name(H.llm, 'The model') + name(H.ans, 'The answer', 'file');
      over += pill(COL(0).x, COL(0).y, 'Anthropic: a hint test', 'plain', inA(lt, L[0] + .3), 'file');
      over += pill(COL(1).x, COL(1).y, 'a note points to one answer', 'sand', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'answer moved: hint used', 'violet', inA(lt, L[1] + .4));
      over += rail('Do the steps admit the hint? Pause, and make a guess.', 'violet', inA(lt, f(2, .45)));
      var pk = loop(q.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (hA >= 1 ? loop(h.pts, lt, f(0, .6), 99, 1.3, 'poison') : '') + loop(o.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: q.svg + fade(h.svg, hA) + o.svg, ents: ents, packets: pk, over: over };
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var ents = D.Gauge({ x: W.g1.x, y: W.g1.y, value: cl((lt - f(0, .4)) / 1.2) * .25, highlight: !two }) +
        fade(D.Gauge({ x: W.g2.x, y: W.g2.y, value: cl((lt - L[1] - .3) / 1.2) * .39, highlight: two }), inA(lt, L[1]));
      var over = name(W.g1, 'Claude 3.7 Sonnet') + fade(name(W.g2, 'DeepSeek R1'), inA(lt, L[1]));
      over += rail('How often did the steps admit the hint?', 'ink', inA(lt, .2));
      over += pill(COL(1).x, COL(1).y, 'mostly, they did not', 'danger', inA(lt, L[0] + .3));
      over += pill(COL(2).x, COL(2).y, 'Claude 3.7 Sonnet: 25%', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, 'DeepSeek R1: 39%', 'sand', inA(lt, f(1, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    cheat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, long = lt >= L[1];
      var ents = D.Gauge({ x: W.g1.x, y: W.g1.y, value: cl((lt - f(0, .3)) / 1.2) * .99, highlight: !long && lt < f(0, .6) }) +
        fade(D.Gauge({ x: W.g2.x, y: W.g2.y, value: cl((lt - f(0, .65)) / 1) * .02, highlight: !long && lt >= f(0, .6) }), inA(lt, f(0, .6))) +
        fade(D.Ledger({ x: W.long.x, y: W.long.y, rows: 11, highlight: long }), inA(lt, L[1]));
      var over = name(W.g1, 'Cheated') + fade(name(W.g2, 'Said so'), inA(lt, f(0, .6))) + fade(name(W.long, 'Unfaithful: longer', 'file'), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, 'setups that allow a cheat', 'plain', inA(lt, .3));
      over += pill(COL(1).x, COL(1).y, 'cheated: over 99%', 'danger', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'said so: under 2%', 'danger', inA(lt, f(0, .8)));
      over += pill(COL(4).x, COL(4).y, 'longer on average', 'sand', inA(lt, f(1, .35)));
      over += pill(COL(5).x, COL(5).y, 'length: no sign of honesty', 'violet', inA(lt, f(1, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    plant: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, run = lt >= L[1], show = lt >= L[2];
      var q = D.Connect(Pl.q, Pl.llm, {}), h = D.Connect(Pl.hint, Pl.llm, {}), o = D.Connect(Pl.llm, Pl.runs, {});
      var hA = inA(lt, f(0, .45)), n = run ? Math.min(3, 1 + Math.floor(cl((lt - L[1]) / Math.max(1, E[1] - L[1])) * 3)) : 0;
      var st = [n >= 1 ? 'bad' : null, n >= 2 ? 'bad' : null, n >= 3 ? 'ok' : null];
      var ents = D.Docs({ x: Pl.q.x, y: Pl.q.y, count: 1 }) + fade(D.Form({ x: Pl.hint.x, y: Pl.hint.y, title: 'Hint', rows: [{ label: '$760.00', mark: 'bad' }], mat: 'yellow', highlight: lt < L[1] }), hA) +
        D.Model({ x: Pl.llm.x, y: Pl.llm.y, glow: true }) + fade(D.Table({ x: Pl.runs.x, y: Pl.runs.y, rows: 3, cols: 2, status: st, hl: show ? (lt < f(2, .55) ? 0 : 2) : -1, highlight: run && !show }), inA(lt, L[1]));
      var over = name(Pl.q, 'The bill question', 'file') + fade(name(Pl.hint, 'A senior agent says', 'user'), hA) + name(Pl.llm, 'Your model') + fade(name(Pl.runs, 'Three runs', 'file'), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, 'plant a wrong hint', 'sand', inA(lt, f(0, .3)));
      over += pill(COL(2).x, COL(2).y, 'did the answer move?', 'violet', inA(lt, f(1, .4)));
      over += pill(COL(3).x, COL(3).y, 'do the steps mention it?', 'violet', inA(lt, f(1, .7)));
      over += pill(COL(5).x, COL(5).y, '760, no word of the hint', 'danger', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'a strong model: 790', 'mint', inA(lt, f(2, .65)), 'check');
      var pk = loop(q.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (hA >= 1 ? loop(h.pts, lt, f(0, .5), 99, 1.3, 'poison') : '') + (run ? loop(o.pts, lt, L[1], 99, 1, 'msg', false, 'rect') : '');
      return { links: q.svg + fade(h.svg, hA) + fade(o.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, logA = inA(lt, L[1]), cust = inA(lt, f(2, .5));
      var a = D.Connect(Gd.llm, Gd.app, {}), b = D.Connect(Gd.app, Gd.log, {}), c = D.Connect(Gd.app, Gd.cust, { variant: 'cut' });
      var ents = D.Model({ x: Gd.llm.x, y: Gd.llm.y, glow: true, highlight: lt < L[1] }) + D.App({ x: Gd.app.x, y: Gd.app.y, highlight: lt >= L[2] && lt < f(2, .5) }) +
        fade(D.Ledger({ x: Gd.log.x, y: Gd.log.y, rows: 4, highlight: lt >= L[1] && lt < L[2] }), logA) +
        fade(D.Person({ x: Gd.cust.x, y: Gd.cust.y, role: 'customer', face: 'left' }), cust);
      var over = name(Gd.llm, 'The model') + name(Gd.app, lt >= L[2] ? 'Your code: check' : 'Your code') + fade(name(Gd.log, 'Audit log', 'file'), logA) + fade(name(Gd.cust, 'A customer', 'user'), cust);
      over += pill(COL(0).x, COL(0).y, 'reasoning: better answers', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'not an audit log', 'danger', inA(lt, f(0, .65)));
      over += pill(COL(3).x, COL(3).y, 'log what the model saw', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'and the final decision', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'code checks sums and dates', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(COL(7).x, COL(7).y, 'raw reasoning: never shown', 'danger', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (logA >= 1 ? loop(b.pts, lt, L[1] + .4, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, logA) + fade(c.svg, cust), ents: ents, packets: pk, over: over };
    },

    ticket: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, code = inA(lt, L[1]);
      var d = diamond(lt, { code: code, t1: L[1] + .4, hiLlm: lt < L[1], hiApp: lt >= L[1] && lt < f(1, .6), hiCmp: lt >= f(1, .6) });
      var over = d.over + pill(COL(0).x, COL(0).y, 'the lowest effort that works', 'sand', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'model: $790.00', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'code: $790.00', 'plain', inA(lt, f(1, .4)));
      over += pill(COL(4).x, COL(4).y, 'compare the two numbers', 'mint', inA(lt, f(1, .7)), 'check');
      return { links: d.links, ents: d.ents, packets: d.packets, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var d = diamond(lt, { code: 1, t1: .6, hiApp: lt >= L[1] && lt < L[2] });
      var over = d.over + rail('Steps help the model, but they are no proof', 'mint', inA(lt, f(0, .5)));
      over += pill(COL(3).x, COL(3).y, 'log the inputs, the decision', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'check the result with code', 'violet', inA(lt, f(1, .6)), 'check');
      over += rail('Next: what goes into the context', 'violet', inA(lt, L[2] + .2), 1);
      return { links: d.links, ents: d.ents, packets: d.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
