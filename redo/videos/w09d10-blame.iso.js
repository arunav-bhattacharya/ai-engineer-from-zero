/* House 3D frames for "Finding the agent that failed, and the MAST list" (w09d10-blame).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Evaluating and debugging multi-agent systems: the coordinator, billing, the trace as a ledger, the checks as a lens. The flight review comes back: the reviewers blame the first wrong call, not the hard landing. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Look closer', timeline: 'A run reads like a timeline', first: 'Fix the first bad event', domino: 'Blame the first call', walk: 'The blame walk', llm: 'Can a model find the owner?', mast: 'The MAST list', map: 'The failures you meet', fixes: 'Prompts are not enough', moral: 'The moral' };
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
      var r = trio(lt, { k: 'ledger', n: 'The trace' }, { k: 'lens', n: 'The first bad event', hi: true }, { k: 'trays', n: 'Common failures' });
      r.over += col(0, 'the first failed check: fix', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(2, 'how does a trace show it?', 'violet', inA(lt, f(1, 0.45)));
      r.over += col(3, 'which failures are common?', 'violet', inA(lt, f(1, 0.9)));
      return r;
    },

    timeline: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator', hi: true, tone: 'sand' }, { k: 'form', n: 'Ticket: no payment ID', o: { lines: 2 } }, { k: 'model', n: 'Billing' });
      r.over += col(0, 'each event: agent + kind', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, '1. route: the ID is gone', 'danger', inA(lt, f(1, 0.9)));
      r.over += col(2, '2. billing finds every bill', 'plain', inA(lt, f(2, 0.35)));
      r.over += col(3, '3. pays the next bill due', 'sand', inA(lt, f(2, 0.85)));
      return r;
    },

    first: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Event 1: the ticket', hi: true, tone: 'danger', o: { lines: 2 } }, { k: 'model', n: 'Event 2: find' }, { k: 'tool', n: 'Event 3: pay' });
      r.over += col(0, 'events 2 and 3: wrong too', 'sand', inA(lt, f(0, 0.3)));
      r.over += col(1, 'each acted on the one before', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(2, 'fix the first; rest follow', 'mint', inA(lt, f(0, 0.9)), 'check');
      return r;
    },

    domino: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'form', n: 'Event 1', hi: true, o: { lines: 2 } } : { k: 'signpost', n: 'A late warning', hi: true }), (lt >= f(1, 0) ? { k: 'model', n: 'Event 2' } : { k: 'signpost', n: 'A wrong turn' }), (lt >= f(1, 0) ? { k: 'tool', n: 'Event 3', tone: 'sand' } : { k: 'app', n: 'A hard landing', tone: 'sand' }));
      r.over += col(0, 'not the landing', 'sand', inA(lt, f(0, 0.45)));
      r.over += col(1, 'the first wrong call', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(2, 'calls = trace events', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(3, 'blame names the agent', 'mint', inA(lt, f(1, 0.85)));
      return r;
    },

    walk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'Checks, in order' }, { k: 'signpost', n: 'First failure: owner', hi: true }, { k: 'model', n: 'The agent to fix' });
      r.over += col(0, 'routing, handoff: coordinator', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'tools, end state: billing', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'fact in no note: workers', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(3, 'lost in answer: coordinator', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    llm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Failure logs' }, { k: 'model', n: 'A model judges', hi: true, tone: 'sand' }, { k: 'lens', n: 'Who and When study' });
      r.over += col(0, '127 teams of agents', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(1, 'how often right?', 'violet', inA(lt, f(1, 0.7)));
      r.over += col(2, 'agent: 53.5%', 'sand', inA(lt, f(2, 0.3)));
      r.over += col(3, 'exact step: 14.2%', 'danger', inA(lt, f(2, 0.6)));
      r.over += col(4, 'a structured trace: cheap', 'mint', inA(lt, f(2, 0.9)), 'check');
      return r;
    },

    mast: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: '1,600 traces, 7 tools' }, { k: 'trays', n: '14 modes, 3 groups', hi: true }, { k: 'lens', n: 'Most common first' });
      r.over += col(0, 'over 1,600 traces', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, '14 failure modes', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(2, 'design: step repetition', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(3, 'misalignment: say, then do', 'plain', inA(lt, f(1, 0.65)));
      r.over += col(4, 'verification: weak checks', 'plain', inA(lt, f(1, 0.92)));
      return r;
    },

    map: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Ticket drops the ID', tone: 'sand', o: { lines: 2 } }, { k: 'trays', n: 'MAST modes', hi: true }, { k: 'model', n: 'Billing: a fee question', tone: 'sand' });
      r.over += col(0, 'lost ID: withholding', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'same ticket twice: repetition', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'no end: stop conditions', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(3, 'wrong agent: disobeys task', 'plain', inA(lt, f(1, 0.9)));
      r.over += col(4, 'conflicting writes: no mode', 'sand', inA(lt, f(2, 0.5)));
      return r;
    },

    fixes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Better prompts' }, { k: 'scales', n: 'At most +15.6%', hi: true, tone: 'sand' }, { k: 'lens', n: 'A check in code' });
      r.over += col(0, 'prompt fixes: +15.6% at most', 'sand', inA(lt, f(0, 0.8)));
      r.over += col(1, 'pair each with a code check', 'mint', inA(lt, f(1, 0.45)), 'check');
      r.over += col(2, 'keep the case in the set', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'The trace, in order' }, { k: 'lens', n: 'First bad event', hi: true }, { k: 'trays', n: 'Failures by name' });
      r.over += col(0, 'read the trace from the start', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'fix the first bad event', 'mint', inA(lt, f(0, 0.4)), 'check');
      r.over += col(2, 'code names the owner', 'mint', inA(lt, f(0, 0.65)), 'check');
      r.over += col(3, 'guard each failure in code', 'violet', inA(lt, f(0, 0.95)));
      r.over += col(5, 'next: fix it and gate it', 'plain', inA(lt, f(1, 0.5)));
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
