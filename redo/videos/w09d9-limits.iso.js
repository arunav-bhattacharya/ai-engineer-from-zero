/* House 3D frames for "Limits, persistence, and when not to split" (w09d9-limits).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build a multi-agent system: the coordinator, the help and billing agents, the approve node as a gate, the checkpointer as a ledger. The dispatcher comes back: the job sheet goes into a filing cabinet after every visit, under the job number. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A crash at the prompt', saver: 'A checkpointer', three: 'Three things it gives', cabinet: 'A filing cabinet', node: 'Why approve is its own node', prod: 'Tests and production', ticket: 'A note that spreads', narrow: 'Narrow tickets', split: 'A team at all?', pays: 'When a split pays', temporal: 'Child workflows agree', moral: 'The moral' };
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
      var r = trio(lt, { k: 'app', n: 'Runner: at the prompt', tone: 'sand' }, { k: 'gate', n: 'approve?', hi: true, o: { state: 'closed' } }, { k: 'person', n: 'You' });
      r.over += col(0, 'the laptop restarts', 'danger', inA(lt, f(0, 0.85)));
      r.over += col(1, 'no state: the pause is gone', 'sand', inA(lt, f(1, 0.35)));
      r.over += col(2, 'where does the team live?', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    saver: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The team graph' }, { k: 'ledger', n: 'SqliteSaver', hi: true }, { k: 'table', n: 'One local file', o: { rows: 3 }, dx: 40 });
      r.over += col(0, 'saved after every step', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'under a thread ID', 'violet', inA(lt, f(0, 0.65)));
      r.over += col(2, 'SQLite: one local file', 'mint', inA(lt, f(0, 0.95)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The pause: kept', o: { lines: 2 } }, { k: 'ledger', n: 'Thread: t-water', hi: true }, { k: 'lens', n: 'State history' });
      r.over += col(0, '1. a pause survives', 'mint', inA(lt, f(0, 0.3)), 'check');
      r.over += col(1, 'same thread: asked again', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, '2. follow-ups work', 'mint', inA(lt, f(1, 0.3)), 'check');
      r.over += col(3, '3. look back at every step', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    cabinet: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The job sheet', o: { lines: 3 } }, (lt >= f(1, 0) ? { k: 'ledger', n: 'The checkpointer', hi: true } : { k: 'shelf', n: 'A filing cabinet', hi: true }), { k: 'person', n: 'The next shift' });
      r.over += col(0, 'filed after every visit', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the next shift carries on', 'mint', inA(lt, f(0, 0.9)));
      r.over += col(2, 'cabinet = checkpointer', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(3, 'job number = thread ID', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    node: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Billing loop' }, { k: 'gate', n: 'approve: its own node', hi: true, o: { state: 'closed' } }, { k: 'tool', n: 'Payment tool' });
      r.over += col(0, 'resume: the node runs again', 'sand', inA(lt, f(0, 0.8)));
      r.over += col(1, 'interrupt inside billing?', 'violet', inA(lt, f(1, 0.6)));
      r.over += col(2, 'every model call again', 'danger', inA(lt, f(2, 0.3)));
      r.over += col(3, 'own node: no extra call', 'mint', inA(lt, f(2, 0.85)), 'check');
      return r;
    },

    prod: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'InMemorySaver', tone: 'sand' }, { k: 'scales', n: 'Tests or production?', hi: true }, { k: 'table', n: 'PostgresSaver', o: { rows: 3 }, dx: 40 });
      r.over += col(0, 'in memory: tests only', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, 'production: Postgres', 'mint', inA(lt, f(0, 0.85)), 'check');
      return r;
    },

    ticket: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Billing agent' }, { k: 'form', n: 'Note: which bill to pay?', hi: true, tone: 'sand', o: { lines: 2 } }, { k: 'model', n: 'Coordinator' });
      r.over += col(0, 'the note ends with a question', 'sand', inA(lt, f(0, 0.6)));
      r.over += col(1, 'the answer repeats it', 'danger', inA(lt, f(1, 0.3)));
      r.over += col(2, 'each note feeds the next agent', 'sand', inA(lt, f(1, 0.85)));
      return r;
    },

    narrow: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A narrow ticket + IDs', o: { lines: 2 } }, { k: 'model', n: 'A worker', hi: true }, { k: 'tool', n: 'Only its own tools' });
      r.over += col(0, 'only its part of the job', 'mint', inA(lt, f(0, 0.35)), 'check');
      r.over += col(1, 'every ID that it needs', 'mint', inA(lt, f(0, 0.6)), 'check');
      r.over += col(2, 'only the tools it needs', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(3, 'read the tickets in the trace', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator: 2 calls', dx: -30 }, { k: 'scales', n: 'One agent, both tools?', hi: true }, { k: 'model', n: 'Help agent' });
      r.over += col(0, 'one agent also works', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(1, 'one agent costs less', 'mint', inA(lt, f(0, 0.95)));
      r.over += col(2, '+2 calls: route, answer', 'sand', inA(lt, f(1, 0.45)));
      r.over += col(3, 'one worker? no gain', 'danger', inA(lt, f(1, 0.9)));
      return r;
    },

    pays: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'key', n: 'Permissions' }, { k: 'person', n: 'Owner teams', hi: true }, { k: 'tool', n: 'Fewer tools each' });
      r.over += col(0, 'permissions: only billing pays', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(1, 'different owner teams', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(2, 'fewer tools for each agent', 'mint', inA(lt, f(1, 0.5)), 'check');
      return r;
    },

    temporal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Parent workflow' }, { k: 'docs', n: 'Temporal docs', hi: true }, { k: 'app', n: 'Child workflow' });
      r.over += col(0, 'not for code organization', 'violet', inA(lt, f(0, 0.8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent per job', dx: -30 }, { k: 'form', n: 'One owner per key', hi: true, o: { lines: 3 } }, { k: 'ledger', n: 'Every step saved' });
      r.over += col(0, 'one job, one agent', 'mint', inA(lt, f(0, 0.3)), 'check');
      r.over += col(1, 'one owner for each key', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(2, 'limits in layers, steps saved', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(3, 'remove a tool never used', 'violet', inA(lt, f(1, 0.7)));
      r.over += col(5, 'next: evaluate the team', 'plain', inA(lt, f(2, 0.5)));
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
