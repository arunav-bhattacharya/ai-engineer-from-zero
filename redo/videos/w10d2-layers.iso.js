/* House 3D frames for "Layers, cheapest first, and what to do when one fails" (w10d2-layers).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The kitchen of Guardrails again: the smoke detector as a gate, the cook as a person. Layers as gates around one model, actions as pills. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Week 10: backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], hourglass: [G.hourglass, D.Hourglass] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var BEAT = { layers: 'Three layers, cheapest first', cost: 'What layer two costs', kitchen: 'Four moves in the kitchen', names: 'Failure, retry, reprompt, fatal', statement: 'A statement summary', total: 'Does the total need a model?', actions: 'Action by cost of mistake', order: 'Order by cost, then test', moral: 'Cheapest first' };

  var S = {
    layers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = f(1, .55);
      var r = trio(lt, { k: 'gate', n: '1: code checks', o: { state: 'open' }, hi: lt >= L[1] && lt < two }, { k: 'model', n: '2: a topic check', hi: lt >= two && lt < L[2] }, { k: 'gate', n: '3: output checks', o: { state: 'open' }, hi: lt >= L[2] });
      r.over += col(0, 'cheapest first', 'mint', inA(lt, f(0, .7)));
      r.over += col(1, 'length, card-like number', 'plain', inA(lt, f(1, .2)));
      r.over += col(2, 'microseconds', 'mint', inA(lt, f(1, .42)));
      r.over += col(3, 'about bill pay? YES or NO', 'violet', inA(lt, f(1, .8)));
      r.over += col(4, 'parses into Answer', 'plain', inA(lt, f(2, .6)));
      r.over += col(5, 'no card number', 'plain', inA(lt, f(2, .88)));
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Layer 2: a model call' }, { k: 'stopwatch', n: 'Up to a second', o: { value: .8 }, hi: true }, { k: 'ledger', n: 'Tracer: each step', hi: lt >= L[1] });
      r.over += col(0, 'every request, fair ones too', 'sand', inA(lt, f(0, .5)));
      r.over += col(1, 'a laptop model: +1 second', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'time it with the tracer', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'keep it only if it earns it', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    kitchen: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'Your code' : 'The cook' }, { k: 'gate', n: 'Smoke detector', o: { state: 'closed' }, tone: 'danger', hi: true }, { k: 'form', n: 'Four moves' });
      var A = [['a sign: no dish tonight', .45], ['cook again', .62], ['cook again, less heat', .78], ['clear the kitchen', .93]];
      var M = [['sign = a refusal', .25], ['cook again = a retry', .45], ['less heat = retry + note', .7], ['clear = a hard stop', .92]];
      A.forEach(function (a, k) { r.over += col(k, a[0], 'plain', win(lt, f(0, a[1]), L[1])); });
      M.forEach(function (m, k) { r.over += col(k, m[0], 'violet', inA(lt, f(1, m[1]))); });
      return r;
    },

    names: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'A check fails', tone: 'danger' }, { k: 'form', n: 'LangChain4j: four moves', hi: lt < L[2] }, { k: 'model', n: 'Model refusal', tone: lt >= L[2] ? 'danger' : 'plain', hi: lt >= L[2] });
      r.over += col(0, 'failure: refuse with a message', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'retry: call the model again', 'plain', inA(lt, f(0, .48)));
      r.over += col(2, 'reprompt: again, with a note', 'plain', inA(lt, f(0, .72)));
      r.over += col(3, 'fatal: stop at once', 'danger', inA(lt, f(0, .92)));
      r.over += col(4, 'guards.py: set messages, 1 retry', 'mint', inA(lt, f(1, .5)));
      r.over += col(5, 'model refusal: leaks hints', 'danger', inA(lt, f(2, .4)));
      return r;
    },

    statement: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A user', o: { role: 'customer', face: 'right' } }, { k: 'receipt', n: 'Fake statement' }, { k: 'form', n: 'JSON summary', hi: true });
      r.over += col(0, 'a card number in it', 'danger', inA(lt, f(1, .3)));
      r.over += col(1, 'JSON does not parse', 'danger', inA(lt, f(1, .5)));
      r.over += col(2, 'total_due differs', 'danger', inA(lt, f(1, .72)));
      r.over += col(3, 'over 60 words', 'danger', inA(lt, f(1, .92)));
      r.over += col(5, 'unfriendly tone: an evaluator', 'sand', inA(lt, f(2, .4)));
      return r;
    },

    total: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'receipt', n: 'The statement' }, { k: 'app', n: 'Code compares', hi: out }, { k: 'form', n: 'total_due', hi: !out });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .7), L[1]));
      r.over += col(0, 'no model needed', 'mint', inA(lt, f(1, .05)), 'check');
      r.over += col(1, 'read "New balance", compare', 'plain', inA(lt, f(1, .4)));
      r.over += col(2, 'no model grades the model', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    actions: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The summary' }, { k: 'gate', n: 'Checks', o: { state: 'closed' }, hi: true }, { k: 'signpost', n: 'Action by cost' });
      r.over += col(0, 'card number: stop, log', 'danger', inA(lt, f(0, .6)));
      r.over += col(1, 'never show, never retry', 'danger', inA(lt, f(0, .9)));
      r.over += col(2, 'bad JSON: retry once', 'sand', inA(lt, f(1, .3)));
      r.over += col(3, 'wrong total: reprompt', 'violet', inA(lt, f(1, .75)));
      r.over += col(4, 'too long: trim in code', 'mint', inA(lt, f(2, .4)));
      return r;
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, t2 = f(0, .62);
      var r = trio(lt, { k: 'gate', n: '1: schema + card', o: { state: 'open' }, hi: lt < t2 }, { k: 'gate', n: '2: total check', o: { state: 'open' }, hi: lt >= t2 && lt < L[1] }, { k: 'model', n: '3: reprompt', hi: lt >= L[1] && lt < f(1, .3) });
      r.over += col(0, 'nearly free', 'mint', inA(lt, f(0, .45)));
      r.over += col(1, 'needs the JSON', 'plain', inA(lt, f(0, .85)));
      r.over += col(2, 'costs a model call', 'sand', inA(lt, f(1, .15)));
      r.over += col(3, 'test: five fair statements', 'plain', inA(lt, f(1, .52)));
      r.over += col(4, 'count the refusals', 'plain', inA(lt, f(1, .68)));
      r.over += col(5, 'a planted card number: run stops', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Code', o: { state: 'open' } }, { k: 'model', n: 'A small model' }, { k: 'gate', n: 'Output checks', o: { state: 'open' }, hi: true });
      r.over += col(0, 'order the layers by cost', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'action matches the mistake', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'next: false positives', 'plain', inA(lt, f(1, .4)));
      return r;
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
