/* House 3D frames for "Small outputs and errors the model can act on" (w08d2-errors).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Writing good tools: the tool as a tool, its result as a receipt, the model as a model, the raw database as a table. A bank statement that hides the internal codes maps to a clean tool result. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'What comes back', row: 'A raw database row', statement: 'A clean statement', habits: 'Four habits for results', slack: 'Concise or detailed', vague: 'Error: failed', instructive: 'Instructive errors', examples: 'What went wrong, what next', leak: 'No raw exceptions', moral: 'The moral' };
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' runs the chart base down-right, for a falling series; the default 'V' runs it up-right.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'find_bills' }, { k: 'receipt', n: 'The result', hi: true }, { k: 'model', n: 'The next prompt' });
      r.over += col(0, 'the result: part of the prompt', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'every token: paid for', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'a long result fills the window', 'danger', inA(lt, f(1, .4)));
      r.over += col(4, 'answers get worse', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    row: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'A raw row', o: { rows: 5 }, hi: true }, { k: 'tool', n: 'find_bills' }, { k: 'model', n: 'The model' });
      r.over += col(0, 'long UUIDs', 'danger', inA(lt, f(0, .35)));
      r.over += col(1, 'internal columns', 'danger', inA(lt, f(0, .7)));
      r.over += col(3, 'read on every call', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    statement: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'table', n: map ? 'Raw columns' : 'Bank codes', o: { rows: 5 } }, { k: 'app', n: map ? 'Your tool' : 'The bank' }, { k: 'receipt', n: map ? 'The tool result' : 'A bank statement', hi: true });
      r.over += col(0, 'payee, date, amount', 'mint', inA(lt, f(0, .45)));
      r.over += col(1, 'internal codes: hidden', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'statement = the result', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'codes = the raw columns', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Bills', o: { rows: 5 } }, { k: 'tool', n: 'find_bills', hi: true }, { k: 'receipt', n: 'BILL-1001 · City Power' });
      r.over += col(0, 'names, readable IDs', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'only the fields needed', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(2, 'pages: say how many more', 'mint', inA(lt, f(1, .4)), 'check');
      r.over += col(3, 'concise or detailed', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    slack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .45) ? 0 : 2;
      var B = [{ label: 'detailed', p: 1, t: '1x' }, { label: 'concise', p: .33, t: 'about 1/3' }];
      var r = bars(lt, { n: 'Slack results', rows: 3 }, B.slice(0, n), n ? 'tokens per result' : '', false, 'U');
      r.over += col(0, 'response_format', 'violet', inA(lt, f(0, .2)));
      return r;
    },

    vague: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'find_bills' }, { k: 'receipt', n: 'Error: failed', tone: 'danger', hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'nothing to act on', 'danger', inA(lt, f(1, .1)));
      r.over += col(1, 'an apology', 'sand', inA(lt, f(1, .5)));
      r.over += col(2, 'or the same call again', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    instructive: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'A tool' }, { k: 'receipt', n: 'is_error: true', tone: 'sand', hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'instructive error messages', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, '"Retry after 60 seconds"', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'a clear error', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, '8 of 10 tried new arguments', 'mint', inA(lt, f(1, .65)));
      r.over += col(5, 'a vague error: 2 of 10', 'plain', inA(lt, f(1, .92)));
      return r;
    },

    examples: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'find_bills' }, { k: 'receipt', n: 'A useful error', tone: 'mint', hi: true }, { k: 'model', n: 'A second try' });
      r.over += col(0, 'what went wrong', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'what to try next', 'violet', inA(lt, f(0, .35)));
      r.over += col(2, 'limit 1 to 10, got 50. Try 5.', 'plain', inA(lt, f(0, .75)));
      r.over += col(4, 'no UNPAID bills for "gas"', 'plain', inA(lt, f(1, .3)));
      r.over += col(5, 'try: no payee, or status ANY', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    leak: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'app', n: 'Your code' }, { k: 'gate', n: fix ? 'Your own message' : 'Raw exception text', o: { state: fix ? 'open' : 'closed' }, tone: fix ? 'mint' : 'danger', hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'raw text: sensitive data', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'write your own messages', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'no stack trace', 'danger', inA(lt, f(1, .65)));
      r.over += col(4, 'no SQL error', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'find_bills' }, { k: 'receipt', n: 'Small and readable', tone: 'mint', hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'small, readable results', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'errors that say what next', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'a dead end: a second try', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'next: how many tools', 'plain', inA(lt, f(1, .5)));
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
