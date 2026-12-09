/* House 3D frames for "Several tool calls in one reply" (w08d1-parallel).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Tool calling: the user as a person, Claude as a model, your code as an app, results as receipts. The batch file of payment instructions maps to one reply with several tool_use blocks. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two bills, one question', both: 'Two calls in one reply', batch: 'A batch of instructions', onemsg: 'Rule one: one message back', missing: 'An error is still a result', skip: 'Rule two: answer every call', order: 'Rule three: writes in order', off: 'Turning parallel off', others: 'OpenAI and Ollama', moral: 'The moral' };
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
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A user' }, { k: 'model', n: 'Claude', hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'two bills, one question', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'BILL-1001 and BILL-1002', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'the lookups: independent', 'mint', inA(lt, f(1, .4)));
      r.over += col(4, 'why wait for one?', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    both: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'form', n: 'One reply', hi: true, o: { lines: 2 } }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'one reply, several calls', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'default: Claude 4 and later', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'tool_use · toolu_01', 'plain', inA(lt, f(1, .4)));
      r.over += col(4, 'tool_use · toolu_02', 'plain', inA(lt, f(1, .65)));
      return r;
    },

    batch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'The reply' : 'A batch file' }, { k: 'app', n: map ? 'Your code' : 'Your service', hi: true }, { k: 'receipt', n: map ? 'One user message' : 'One response file' });
      r.over += col(0, 'each line: a request ID', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'one file of results', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'batch = the reply', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'line = a tool_use block', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'file = one user message', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    onemsg: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your code' }, { k: 'form', n: 'One user message', hi: true, o: { lines: 2 } }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'every result, one message', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'the model copies patterns', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'split messages: no parallel', 'danger', inA(lt, f(1, .5)));
      return r;
    },

    missing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your code' }, { k: 'receipt', n: 'is_error: true', tone: 'danger', hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'BILL-1002: no such bill', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'still return a result', 'mint', inA(lt, f(0, .75)));
      r.over += col(3, 'what happened, what next', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'asks the user to check', 'mint', inA(lt, f(1, .6)));
      r.over += col(5, 'invents no bill', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    skip: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Two calls' }, { k: 'gate', n: 'One skipped', o: { state: 'closed' }, hi: true }, { k: 'receipt', n: 'A tool_result anyway' });
      r.over += col(0, 'skipped? still a result', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'is_error + a reason', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, '"Not executed: ..."', 'plain', inA(lt, f(1, .35)));
      r.over += col(4, 'every block, an answer', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Payment 1' }, { k: 'gate', n: 'One at a time', o: { state: lt < f(1, .3) ? 'open' : 'closed' }, hi: true }, { k: 'form', n: 'Payment 2' });
      r.over += col(0, 'side effects: in order', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'such as a scheduled payment', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'first write fails? know it', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'parallel: independent reads', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    off: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your request' }, { k: 'tool', n: 'tool_choice', hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'turn parallel off', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'disable_parallel_tool_use', 'violet', inA(lt, f(0, .8)));
      r.over += col(2, 'inside tool_choice', 'mint', inA(lt, f(0, .95)), 'check');
      r.over += col(4, 'top level: wrong place', 'danger', inA(lt, f(1, .5)));
      return r;
    },

    others: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'OpenAI' }, { k: 'form', n: 'Several calls', o: { lines: 2 } }, { k: 'model', n: 'Ollama', hi: lt >= L[1] });
      r.over += col(0, 'OpenAI: assume several', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'parallel_tool_calls: false', 'violet', inA(lt, f(0, .7)));
      r.over += col(2, 'zero calls or one', 'plain', inA(lt, f(0, .95)));
      r.over += col(4, 'Ollama: parallel too', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'form', n: 'Two calls', o: { lines: 2 } }, { k: 'receipt', n: 'One message back', hi: true });
      r.over += col(0, 'on by default', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'all results, one message', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'errors included', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'writes one at a time', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: tool_choice, strict', 'plain', inA(lt, f(1, .5)));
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
