/* House 3D frames for "Two layers of I do not know" (w05d7-refuse).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the new agent with the binder: a colleague who finds no tab answers at once, and the agent reads a tab that is close but wrong. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The 1998 World Cup', code: 'Layer one: your code', near: 'A near miss: Bitcoin', binder: 'The binder, again', why: 'Why refuse in code?', same: 'One sentence, like an error code', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the customer -(V)-> the index -(U)-> the minimum score -(V)-> the model, nine cells a hop
  var Rf = { cust: G.person(-280, 28), idx: G.vdb(-154, -35), gate: G.gate(-28, 28), llm: G.model(98, -35) };
  // the binder -(U)-> the colleague -(V)-> the agent
  var Bd = { book: G.ledger(-252, -14), col: G.person(-112, 56), agent: G.person(28, -14) };
  // layer one -(U)-> the logs -(V)-> a monitor; layer two -(V)-> the logs
  var Sm = { gate: G.gate(-252, -14), llm: G.model(-252, 126), log: G.ledger(-112, 56), mon: G.gauge(28, -14) };

  // the four objects of the two-layer layout; o: gate state, model dim and mat, highlights
  function layers(lt, o) {
    var a = D.Connect(Rf.cust, Rf.idx, {}), b = D.Connect(Rf.idx, Rf.gate, {}), c = D.Connect(Rf.gate, Rf.llm, { variant: o.cut ? 'off' : undefined });
    var ents = D.Person({ x: Rf.cust.x, y: Rf.cust.y, role: 'customer', face: 'right', highlight: o.hc }) + D.VectorDB({ x: Rf.idx.x, y: Rf.idx.y, highlight: o.hi }) +
      fade(D.Gate({ x: Rf.gate.x, y: Rf.gate.y, state: o.open ? 'open' : 'closed', highlight: o.hg }), o.ga == null ? 1 : o.ga) +
      fade(D.Model({ x: Rf.llm.x, y: Rf.llm.y, glow: !o.dim, mat: o.mat || 'blue', highlight: o.hm }), o.dim ? .35 : 1);
    var over = name(Rf.cust, 'A customer', 'user') + name(Rf.idx, 'Bill payment docs', 'database') + fade(name(Rf.gate, o.gn || 'MIN_SCORE'), o.ga == null ? 1 : o.ga) + name(Rf.llm, o.mn || 'The model');
    return { a: a, b: b, c: c, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = layers(lt, { hc: lt < f(0, .5), hi: lt >= f(0, .5) && lt < L[1] });
      var over = r.over + say(-262, -100, 'Who won the 1998 World Cup?', inA(lt, f(0, .55)));
      over += say(36, -120, 'I do not know.', inA(lt, f(1, .3)), 'bot');
      over += col(1, 'the docs: bill payments', 'sand', inA(lt, f(1, .1)), 'file');
      over += col(3, 'your code, or the model?', 'violet', inA(lt, f(1, .7)));
      var pk = loop(r.a.pts, lt, .4, 99, 1.3, 'req') + loop(r.b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: r.a.svg + r.b.svg + r.c.svg, ents: r.ents, packets: pk, over: over };
    },

    code: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = layers(lt, { hi: lt < f(0, .5), hg: lt >= f(0, .4), dim: lt >= L[1], cut: lt >= L[1] });
      var over = r.over + say(-262, -100, 'Who won the 1998 World Cup?', 1);
      over += say(-28, -60, 'I do not know.', inA(lt, f(1, .2)), 'bot');
      over += col(0, 'every score under MIN_SCORE', 'danger', inA(lt, f(0, .45)));
      over += col(2, 'refusal sentence, hits = []', 'plain', inA(lt, f(1, .3)));
      over += col(3, 'no model call at all', 'mint', inA(lt, f(1, .7)), 'check');
      over += col(5, 'layer 1: cheap and certain', 'mint', inA(lt, f(2, .2)), 'check');
      var pk = loop(r.a.pts, lt, .3, 99, 1.3, 'req') + loop(r.b.pts, lt, .9, 99, 1.3, 'poison', false, 'rect');
      return { links: r.a.svg + r.b.svg + r.c.svg, ents: r.ents, packets: pk, over: over };
    },

    near: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, open = lt >= f(1, .3);
      var r = layers(lt, { open: open, hi: lt >= L[1] && lt < f(1, .5), hg: lt >= f(1, .3) && lt < L[2], hm: lt >= L[2] });
      var over = r.over + say(-240, -100, 'Does Acme BillPay accept Bitcoin?', inA(lt, f(0, .2)));
      over += say(56, -112, 'I do not know.', inA(lt, f(2, .55)), 'good');
      over += col(1, 'payment methods: just above', 'sand', inA(lt, f(1, .2)), 'file');
      over += col(2, 'that chunk reaches the model', 'violet', inA(lt, f(1, .6)));
      over += col(4, 'the chunk: no answer', 'danger', inA(lt, f(2, .15)));
      over += col(5, 'the model refuses: same words', 'violet', inA(lt, f(2, .5)));
      over += col(7, 'layer 2: the model', 'mint', inA(lt, f(2, .8)), 'check');
      var pk = loop(r.a.pts, lt, .4, 99, 1.3, 'req') + loop(r.b.pts, lt, f(0, .5), 99, 1.3, 'msg', false, 'rect') + (open ? loop(r.c.pts, lt, f(1, .4), 99, 1.3, 'msg', false, 'rect') : '');
      return { links: r.a.svg + r.b.svg + r.c.svg, ents: r.ents, packets: pk, over: over };
    },

    binder: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, wrong = lt >= L[1], mapped = lt >= f(2, .2);
      var a = D.Connect(Bd.book, Bd.col, {}), b = D.Connect(Bd.col, Bd.agent, { variant: wrong ? undefined : 'off' });
      var ents = D.Ledger({ x: Bd.book.x, y: Bd.book.y, rows: 10, fresh: false, mat: lt >= f(3, .2) ? 'orange' : 'purple', highlight: lt >= f(3, .2) }) +
        D.Person({ x: Bd.col.x, y: Bd.col.y, role: 'person', face: 'right', hold: 'book', highlight: lt < L[1] || (mapped && lt < f(2, .6)) }) +
        fade(D.Person({ x: Bd.agent.x, y: Bd.agent.y, role: 'agent', face: 'left', hold: 'book', highlight: (lt >= L[1] && lt < L[2]) || (lt >= f(2, .6) && lt < L[3]) }), wrong ? 1 : .4);
      var over = name(Bd.book, lt >= f(3, .2) ? 'An old binder?' : 'The binder', 'file') + name(Bd.col, mapped ? 'The threshold, in code' : 'The colleague', 'user') +
        name(Bd.agent, lt >= f(2, .6) ? 'The model' : 'The new agent', 'user');
      over += say(-90, -20, 'I do not know.', win(lt, f(0, .35), L[1]), 'note');
      over += say(60, -90, 'I do not know.', win(lt, f(1, .45), L[2]), 'good');
      over += col(0, 'no tab: answer at once', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'close tab: the agent reads it', 'plain', inA(lt, f(1, .2)));
      over += col(3, 'no tab: the threshold', 'violet', inA(lt, f(2, .3)));
      over += col(4, 'wrong tab: the model reads', 'violet', inA(lt, f(2, .65)));
      over += col(6, 'a person spots an old binder', 'sand', inA(lt, f(3, .2)));
      over += col(7, 'the bot trusts the index', 'danger', inA(lt, f(3, .5)));
      over += col(8, 'docs change: run ingest', 'mint', inA(lt, f(3, .75)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + (wrong ? loop(b.pts, lt, L[1] + .4, 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cl = lt >= f(2, .6);
      var r = layers(lt, { open: true, ga: .3, gn: 'No layer 1', mat: cl ? 'blue' : 'orange', hm: lt < L[2] || cl, mn: cl ? 'Provider: Claude' : 'A small local model' });
      var over = r.over + say(-262, -100, 'Who won the 1998 World Cup?', 1);
      over += say(20, -112, 'Our docs say the winner was…', win(lt, f(1, .1), L[2]), 'bad');
      over += col(1, 'it answers from AutoPay chunks', 'danger', inA(lt, f(0, .45)));
      over += col(2, 'or from its own memory', 'danger', inA(lt, f(0, .8)));
      over += col(4, 'as if your docs said it', 'danger', inA(lt, f(1, .3)));
      over += col(6, 'small local models slip more', 'sand', inA(lt, f(2, .2)));
      over += col(7, 'guesses? try provider: Claude', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(r.a.pts, lt, .3, 99, 1.3, 'req') + loop(r.b.pts, lt, .8, 99, 1.3, 'poison', false, 'rect') + loop(r.c.pts, lt, 1.4, 99, 1.3, 'poison', false, 'rect');
      return { links: r.a.svg + r.b.svg + r.c.svg, ents: r.ents, packets: pk, over: over };
    },

    same: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Sm.gate, Sm.log, {}), b = D.Connect(Sm.llm, Sm.log, {}), c = D.Connect(Sm.log, Sm.mon, {});
      var ents = D.Gate({ x: Sm.gate.x, y: Sm.gate.y, state: 'closed', highlight: lt >= f(2, .1) && lt < f(2, .55) }) +
        D.Model({ x: Sm.llm.x, y: Sm.llm.y, glow: true, highlight: lt >= f(2, .55) }) +
        D.Ledger({ x: Sm.log.x, y: Sm.log.y, rows: 8, highlight: lt < L[1] }) + D.Gauge({ x: Sm.mon.x, y: Sm.mon.y, value: .3, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Sm.gate, 'Layer 1: code') + name(Sm.llm, 'Layer 2: the model') + name(Sm.log, 'One sentence, counted', 'file', 'plain', 70) + name(Sm.mon, 'A monitor');
      over += col(0, 'one sentence, both layers', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'count it like an error code', 'sand', inA(lt, f(0, .6)));
      over += col(3, 'an error code in your API', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'fixed and documented', 'plain', inA(lt, f(1, .5)));
      over += col(5, 'callers and monitors match it', 'mint', inA(lt, f(1, .75)), 'check');
      over += col(7, 'nothing passes: code refuses', 'violet', inA(lt, f(2, .15)));
      over += col(8, 'near miss: the model refuses', 'violet', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.4, 'msg', false, 'rect') + loop(c.pts, lt, f(1, .3), 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = layers(lt, { hg: lt < L[1], dim: true, cut: true });
      var over = r.over + say(-262, -100, 'Who won the 1998 World Cup?', inA(lt, f(0, .05)));
      over += say(-28, -60, 'I do not know.', inA(lt, f(0, .45)), 'bot');
      over += col(0, 'your code refused', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(1, 'before any model call', 'mint', inA(lt, f(0, .8)));
      over += col(3, 'nothing passes: refuse in code', 'violet', inA(lt, f(1, .1)));
      over += col(4, 'near miss: the model refuses', 'violet', inA(lt, f(1, .45)));
      over += col(5, 'same sentence, both times', 'sand', inA(lt, f(1, .75)));
      over += col(7, 'next: switch the chat model', 'plain', inA(lt, f(2, .4)));
      var pk = loop(r.a.pts, lt, .3, 99, 1.3, 'req') + loop(r.b.pts, lt, .9, 99, 1.3, 'poison', false, 'rect');
      return { links: r.a.svg + r.b.svg + r.c.svg, ents: r.ents, packets: pk, over: over };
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
