/* House 3D frames for "Approval as a Temporal Update" (w09d5-update).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The run waits inside Temporal (the workflow as an app, the history as a ledger), the person, and the three features: a wait with a timer, a Query, an Update. The analogy is a letter in a post box (a Signal) and a form at a bank counter, where a clerk checks it and stamps a receipt (an Update with a validator). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A yes for a waiting run', three: 'Three steps, three features', wait: 'A wait with a timer', query: 'A query reads', update: 'An update answers', signal: 'A signal is not enough', counter: 'A post box, or a counter', validator: 'What the validator rejects', kill: 'Kill the worker', survive: 'What survives', keys: 'No keys in history', moral: 'The moral' };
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
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The user: at lunch' }, { k: 'app', n: 'Workflow: waits', hi: true }, { k: 'ledger', n: 'Temporal history' });
      r.over += col(0, 'the run must wait, a day', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(1, 'how does the yes get in?', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'stopwatch', n: 'Pause: a wait' }, { k: 'lens', n: 'Decide: a query', hi: true }, { k: 'form', n: 'Resume: an update', o: { lines: 2 } });
      r.over += col(0, 'pause, decide, resume', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'three Temporal features', 'violet', inA(lt, f(0, 0.9)));
      return r;
    },

    wait: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'ask_human', hi: true }, { k: 'stopwatch', n: 'wait_condition: 24 h' }, { k: 'ledger', n: 'Temporal server' });
      r.over += col(0, 'stores the pending payment', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'a timeout of 24 hours', 'plain', inA(lt, f(0, 0.65)));
      r.over += col(2, 'no compute while it waits', 'mint', inA(lt, f(0, 0.95)), 'check');
      r.over += col(3, 'timeout = declined', 'violet', inA(lt, f(1, 0.5)));
      return r;
    },

    query: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your app' }, { k: 'lens', n: 'pending_payment: a query', hi: true }, { k: 'app', n: 'Workflow: waits' });
      r.over += col(0, 'a read-only question', 'violet', inA(lt, f(0, 0.5)));
      r.over += col(1, 'the app shows what waits', 'mint', inA(lt, f(0, 0.9)));
      return r;
    },

    update: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'start.py' }, { k: 'form', n: 'decide: an update', hi: true, o: { lines: 2 } }, { k: 'app', n: 'Workflow: waits' });
      r.over += col(0, 'checked, recorded, answered', 'violet', inA(lt, f(0, 0.55)));
      r.over += col(1, 'the reply comes back', 'mint', inA(lt, f(0, 0.9)));
      return r;
    },

    signal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'form', n: 'An update' } : { k: 'form', n: 'A signal', tone: 'sand' }), { k: 'app', n: 'Workflow', hi: true }, { k: 'ledger', n: 'History' });
      r.over += col(0, 'fire and forget', 'sand', inA(lt, f(0, 0.6)));
      r.over += col(1, 'returns nothing', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, 'an update returns a value', 'mint', inA(lt, f(1, 0.3)));
      r.over += col(3, 'rejected before history', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    counter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You' }, (lt >= f(2, 0) ? { k: 'gate', n: 'The validator', hi: true, o: { state: 'closed' } } : { k: 'person', n: 'A clerk checks the form', hi: true }), (lt >= f(2, 0.5) ? { k: 'receipt', n: 'The update result' } : { k: 'receipt', n: 'A stamped receipt' }));
      r.over += col(0, 'a letter: nothing back', 'sand', inA(lt, f(0, 0.7)));
      r.over += col(1, 'a wrong form: back at once', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(2, 'a good form: a receipt', 'mint', inA(lt, f(1, 0.9)));
      r.over += col(3, 'letter = a signal', 'violet', inA(lt, f(2, 0.2)));
      r.over += col(4, 'clerk = the validator', 'violet', inA(lt, f(2, 0.5)));
      r.over += col(5, 'receipt = the return value', 'violet', inA(lt, f(2, 0.85)));
      return r;
    },

    validator: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'decide(request_id)', o: { lines: 2 } }, { k: 'gate', n: 'Validator', hi: true, o: { state: 'closed' } }, { k: 'app', n: 'Workflow' });
      r.over += col(0, 'unknown or old request ID', 'danger', inA(lt, f(0, 0.45)));
      r.over += col(1, 'not the account holder', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, 'pending: cleared', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(3, 'a second click: refused', 'mint', inA(lt, f(1, 0.5)), 'check');
      r.over += col(4, 'handlers finish first', 'violet', inA(lt, f(1, 0.9)));
      return r;
    },

    kill: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(0, 0.8) ? { k: 'app', n: 'Worker: started again', tone: 'mint' } : { k: 'app', n: 'Worker: stopped', tone: 'danger' }), { k: 'ledger', n: 'History: replies', hi: true }, { k: 'model', n: 'Model: no new calls' });
      r.over += col(0, 'stop it during the wait', 'sand', inA(lt, f(0, 0.5)));
      r.over += col(1, 'how many model calls?', 'violet', inA(lt, f(1, 0.7)));
      r.over += col(2, 'none: replay from history', 'mint', inA(lt, f(2, 0.5)), 'check');
      return r;
    },

    survive: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Workflow state' }, { k: 'ledger', n: 'Temporal server: timer', hi: true }, { k: 'key', n: 'Idempotency key' });
      r.over += col(0, 'replay rebuilds the payment', 'mint', inA(lt, f(0, 0.4)), 'check');
      r.over += col(1, 'the server holds the timer', 'mint', inA(lt, f(0, 0.85)), 'check');
      r.over += col(2, 'a tool call in flight: again', 'sand', inA(lt, f(1, 0.4)));
      r.over += col(3, 'the key: no double payment', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    keys: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Inputs and results', o: { lines: 3 } }, { k: 'ledger', n: 'History: stored', hi: true }, { k: 'key', n: 'API key: environment' });
      r.over += col(0, 'history stores everything', 'sand', inA(lt, f(0, 0.35)));
      r.over += col(1, 'no API keys through it', 'danger', inA(lt, f(0, 0.65)));
      r.over += col(2, 'activities read the env', 'mint', inA(lt, f(0, 0.95)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Workflow decides' }, { k: 'form', n: 'Update: checked yes', hi: true, o: { lines: 2 } }, { k: 'ledger', n: 'History remembers' });
      r.over += col(0, 'workflow decides', 'mint', inA(lt, f(0, 0.3)), 'check');
      r.over += col(1, 'activities act', 'mint', inA(lt, f(0, 0.45)), 'check');
      r.over += col(2, 'one layer retries', 'mint', inA(lt, f(0, 0.6)), 'check');
      r.over += col(3, 'an update carries the yes', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(5, 'next: the frameworks tour', 'plain', inA(lt, f(1, 0.5)));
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
