/* House 3D frames for "What examples really teach" (w04d2-teach).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the new support agent from the first video, who copies the senior agent, bad habits included. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Random labels', shape: 'Shape over answers', bias: 'Label mix and order', copy: 'The new agent copies', leaks: 'Accidents in the outputs',
    fixtures: 'Like test fixtures', pick: 'Which examples', guard: 'Two warnings', moral: 'The moral' };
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
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the examples -(U)-> the model; a gauge for accuracy stands apart on the right
  var X = { ex: G.table(-252, -14, 4, 2), llm: G.model(-112, 56), gauge: G.gauge(56, -28) };
  function scored(o) {
    var e = D.Connect(X.ex, X.llm, {});
    var ents = D.Table({ x: X.ex.x, y: X.ex.y, rows: 4, cols: 2, status: o.status, hl: o.hl, highlight: o.hiEx }) + D.Model({ x: X.llm.x, y: X.llm.y, glow: true }) +
      fade(D.Gauge({ x: X.gauge.x, y: X.gauge.y, value: o.value, highlight: o.hiGauge }), o.gaugeA == null ? 1 : o.gaugeA);
    var over = name(X.ex, o.exName || 'Four examples', 'file') + name(X.llm, 'The model') + fade(name(X.gauge, 'Accuracy'), o.gaugeA == null ? 1 : o.gaugeA);
    return { e: e, links: e.svg, ents: ents, over: over };
  }
  // the label mix: the labels in the examples -(U)-> the model -(V)-> the labels in the answers
  var Bi = { ex: G.trays(-252, -14), llm: G.model(-112, 56), out: G.trays(28, -14), gauge: G.gauge(56, -28) };
  function bins(ns, hit) { return ns.map(function (n, i) { return { n: n, hit: i === hit }; }); }
  // the new agent: the senior agent -(U)-> five tickets -(V)-> the new agent
  var Ag = { senior: G.person(-252, -14), tickets: G.docs(-112, 56), hire: G.person(28, -14) };
  // examples -(U)-> the model -(V)-> the outputs
  var O = { ex: G.form(-252, -14), llm: G.model(-112, 56), out: G.docs(28, -14) };
  // fixtures -(U)-> the state machine -(V)-> the test results
  var Fx = { fix: G.form(-252, -14), sm: G.app(-112, 56), res: G.table(28, -14, 4, 2) };
  // the pool -(U)-> the examples block -(V)-> the model
  var Pk = { pool: G.docs(-252, -14), ex: G.form(-112, 56), llm: G.model(28, -14) };
  // the pool -(U)-> the model; the test set -(-V)-> a closed gate, on the same line, kept apart from the model
  var Gd = { pool: G.docs(-252, -14), llm: G.model(-112, 56), test: G.table(56, -28, 4, 2), gate: G.gate(-28, 14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rnd = lt >= f(0, .4);
      var c = scored({ status: rnd ? ['bad', 'bad', 'bad', 'bad'] : ['ok', 'ok', 'ok', 'ok'], hiEx: true, value: .8, gaugeA: inA(lt, L[1]) });
      var over = c.over + rail('Swap every label for a random one', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'labels: random', 'danger', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'the example answers: wrong', 'danger', inA(lt, f(0, .75)));
      over += rail('What happens to accuracy? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2));
      var pk = loop(c.e.pts, lt, .5, 99, 1.3, rnd ? 'poison' : 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, three = lt >= L[3];
      var c = scored({ status: ['bad', 'bad', 'bad', 'bad'], hiGauge: lt < L[1], value: lt < L[0] + .6 ? .82 : .79, hiEx: three });
      var over = c.over + pill(COL(0).x, COL(0).y, 'accuracy: barely drops', 'mint', inA(lt, L[0] + .5), 'check');
      over += pill(COL(1).x, COL(1).y, 'Min and colleagues', 'plain', inA(lt, f(0, .35)), 'file');
      over += rail('The shape of the task matters more', 'ink', inA(lt, f(0, .65)));
      over += pill(COL(3).x, COL(3).y, 'the format', 'violet', inA(lt, L[1] + .3) * (three ? 0 : 1));
      over += pill(COL(4).x, COL(4).y, 'the set of labels', 'violet', inA(lt, f(1, .6)) * (three ? 0 : 1));
      over += pill(COL(6).x, COL(6).y, 'the words: known from training', 'plain', inA(lt, L[2] + .3) * (three ? 0 : 1));
      ['which task this is', 'which labels exist', 'what an answer looks like'].forEach(function (t, i) { over += pill(COL(3 + i).x, COL(3 + i).y, t, 'violet', inA(lt, f(3, .3 + .2 * i))); });
      var pk = loop(c.e.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    bias: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, order = lt >= L[2];
      var e = D.Connect(Bi.ex, Bi.llm, {}), o = D.Connect(Bi.llm, Bi.out, {});
      var grow = Math.min(4, Math.floor(cl((lt - L[1]) / 4) * 5));
      var sw = Math.floor((lt - L[2]) / 1.6) % 2 === 0;
      var ents = D.Trays({ x: Bi.ex.x, y: Bi.ex.y, bins: bins(order ? (sw ? [1, 1, 3] : [3, 1, 1]) : [3, 1, 1], order ? -1 : 0), mat: 'yellow', highlight: lt < L[1] || order }) +
        D.Model({ x: Bi.llm.x, y: Bi.llm.y, glow: true }) +
        (order ? D.Gauge({ x: Bi.gauge.x, y: Bi.gauge.y, value: sw ? .92 : .3, highlight: true })
          : D.Trays({ x: Bi.out.x, y: Bi.out.y, bins: bins([lt >= L[1] ? 1 + grow : 0, lt >= L[1] ? 1 : 0, 0], 0), mat: 'green', highlight: lt >= L[1] }));
      var over = name(Bi.ex, order ? 'Same examples, new order' : 'Labels in the examples', 'file') + name(Bi.llm, 'The model') +
        (order ? name(Bi.gauge, 'Accuracy') : name(Bi.out, 'Labels in the answers', 'file'));
      over += pill(COL(0).x, COL(0).y, 'Zhao and colleagues', 'plain', inA(lt, f(0, .5)), 'file');
      over += pill(COL(1).x, COL(1).y, 'majority label bias', 'danger', inA(lt, f(0, .75)));
      over += pill(COL(2).x, COL(2).y, 'favors the most common label', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'and labels near the end', 'danger', inA(lt, f(1, .7)));
      over += pill(COL(5).x, COL(5).y, 'Lu and colleagues', 'plain', inA(lt, L[2] + .3), 'file');
      over += pill(COL(6).x, COL(6).y, 'only the order changed', 'sand', inA(lt, f(2, .35)));
      over += pill(COL(7).x, COL(7).y, 'near best, then near random', 'danger', inA(lt, f(2, .7)));
      var pk = loop(e.pts, lt, .4, 99, 1.3, 'mine') + (order ? '' : loop(o.pts, lt, L[1], 99, 1.3, 'msg', false, 'rect'));
      return { links: e.svg + (order ? '' : o.svg), ents: ents, packets: pk, over: over };
    },

    copy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sam = lt >= L[1], map = lt >= L[3];
      var a = D.Connect(Ag.senior, Ag.tickets, {}), b = D.Connect(Ag.tickets, Ag.hire, {});
      var ents = D.Person({ x: Ag.senior.x, y: Ag.senior.y, role: 'staff', face: 'right', highlight: lt < f(1, .5) }) +
        D.Docs({ x: Ag.tickets.x, y: Ag.tickets.y, count: 5, highlight: lt < L[1] }) +
        D.Person({ x: Ag.hire.x, y: Ag.hire.y, role: 'agent', face: 'left', highlight: lt >= f(1, .5) && !map });
      var over = name(Ag.senior, 'Senior agent', 'user') + name(Ag.tickets, 'Five tickets', 'file') + name(Ag.hire, 'New agent', 'user');
      over += say(-170, -110, 'Two lines. Thanks, Sam.', 'person', 'bl', inA(lt, L[1] + .2) * (map ? 0 : 1), 200);
      over += say(110, -96, 'Two lines. Thanks, Sam.', 'person', 'bl', inA(lt, f(1, .65)) * (map ? 0 : 1), 200);
      over += pill(COL(4).x, COL(4).y, 'bad habits included', 'danger', inA(lt, L[2] + .3) * (map ? 0 : 1));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3] + .1));
      ['the new agent = the model', 'five tickets = the examples', 'Thanks, Sam = a stray pattern'].forEach(function (t, i) {
        over += pill(COL(2 + i).x, COL(2 + i).y, t, i === 2 ? 'sand' : 'violet', inA(lt, f(3, .15 + (i === 2 ? .65 : .3 * i))));
      });
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    leaks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var e = D.Connect(O.ex, O.llm, {}), o = D.Connect(O.llm, O.out, {});
      var bad = function (i) { return lt >= L[i] + .5 ? 'bad' : null; };
      var rows = [{ label: '2 lines', mark: bad(0) }, { label: 'electric', mark: bad(1) }, { label: 'wrong label', mark: bad(2) }, { label: 'real name', mark: bad(3) }];
      var ents = D.Form({ x: O.ex.x, y: O.ex.y, title: 'Examples', rows: rows, mat: 'purple', highlight: true }) + D.Model({ x: O.llm.x, y: O.llm.y, glow: true }) +
        D.Docs({ x: O.out.x, y: O.out.y, count: 3, highlight: lt >= f(0, .5) });
      var over = name(O.ex, 'Examples', 'file') + name(O.llm, 'The model') + name(O.out, 'Real outputs', 'file');
      over += pill(COL(0).x, COL(0).y, '2 lines in, 2 lines out', 'danger', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'unclear line: electric', 'danger', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y, 'a wrong label spreads', 'danger', inA(lt, f(2, .55)));
      over += pill(COL(6).x, COL(6).y, 'real names leak', 'danger', inA(lt, L[3] + .4));
      over += pill(COL(7).x, COL(7).y, 'use clearly fake data', 'mint', inA(lt, f(3, .65)), 'check');
      var pk = loop(e.pts, lt, .4, 99, 1.3, 'mine') + loop(o.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: e.svg + o.svg, ents: ents, packets: pk, over: over };
    },

    fixtures: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, edge = lt >= f(1, .5);
      var a = D.Connect(Fx.fix, Fx.sm, {}), b = D.Connect(Fx.sm, Fx.res, {});
      var rows = [{ label: 'happy path', mark: lt >= L[1] ? 'ok' : null }, { label: 'partial refund', mark: edge ? 'ok' : null }, { label: 'reversal', mark: edge ? 'ok' : null }, { label: 'retry', mark: edge ? 'ok' : null }];
      var ents = D.Form({ x: Fx.fix.x, y: Fx.fix.y, title: 'Fixtures', rows: rows, mat: 'yellow', highlight: lt >= L[1] }) + D.App({ x: Fx.sm.x, y: Fx.sm.y }) +
        D.Table({ x: Fx.res.x, y: Fx.res.y, rows: 4, cols: 2, status: [lt >= L[1] ? 'ok' : null, edge ? 'ok' : null, edge ? 'ok' : null, edge ? 'ok' : null] });
      var over = name(Fx.fix, 'Test fixtures', 'file') + name(Fx.sm, 'Payment state machine') + name(Fx.res, 'Test results', 'file');
      over += rail('The model copies everything. Choose examples like test fixtures.', 'mint', inA(lt, f(0, .55)));
      over += pill(COL(1).x, COL(1).y, 'the happy path: once', 'plain', inA(lt, f(1, .3)));
      over += pill(COL(2).x, COL(2).y, 'most effort: edge transitions', 'violet', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y, 'examples: aim at real misses', 'mint', inA(lt, L[2] + .4), 'check');
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'mine') + loop(b.pts, lt, L[1] + .6, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pk.pool, Pk.ex, {}), b = D.Connect(Pk.ex, Pk.llm, {});
      var on = function (t) { return lt >= t ? 'ok' : null; };
      var rows = [{ label: 'fraud', mark: on(L[2] + .5) }, { label: 'failed pay', mark: on(L[2] + .8) }, { label: 'long one', mark: on(f(2, .7)) }, { label: 'other', mark: on(f(3, .6)) }];
      var ents = D.Docs({ x: Pk.pool.x, y: Pk.pool.y, count: 8, highlight: lt < L[1] }) +
        D.Form({ x: Pk.ex.x, y: Pk.ex.y, title: '<examples>', rows: rows, mat: 'purple', highlight: lt >= L[1] }) + D.Model({ x: Pk.llm.x, y: Pk.llm.y, glow: true });
      var over = name(Pk.pool, 'Example pool', 'file') + name(Pk.ex, 'Examples, in tags', 'file') + name(Pk.llm, 'The model');
      over += pill(COL(0).x, COL(0).y, 'relevant', 'violet', inA(lt, f(0, .55)), 'check');
      over += pill(COL(1).x, COL(1).y, 'diverse', 'violet', inA(lt, L[1] + .2), 'check');
      over += pill(COL(2).x, COL(2).y, 'structured', 'violet', inA(lt, f(1, .6)), 'check');
      over += pill(COL(4).x, COL(4).y, 'fraud vs failed payment', 'sand', inA(lt, L[2] + .4));
      over += pill(COL(5).x, COL(5).y, 'vary length and wording', 'sand', inA(lt, f(2, .7)));
      over += pill(COL(6).x, COL(6).y, 'balance the labels', 'sand', inA(lt, L[3] + .3));
      over += pill(COL(7).x, COL(7).y, 'one fallback: other', 'sand', inA(lt, f(3, .7)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'mine') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, few = lt >= f(1, .55);
      var p = D.Connect(Gd.pool, Gd.llm, {}), t = D.Connect(Gd.test, Gd.gate, {});
      var ents = D.Docs({ x: Gd.pool.x, y: Gd.pool.y, count: few ? 3 : 12, highlight: lt >= L[1] }) + D.Model({ x: Gd.llm.x, y: Gd.llm.y, glow: true }) +
        D.Table({ x: Gd.test.x, y: Gd.test.y, rows: 4, cols: 2, highlight: lt < L[1] }) + D.Gate({ x: Gd.gate.x, y: Gd.gate.y, state: 'closed', highlight: lt < L[1] });
      var over = name(Gd.pool, few ? 'A few canonical examples' : 'A long list of edge cases', 'file') + name(Gd.llm, 'The model') + name(Gd.test, 'Test set', 'file');
      over += pill(COL(1).x, COL(1).y, 'test inputs as examples?', 'danger', inA(lt, f(0, .35)));
      over += pill(COL(2).x, COL(2).y, 'the score measures memory', 'danger', inA(lt, f(0, .7)));
      over += pill(COL(4).x, COL(4).y, 'not a long list', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'Anthropic: context engineering', 'plain', inA(lt, f(1, .45)), 'file');
      over += pill(COL(7).x, COL(7).y, 'clear, typical cases', 'mint', inA(lt, L[2] + .3), 'check');
      var pk = loop(p.pts, lt, .4, 99, 1.3, 'mine') + loop(t.pts, lt, .3, L[1], 1.2, 'poison');
      return { links: p.svg + t.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = scored({ status: ['bad', 'bad', 'bad', 'bad'], value: .79, hiGauge: lt < L[1], exName: 'Random labels' });
      var over = c.over + rail('Why did accuracy barely drop?', 'ink', inA(lt, L[0] + .2) * (lt < f(0, .6) ? 1 : 0));
      over += rail('Examples teach shape, more than answers', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(1).x, COL(1).y, 'pick a few', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'aim them at real mistakes', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(3).x, COL(3).y, 'read the outputs', 'mint', inA(lt, f(1, .6)), 'check');
      over += rail('Next: how many examples?', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.e.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
