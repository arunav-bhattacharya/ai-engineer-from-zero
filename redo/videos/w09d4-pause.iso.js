/* House 3D frames for "Pause, decide, resume, and where frameworks put the gate" (w09d4-pause).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Human approval steps: the agent as a model, the approval as a gate, the payment tool, the person, the approvals table. The hotel hold comes back: the hold sits in the system of the bank while the clerk goes home. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'While the person thinks', wait: 'A process that waits', three: 'Pause, decide, resume', hold: 'The hold outlives the clerk', table: 'A table survives a restart', silence: 'Silence means no', openai: 'OpenAI Agents SDK', langgraph: 'LangGraph', claude: 'Claude Agent SDK', guard: 'A gate that skips is no gate', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'Agent: one proposal' }, { k: 'gate', n: 'Approval', hi: true, o: { state: 'closed' } }, { k: 'person', n: 'User: at lunch' });
      r.over += col(0, 'one exact payment waits', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'ten seconds, or hours', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(3, 'what does the agent do?', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    wait: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Agent loop: waits', hi: true, tone: 'sand' }, { k: 'stopwatch', n: 'Hours pass' }, { k: 'app', n: 'A restart or deploy', tone: 'danger' });
      r.over += col(0, 'just wait?', 'sand', inA(lt, f(0, 0.15)));
      r.over += col(1, 'memory, all the time', 'sand', inA(lt, f(0, 0.45)));
      r.over += col(2, 'a restart kills it', 'danger', inA(lt, f(0, 0.7)));
      r.over += col(3, 'the proposal is gone', 'danger', inA(lt, f(0, 0.9)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Pause: save it', o: { rows: 2 } }, { k: 'person', n: 'Decide: a person', hi: true }, { k: 'model', n: 'Resume: the loop' });
      r.over += col(0, 'pause: save the proposal', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, 'stop, and tell the user', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, 'decide: button or API call', 'violet', inA(lt, f(1, 0.3)));
      r.over += col(3, 'resume: a tool result', 'violet', inA(lt, f(1, 0.75)));
      return r;
    },

    hold: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'model', n: 'The agent loop' } : { k: 'person', n: 'The clerk' }), (lt >= f(1, 0) ? { k: 'table', n: 'Proposal: in the table', hi: true, o: { rows: 2 } } : { k: 'ledger', n: 'Hold: in the bank system', hi: true }), { k: 'person', n: 'You: at check-out' });
      r.over += col(0, 'no clerk at your door', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the hold sits in the bank', 'mint', inA(lt, f(0, 0.8)));
      r.over += col(3, 'hold = the saved proposal', 'violet', inA(lt, f(1, 0.35)));
      r.over += col(4, 'clerk = the agent loop', 'violet', inA(lt, f(1, 0.6)));
      r.over += col(5, 'the record outlives the loop', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    table: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Agent loop', tone: 'sand' }, { k: 'table', n: 'SQLite: approvals', hi: true, o: { rows: 3 } }, { k: 'app', n: 'Temporal, later' });
      r.over += col(0, 'one file, one table', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the table survives', 'mint', inA(lt, f(0, 0.8)), 'check');
      r.over += col(2, 'the loop does not', 'sand', inA(lt, f(0, 0.95)));
      r.over += col(3, 'who restarts the loop?', 'violet', inA(lt, f(1, 0.3)));
      r.over += col(4, 'Temporal: waits for free', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    silence: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'stopwatch', n: 'The deadline passes' }, { k: 'gate', n: 'Approval: no answer', hi: true, o: { state: 'closed' } }, { k: 'tool', n: 'Payment tool' });
      r.over += col(0, 'nobody answers', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, 'does the payment run?', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(2, 'no: silence means no', 'mint', inA(lt, f(1, 0.15)), 'check');
      r.over += col(3, 'a timeout: a timeout result', 'plain', inA(lt, f(1, 0.65)));
      r.over += col(4, 'only the matching request ID', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    openai: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'needs_approval=True' }, { k: 'form', n: 'Paused state: JSON', hi: true, o: { lines: 3 } }, { k: 'person', n: 'Someone edits it', tone: 'danger' });
      r.over += col(0, 'three frameworks, three traps', 'violet', inA(lt, f(0, 0.6)));
      r.over += col(1, 'pause, approve, run again', 'plain', inA(lt, f(1, 0.7)));
      r.over += col(2, 'the JSON: not signed', 'sand', inA(lt, f(2, 0.3)));
      r.over += col(3, 'an edit changes the payment', 'danger', inA(lt, f(2, 0.6)));
      r.over += col(4, 'keep the state on your server', 'mint', inA(lt, f(2, 0.9)));
      return r;
    },

    langgraph: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'node: email first', tone: 'sand' }, { k: 'gate', n: 'interrupt()', hi: true, o: { state: 'closed' } }, { k: 'ledger', n: 'Same thread' });
      r.over += col(0, 'resume on the same thread', 'plain', inA(lt, f(0, 0.35)));
      r.over += col(1, 'the whole node runs again', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, 'the email goes twice', 'danger', inA(lt, f(1, 0.5)));
      r.over += col(3, 'above it: safe to repeat', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    claude: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'PreToolUse hook', hi: true, o: { state: 'open' } }, { k: 'tool', n: 'canUseTool: last' }, { k: 'tool', n: 'Payment tool' });
      r.over += col(0, 'hooks run first', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'canUseTool runs last', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(2, 'approved tools skip it', 'sand', inA(lt, f(0, 0.9)));
      r.over += col(3, 'must always run? a hook', 'mint', inA(lt, f(1, 0.7)), 'check');
      return r;
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Your framework' }, { k: 'gate', n: 'The gate', hi: true, o: { state: 'closed' } }, { k: 'lens', n: 'A test: the no path' });
      r.over += col(0, 'skipped or replayed?', 'danger', inA(lt, f(0, 0.4)));
      r.over += col(1, 'not a gate at all', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, 'find where the check runs', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(3, 'test the path that says no', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Proposal: in a table' }, { k: 'gate', n: 'Approval gate', hi: true, o: { state: 'closed' } }, { k: 'person', n: 'A person decides' });
      r.over += col(0, 'pause, decide, resume', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'the proposal: in a table', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(2, 'silence means no', 'mint', inA(lt, f(0, 0.75)), 'check');
      r.over += col(3, 'nothing skips the gate', 'violet', inA(lt, f(0, 0.95)));
      r.over += col(5, 'next: proof of every answer', 'plain', inA(lt, f(1, 0.5)));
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
